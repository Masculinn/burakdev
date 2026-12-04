import { getBlogPostMotion } from "@/constants/blog-post-motion.config";
import { getHighlighter } from "@/lib/shiki";
import type { ThemedToken } from "@shikijs/core";
import { MotionChain } from "motion-provider";
import { type CSSProperties, use } from "react";

interface Props {
  shouldAnimate: boolean;
  code: string;
}

const INITIAL_FONT_OPTIONS = {
  italic: 1,
  bold: 2,
  underline: 4,
} as const;

function getTokenStyle(
  { color, fontStyle }: Pick<ThemedToken, "color" | "fontStyle">,
  fontOptions: typeof INITIAL_FONT_OPTIONS = INITIAL_FONT_OPTIONS,
): CSSProperties {
  const style: CSSProperties = {};

  if (color) style.color = color;

  if (fontStyle !== undefined && fontStyle > 0) {
    if ((fontStyle & fontOptions.italic) !== 0) style.fontStyle = "italic";
    if ((fontStyle & fontOptions.bold) !== 0) style.fontWeight = 700;
    if ((fontStyle & fontOptions.underline) !== 0)
      style.textDecoration = "underline";
  }

  return style;
}

const highlighterPromise = getHighlighter();

function HighlightCodeSnippet({ shouldAnimate, code }: Props) {
  const highlighter = use(highlighterPromise);
  if (!highlighter) return null;

  const { tokens } = highlighter.codeToTokens(code, {
    lang: "tsx",
    theme: "syntax-theme",
  });

  const lineIndexWidth = `${String(tokens.length).length}ch`;

  if (shouldAnimate) {
    return (
      <MotionChain {...getBlogPostMotion("codeSnippet")}>
        {tokens.map((line, lineIndex) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static data
          <div key={lineIndex} className="flex">
            <span
              className="mr-6 dark:text-muted text-muted-foreground font-secondary"
              style={{ width: lineIndexWidth }}
              aria-hidden="true"
            >
              {lineIndex + 1}
            </span>
            {line.map((token) => (
              <span key={token.offset} style={getTokenStyle(token)}>
                {token.content}
              </span>
            ))}
          </div>
        ))}
      </MotionChain>
    );
  }

  return tokens.map((line, lineIndex) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: static data
    <div key={lineIndex} className="flex">
      <span
        className="mr-6 dark:text-muted text-muted-foreground font-secondary"
        style={{ width: lineIndexWidth }}
        aria-hidden="true"
      >
        {lineIndex + 1}
      </span>
      {line.map((token) => (
        <span key={token.offset} style={getTokenStyle(token)}>
          {token.content}
        </span>
      ))}
    </div>
  ));
}

export default HighlightCodeSnippet;
