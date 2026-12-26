"use client";

import type { ArchEdge, ArchNode } from "@/types/portfolio";
import { ACCENT_STYLES } from "@/lib/accent";

interface ArchitectureDiagramProps {
  nodes: ArchNode[];
  edges: ArchEdge[];
}

export function ArchitectureDiagram({ nodes, edges }: ArchitectureDiagramProps) {
  // Scale x coordinates outward for generous horizontal breathing room between nodes
  const scaledNodes = nodes.map((n) => ({
    ...n,
    sx: Math.round(((n.x - 110) / (745 - 110)) * 780 + 96),
    sy: n.y + 8,
  }));

  const nodeMap = new Map(scaledNodes.map((n) => [n.id, n]));

  return (
    <div
      dir="ltr"
      className="relative overflow-x-auto rounded-2xl border border-cyber-cyan/25 bg-[#050911] p-4 shadow-inner"
    >
      <svg
        viewBox="0 0 980 266"
        className="h-auto min-w-[740px] w-full"
        role="img"
        aria-label="System architecture diagram"
      >
        <defs>
          <pattern id="archGrid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="rgba(148,163,184,0.08)"
              strokeWidth="1"
            />
          </pattern>
          <marker
            id="arrowCyan"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#00E5FF" fillOpacity="0.85" />
          </marker>
        </defs>

        <rect width="980" height="266" fill="url(#archGrid)" rx="12" />

        {/* Edges (behind nodes) */}
        {edges.map((edge) => {
          const from = nodeMap.get(edge.from);
          const to = nodeMap.get(edge.to);
          if (!from || !to) return null;

          const startX = from.sx + 74;
          const startY = from.sy;
          const endX = to.sx - 78;
          const endY = to.sy;
          const midX = (startX + endX) / 2;

          return (
            <path
              key={`${edge.from}-${edge.to}`}
              d={`M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`}
              fill="none"
              stroke="#00E5FF"
              strokeOpacity="0.55"
              strokeWidth="2"
              strokeDasharray="6 4"
              markerEnd="url(#arrowCyan)"
            />
          );
        })}

        {/* Nodes */}
        {scaledNodes.map((node) => {
          const color = ACCENT_STYLES[node.accent].hex;
          return (
            <g key={node.id} transform={`translate(${node.sx - 74}, ${node.sy - 32})`}>
              <rect
                width="148"
                height="64"
                rx="12"
                fill="#0B1324"
                stroke={color}
                strokeOpacity="0.82"
                strokeWidth="1.6"
              />
              <rect
                x="1"
                y="1"
                width="146"
                height="4"
                rx="2"
                fill={color}
                fillOpacity="0.85"
              />
              <circle cx="15" cy="23" r="3.5" fill={color} />
              <text
                x="25"
                y="27"
                fill="#F8FAFC"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {node.label}
              </text>
              <text
                x="15"
                y="47"
                fill="#94A3B8"
                fontSize="9.5"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {node.sub}
              </text>
            </g>
          );
        })}

        {/* Edge Label Pills (cleanly centered on top with auto width) */}
        {edges.map((edge) => {
          if (!edge.label) return null;
          const from = nodeMap.get(edge.from);
          const to = nodeMap.get(edge.to);
          if (!from || !to) return null;

          const startX = from.sx + 74;
          const endX = to.sx - 78;
          const midX = (startX + endX) / 2;
          const midY = (from.sy + to.sy) / 2;
          const pillW = Math.max(54, edge.label.length * 6.4 + 16);

          return (
            <g key={`lbl-${edge.from}-${edge.to}`} transform={`translate(${midX}, ${midY})`}>
              <rect
                x={-pillW / 2}
                y="-10"
                width={pillW}
                height="20"
                rx="6"
                fill="#070D19"
                stroke="rgba(0,229,255,0.45)"
                strokeWidth="1"
              />
              <text
                textAnchor="middle"
                y="3.5"
                fill="#9AE6FF"
                fontSize="9.2"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {edge.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
