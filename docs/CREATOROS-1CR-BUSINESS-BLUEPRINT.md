# AnimeHub CreatorOS — ₹1 Crore Business-Building Blueprint

Version: 1.0
Created: 2026-12-22
Status: Strategic plan; not a valuation, revenue forecast, or guarantee.

## North-star goal
Turn AnimeHub from a single-channel creator dashboard into a secure, multi-tenant Creator Operations SaaS for small and growing video creators. The ₹1 crore target is a business milestone to validate, not a promised valuation.

## 1. Product positioning
**Working name:** AnimeHub CreatorOS  
**Category:** Creator operations and analytics SaaS  
**Initial customer:** Small YouTube Shorts creators and creator teams who need a simple operating system for planning, measuring, and improving content.
**Core promise:** One workspace for channel performance, content experiments, publishing preparation, and actionable weekly insights.

Avoid positioning it as an anime streaming/catalogue service. Build tools for creators, not a repository for copyrighted episodes or unauthorized media.

## 2. Product pillars

### A. Reliable analytics
- Official YouTube OAuth with least-privilege read-only scopes first.
- Multi-channel connections with tenant isolation.
- Daily/video-level metrics, date filters, comparisons, and export.
- Clear freshness timestamps, missing-data states, and source labels.
- Never call cached snapshots live.
- Data import/export and account disconnect/delete controls.

### B. Content intelligence
- Content calendar with status, owner, target date, and platform.
- Video experiment tracker: hook, topic, length, format, title, thumbnail concept, result.
- AI-assisted title/description/tag drafts with human review.
- Weekly performance summaries and next-test recommendations.
- Store evidence behind recommendations; distinguish correlation from causation.

### C. Creative production workflow
- Thumbnail brief generator, asset library, version history, and preview.
- Backup-first replacement workflow and rollback manifest.
- Brand kits and reusable templates.
- No automatic publishing or thumbnail replacement without an explicit user approval step.

### D. Team workspace
- Workspaces, roles, invitations, and audit history.
- Separate each customer's data at the database and API layers.
- Subscription plan, usage limits, invoices, and support workflow.
- Import/export and account deletion.

### E. Automation
- Scheduled analytics refresh and report generation.
- Alerts for broken integrations, unusual metric changes, and workflow deadlines.
- Retry queues, idempotency, monitoring, and incident logs.
- Human approval for public or irreversible channel actions.

## 3. What must change in the current repository

### Keep and improve
- GitHub Pages dashboard as prototype/UI shell.
- Existing SEO/content planning modules as starting points.
- Historical analytics only as clearly labelled sample data.
- Existing thumbnail backup policy as a product feature.
- API inventory and handoff docs as engineering documentation.

### Replace before production
- Public JSONP/private Apps Script analytics path with authenticated server-side API.
- Single-owner assumptions with tenant-aware identity and authorization.
- Prototype SQLite token storage with production-managed database, migrations, backups, and key management.
- Unreviewed OAuth callback/session handling with tested state, CSRF, secure cookies, token rotation and revocation.
- Hard-coded or public deployment endpoints with server-side configuration.
- Static local-only planning storage with authenticated cloud persistence and sync.
- Manual-only monitoring with structured logs, metrics, alerts, and uptime checks.

## 4. Architecture target
- Frontend: responsive web app; retain static public marketing pages separately.
- API: versioned backend (e.g. /api/v1) with strict schema validation.
- Auth: Google OAuth for YouTube connection plus application-level user authentication.
- Database: PostgreSQL with tenant_id on all tenant-owned records and enforced authorization.
- Queue: background jobs for analytics sync and report generation.
- Storage: private object storage for user assets, signed URLs, retention policies.
- Billing: reputable payment provider; server-side webhook verification.
- Observability: error tracking, structured logs, uptime checks, audit events.
- Security: threat model, rate limits, secrets manager, backups, restore drills, dependency scanning.

Do not deploy the current Node.js prototype unchanged. It requires a security review and fixes documented in the API handoff.

