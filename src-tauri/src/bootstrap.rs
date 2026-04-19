use std::sync::Arc;

use crate::adapters::driven::sample_document_repository::SampleDocumentRepository;
use crate::application::use_cases::document_service::DocumentService;

pub struct AppState {
    document_service: DocumentService,
}

impl AppState {
    pub fn new(document_service: DocumentService) -> Self {
        Self { document_service }
    }

    pub fn document_service(&self) -> &DocumentService {
        &self.document_service
    }
}

fn build_app_state() -> AppState {
    let document_repository = Arc::new(SampleDocumentRepository);
    let document_service = DocumentService::new(document_repository);

    AppState::new(document_service)
}

pub fn run() {
    tauri::Builder::default()
        .manage(build_app_state())
        .invoke_handler(tauri::generate_handler![
            crate::adapters::driving::tauri::commands::get_sample_document_summary
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
