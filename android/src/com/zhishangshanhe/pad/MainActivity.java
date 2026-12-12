package com.zhishangshanhe.pad;

import android.app.Activity;
import android.content.res.AssetManager;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.BufferedInputStream;
import java.io.BufferedReader;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class MainActivity extends Activity {
    private WebView webView;
    private LocalAssetServer server;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#241c15"));
        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);

        webView.setWebViewClient(new WebViewClient());
        webView.setWebChromeClient(new WebChromeClient());
        setContentView(webView);
        hideSystemUI();

        try {
            server = new LocalAssetServer(getAssets(), "web");
            int port = server.start();
            webView.loadUrl("http://127.0.0.1:" + port + "/index.html");
        } catch (IOException e) {
            webView.loadData("<html><body style='background:#241c15;color:#fff;padding:32px'>启动失败：" + e.getMessage() + "</body></html>", "text/html", "utf-8");
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemUI();
    }

    private void hideSystemUI() {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                getWindow().setDecorFitsSystemWindows(false);
                WindowInsetsController ctrl = getWindow().getInsetsController();
                if (ctrl != null) {
                    ctrl.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                    ctrl.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                }
            } else {
                View decor = getWindow().getDecorView();
                if (decor != null) {
                    decor.setSystemUiVisibility(
                        View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                        | View.SYSTEM_UI_FLAG_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                    );
                }
            }
        } catch (Throwable ignored) {}
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        if (server != null) server.stop();
        if (webView != null) webView.destroy();
        super.onDestroy();
    }

    private static class LocalAssetServer {
        private final AssetManager assets;
        private final String baseDir;
        private ServerSocket serverSocket;
        private final ExecutorService pool = Executors.newCachedThreadPool();
        private volatile boolean running = false;

        LocalAssetServer(AssetManager assets, String baseDir) {
            this.assets = assets;
            this.baseDir = baseDir;
        }

        int start() throws IOException {
            serverSocket = new ServerSocket(0, 50, InetAddress.getByName("127.0.0.1"));
            running = true;
            pool.execute(() -> {
                while (running) {
                    try {
                        Socket client = serverSocket.accept();
                        pool.execute(() -> handle(client));
                    } catch (IOException ignored) {
                        if (!running) break;
                    }
                }
            });
            return serverSocket.getLocalPort();
        }

        void stop() {
            running = false;
            try { if (serverSocket != null) serverSocket.close(); } catch (IOException ignored) {}
            pool.shutdownNow();
        }

        private void handle(Socket socket) {
            try (Socket s = socket;
                 BufferedReader in = new BufferedReader(new InputStreamReader(s.getInputStream(), StandardCharsets.UTF_8));
                 OutputStream out = s.getOutputStream()) {
                String reqLine = in.readLine();
                if (reqLine == null || reqLine.isEmpty()) return;
                String[] parts = reqLine.split(" ");
                if (parts.length < 2) return;
                String rawPath = parts[1];
                int q = rawPath.indexOf('?');
                if (q >= 0) rawPath = rawPath.substring(0, q);
                String path = URLDecoder.decode(rawPath, "UTF-8");
                if (path.equals("/") || path.isEmpty()) path = "/index.html";
                while (path.startsWith("/")) path = path.substring(1);
                if (path.contains("..")) { write404(out); return; }

                String rangeHeader = null;
                String line;
                while ((line = in.readLine()) != null && !line.isEmpty()) {
                    if (line.regionMatches(true, 0, "Range:", 0, 6)) {
                        rangeHeader = line.substring(6).trim();
                    }
                }

                String assetPath = baseDir + "/" + path;
                byte[] data = readAssetBytes(assetPath);
                if (data == null) { write404(out); return; }

                String mime = guessMime(path);
                if (rangeHeader != null && rangeHeader.startsWith("bytes=")) {
                    String spec = rangeHeader.substring(6).trim();
                    int dash = spec.indexOf('-');
                    long start = 0;
                    long end = data.length - 1;
                    try {
                        if (dash > 0) start = Long.parseLong(spec.substring(0, dash).trim());
                        if (dash >= 0 && dash + 1 < spec.length()) {
                            String eStr = spec.substring(dash + 1).trim();
                            if (!eStr.isEmpty()) end = Long.parseLong(eStr);
                        }
                    } catch (NumberFormatException ignored) {}
                    if (start < 0) start = 0;
                    if (end >= data.length) end = data.length - 1;
                    if (start > end) { write404(out); return; }
                    int len = (int) (end - start + 1);
                    String header = "HTTP/1.1 206 Partial Content\r\n"
                        + "Content-Type: " + mime + "\r\n"
                        + "Accept-Ranges: bytes\r\n"
                        + "Content-Range: bytes " + start + "-" + end + "/" + data.length + "\r\n"
                        + "Content-Length: " + len + "\r\n"
                        + "Connection: close\r\n\r\n";
                    out.write(header.getBytes(StandardCharsets.US_ASCII));
                    out.write(data, (int) start, len);
                } else {
                    String header = "HTTP/1.1 200 OK\r\n"
                        + "Content-Type: " + mime + "\r\n"
                        + "Accept-Ranges: bytes\r\n"
                        + "Content-Length: " + data.length + "\r\n"
                        + "Connection: close\r\n\r\n";
                    out.write(header.getBytes(StandardCharsets.US_ASCII));
                    out.write(data);
                }
                out.flush();
            } catch (IOException ignored) {}
        }

        private byte[] readAssetBytes(String assetPath) {
            try (InputStream is = new BufferedInputStream(assets.open(assetPath));
                 ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                byte[] buf = new byte[16384];
                int n;
                while ((n = is.read(buf)) != -1) bos.write(buf, 0, n);
                return bos.toByteArray();
            } catch (IOException e) {
                return null;
            }
        }

        private void write404(OutputStream out) throws IOException {
            out.write("HTTP/1.1 404 Not Found\r\nContent-Length: 0\r\nConnection: close\r\n\r\n".getBytes(StandardCharsets.US_ASCII));
            out.flush();
        }

        private String guessMime(String p) {
            String low = p.toLowerCase();
            if (low.endsWith(".html") || low.endsWith(".htm")) return "text/html; charset=utf-8";
            if (low.endsWith(".js") || low.endsWith(".mjs")) return "application/javascript; charset=utf-8";
            if (low.endsWith(".css")) return "text/css; charset=utf-8";
            if (low.endsWith(".json")) return "application/json; charset=utf-8";
            if (low.endsWith(".webp")) return "image/webp";
            if (low.endsWith(".png")) return "image/png";
            if (low.endsWith(".jpg") || low.endsWith(".jpeg")) return "image/jpeg";
            if (low.endsWith(".svg")) return "image/svg+xml";
            if (low.endsWith(".mp3")) return "audio/mpeg";
            if (low.endsWith(".woff2")) return "font/woff2";
            return "application/octet-stream";
        }
    }
}
