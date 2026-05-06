use tauri::{AppHandle, Manager};

/// Send a desktop notification
#[tauri::command]
pub fn send_notification(app: AppHandle, title: String, body: String) {
    use tauri_plugin_notification::NotificationExt;
    let _ = app
        .notification()
        .builder()
        .title(&title)
        .body(&body)
        .show();
}

/// Toggle always-on-top for the main window
#[tauri::command]
pub fn set_always_on_top(app: AppHandle, on_top: bool) {
    if let Some(w) = app.get_webview_window("main") {
        let _ = w.set_always_on_top(on_top);
    }
}

/// Resize the main window (used for mini mode toggle)
#[tauri::command]
pub fn set_window_size(app: AppHandle, width: f64, height: f64) {
    if let Some(w) = app.get_webview_window("main") {
        let _ = w.set_size(tauri::LogicalSize::new(width, height));
    }
}