## 5. Pricing hypotheses to test (not final prices)
- Free: one channel, limited history, basic planner.
- Creator: ₹299–₹499/month; analytics, calendar, reports, limited AI credits.
- Pro: ₹799–₹1,499/month; deeper comparisons, experiments, automation and more history.
- Team: ₹2,499–₹4,999/month; multiple seats, shared workspace and approvals.

Interview users and run willingness-to-pay tests before implementing billing. Avoid charging for features that do not yet work reliably.

## 6. What ₹1 crore could mean mathematically
A valuation is not cash in hand and cannot be inferred from code or feature count.

Illustrative revenue scenarios only:
- 200 customers × ₹1,000/month = ₹2,00,000 MRR = ₹24,00,000 ARR.
- 100 customers × ₹2,000/month = ₹2,00,000 MRR = ₹24,00,000 ARR.
- A ₹1 crore enterprise value at that ARR implies about 4.17× ARR. Whether any buyer/investor accepts that multiple depends on growth, churn, margins, concentration, product quality, market, and diligence.
- 50 customers × ₹500/month = ₹25,000 MRR = ₹3,00,000 ARR; this is validation, not a ₹1 crore valuation case.

These are arithmetic scenarios, not market-multiple advice or a promise.

## 7. Evidence investors or buyers will expect
- Active paying customers and verified recurring revenue.
- Month-over-month growth and cohort retention.
- Low churn and evidence users repeatedly use the product.
- Gross margin, customer acquisition cost, payback period and support burden.
- Product uptime, security controls, privacy policy and terms.
- Clean IP ownership and licenses for every asset.
- Reliable YouTube API compliance and documented consent.
- Reproducible financial records and product analytics.
- No dependence on one creator/channel or one fragile integration.

## 8. Milestone gates

### Gate 0 — Product truth (first)
- Audit all existing pages, modules, API endpoints and workflows.
- Label each feature: working, prototype, mock/demo, broken, or not built.
- Remove misleading “live” claims and sample metrics presented as current.
- Establish tests and a clean deployment pipeline.

### Gate 1 — Secure single-user MVP
- Fix OAuth/session security.
- Connect one channel through official APIs.
- Build trustworthy analytics and content calendar.
- Add export, disconnect, and data deletion.
- Test with the owner's channel and a small set of invited testers.

### Gate 2 — Multi-user beta
- Application accounts and tenant isolation.
- Invite-only onboarding, feedback capture, product analytics.
- 10–20 active test creators; measure weekly active usage and repeated value.
- No paid launch until core reliability and support are proven.

### Gate 3 — Paid product validation
- Test pricing with real users.
- Aim for first 10 paying customers, then 25, then 50.
- Measure MRR, churn, activation, support cost and acquisition source.
- Stop or revise features that users do not repeatedly use.

### Gate 4 — Repeatable growth
- Document onboarding and customer support.
- Build referral and creator-community acquisition loops.
- Expand integrations only when requested by paying customers.
- Target repeatable retention and acquisition before scaling spend.

### Gate 5 — Valuation readiness
- Build a verified 12-month revenue and retention record.
- Prepare a clean data room: product metrics, accounts, contracts, policies, security review, IP records and financials.
- Obtain an independent valuation if a transaction or fundraising decision requires it.

## 9. First 30-day execution plan
Week 1: product audit, user interviews, feature truth labels, security threat model.
Week 2: secure read-only YouTube connection and analytics contract tests.
Week 3: content calendar + experiment tracker + weekly report workflow.
Week 4: invite-only pilot, usability feedback, reliability fixes and pricing interviews.

Do not start by adding dozens of AI features. First make one workflow reliable enough that creators return every week.

## 10. Non-negotiable safeguards
- Never commit OAuth secrets, refresh tokens, cookies, API keys, or private customer data.
- No public owner-authorized Apps Script analytics endpoint.
- No scraping or unauthorized reuse of copyrighted anime episodes/clips.
- No misleading claims about live analytics, growth guarantees, or guaranteed valuation.
- No auto-publish, delete, unlist, public reply, or thumbnail write without action-specific confirmation.
- Maintain backups, audit logs, user consent, export and deletion paths.

## Immediate next action
Perform a repository-wide product audit and produce a feature register with status, dependencies, risk, estimated effort, and acceptance tests. Build only after the register is reviewed.
