use crate::domain::document::Document;

pub trait DocumentRepository: Send + Sync {
    fn load_sample(&self) -> Document;
}
