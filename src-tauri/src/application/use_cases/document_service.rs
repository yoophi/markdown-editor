use std::sync::Arc;

use crate::application::ports::document_repository::DocumentRepository;
use crate::application::use_cases::DocumentSummary;

#[derive(Clone)]
pub struct DocumentService {
    repository: Arc<dyn DocumentRepository>,
}

impl DocumentService {
    pub fn new(repository: Arc<dyn DocumentRepository>) -> Self {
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

#[cfg(test)]
mod tests {
    use super::*;
    use crate::domain::document::Document;

    #[derive(Default)]
    struct InMemoryDocumentRepository;

    impl DocumentRepository for InMemoryDocumentRepository {
        fn load_sample(&self) -> Document {
            Document::new(
                r#"# Sample

hello world

```mermaid
graph TD
```
"#,
            )
        }
    }

    #[test]
    fn creates_a_summary_from_the_document_port() {
        let service = DocumentService::new(Arc::new(InMemoryDocumentRepository));

        assert_eq!(
            service.sample_summary(),
            DocumentSummary {
                title: "Sample".to_string(),
                word_count: 8,
                has_mermaid: true,
            },
        );
    }
}
