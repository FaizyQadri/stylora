package com.yaduz;

import android.graphics.Color;
import android.os.Bundle;
import android.os.CountDownTimer;

import com.facebook.react.ReactActivity;
import com.facebook.react.ReactActivityDelegate;
import com.facebook.react.ReactRootView;

public class MainActivity extends ReactActivity {

    /**
     * Returns the name of the main component registered from JavaScript. This is
     * used to schedule
     * rendering of the component.
     */

    @Override
    protected String getMainComponentName() {
        return "yaduz";
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(null);
        // Set the Android background to white after 8 seconds
        // to fix the splashscreen flash when the keyboard is shown
        new CountDownTimer(8000, 1000) {
            public void onTick(long millisUntilFinished) {
            }
            public void onFinish() {
                getWindow().getDecorView().setBackgroundColor(Color.WHITE);
            }
        }.start();
    }

    /**
     * Returns the instance of the {@link ReactActivityDelegate}. There the RootView
     * is created and
     * you can specify the renderer you wish to use - the new renderer (Fabric) or
     * the old renderer
     * (Paper).
     */
    @Override
    protected ReactActivityDelegate createReactActivityDelegate() {
        return new MainActivityDelegate(this, getMainComponentName());
    }

    public static class MainActivityDelegate extends ReactActivityDelegate {

        public MainActivityDelegate(
                ReactActivity activity,
                String mainComponentName
        ) {
            super(activity, mainComponentName);
        }

        @Override
        protected ReactRootView createRootView() {
            ReactRootView reactRootView = new ReactRootView(getContext());
            // If you opted-in for the New Architecture, we enable the Fabric Renderer.
            reactRootView.setIsFabric(BuildConfig.IS_NEW_ARCHITECTURE_ENABLED);
            return reactRootView;
        }

        @Override
        protected boolean isConcurrentRootEnabled() {
            // If you opted-in for the New Architecture, we enable Concurrent Root (i.e.
            // React 18).
            // More on this on https://reactjs.org/blog/2022/03/29/react-v18.html
            return BuildConfig.IS_NEW_ARCHITECTURE_ENABLED;
        }
    }
}
