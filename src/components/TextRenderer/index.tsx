import "./style.css";
import "katex/dist/katex.min.css";

import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import { useSettings } from "@hooks/useSettings";
import { formatQuestion } from "@/utils/format";

interface TextRendererProps {
  /** Text in the form of markdown. */
  content: string;
}

/** Renders Question using `ReactMarkdown` */
export default function TextRenderer({ content }: TextRendererProps) {
  const appSettings = useSettings();
  const formattedContent = formatQuestion(content);

  return (
    <div
      className="rendered-content"
      style={
        { "--text-size": `${appSettings.textSize}px` } as React.CSSProperties
      }
    >
      <ReactMarkdown
        remarkPlugins={[remarkMath, remarkGfm]}
        rehypePlugins={[rehypeKatex]}
      >
        {formattedContent}
      </ReactMarkdown>
    </div>
  );
}
