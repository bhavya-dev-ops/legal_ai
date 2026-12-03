import React from "react";
import { PiCopyBold, PiCheckBold } from "react-icons/pi";

interface FormattedMessageProps {
  content: string;
}

export const FormattedMessage: React.FC<FormattedMessageProps> = ({ content }) => {
  const [copiedIndex, setCopiedIndex] = React.useState<number | null>(null);

  const handleCopyCode = (codeText: string, index: number) => {
    navigator.clipboard.writeText(codeText);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  // Process text into formatted blocks
  const renderFormattedBlocks = (text: string) => {
    if (!text) return null;

    // 1. Split text into code blocks vs regular content
    const codeBlockRegex = /```([a-zA-Z]*)\n([\s\S]*?)```/g;
    const parts: { type: "code" | "markdown"; lang?: string; content: string }[] = [];

    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = codeBlockRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({
          type: "markdown",
          content: text.substring(lastIndex, match.index),
        });
      }
      parts.push({
        type: "code",
        lang: match[1] || "text",
        content: match[2].trim(),
      });
      lastIndex = codeBlockRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push({
        type: "markdown",
        content: text.substring(lastIndex),
      });
    }

    return parts.map((part, pIdx) => {
      if (part.type === "code") {
        return (
          <div
            key={`code-${pIdx}`}
            className="my-4 rounded-xl overflow-hidden border border-amber-500/30 bg-[#0d0d10] shadow-lg"
          >
            <div className="flex items-center justify-between px-4 py-2 bg-[#1a1a20] border-b border-amber-500/20 text-xs text-amber-300 font-mono">
              <span className="uppercase tracking-wider font-semibold">
                {part.lang || "DOCUMENT TEMPLATE"}
              </span>
              <button
                onClick={() => handleCopyCode(part.content, pIdx)}
                className="flex items-center gap-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded-md transition-all border border-amber-500/30 cursor-pointer"
                title="Copy template text"
              >
                {copiedIndex === pIdx ? (
                  <>
                    <PiCheckBold className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-sans">Copied!</span>
                  </>
                ) : (
                  <>
                    <PiCopyBold className="w-3.5 h-3.5 text-amber-300" />
                    <span className="font-sans">Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 overflow-x-auto text-sm font-mono text-slate-200 leading-relaxed whitespace-pre">
              {part.content}
            </pre>
          </div>
        );
      }

      // Markdown Block Processing
      return <div key={`md-${pIdx}`}>{renderMarkdownLines(part.content)}</div>;
    });
  };

  const renderMarkdownLines = (markdownText: string) => {
    const lines = markdownText.split("\n");
    const elements: React.ReactNode[] = [];
    let tableBuffer: string[] = [];
    let inTable = false;

    const flushTable = (keyIndex: number) => {
      if (tableBuffer.length > 0) {
        elements.push(renderTable(tableBuffer, `table-${keyIndex}`));
        tableBuffer = [];
        inTable = false;
      }
    };

    lines.forEach((line, idx) => {
      const trimmed = line.trim();

      // Table line detection
      if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
        inTable = true;
        tableBuffer.push(trimmed);
        return;
      } else if (inTable) {
        flushTable(idx);
      }

      // Headers (#, ##, ###)
      if (trimmed.startsWith("### ")) {
        elements.push(
          <h3
            key={`h3-${idx}`}
            className="text-lg font-bold text-amber-300 mt-4 mb-2 flex items-center gap-2 border-b border-amber-500/20 pb-1"
          >
            {renderInlineFormatting(trimmed.substring(4))}
          </h3>
        );
      } else if (trimmed.startsWith("## ")) {
        elements.push(
          <h2
            key={`h2-${idx}`}
            className="text-xl font-bold text-amber-400 mt-5 mb-2 flex items-center gap-2 border-b border-amber-500/30 pb-1.5"
          >
            {renderInlineFormatting(trimmed.substring(3))}
          </h2>
        );
      } else if (trimmed.startsWith("# ")) {
        elements.push(
          <h1
            key={`h1-${idx}`}
            className="text-2xl font-extrabold text-amber-300 mt-6 mb-3 flex items-center gap-2 border-b border-amber-500/40 pb-2"
          >
            {renderInlineFormatting(trimmed.substring(2))}
          </h1>
        );
      }
      // Horizontal Rule
      else if (trimmed === "---" || trimmed === "***" || trimmed === "___") {
        elements.push(
          <hr key={`hr-${idx}`} className="my-4 border-amber-500/20" />
        );
      }
      // Blockquotes (> text)
      else if (trimmed.startsWith("> ")) {
        elements.push(
          <blockquote
            key={`bq-${idx}`}
            className="my-3 pl-4 py-2 border-l-4 border-amber-400 bg-amber-500/5 text-amber-100 italic rounded-r-lg"
          >
            {renderInlineFormatting(trimmed.substring(2))}
          </blockquote>
        );
      }
      // Unordered Lists (- item, * item, • item)
      else if (
        trimmed.startsWith("- ") ||
        trimmed.startsWith("* ") ||
        trimmed.startsWith("• ")
      ) {
        const itemContent = trimmed.replace(/^[-*•]\s+/, "");
        elements.push(
          <div
            key={`ul-${idx}`}
            className="flex items-start gap-2.5 my-1.5 pl-2 text-slate-100"
          >
            <span className="text-amber-400 mt-1 font-bold text-sm">•</span>
            <div className="flex-grow">{renderInlineFormatting(itemContent)}</div>
          </div>
        );
      }
      // Numbered Lists (1. item, 2. item)
      else if (/^\d+\.\s+/.test(trimmed)) {
        const numMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
        if (numMatch) {
          elements.push(
            <div
              key={`ol-${idx}`}
              className="flex items-start gap-2.5 my-2 pl-1 text-slate-100"
            >
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center justify-center mt-0.5">
                {numMatch[1]}
              </span>
              <div className="flex-grow pt-0.5">
                {renderInlineFormatting(numMatch[2])}
              </div>
            </div>
          );
        }
      }
      // Warning / Critical Badges (⚠️, 🚩, 🛡️, 🚗, 📄, 💡)
      else if (
        trimmed.includes("⚠️") ||
        trimmed.includes("CRITICAL") ||
        trimmed.includes("VIOLATION")
      ) {
        elements.push(
          <div
            key={`alert-${idx}`}
            className="my-2.5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-sm leading-relaxed shadow-sm"
          >
            {renderInlineFormatting(line)}
          </div>
        );
      }
      // Regular Paragraphs / Blank Lines
      else if (trimmed === "") {
        elements.push(<div key={`blank-${idx}`} className="h-2" />);
      } else {
        elements.push(
          <p key={`p-${idx}`} className="my-1.5 leading-relaxed text-slate-100">
            {renderInlineFormatting(line)}
          </p>
        );
      }
    });

    if (inTable) {
      flushTable(lines.length);
    }

    return elements;
  };

  // Render HTML Table from Markdown table lines
  const renderTable = (rows: string[], tableKey: string) => {
    if (rows.length < 2) return null;

    const parseCells = (rowStr: string) =>
      rowStr
        .split("|")
        .slice(1, -1)
        .map((cell) => cell.trim());

    const headerCells = parseCells(rows[0]);
    // Check if second row is separator line (|---|---|)
    const isSeparator = /^\|[\s\-:]+\|/.test(rows[1]);
    const dataRows = isSeparator ? rows.slice(2) : rows.slice(1);

    return (
      <div key={tableKey} className="my-4 overflow-x-auto rounded-xl border border-amber-500/30 shadow-md">
        <table className="w-full text-left border-collapse text-sm text-slate-200">
          <thead>
            <tr className="bg-[#222228] border-b border-amber-500/30 text-amber-300 font-semibold">
              {headerCells.map((cell, cIdx) => (
                <th key={`th-${cIdx}`} className="px-4 py-3 border-r border-amber-500/20 last:border-r-0">
                  {renderInlineFormatting(cell)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dataRows.map((rStr, rIdx) => {
              const cells = parseCells(rStr);
              return (
                <tr
                  key={`tr-${rIdx}`}
                  className={`${
                    rIdx % 2 === 0 ? "bg-[#141418]" : "bg-[#1a1a20]"
                  } hover:bg-[#22222b] transition-colors border-b border-amber-500/10 last:border-b-0`}
                >
                  {cells.map((cStr, cIdx) => (
                    <td key={`td-${cIdx}`} className="px-4 py-2.5 border-r border-amber-500/10 last:border-r-0">
                      {renderInlineFormatting(cStr)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  // Render Inline Bold (**text**), Code (`text`), Links ([text](url))
  const renderInlineFormatting = (text: string): React.ReactNode => {
    if (!text) return "";

    // Regex for inline code, bold, italic
    const tokenRegex = /(`[^`]+`|\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*|_[^_]+_)/g;
    const parts = text.split(tokenRegex);

    return parts.map((part, i) => {
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code
            key={`code-${i}`}
            className="px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      if (
        (part.startsWith("**") && part.endsWith("**")) ||
        (part.startsWith("__") && part.endsWith("__"))
      ) {
        return (
          <strong key={`bold-${i}`} className="font-semibold text-amber-200">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (
        (part.startsWith("*") && part.endsWith("*")) ||
        (part.startsWith("_") && part.endsWith("_"))
      ) {
        return (
          <em key={`italic-${i}`} className="text-slate-300 italic">
            {part.slice(1, -1)}
          </em>
        );
      }
      return part;
    });
  };

  return <div className="formatted-message space-y-1">{renderFormattedBlocks(content)}</div>;
};
