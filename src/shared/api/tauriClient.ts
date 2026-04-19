import { invoke } from "@tauri-apps/api/core";

export type SampleDocumentSummary = {
  title: string;
  word_count: number;
  has_mermaid: boolean;
};

export function getSampleDocumentSummary() {
  return invoke<SampleDocumentSummary>("get_sample_document_summary");
}
