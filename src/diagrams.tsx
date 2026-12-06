import type { CfgEdge, CfgNode, CfgSnippet, TraceResult } from "./lib/cfg";
import { edgeKey } from "./lib/cfg";
import type { UmlBox, UmlEdge } from "./data/patternsLab";

export function CfgSvg({ snippet, trace }: { snippet: CfgSnippet; trace: TraceResult | null }) {
  const hitNodes = new Set(trace?.nodeOrder ?? []);
  const hitEdges = new Set(trace?.edgeKeys ?? []);
  const bottom = Math.max(...snippet.nodes.map((node) => node.y + 72), 420);
  const backCount = snippet.edges.filter((edge) => {
    const target = snippet.nodes.find((node) => node.id === edge.to);
    const source = snippet.nodes.find((node) => node.id === edge.from);
    return Boolean(target && source && target.y + 72 <= source.y);
  }).length;
  return (
    <svg viewBox={`0 0 560 ${bottom + 36 + backCount * 18}`} className="w-full h-auto" role="img" aria-label={`${snippet.title} control-flow graph`}>
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
          <path d="M0,0 L8,3 L0,6 Z" fill="currentColor" />
        </marker>
      </defs>
      {snippet.edges.map((edge, i) => (
        <CfgEdgeView key={i} edge={edge} nodes={snippet.nodes} hot={hitEdges.has(edgeKey(edge))} slot={i} />
      ))}
      {snippet.nodes.map((node) => (
        <g key={node.id} transform={`translate(${node.x} ${node.y})`}>
          <rect
            width="120"
            height="72"
            rx="14"
            strokeWidth="1.6"
            style={{
              fill: hitNodes.has(node.id) ? "rgb(var(--pine) / 0.18)" : "rgb(var(--card))",
              stroke: hitNodes.has(node.id) ? "rgb(var(--pine))" : "rgb(var(--line))",
            }}
          />
          <text x="60" y="20" textAnchor="middle" className="fill-crimson" style={{ fontSize: 12, fontFamily: "IBM Plex Mono, monospace" }}>
            {node.title}
          </text>
          {node.lines.split("\n").map((line, li) => (
            <text key={li} x="60" y={38 + li * 13} textAnchor="middle" className="fill-ink" style={{ fontSize: 10 }}>
              {line}
            </text>
          ))}
        </g>
      ))}
    </svg>
  );
}

function boxPoint(node: CfgNode, other: CfgNode): { x: number; y: number } {
  const cx = node.x + 60;
  const cy = node.y + 36;
  const dx = other.x + 60 - cx;
  const dy = other.y + 36 - cy;
  const sx = dx === 0 ? Infinity : 60 / Math.abs(dx);
  const sy = dy === 0 ? Infinity : 36 / Math.abs(dy);
  const scale = Math.min(sx, sy);
  return { x: cx + dx * scale, y: cy + dy * scale };
}

