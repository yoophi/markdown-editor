#[derive(Clone, Debug, PartialEq, Eq)]
pub struct Document {
    content: String,
}

impl Document {
    pub fn new(content: impl Into<String>) -> Self {
        Self {
            content: content.into(),
        }
    }

    pub fn content(&self) -> &str {
        &self.content
    }

    pub fn title(&self) -> String {
        self.content
            .lines()
            .find_map(|line| line.strip_prefix("# ").map(str::trim))
            .filter(|title| !title.is_empty())
            .unwrap_or("Untitled")
            .to_string()
    }

    pub fn word_count(&self) -> usize {
        self.content.split_whitespace().count()
    }

    pub fn has_mermaid_diagram(&self) -> bool {
        self.content
            .lines()
            .any(|line| line.trim().eq_ignore_ascii_case("```mermaid"))
    }
}
