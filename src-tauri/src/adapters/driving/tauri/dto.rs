use serde::Serialize;

use crate::application::use_cases::DocumentSummary;

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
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