function CfgEdgeView({ edge, nodes, hot, slot }: { edge: CfgEdge; nodes: CfgNode[]; hot: boolean; slot: number }) {
  const a = nodes.find((n) => n.id === edge.from);
  const b = nodes.find((n) => n.id === edge.to);
  if (!a || !b) return null;
  const back = b.y + 72 <= a.y;
  const color = hot ? "rgb(var(--pine))" : "rgb(120 100 84)";
  let d: string;
  let labelX: number;
  let labelY: number;
  if (back) {
    const floor = Math.max(...nodes.map((node) => node.y + 72)) + 28 + (slot % 4) * 16;
    const gutter = 8 + (slot % 2) * 7;
    const x1 = a.x + 60;
    const y1 = a.y + 72;
    const x2 = b.x;
    const y2 = b.y + 36;
    d = `M ${x1} ${y1} V ${floor} H ${gutter} V ${y2} H ${x2}`;
    labelX = gutter + 10;
    labelY = floor - 4;
  } else {
    const from = boxPoint(a, b);
    const to = boxPoint(b, a);
    d = `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
    labelX = (from.x + to.x) / 2 + 8;
    labelY = (from.y + to.y) / 2 - 10;
  }
  return (
    <g>
      <path d={d} fill="none" stroke={color} strokeWidth={hot ? 2.4 : 1.3} markerEnd="url(#arrow)" />
      {edge.label && (
        <text x={labelX} y={labelY} className="fill-ink" style={{ fontSize: 10 }}>
          {edge.label}
        </text>
      )}
    </g>
  );
}

export function UmlSvg({ boxes, edges }: { boxes: UmlBox[]; edges: UmlEdge[] }) {
  const width = 760;
  const height = 520;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label="UML class diagram">
      <defs>
        <marker id="uml-arrow" markerWidth="8" markerHeight="8" refX="8" refY="3" orient="auto">
          <path d="M0,0 L8,3 L0,6 Z" fill="none" stroke="currentColor" />
        </marker>
        <marker id="uml-tri" markerWidth="12" markerHeight="10" refX="12" refY="5" orient="auto">
          <path d="M0,0 L12,5 L0,10 Z" fill="rgb(var(--card))" stroke="currentColor" />
        </marker>
      </defs>
      {edges.map((edge, i) => (
        <UmlEdgeView key={i} edge={edge} boxes={boxes} />
      ))}
      {boxes.map((b) => {
        const lines = b.name.split("\n");
        const head = 12 + lines.length * 14;
        return (
          <g key={b.id} transform={`translate(${b.x} ${b.y})`}>
            <rect width={b.w} height={boxHeight(b)} rx="8" className="fill-card stroke-ink" strokeWidth="1.2" />
            {lines.map((line, li) => (
              <text key={line} x={b.w / 2} y={16 + li * 14} textAnchor="middle" className="fill-ink" style={{ fontSize: 11, fontWeight: 700 }}>
                {line}
              </text>
            ))}
            <line x1="0" x2={b.w} y1={head} y2={head} className="stroke-line" />
            {(b.attrs ?? []).map((attr, ai) => (
              <text key={attr} x="8" y={head + 16 + ai * 13} className="fill-ink" style={{ fontSize: 10 }}>
                {attr}
              </text>
            ))}
            <line
              x1="0"
              x2={b.w}
              y1={head + 8 + (b.attrs?.length ?? 0) * 13 + 10}
              y2={head + 8 + (b.attrs?.length ?? 0) * 13 + 10}
              className="stroke-line"
            />
            {b.methods.map((m, mi) => (
              <text key={m} x="8" y={head + 28 + (b.attrs?.length ?? 0) * 13 + mi * 13} className="fill-ink" style={{ fontSize: 10 }}>
                {m}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function boxHeight(b: UmlBox): number {
  const lines = b.name.split("\n").length;
  return 36 + lines * 14 + (b.attrs?.length ?? 0) * 13 + b.methods.length * 13;
}

function center(b: UmlBox): { x: number; y: number } {
  return { x: b.x + b.w / 2, y: b.y + boxHeight(b) / 2 };
}

function UmlEdgeView({ edge, boxes }: { edge: UmlEdge; boxes: UmlBox[] }) {
  const a = boxes.find((b) => b.id === edge.from);
  const b = boxes.find((x) => x.id === edge.to);
  if (!a || !b) return null;
  const p = center(a);
  const q = center(b);
  const dashed = edge.kind === "realization" || edge.kind === "dependency";
  const triangle = edge.kind === "realization" || edge.kind === "generalization";
  return (
    <g className="text-ink">
      <line
        x1={p.x}
        y1={p.y}
        x2={q.x}
        y2={q.y}
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray={dashed ? "5 4" : undefined}
        markerEnd={triangle ? "url(#uml-tri)" : "url(#uml-arrow)"}
      />
      {edge.kind === "composition" && <polygon points={diamond(p, q)} className="fill-ink" />}
      {edge.kind === "aggregation" && <polygon points={diamond(p, q)} className="fill-card stroke-ink" />}
      {edge.label && (
        <text x={(p.x + q.x) / 2 + 6} y={(p.y + q.y) / 2} style={{ fontSize: 10 }}>
          {edge.label}
        </text>
      )}
    </g>
  );
}

function diamond(from: { x: number; y: number }, to: { x: number; y: number }): string {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const o = 18;
  const cx = from.x + ux * o;
  const cy = from.y + uy * o;
  const s = 7;
  return `${from.x},${from.y} ${cx + px * s},${cy + py * s} ${from.x + ux * o * 2},${from.y + uy * o * 2} ${cx - px * s},${cy - py * s}`;
}
