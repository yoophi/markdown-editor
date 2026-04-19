import { useEditorStore } from "../../../entities/document";
import { Switch } from "../../../shared/ui";

export function VimModeToggle() {
  const vimEnabled = useEditorStore((state) => state.vimEnabled);
  const toggleVim = useEditorStore((state) => state.toggleVim);

  return (
    <Switch
      checked={vimEnabled}
      onChange={toggleVim}
      label="Vim mode"
      aria-label="Toggle Vim key bindings"
    />
  );
}
