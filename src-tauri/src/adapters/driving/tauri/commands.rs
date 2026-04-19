use tauri::State;

use crate::adapters::driving::tauri::dto::DocumentSummaryResponse;
use crate::bootstrap::AppState;

#[tauri::command]
pub fn get_sample_document_summary(state: State<'_, AppState>) -> DocumentSummaryResponse {
    state.document_service().sample_summary().into()
}
