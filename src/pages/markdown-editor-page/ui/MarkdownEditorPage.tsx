import { ResetDocumentButton } from "../../../features/reset-document";
import { VimModeToggle } from "../../../features/vim-mode-toggle";
import { EditorPane } from "../../../widgets/editor-pane";
import { PreviewPane } from "../../../widgets/preview-pane";

export function MarkdownEditorPage() {
  return (
    <main className="flex h-screen min-h-[520px] flex-col overflow-hidden bg-slate-950 text-slate-100">
      <header className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-slate-800 bg-slate-950 px-4">
        <div className="min-w-0">
          <h1 className="truncate text-sm font-semibold tracking-wide text-slate-100">
            Markdown Editor
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <ResetDocumentButton />
          <VimModeToggle />
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-x-auto">
        <section className="grid h-full min-w-[640px] grid-cols-[minmax(320px,1fr)_minmax(320px,1fr)]">
          <EditorPane />
          <PreviewPane />
        </section>
      </div>
    </main>
  );
}
