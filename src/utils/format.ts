export function formatQuestion(content: string) {
  return content.replace(/\\n/gu, "\n").replace(/\\\\/gu, "\\");
}
