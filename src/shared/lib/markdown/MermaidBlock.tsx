import { useEffect, useId, useRef, useState } from "react";

let mermaidPromise: Promise<typeof import("mermaid").default> | null = null;

function loadMermaid() {
  mermaidPromise ??= import("mermaid").then(({ default: mermaid }) => {
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      theme: "dark",
    });

    return mermaid;
  });

  return mermaidPromise;
}

const blockedSvgElements = new Set([
  "script",
  "foreignobject",
  "iframe",
  "object",
  "embed",
]);

const safeHrefProtocols = new Set(["http:", "https:", "mailto:"]);

function isUnsafeSvgHref(value: string) {
  const trimmedValue = value.trim();

  if (trimmedValue.startsWith("#")) {
    return false;
  }

  try {
    const parsedUrl = new URL(trimmedValue);
    return !safeHrefProtocols.has(parsedUrl.protocol);
  } catch {
    return true;
  }
}

function sanitizeMermaidSvg(svg: string) {
  const document = new DOMParser().parseFromString(svg, "image/svg+xml");
  const parserError = document.querySelector("parsererror");

  if (parserError) {
    throw new Error("Unable to parse Mermaid SVG output.");
  }

  document.querySelectorAll("*").forEach((element) => {
    if (blockedSvgElements.has(element.tagName.toLowerCase())) {
      element.remove();
      return;
    }

    Array.from(element.attributes).forEach((attribute) => {
      const name = attribute.name.toLowerCase();
      const value = attribute.value.trim();

      if (
        name.startsWith("on") ||
        ((name === "href" || name === "xlink:href") && isUnsafeSvgHref(value))
      ) {
        element.removeAttribute(attribute.name);
      }
    });
  });

  return new XMLSerializer().serializeToString(document.documentElement);
}

type MermaidBlockProps = {
  chart: string;
};

export function MermaidBlock({ chart }: MermaidBlockProps) {
  const reactId = useId();
  const diagramId = `mermaid-${reactId.replace(/:/g, "")}`;
  const renderCount = useRef(0);
  const [svg, setSvg] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isRendering, setIsRendering] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const renderId = `${diagramId}-${renderCount.current++}`;

    async function renderDiagram() {
      if (!chart.trim()) {
        setSvg("");
        setError("Mermaid block is empty.");
        setIsRendering(false);
        return;
      }

      setIsRendering(true);
      setError(null);

      try {
        const mermaid = await loadMermaid();
        const { svg: renderedSvg } = await mermaid.render(renderId, chart);
        const safeSvg = sanitizeMermaidSvg(renderedSvg);

        if (!cancelled) {
          setSvg(safeSvg);
          setError(null);
          setIsRendering(false);
        }
      } catch (renderError) {
        if (!cancelled) {
          setSvg("");
          setError(
            renderError instanceof Error
              ? renderError.message
              : "Unable to render Mermaid diagram.",
          );
          setIsRendering(false);
        }
      }
    }

    renderDiagram();

    return () => {
      cancelled = true;
    };
  }, [chart, diagramId]);

  if (error) {
    return (
      <div
        className="not-prose my-5 rounded-md border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive-foreground"
        role="alert"
      >
        <div className="font-semibold">Mermaid render error</div>
        <pre className="mt-2 overflow-auto whitespace-pre-wrap font-mono text-xs">
          {error}
        </pre>
      </div>
    );
  }

  if (isRendering) {
    return (
      <div
        className="not-prose my-5 rounded-md border bg-muted/50 p-4 text-sm text-muted-foreground"
        aria-live="polite"
      >
        Rendering Mermaid diagram...
      </div>
    );
  }

  return (
    <div
      className="mermaid not-prose my-5 overflow-x-auto rounded-md border bg-background p-4"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
