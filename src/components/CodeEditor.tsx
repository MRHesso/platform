import { useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw, Sparkles, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Lang = "javascript" | "python";

interface ConsoleLine {
  type: "log" | "error" | "info";
  text: string;
}

const PY_KEYWORDS = ["def", "return", "for", "in", "if", "else", "elif", "while", "import", "from", "print", "True", "False", "None"];

function explainError(msg: string, lang: Lang): string {
  const m = msg.toLowerCase();
  if (m.includes("is not defined") || m.includes("referenceerror"))
    return "Looks like you're using a variable that hasn't been declared. Double-check the spelling or add a `let`/`const` declaration.";
  if (m.includes("unexpected token") || m.includes("syntaxerror"))
    return "There's a syntax issue — often a missing bracket, parenthesis, or semicolon.";
  if (m.includes("is not a function"))
    return "You're calling something as a function, but it isn't one. Verify the variable holds a function.";
  if (lang === "python" && m.includes("indent"))
    return "Python uses indentation for blocks. Make sure each block is consistently indented.";
  return "Read the error closely — it usually points to the exact line and what was expected.";
}

// Naive Python evaluator — only supports `print(...)` lines, comments and blank lines.
// Sufficient for the learning prototype.
function runPythonNaive(code: string): ConsoleLine[] {
  const out: ConsoleLine[] = [];
  const env: Record<string, unknown> = {};
  const lines = code.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;

    // simple assignment: name = <jsExpr>
    const assign = line.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
    if (assign && !line.startsWith("print")) {
      try {
        // translate list comprehensions [expr for x in iter] -> iter.map(x => expr)
        let expr = assign[2]
          .replace(/\[(.+?)\s+for\s+([a-zA-Z_]\w*)\s+in\s+(.+?)\]/g, "($3).map($2 => ($1))")
          .replace(/\bTrue\b/g, "true")
          .replace(/\bFalse\b/g, "false")
          .replace(/\bNone\b/g, "null");
        // f-strings -> template literals
        expr = expr.replace(/f(['"])(.*?)\1/g, (_m, _q, body) => {
          const t = String(body).replace(/\{([^}]+)\}/g, "${$1}");
          return "`" + t + "`";
        });
        // eslint-disable-next-line no-new-func
        const val = new Function(...Object.keys(env), `return (${expr});`)(...Object.values(env));
        env[assign[1]] = val;
        continue;
      } catch (e: any) {
        out.push({ type: "error", text: `Line ${i + 1}: ${e.message}` });
        return out;
      }
    }

    const printMatch = line.match(/^print\((.*)\)$/);
    if (printMatch) {
      try {
        let expr = printMatch[1]
          .replace(/\bTrue\b/g, "true")
          .replace(/\bFalse\b/g, "false")
          .replace(/\bNone\b/g, "null");
        expr = expr.replace(/f(['"])(.*?)\1/g, (_m, _q, body) => {
          const t = String(body).replace(/\{([^}]+)\}/g, "${$1}");
          return "`" + t + "`";
        });
        // eslint-disable-next-line no-new-func
        const val = new Function(...Object.keys(env), `return (${expr});`)(...Object.values(env));
        out.push({ type: "log", text: formatValue(val) });
        continue;
      } catch (e: any) {
        out.push({ type: "error", text: `Line ${i + 1}: ${e.message}` });
        return out;
      }
    }

    out.push({ type: "error", text: `Line ${i + 1}: this prototype runner only supports assignments and print(). Try the JavaScript editor for richer execution.` });
    return out;
  }
  return out;
}

function formatValue(v: unknown): string {
  if (typeof v === "string") return v;
  try {
    return JSON.stringify(v);
  } catch {
    return String(v);
  }
}

