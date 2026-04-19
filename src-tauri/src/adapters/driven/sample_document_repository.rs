use crate::application::ports::document_repository::DocumentRepository;
use crate::domain::document::Document;

#[derive(Clone, Copy, Debug, Default)]
pub struct SampleDocumentRepository;

impl DocumentRepository for SampleDocumentRepository {
    fn load_sample(&self) -> Document {
        Document::new(
            r#"# Tauri Markdown Editor

Write Markdown on the left and see the preview update live on the right.

```mermaid
graph TD
  A[Write Markdown] --> B[Render Preview]
  B --> C[Mermaid Diagram]
```
"#,
        )
    }
}
