pub mod application;
pub mod domain;
pub mod infrastructure;
pub mod interface;

use application::use_cases::DocumentService;
use infrastructure::sample_document_repository::SampleDocumentRepository;
use interface::commands::get_sample_document_summary;

pub struct AppState {
    document_service: DocumentService<SampleDocumentRepository>,
}

impl AppState {
    fn new() -> Self {
        Self {
            document_service: DocumentService::new(SampleDocumentRepository),
        }
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .manage(AppState::new())
        .invoke_handler(tauri::generate_handler![get_sample_document_summary])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
