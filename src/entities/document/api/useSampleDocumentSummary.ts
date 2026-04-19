import { useQuery } from "@tanstack/react-query";
import { invokeTauriCommand } from "@shared/api";

export type SampleDocumentSummary = {
  title: string;
  wordCount: number;
  hasMermaid: boolean;
};

function getSampleDocumentSummary() {
  return invokeTauriCommand<SampleDocumentSummary>(
    "get_sample_document_summary",
  );
}

export function useSampleDocumentSummary() {
  return useQuery({
    queryKey: ["document", "sample-summary"],
    queryFn: getSampleDocumentSummary,
    enabled: false,
  });
}
