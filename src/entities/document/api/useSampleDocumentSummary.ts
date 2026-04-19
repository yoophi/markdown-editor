import { useQuery } from "@tanstack/react-query";
import { getSampleDocumentSummary } from "../../../shared/api/tauriClient";

export function useSampleDocumentSummary() {
  return useQuery({
    queryKey: ["document", "sample-summary"],
    queryFn: getSampleDocumentSummary,
    enabled: false,
  });
}
