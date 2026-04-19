pub mod document_service;

#[derive(Clone, Debug, PartialEq, Eq)]
pub struct DocumentSummary {
    pub title: String,
    pub word_count: usize,
    pub has_mermaid: bool,
}
