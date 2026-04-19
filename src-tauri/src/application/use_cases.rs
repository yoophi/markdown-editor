use crate::application::ports::DocumentRepository;

#[derive(Clone, Debug, PartialEq, Eq)]
pub struct DocumentSummary {
    pub title: String,
    pub word_count: usize,
    pub has_mermaid: bool,
}

pub struct DocumentService<R>
where
    R: DocumentRepository,
{
    repository: R,
}

impl<R> DocumentService<R>
where
    R: DocumentRepository,
{
    pub fn new(repository: R) -> Self {
        Self { repository }
    }

    pub fn sample_summary(&self) -> DocumentSummary {
        let document = self.repository.load_sample();

        DocumentSummary {
            title: document.title(),
            word_count: document.word_count(),
            has_mermaid: document.has_mermaid_diagram(),
        }
    }
}
