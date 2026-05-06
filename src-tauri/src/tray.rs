use tauri::{
    AppHandle, Manager,
    menu::{MenuBuilder, MenuItemBuilder},
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
    Runtime,
};

/// Create and configure the system tray icon with context menu.
/// Returns the TrayIcon handle — must be kept alive by the caller.
pub fn create_tray<R: Runtime>(app: &AppHandle<R>) -> tauri::Result<tauri::tray::TrayIcon<R>> {
    let icon_bytes = include_bytes!("../icons/tray-icon.png");

    let show = MenuItemBuilder::with_id("show", "显示窗口").build(app)?;
    let start = MenuItemBuilder::with_id("start", "开始计时").build(app)?;
    let pause = MenuItemBuilder::with_id("pause", "暂停计时").build(app)?;
    let reset = MenuItemBuilder::with_id("reset", "重置").build(app)?;
    let quit = MenuItemBuilder::with_id("quit", "退出").build(app)?;

    let menu = MenuBuilder::new(app)
        .item(&show)
        .separator()
        .item(&start)
        .item(&pause)
        .item(&reset)
        .separator()
        .item(&quit)
        .build()?;

    let icon = tauri::image::Image::from_bytes(icon_bytes)?;

    TrayIconBuilder::new()
        .icon(icon)
        .menu(&menu)
        .tooltip("番茄钟")
        .on_menu_event(move |app, event| match event.id().as_ref() {
            "show" => {
                if let Some(w) = app.get_webview_window("main") {
                    let _ = w.show();
                    let _ = w.set_focus();
                }
            }
            "start" => {
                if let Some(w) = app.get_webview_window("main") {
                    let _ = w.show();
                    let _ = w.set_focus();
                    let _ = w.eval("window.__pomodoro_start && window.__pomodoro_start()");
                }
            }
            "pause" => {
                if let Some(w) = app.get_webview_window("main") {
                    let _ = w.eval("window.__pomodoro_pause && window.__pomodoro_pause()");
                }
            }
            "reset" => {
                if let Some(w) = app.get_webview_window("main") {
                    let _ = w.eval("window.__pomodoro_reset && window.__pomodoro_reset()");
                }
            }
            "quit" => {
                app.exit(0);
            }
            _ => {}
        })
        .on_tray_icon_event(|tray, event| {
            if let TrayIconEvent::Click {
                button: MouseButton::Left,
                button_state: MouseButtonState::Up,
                ..
            } = event
            {
                if let Some(w) = tray.app_handle().get_webview_window("main") {
                    let _ = w.show();
                    let _ = w.set_focus();
                }
            }
        })
        .build(app)
}
