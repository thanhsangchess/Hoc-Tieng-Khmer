package io.github.thanhsangchess.hocchukhmer;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/**
 * Màn hình duy nhất của app: một WebView mở bản web nằm sẵn trong app (assets/www).
 *
 * Web được phục vụ ở địa chỉ nội bộ https://appassets.androidplatform.net/ và mọi yêu cầu
 * tới địa chỉ đó đều được trả lời bằng file trong app, nên app không cần và không xin
 * quyền dùng mạng. Tiến độ học do web tự lưu (localStorage) trong vùng dữ liệu của app.
 */
public class MainActivity extends Activity {

    private static final String HOST = "appassets.androidplatform.net";
    private static final String HOME = "https://" + HOST + "/index.html";
    private static final String ASSET_DIR = "www";

    private static final Map<String, String> MIME = new HashMap<>();

    static {
        MIME.put("html", "text/html");
        MIME.put("css", "text/css");
        MIME.put("js", "text/javascript");
        MIME.put("json", "application/json");
        MIME.put("svg", "image/svg+xml");
        MIME.put("png", "image/png");
        MIME.put("jpg", "image/jpeg");
        MIME.put("webp", "image/webp");
        MIME.put("ico", "image/x-icon");
        MIME.put("woff2", "font/woff2");
        MIME.put("woff", "font/woff");
        MIME.put("ttf", "font/ttf");
        MIME.put("txt", "text/plain");
    }

    private WebView web;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.paper));
        setContentView(web);

        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setBuiltInZoomControls(true);
        settings.setDisplayZoomControls(false);

        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new Client());
        web.addJavascriptInterface(new Bridge(), "AndroidApp");

        if (savedInstanceState == null || web.restoreState(savedInstanceState) == null) {
            web.loadUrl(HOME);
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        web.saveState(outState);
    }

    /** Nút Quay lại của máy: lùi một trang trong web, hết trang thì thoát app. */
    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (web.canGoBack()) {
            web.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        if (web != null) {
            web.destroy();
        }
        super.onDestroy();
    }

    private final class Client extends WebViewClient {

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            if (!HOST.equals(url.getHost())) {
                return null;
            }
            String path = url.getPath();
            if (path == null || path.isEmpty() || path.equals("/")) {
                path = "/index.html";
            }
            // Chỉ nhận đường dẫn thường, không cho ".." đi ra ngoài thư mục web.
            if (path.contains("..")) {
                return notFound();
            }
            try {
                InputStream in = getAssets().open(ASSET_DIR + path);
                String mime = mimeOf(path);
                String encoding = mime.startsWith("text/") || mime.equals("application/json")
                        || mime.equals("image/svg+xml") ? "utf-8" : null;
                return new WebResourceResponse(mime, encoding, in);
            } catch (IOException e) {
                return notFound();
            }
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            if (HOST.equals(url.getHost())) {
                return false;
            }
            // Liên kết ra ngoài (nếu có) mở bằng trình duyệt của máy.
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, url));
            } catch (Exception ignored) {
                // Máy không có app nào mở được liên kết này.
            }
            return true;
        }

        @Override
        public void onPageFinished(WebView view, String url) {
            // Theo dõi màu nền web đang dùng (giấy vở hay bảng đen) để tô thanh trạng thái cho khớp.
            view.evaluateJavascript(
                    "(function(){"
                            + "var m=document.querySelector('meta[name=\"theme-color\"]');"
                            + "if(!m||window.__khBar)return;window.__khBar=1;"
                            + "function s(){try{AndroidApp.barColor(m.getAttribute('content')||'')}catch(e){}}"
                            + "new MutationObserver(s).observe(m,{attributes:true});s();"
                            + "})()",
                    null);
        }
    }

    private static WebResourceResponse notFound() {
        WebResourceResponse response = new WebResourceResponse(
                "text/plain", "utf-8", new ByteArrayInputStream(new byte[0]));
        response.setStatusCodeAndReasonPhrase(404, "Not Found");
        return response;
    }

    private static String mimeOf(String path) {
        int dot = path.lastIndexOf('.');
        String ext = dot < 0 ? "" : path.substring(dot + 1).toLowerCase(Locale.ROOT);
        String mime = MIME.get(ext);
        return mime != null ? mime : "application/octet-stream";
    }

    /** Cầu nối nhỏ để web báo màu nền hiện tại cho app. */
    private final class Bridge {

        @JavascriptInterface
        public void barColor(String css) {
            final int color;
            try {
                color = Color.parseColor(css.trim());
            } catch (Exception e) {
                return;
            }
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    applyBarColor(color);
                }
            });
        }
    }

    @SuppressWarnings("deprecation")
    private void applyBarColor(int color) {
        Window window = getWindow();
        window.setStatusBarColor(color);
        window.setNavigationBarColor(color);
        web.setBackgroundColor(color);

        // Nền sáng thì dùng biểu tượng tối trên thanh trạng thái, và ngược lại.
        boolean light = Color.luminance(color) > 0.5f;
        View decor = window.getDecorView();
        int flags = decor.getSystemUiVisibility();
        int mask = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            mask |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
        }
        decor.setSystemUiVisibility(light ? (flags | mask) : (flags & ~mask));
    }
}
