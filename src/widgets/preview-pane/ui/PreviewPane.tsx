import { isValidElement } from "react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import { useEditorStore } from "../../../entities/document";
import { MermaidBlock } from "../../../shared/lib/markdown";
import { ScrollArea } from "../../../shared/ui";

type CodeProps = {
  inline?: boolean;
  className?: string;
  children?: ReactNode;
};

type PreProps = {
  children?: ReactNode;
};

function PreviewLink({
  href,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const isExternal = href ? /^https?:\/\//i.test(href) : false;

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      {...props}
    >
      {children}
    </a>
  );
}

const markdownSanitizeSchema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    code: [
      ...(defaultSchema.attributes?.code ?? []),
      ["className", /^language-[\w-]+$/],
    ],
  },
};

export function PreviewPane() {
  const markdown = useEditorStore((state) => state.markdown);

  return (
    <section className="flex min-h-0 min-w-0 flex-col bg-slate-50 text-slate-950">
      <div className="flex h-10 shrink-0 items-center border-b border-slate-200 bg-white px-4">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Preview
        </h2>
      </div>

      <ScrollArea className="min-h-[320px] flex-1 px-5 py-6 sm:px-7">
        <article className="prose prose-slate max-w-none prose-pre:border prose-pre:border-slate-200 prose-pre:bg-slate-900 prose-pre:text-slate-100 prose-code:before:content-none prose-code:after:content-none">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[[rehypeSanitize, markdownSanitizeSchema]]}
            components={{
              a: PreviewLink,
              pre({ children, ...props }: PreProps) {
                if (
                  isValidElement<CodeProps>(children) &&
                  typeof children.props.className === "string" &&
                  /\blanguage-mermaid\b/.test(children.props.className)
                ) {
                  const code = String(children.props.children ?? "").replace(
                    /\n$/,
                    "",
                  );

                  return <MermaidBlock chart={code} />;
                }

                return <pre {...props}>{children}</pre>;
              },
              code({ className, children, ...props }: CodeProps) {
                return (
                  <code className={className} {...props}>
                    {children}
                  </code>
                );
              },
            }}
          >
            {markdown}
          </ReactMarkdown>
        </article>
      </ScrollArea>
    </section>
  );
}
