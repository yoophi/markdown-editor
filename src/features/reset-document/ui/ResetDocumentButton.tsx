import { useEditorStore } from "../../../entities/document";
import { Button } from "../../../shared/ui";

export function ResetDocumentButton() {
  const resetMarkdown = useEditorStore((state) => state.resetMarkdown);

  return (
    <Button variant="ghost" size="sm" onClick={resetMarkdown}>
      Reset sample
    </Button>
  );
}
