import { create } from "zustand";

export const initialMarkdown = `# Tauri Markdown Editor

Write Markdown on the left and see the preview update live on the right.

## What this demonstrates

- **GitHub-flavored Markdown**
- Vim key bindings in CodeMirror
- Inline links such as [Tauri](https://tauri.app/)
- Code blocks with syntax-friendly formatting
- Mermaid diagrams rendered from fenced code blocks

## Example code

\`\`\`ts
type EditorMode = "insert" | "normal";

const mode: EditorMode = "insert";
console.log(\`Current mode: \${mode}\`);
\`\`\`

## Mermaid

\`\`\`mermaid
graph TD
  A[Write Markdown] --> B[Render Preview]
  B --> C[Mermaid Diagram]
  C --> D[Desktop App]
\`\`\`

## Task list

- [x] Edit Markdown
- [x] Preview safely
- [x] Render diagrams
- [ ] Save files
`;

type EditorState = {
  markdown: string;
  vimEnabled: boolean;
  setMarkdown: (markdown: string) => void;
  resetMarkdown: () => void;
  toggleVim: () => void;
};

export const useEditorStore = create<EditorState>((set) => ({
  markdown: initialMarkdown,
  vimEnabled: true,
  setMarkdown: (markdown) => set({ markdown }),
  resetMarkdown: () => set({ markdown: initialMarkdown }),
  toggleVim: () => set((state) => ({ vimEnabled: !state.vimEnabled })),
}));
