import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';
import { google } from 'googleapis';

const required = ['APP_ORIGIN','OAUTH_REDIRECT_URI','GOOGLE_CLIENT_ID','GOOGLE_CLIENT_SECRET','TOKEN_ENCRYPTION_KEY'];
for (const key of required) if (!process.env[key]) console.error(`Missing environment variable: ${key}`);
const key = Buffer.from(process.env.TOKEN_ENCRYPTION_KEY || '', 'base64');
const configured = required.every(k => !!process.env[k]) && key.length === 32;
const app = express();
app.use(helmet());
app.use(express.json({limit:'32kb'}));
app.use((req,res,next)=>{res.setHeader('Access-Control-Allow-Origin',process.env.APP_ORIGIN || 'null');res.setHeader('Access-Control-Allow-Methods','GET,POST');res.setHeader('Access-Control-Allow-Headers','Content-Type');res.setHeader('Vary','Origin');if(req.method==='OPTIONS')return res.sendStatus(204);next();});

const dbPath=process.env.DATABASE_PATH || './data/animehub.sqlite';
fs.mkdirSync(path.dirname(dbPath),{recursive:true});
const db=new Database(dbPath);
db.pragma('journal_mode = WAL');
db.exec('CREATE TABLE IF NOT EXISTS secrets (id INTEGER PRIMARY KEY CHECK(id=1), iv TEXT NOT NULL, tag TEXT NOT NULL, data TEXT NOT NULL)');
function seal(value){const iv=crypto.randomBytes(12),c=crypto.createCipheriv('aes-256-gcm',key,iv);const data=Buffer.concat([c.update(JSON.stringify(value),'utf8'),c.final()]);return {iv:iv.toString('base64'),tag:c.getAuthTag().toString('base64'),data:data.toString('base64')};}
function unseal(row){const d=crypto.createDecipheriv('aes-256-gcm',key,Buffer.from(row.iv,'base64'));d.setAuthTag(Buffer.from(row.tag,'base64'));return JSON.parse(Buffer.concat([d.update(Buffer.from(row.data,'base64')),d.final()]).toString('utf8'));}
function saveTokens(tokens){const v=seal(tokens);db.prepare('INSERT INTO secrets(id,iv,tag,data) VALUES(1,?,?,?) ON CONFLICT(id) DO UPDATE SET iv=excluded.iv,tag=excluded.tag,data=excluded.data').run(v.iv,v.tag,v.data);}
function loadTokens(){const row=db.prepare('SELECT iv,tag,data FROM secrets WHERE id=1').get();return row?unseal(row):null;}
const oauth=configured?new google.auth.OAuth2(process.env.GOOGLE_CLIENT_ID,process.env.GOOGLE_CLIENT_SECRET,process.env.OAUTH_REDIRECT_URI):null;
const scopes=['https://www.googleapis.com/auth/yt-analytics.readonly','https://www.googleapis.com/auth/youtube.readonly'];
app.get('/health',(req,res)=>res.json({ok:true,configured,connected:!!loadTokens()}));
app.get('/oauth2/start',(req,res)=>{if(!configured)return res.status(503).json({error:'Backend secrets are not configured'});const state=crypto.randomBytes(24).toString('hex');res.cookie('oauth_state',state,{httpOnly:true,secure:true,sameSite:'lax',maxAge:300000});res.redirect(oauth.generateAuthUrl({access_type:'offline',prompt:'consent',scope:scopes,state}));});
app.get('/oauth2/callback',async(req,res)=>{try{if(!configured)return res.status(503).send('Backend not configured');const cookie=req.headers.cookie||'';const expected=cookie.split('; ').find(x=>x.startsWith('oauth_state='))?.split('=')[1];res.clearCookie('oauth_state');if(!expected||!req.query.state||!crypto.timingSafeEqual(Buffer.from(expected),Buffer.from(String(req.query.state))))return res.status(400).send('OAuth state mismatch');const {tokens}=await oauth.getToken(String(req.query.code||''));if(!tokens.refresh_token&&!loadTokens())return res.status(400).send('Google did not return offline access. Please reconnect.');saveTokens({...loadTokens(),...tokens});res.redirect(process.env.APP_ORIGIN+'/?youtube=connected');}catch(e){console.error('OAuth callback failed',e.message);res.status(500).send('Google connection failed. Please retry.');}});
app.get('/api/youtube/channel/summary',async(req,res)=>{try{if(!configured)return res.status(503).json({error:'Backend not configured'});const tokens=loadTokens();if(!tokens)return res.status(401).json({error:'YouTube account not connected'});oauth.setCredentials(tokens);oauth.on('tokens',t=>saveTokens({...loadTokens(),...t}));const yt=google.youtube({version:'v3',auth:oauth});const analytics=google.youtubeAnalytics({version:'v2',auth:oauth});const channel=await yt.channels.list({part:['snippet','statistics'],mine:true});const id=channel.data.items?.[0]?.id;if(!id)return res.status(404).json({error:'No channel found for this Google account'});const end=new Date(),start=new Date(end);start.setDate(start.getDate()-7);const iso=d=>d.toISOString().slice(0,10);const report=await analytics.reports.query({ids:'channel==MINE',startDate:iso(start),endDate:iso(end),metrics:'views,estimatedMinutesWatched,subscribersGained,subscribersLost',dimensions:'day',sort:'day'});const rows=report.data.rows||[];const totals=rows.reduce((a,r)=>({views:a.views+Number(r[1]||0),watchTime:a.watchTime+Number(r[2]||0),gained:a.gained+Number(r[3]||0),lost:a.lost+Number(r[4]||0)}),{views:0,watchTime:0,gained:0,lost:0});const uploads=await yt.search.list({part:['snippet'],channelId:id,type:['video'],order:'date',maxResults:5});res.json({updatedAt:new Date().toISOString(),channel:{title:channel.data.items[0].snippet.title,subscribers:channel.data.items[0].statistics.subscriberCount?Number(channel.data.items[0].statistics.subscriberCount):null},...totals,netSubscribers:totals.gained-totals.lost,series:rows.map(r=>({label:r[0],views:Number(r[1]||0)})),recentUploads:(uploads.data.items||[]).map(v=>({title:v.snippet.title,videoId:v.id.videoId,publishedAt:v.snippet.publishedAt}))});}catch(e){console.error('Analytics request failed',e.message);res.status(502).json({error:'Unable to retrieve YouTube analytics right now'});}});
app.post('/api/youtube/disconnect',(req,res)=>{db.prepare('DELETE FROM secrets WHERE id=1').run();res.json({ok:true,connected:false});});
app.listen(Number(process.env.PORT||8787),'0.0.0.0',()=>console.log('AnimeHub API listening'));
