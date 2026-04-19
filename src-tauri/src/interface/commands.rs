use serde::Serialize;
use tauri::State;

use crate::application::use_cases::DocumentSummary;
use crate::AppState;

#[derive(Serialize)]
pub struct DocumentSummaryResponse {
    title: String,
    word_count: usize,
    has_mermaid: bool,
}

impl From<DocumentSummary> for DocumentSummaryResponse {
    fn from(summary: DocumentSummary) -> Self {
        Self {
            title: summary.title,
            word_count: summary.word_count,
            has_mermaid: summary.has_mermaid,
        }
    }
}

#[tauri::command]
pub fn get_sample_document_summary(state: State<'_, AppState>) -> DocumentSummaryResponse {
    state.document_service.sample_summary().into()
}
