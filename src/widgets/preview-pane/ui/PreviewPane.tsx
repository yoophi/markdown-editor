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
    <section className="flex min-h-0 min-w-0 flex-col bg-card text-card-foreground">
      <div className="flex h-10 shrink-0 items-center border-b bg-muted/50 px-4">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Preview
        </h2>
      </div>

      <ScrollArea className="min-h-[320px] flex-1 px-5 py-6 sm:px-7">
        <article className="prose prose-invert max-w-none prose-pre:border prose-pre:border-border prose-pre:bg-muted prose-pre:text-foreground prose-code:before:content-none prose-code:after:content-none">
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
