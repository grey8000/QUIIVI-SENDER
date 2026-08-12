import { cn } from "@/lib/utils";
import { CopyButton } from "@/components/ui/copy-button";

interface CodeBlockProps {
  code: string;
  filename?: string;
  showCopy?: boolean;
  lineNumbers?: boolean;
  className?: string;
}

function CodeLine({ line }: { line: string }) {
  if (line === "") {
    return <span className="block flex-1">&nbsp;</span>;
  }
  const trimmed = line.trimStart();
  if (trimmed.startsWith("//") || trimmed.startsWith("#")) {
    return <span className="block flex-1 text-zinc-500">{line}</span>;
  }
  const parts = line.split(/("[^"]*"|'[^']*')/g);
  return (
    <span className="block flex-1">
      {parts.map((part, i) =>
        part.startsWith('"') || part.startsWith("'") ? (
          <span key={i} className="text-violet-300">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
}

export function CodeBlock({
  code,
  filename,
  showCopy = true,
  lineNumbers = false,
  className,
}: CodeBlockProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-xl",
        className
      )}
    >
      {filename && (
        <div className="flex items-center justify-between border-b border-zinc-800/80 px-4 py-2.5">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-zinc-700" />
              <span className="size-2.5 rounded-full bg-zinc-700" />
              <span className="size-2.5 rounded-full bg-zinc-700" />
            </div>
            <span className="font-mono text-xs text-zinc-400">{filename}</span>
          </div>
          {showCopy && <CopyButton value={code} />}
        </div>
      )}
      {!filename && showCopy && (
        <div className="absolute top-2 right-2 z-10">
          <CopyButton value={code} />
        </div>
      )}
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-zinc-200">
        <code>
          {code.split("\n").map((line, i) => (
            <span key={i} className="flex">
              {lineNumbers && (
                <span className="w-8 shrink-0 pr-4 text-right text-zinc-600 select-none">
                  {i + 1}
                </span>
              )}
              <CodeLine line={line} />
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
