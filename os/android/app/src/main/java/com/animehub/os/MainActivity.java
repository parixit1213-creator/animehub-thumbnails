package com.animehub.os;

import android.app.Activity;
import android.os.Bundle;
import android.content.Intent;
import android.net.Uri;
import android.graphics.Color;
import android.view.Gravity;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;

public class MainActivity extends Activity {
    private static final String CREATOR_OS = "https://parixit1213-creator.github.io/animehub-thumbnails/creatoros/";

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(Color.rgb(9,11,24));
        getWindow().setNavigationBarColor(Color.rgb(9,11,24));
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setGravity(Gravity.CENTER);
        root.setPadding(32,32,32,32);
        root.setBackgroundColor(Color.rgb(9,11,24));

        TextView brand = new TextView(this);
        brand.setText("ANIMEHUB OS");
        brand.setTextColor(Color.WHITE);
        brand.setTextSize(30);
        brand.setGravity(Gravity.CENTER);
        root.addView(brand);

        TextView subtitle = new TextView(this);
        subtitle.setText("Your creator workspace");
        subtitle.setTextColor(Color.rgb(85,217,232));
        subtitle.setTextSize(16);
        subtitle.setGravity(Gravity.CENTER);
        root.addView(subtitle);

        Button open = new Button(this);
        open.setText("Open CreatorOS");
        open.setOnClickListener(v -> {
            Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(CREATOR_OS));
            startActivity(intent);
        });
        root.addView(open);
        setContentView(root);
    }
}
