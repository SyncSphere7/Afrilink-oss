import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  className?: string;
}

export function CodeBlock({ code, language = "javascript", filename, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn("rounded-md border border-border overflow-hidden", className)}>
      {filename && (
        <div className="flex items-center justify-between px-4 py-2 bg-muted border-b border-border">
          <span className="text-xs font-mono text-muted-foreground">{filename}</span>
          <span className="text-xs text-muted-foreground uppercase tracking-wide">{language}</span>
        </div>
      )}
      <div className="relative group bg-card">
        <Button
          size="icon"
          variant="ghost"
          onClick={handleCopy}
          data-testid="button-copy-code"
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-7 w-7"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
        </Button>
        <pre className="p-4 overflow-x-auto scrollbar-thin">
          <code className={cn("text-sm font-mono leading-relaxed", `language-${language}`)}>
            {highlightCode(code, language)}
          </code>
        </pre>
      </div>
    </div>
  );
}

function highlightCode(code: string, language: string) {
  const lines = code.split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className="block">
          {tokenizeLine(line, language)}
        </span>
      ))}
    </>
  );
}

function tokenizeLine(line: string, language: string) {
  if (language !== "javascript" && language !== "js" && language !== "bash") {
    return <span className="text-foreground">{line}</span>;
  }

  if (language === "bash") {
    if (line.startsWith("#")) return <span className="text-muted-foreground italic">{line}</span>;
    if (line.startsWith("$")) return <><span className="text-accent">$</span><span className="text-foreground">{line.slice(1)}</span></>;
    return <span className="text-foreground">{line}</span>;
  }

  const parts: React.ReactNode[] = [];
  let remaining = line;
  let key = 0;

  const patterns: Array<{ regex: RegExp; className: string }> = [
    { regex: /^(\/\/.*$)/, className: "text-muted-foreground italic" },
    { regex: /^('(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|"(?:[^"\\]|\\.)*")/, className: "text-green-600 dark:text-green-400" },
    { regex: /^(const|let|var|async|await|return|import|require|export|new|throw|if|else|function|class|module\.exports)\b/, className: "text-purple-600 dark:text-purple-400 font-medium" },
    { regex: /^(true|false|null|undefined)\b/, className: "text-orange-500 dark:text-orange-400" },
    { regex: /^\b(\d+)\b/, className: "text-blue-500 dark:text-blue-400" },
    { regex: /^([a-zA-Z_$][\w$]*)(?=\s*\()/, className: "text-yellow-600 dark:text-yellow-400" },
    { regex: /^([{}()[\],;:])/, className: "text-muted-foreground" },
    { regex: /^([=<>!+\-*/&|^~?])/, className: "text-foreground" },
  ];

  while (remaining.length > 0) {
    let matched = false;
    for (const { regex, className } of patterns) {
      const m = remaining.match(regex);
      if (m) {
        parts.push(<span key={key++} className={className}>{m[0]}</span>);
        remaining = remaining.slice(m[0].length);
        matched = true;
        break;
      }
    }
    if (!matched) {
      parts.push(<span key={key++} className="text-foreground">{remaining[0]}</span>);
      remaining = remaining.slice(1);
    }
  }

  return <>{parts}</>;
}
