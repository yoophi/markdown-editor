import { markdown as markdownLanguage } from "@codemirror/lang-markdown";
import { EditorView } from "@codemirror/view";
import { vim } from "@replit/codemirror-vim";
import CodeMirror from "@uiw/react-codemirror";
import { useMemo } from "react";
import { useEditorStore } from "../../../entities/document";
import { Badge } from "../../../shared/ui";

const editorTheme = EditorView.theme({
  "&": {
    height: "100%",
    backgroundColor: "hsl(var(--background))",
    color: "hsl(var(--foreground))",
    fontSize: "14px",
  },
  ".cm-scroller": {
    fontFamily: "JetBrains Mono, SFMono-Regular, Consolas, monospace",
    lineHeight: "1.6",
  },
  ".cm-content": {
    padding: "18px 0",
  },
  ".cm-gutters": {
    backgroundColor: "hsl(var(--background))",
    borderRight: "1px solid hsl(var(--border))",
    color: "hsl(var(--muted-foreground))",
  },
  ".cm-activeLine": {
    backgroundColor: "hsl(var(--muted) / 0.5)",
  },
  ".cm-activeLineGutter": {
    backgroundColor: "hsl(var(--muted) / 0.5)",
  },
  ".cm-selectionBackground": {
    backgroundColor: "hsl(var(--primary) / 0.2) !important",
  },
  ".cm-cursor": {
    borderLeftColor: "hsl(var(--primary))",
  },
});

export function EditorPane() {
  const markdown = useEditorStore((state) => state.markdown);
  const setMarkdown = useEditorStore((state) => state.setMarkdown);
  const vimEnabled = useEditorStore((state) => state.vimEnabled);

  const extensions = useMemo(
    () => [
      ...(vimEnabled ? [vim({ status: true })] : []),
      markdownLanguage(),
      EditorView.lineWrapping,
      editorTheme,
    ],
    [vimEnabled],
  );

  return (
    <section className="flex min-h-0 min-w-0 flex-col border-r">
      <div className="flex h-10 shrink-0 items-center justify-between border-b bg-muted/50 px-4">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Editor
        </h2>
        <Badge
          variant="outline"
          className="font-mono text-[11px] text-muted-foreground"
        >
          {vimEnabled ? "VIM ON" : "VIM OFF"}
        </Badge>
      </div>
      <div className="min-h-[320px] flex-1 overflow-hidden">
        <CodeMirror
          value={markdown}
          height="100%"
          basicSetup={{
            foldGutter: true,
            highlightActiveLine: true,
            highlightActiveLineGutter: true,
          }}
          extensions={extensions}
          onChange={setMarkdown}
          aria-label="Markdown editor"
        />
      </div>
    </section>
  );
}
