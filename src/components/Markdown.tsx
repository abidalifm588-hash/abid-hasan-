import type { ReactNode } from "react";

/** Tiny markdown renderer for tutor answers: bold, italic, inline code, lists, tables, code fences, headings. */

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const src = text.replace(/\\\|/g, "|");
  const out: ReactNode[] = [];
  const re = /(\*\*(?=\S)(.+?)\*\*|`([^`]+)`|\*(?=\S)([^*\n]*?\S)\*(?!\*))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(src))) {
    if (m.index > last) out.push(src.slice(last, m.index));
    const key = `${keyPrefix}-${i++}`;
    if (m[2] !== undefined) {
      out.push(
        <strong key={key} className="font-semibold text-slate-900">
          {renderInline(m[2], key)}
        </strong>
      );
    } else if (m[3] !== undefined) {
      out.push(
        <code key={key} className="rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[0.85em] text-emerald-800">
          {m[3]}
        </code>
      );
    } else if (m[4] !== undefined) {
      out.push(<em key={key}>{m[4]}</em>);
    }
    last = m.index + m[0].length;
  }
  if (last < src.length) out.push(src.slice(last));
  return out;
}

function splitRow(line: string): string[] {
  const parts = line.trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/);
  return parts.map((c) => c.trim());
}

const isTableSep = (l: string) => /^\|?[\s:|-]+\|[\s:|-]*$/.test(l.trim()) && l.includes("-");
const bulletRe = /^[-•]\s+/;
const orderedRe = /^((?:\d+|[০-৯]+)[.)])\s+/;

export function Markdown({ text }: { text: string }) {
  const lines = text.split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let k = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i++;
      continue;
    }

    // Code fence
    const fence = line.match(/^~~~(\w*)/);
    if (fence) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("~~~")) code.push(lines[i++]);
      i++;
      blocks.push(
        <div key={k++} className="my-3 overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
          {fence[1] && (
            <div className="border-b border-slate-700 bg-slate-800 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
              {fence[1]}
            </div>
          )}
          <pre className="overflow-x-auto p-3 text-[13px] leading-relaxed text-emerald-100">
            <code className="font-mono">{code.join("\n")}</code>
          </pre>
        </div>
      );
      continue;
    }

    // Heading
    const h = line.match(/^(#{1,3})\s+(.*)/);
    if (h) {
      blocks.push(
        <h4 key={k++} className="mb-1 mt-4 text-base font-bold text-emerald-800">
          {renderInline(h[2], `h${k}`)}
        </h4>
      );
      i++;
      continue;
    }

    // Table
    if (line.trim().startsWith("|") && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const head = splitRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) rows.push(splitRow(lines[i++]));
      blocks.push(
        <div key={k++} className="my-3 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[320px] border-collapse text-left text-sm">
            <thead className="bg-emerald-50 text-emerald-900">
              <tr>
                {head.map((c, ci) => (
                  <th key={ci} className="border-b border-emerald-100 px-3 py-2 font-semibold">
                    {renderInline(c, `th${k}-${ci}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={ri} className={ri % 2 ? "bg-slate-50/70" : "bg-white"}>
                  {r.map((c, ci) => (
                    <td key={ci} className="border-t border-slate-100 px-3 py-2 align-top">
                      {renderInline(c, `td${k}-${ri}-${ci}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Bullet list
    if (bulletRe.test(line)) {
      const items: string[] = [];
      while (i < lines.length && bulletRe.test(lines[i])) items.push(lines[i++].replace(bulletRe, ""));
      blocks.push(
        <ul key={k++} className="my-2 space-y-1.5">
          {items.map((it, ii) => (
            <li key={ii} className="flex gap-2">
              <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
              <span>{renderInline(it, `li${k}-${ii}`)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (orderedRe.test(line)) {
      const items: { n: string; t: string }[] = [];
      while (i < lines.length && orderedRe.test(lines[i])) {
        const mm = lines[i].match(orderedRe)!;
        items.push({ n: mm[1], t: lines[i].replace(orderedRe, "") });
        i++;
      }
      blocks.push(
        <ol key={k++} className="my-2 space-y-1.5">
          {items.map((it, ii) => (
            <li key={ii} className="flex gap-2">
              <span className="min-w-[1.4em] shrink-0 font-semibold text-emerald-700">{it.n}</span>
              <span>{renderInline(it.t, `ol${k}-${ii}`)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Paragraph (consecutive plain lines)
    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].startsWith("~~~") &&
      !bulletRe.test(lines[i]) &&
      !orderedRe.test(lines[i]) &&
      !/^#{1,3}\s/.test(lines[i]) &&
      !(lines[i].trim().startsWith("|") && i + 1 < lines.length && isTableSep(lines[i + 1]))
    ) {
      para.push(lines[i++]);
    }
    blocks.push(
      <p key={k++} className="my-2">
        {para.map((p, pi) => (
          <span key={pi}>
            {pi > 0 && <br />}
            {renderInline(p, `p${k}-${pi}`)}
          </span>
        ))}
      </p>
    );
  }

  return <div className="text-[15px] leading-7 text-slate-700">{blocks}</div>;
}
