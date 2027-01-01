import { isValidElement, type ComponentPropsWithoutRef } from "react";
import { ExpressiveCode } from "expressive-code";
import heex from "@shikijs/langs/elixir-heex";
import { toHtml } from "hast-util-to-html";
import CopyCode from "./CopyCode";

const engine = new ExpressiveCode({
  frames: false,
  // Shiki’s Markdown grammar references HEEx as a nested language.
  shiki: { langs: [heex] },
  useDarkModeMediaQuery: false,
  themeCssSelector: theme => theme.type === "dark" ? '[data-theme="dark"]' : ':root:not([data-theme="dark"])',
  styleOverrides: {
    borderWidth: "0px", borderRadius: "0px", codeFontSize: "0.875rem",
    codeLineHeight: "1.75", codePaddingBlock: "1.125rem",
  },
});
const css = Promise.all([engine.getBaseStyles(), engine.getThemeStyles()]);

export default async function CodeBlock({ children, ...props }: ComponentPropsWithoutRef<"pre">) {
  if (!isValidElement<ComponentPropsWithoutRef<"code">>(children) || typeof children.props.children !== "string") {
    return <pre {...props}>{children}</pre>;
  }

  const source = children.props.children.replace(/\n$/, "");
  const language = children.props.className?.match(/language-([\w+-]+)/)?.[1] ?? "text";
  const { renderedGroupAst, styles } = await engine.render({ code: source, language });
  const pre = renderedGroupAst.children.find(node => node.type === "element" && node.tagName === "pre");
  if (pre?.type === "element") pre.properties.tabIndex = 0;

  return (
    <div className="not-prose my-7 overflow-hidden rounded-sm border border-ink/20">
      <style href="devlog-code" precedence="article">{(await css).join("")}</style>
      {styles.size > 0 && <style>{[...styles].join("")}</style>}
      <div className="flex items-center justify-between gap-3 border-b border-ink/15 bg-mist/50 px-4 text-xs">
        <span className="font-mono font-semibold uppercase tracking-widest text-track">{language}</span>
        <CopyCode source={source} />
      </div>
      {/* Only serialize the highlighter's escaped syntax tree, never raw MDX. */}
      <div dangerouslySetInnerHTML={{ __html: toHtml(renderedGroupAst) }} />
    </div>
  );
}
