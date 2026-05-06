mod commands;
mod tray;

use tauri::Manager;
use tray::create_tray;

pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .plugin(tauri_plugin_store::Builder::new().build())
        .plugin(tauri_plugin_shell::init())
        .setup(|app| {
            let handle = app.handle().clone();

            // Build system tray — store handle to keep tray alive
            let _tray = create_tray(&handle)?;

            // Prevent app from closing when window is hidden — keep running in tray
            let window = handle.get_webview_window("main").unwrap();
            let win_clone = window.clone();
            window.on_window_event(move |event| {
                if let tauri::WindowEvent::CloseRequested { api, .. } = event {
                    api.prevent_close();
                    let _ = win_clone.hide();
                }
            });

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            commands::send_notification,
            commands::set_always_on_top,
            commands::set_window_size,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
