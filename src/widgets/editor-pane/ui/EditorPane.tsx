import { markdown as markdownLanguage } from "@codemirror/lang-markdown";
import { EditorView } from "@codemirror/view";
import { vim } from "@replit/codemirror-vim";
import CodeMirror from "@uiw/react-codemirror";
import { useMemo } from "react";
import { useEditorStore } from "../../../entities/document";

const editorTheme = EditorView.theme({
  "&": {
    height: "100%",
    backgroundColor: "#0f172a",
    color: "#e2e8f0",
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
    backgroundColor: "#0f172a",
    borderRight: "1px solid #1e293b",
    color: "#64748b",
  },
  ".cm-activeLine": {
    backgroundColor: "#172033",
  },
  ".cm-activeLineGutter": {
    backgroundColor: "#172033",
  },
  ".cm-selectionBackground": {
    backgroundColor: "#155e75 !important",
  },
  ".cm-cursor": {
    borderLeftColor: "#67e8f9",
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
    <section className="flex min-h-0 min-w-0 flex-col border-r border-slate-800">
      <div className="flex h-10 shrink-0 items-center justify-between border-b border-slate-800 bg-slate-900 px-4">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-300">
          Editor
        </h2>
        <span className="rounded border border-slate-700 px-2 py-0.5 font-mono text-[11px] text-slate-400">
          {vimEnabled ? "VIM ON" : "VIM OFF"}
        </span>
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