function runJavaScript(code: string): ConsoleLine[] {
  const out: ConsoleLine[] = [];
  const fakeConsole = {
    log: (...args: unknown[]) => out.push({ type: "log", text: args.map(formatValue).join(" ") }),
    error: (...args: unknown[]) => out.push({ type: "error", text: args.map(formatValue).join(" ") }),
    info: (...args: unknown[]) => out.push({ type: "info", text: args.map(formatValue).join(" ") }),
    warn: (...args: unknown[]) => out.push({ type: "info", text: args.map(formatValue).join(" ") }),
  };
  try {
    // eslint-disable-next-line no-new-func
    const fn = new Function("console", `"use strict";\n${code}`);
    fn(fakeConsole);
  } catch (e: any) {
    out.push({ type: "error", text: e.message });
  }
  return out;
}

export function CodeEditor({ language, initialCode }: { language: Lang; initialCode: string }) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState<ConsoleLine[]>([]);
  const [running, setRunning] = useState(false);
  const taRef = useRef<HTMLTextAreaElement>(null);

  const errorLine = useMemo(() => output.find((l) => l.type === "error"), [output]);

  const handleRun = () => {
    setRunning(true);
    setTimeout(() => {
      const result = language === "javascript" ? runJavaScript(code) : runPythonNaive(code);
      setOutput(result.length ? result : [{ type: "info", text: "(no output)" }]);
      setRunning(false);
    }, 120);
  };

  const handleReset = () => {
    setCode(initialCode);
    setOutput([]);
  };

  const handleKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const ta = e.currentTarget;
      const start = ta.selectionStart, end = ta.selectionEnd;
      const next = code.slice(0, start) + "  " + code.slice(end);
      setCode(next);
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = start + 2;
      });
    }
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      handleRun();
    }
  };

  const lineCount = code.split("\n").length;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
      <div className="flex items-center justify-between border-b border-border/60 bg-secondary/40 px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-destructive/70" />
          <span className="h-3 w-3 rounded-full bg-warning/70" />
          <span className="h-3 w-3 rounded-full bg-success/70" />
          <span className="ml-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            {language === "javascript" ? "main.js" : "main.py"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="ghost" onClick={handleReset} title="Reset">
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>
          <Button size="sm" variant="hero" onClick={handleRun} disabled={running}>
            <Play className="h-3.5 w-3.5" />
            {running ? "Running…" : "Run"}
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2">
        <div className="relative bg-[hsl(230_35%_4%)]">
          <div className="pointer-events-none absolute left-0 top-0 select-none px-2 py-3 text-right font-mono text-xs leading-6 text-muted-foreground/60">
            {Array.from({ length: lineCount }).map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          <textarea
            ref={taRef}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={handleKey}
            spellCheck={false}
            className="block min-h-[280px] w-full resize-y bg-transparent py-3 pl-10 pr-3 font-mono text-sm leading-6 text-foreground outline-none"
          />
        </div>

        <div className="border-t border-border/60 bg-[hsl(230_32%_6%)] md:border-l md:border-t-0">
          <div className="border-b border-border/60 px-4 py-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Output
          </div>
          <div className="max-h-[420px] min-h-[260px] overflow-auto p-4 font-mono text-sm leading-6">
            {output.length === 0 && (
              <p className="text-muted-foreground">Press <kbd className="rounded bg-secondary px-1.5 py-0.5 text-xs">⌘/Ctrl + Enter</kbd> to run</p>
            )}
            {output.map((l, i) => (
              <div
                key={i}
                className={cn(
                  "whitespace-pre-wrap",
                  l.type === "error" && "text-destructive",
                  l.type === "info" && "text-muted-foreground",
                  l.type === "log" && "text-foreground",
                )}
              >
                {l.type === "error" ? "✗ " : l.type === "info" ? "› " : ""}
                {l.text}
              </div>
            ))}
          </div>

          {errorLine && (
            <div className="border-t border-border/60 bg-destructive/10 p-4">
              <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-destructive">
                <AlertCircle className="h-4 w-4" /> What went wrong?
              </div>
              <p className="flex items-start gap-2 text-sm text-foreground/90">
                <Sparkles className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                {explainError(errorLine.text, language)}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
