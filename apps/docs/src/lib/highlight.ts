import { createHighlighter } from "shiki";

function createCodeHighlighter() {
  return createHighlighter({ themes: ["github-dark-default"], langs: ["tsx"] });
}
let highlighter: ReturnType<typeof createCodeHighlighter> | undefined;

export async function highlight(code: string) {
  highlighter ??= createCodeHighlighter();
  const { tokens } = (await highlighter).codeToTokens(code, {
    lang: "tsx",
    theme: "github-dark-default",
  });
  return tokens.map((line) =>
    line.map(({ offset, color, content }) => ({ offset, color, content })),
  );
}
