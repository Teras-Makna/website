"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Compass,
  Share2,
  ChevronRight,
  ChevronDown,
  GitBranch,
} from "lucide-react";
import {
  siteConfig,
  type GraphNode,
  type GraphSubNode,
} from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";

const categoryMeta: Record<
  GraphNode["category"],
  { label: string; badgeClass: string; dotColor: string }
> = {
  inti: {
    label: "Poros Utama",
    badgeClass:
      "border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold-ink)]",
    dotColor: "var(--accent-gold)",
  },
  logika: {
    label: "Sisi Nalar & Kenyataan",
    badgeClass:
      "border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]",
    dotColor: "var(--accent-teal)",
  },
  batin: {
    label: "Kedalaman Batin",
    badgeClass:
      "border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold-ink)]",
    dotColor: "var(--accent-gold)",
  },
  penyembuhan: {
    label: "Ilmu Jiwa & Pemulihan",
    badgeClass:
      "border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]",
    dotColor: "var(--accent-teal)",
  },
  ekspresi: {
    label: "Ungkapan Rasa & Karya",
    badgeClass:
      "border-[var(--border-strong)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold-ink)]",
    dotColor: "var(--accent-gold)",
  },
};

const W = 820;
const H = 620;
const CX = W / 2;
const CY = H / 2;
const MAIN_RADIUS = 165;
const CHILD_OFFSET = 78;
const CORE_CHILD_RADIUS = 76;

interface PositionedSubNode extends GraphSubNode {
  parentId: string;
  x: number;
  y: number;
  labelAlign: "start" | "middle" | "end";
  labelDx: number;
  labelDy: number;
}

interface PositionedNode extends GraphNode {
  x: number;
  y: number;
  labelYOffset: number;
  positionedChildren: PositionedSubNode[];
}

export function KnowledgeGraph() {
  const { dict } = useLocale();
  const ui = dict.ui as typeof dict.ui & {
    graphMobileHeading?: string;
    graphBranchesSuffix?: string;
    graphTitle?: string;
    graphHint?: string;
    graphBranchesIn?: string;
    graphBackToMain?: string;
    graphCrossDomain?: string;
  };
  const { nodes, edges } = siteConfig.graph;

  const [activeParentId, setActiveParentId] = useState<string>("kesadaran");
  const [activeSubId, setActiveSubId] = useState<string | null>(null);
  const [hoveredParentId, setHoveredParentId] = useState<string | null>(null);

  // Geometric positioning that prevents edges from slicing through parent labels
  const positionedNodes = useMemo<PositionedNode[]>(() => {
    return nodes.map((node) => {
      if (node.id === "kesadaran" || node.angleDeg === undefined) {
        // Place center's 3 nested children symmetrically away from bottom label
        const coreAngles = [-120, 0, 120];
        const positionedChildren: PositionedSubNode[] = node.children.map(
          (child, idx) => {
            const deg = coreAngles[idx % coreAngles.length];
            const rad = (deg * Math.PI) / 180;
            const x = CX + Math.cos(rad) * CORE_CHILD_RADIUS;
            const y = CY + Math.sin(rad) * CORE_CHILD_RADIUS;
            return {
              ...child,
              parentId: node.id,
              x,
              y,
              labelAlign: deg === 0 ? "start" : "end",
              labelDx: deg === 0 ? 12 : -12,
              labelDy: deg === 120 ? 10 : 4,
            };
          }
        );

        return {
          ...node,
          x: CX,
          y: CY,
          labelYOffset: -36,
          positionedChildren,
        };
      }

      const rad = (node.angleDeg * Math.PI) / 180;
      const x = CX + Math.cos(rad) * MAIN_RADIUS;
      const y = CY + Math.sin(rad) * MAIN_RADIUS;

      // Fan children outward while placing parent label on the INNER side (facing center)
      // so nested branch lines never cross through the parent label!
      const fanOffsets = [-42, 0, 42];
      const positionedChildren: PositionedSubNode[] = node.children.map(
        (child, idx) => {
          const childDeg = node.angleDeg! + fanOffsets[idx % fanOffsets.length];
          const childRad = (childDeg * Math.PI) / 180;
          const cx = x + Math.cos(childRad) * CHILD_OFFSET;
          const cy = y + Math.sin(childRad) * CHILD_OFFSET;

          const cos = Math.cos(childRad);
          const sin = Math.sin(childRad);

          let labelAlign: "start" | "middle" | "end" = "middle";
          let labelDx = 0;
          let labelDy = sin >= 0 ? 19 : -12;

          if (cos > 0.35) {
            labelAlign = "start";
            labelDx = 12;
            labelDy = 4;
          } else if (cos < -0.35) {
            labelAlign = "end";
            labelDx = -12;
            labelDy = 4;
          }

          return {
            ...child,
            parentId: node.id,
            x: cx,
            y: cy,
            labelAlign,
            labelDx,
            labelDy,
          };
        }
      );

      // Put label on top if node is in bottom half? Actually push slightly inward along Y
      const isBottomNode = node.angleDeg > 0 && node.angleDeg < 180;
      const labelYOffset = isBottomNode ? -29 : 34;

      return {
        ...node,
        x,
        y,
        labelYOffset,
        positionedChildren,
      };
    });
  }, [nodes]);

  const focusedParentId = hoveredParentId ?? activeParentId;

  const activeParent = useMemo(
    () =>
      positionedNodes.find((n) => n.id === activeParentId) ??
      positionedNodes[0],
    [positionedNodes, activeParentId]
  );

  const activeSub = useMemo(() => {
    if (!activeSubId) return null;
    return (
      activeParent.positionedChildren.find((c) => c.id === activeSubId) ?? null
    );
  }, [activeParent, activeSubId]);

  const connectedEdges = useMemo(
    () =>
      edges.filter(
        (e) => e.from === focusedParentId || e.to === focusedParentId
      ),
    [edges, focusedParentId]
  );

  const activeConnections = useMemo(() => {
    return edges
      .filter((e) => e.from === activeParentId || e.to === activeParentId)
      .map((e) => {
        const otherId = e.from === activeParentId ? e.to : e.from;
        const otherNode = positionedNodes.find((n) => n.id === otherId);
        return {
          id: otherId,
          label: otherNode?.label ?? otherId,
          relation: e.relation,
        };
      });
  }, [edges, positionedNodes, activeParentId]);

  const isParentConnectedToFocus = (nodeId: string) => {
    if (nodeId === focusedParentId) return true;
    return connectedEdges.some((e) => e.from === nodeId || e.to === nodeId);
  };

  const handleSelectParent = (parentId: string) => {
    setActiveParentId(parentId);
    setActiveSubId(null);
  };

  const handleSelectSub = (parentId: string, subId: string) => {
    setActiveParentId(parentId);
    setActiveSubId(subId);
  };

  const displayedTitle = activeSub ? activeSub.label : activeParent.label;
  const displayedShort = activeSub
    ? activeSub.shortDesc
    : activeParent.shortDesc;
  const displayedReflection = activeSub
    ? activeSub.reflection
    : activeParent.reflection;
  const displayedKeywords = activeSub
    ? activeSub.keywords
    : activeParent.keywords;

  return (
    <div className="space-y-6">
      {/* ============================================================
          MOBILE INTERACTIVE TREE EXPLORER (< md) — Crisp >= 44px touch targets
         ============================================================ */}
      <div className="space-y-3 md:hidden">
        <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-ink)]">
          <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
          {ui.graphMobileHeading ?? "Jelajahi 7 Bidang & Cabangnya"}
        </div>
        {positionedNodes.map((node) => {
          const isOpen = node.id === activeParentId;
          return (
            <div
              key={node.id}
              className={`rounded-2xl border transition-colors ${
                isOpen
                  ? "border-[var(--accent-gold)] bg-[var(--bg-card-hover)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card)]"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => handleSelectParent(node.id)}
                className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                      node.category === "penyembuhan"
                        ? "bg-[var(--accent-teal)]"
                        : "bg-[var(--accent-gold)]"
                    }`}
                  />
                  <div>
                    <div className="font-serif text-lg font-semibold text-[var(--text-primary)]">
                      {node.label}
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      {node.positionedChildren.length} {ui.graphBranchesSuffix ?? "cabang bahasan"}
                    </div>
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--accent-gold-ink)] transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="space-y-3 border-t border-[var(--border-subtle)] px-4 pt-4 pb-5">
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {activeSub ? activeSub.reflection : node.reflection}
                  </p>
                  <div className="space-y-2">
                    {node.positionedChildren.map((child) => {
                      const selected = activeSubId === child.id;
                      return (
                        <button
                          key={child.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() =>
                            setActiveSubId(selected ? null : child.id)
                          }
                          className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                            selected
                              ? "border-[var(--accent-gold)] bg-[var(--accent-gold-soft)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70"
                          }`}
                        >
                          <div>
                            <div className="text-sm font-semibold text-[var(--text-primary)]">
                              {child.label}
                            </div>
                            <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                              {child.shortDesc}
                            </div>
                          </div>
                          <ChevronRight
                            className="h-4 w-4 shrink-0 text-[var(--accent-gold-ink)]"
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ============================================================
          TABLET & DESKTOP INTERACTIVE SVG GRAPH (md+)
         ============================================================ */}
      <div className="hidden gap-6 md:grid md:grid-cols-1 xl:grid-cols-12 xl:items-stretch">
        {/* Interactive Graph Canvas */}
        <div className="surface-card relative overflow-hidden rounded-3xl p-5 sm:p-6 xl:col-span-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-sans font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-ink)]">
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              {ui.graphTitle ?? "Peta Keterhubungan Makna · 2 Lapis"}
            </span>
            <span className="text-[var(--text-muted)]">
              {ui.graphHint ?? "Klik tiap bidang untuk melihat cabang bahasannya"}
            </span>
          </div>

          <div
            className="relative aspect-[820/620] w-full"
            role="region"
            aria-label="Graf interaktif 2 tingkat jejaring disiplin ilmu, psikologi penyembuhan diri, dan kesadaran Teras Makna"
          >
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="h-full w-full"
            >
              <defs>
                <radialGradient id="graphCoreGlow" cx="50%" cy="50%" r="50%">
                  <stop
                    offset="0%"
                    stopColor="var(--accent-gold)"
                    stopOpacity="0.22"
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--accent-gold)"
                    stopOpacity="0"
                  />
                </radialGradient>
              </defs>

              {/* Sacred geometry concentric rings */}
              <circle
                cx={CX}
                cy={CY}
                r={MAIN_RADIUS + CHILD_OFFSET + 10}
                fill="none"
                stroke="var(--border-subtle)"
                strokeDasharray="3 7"
                strokeWidth="1"
                opacity="0.6"
              />
              <circle
                cx={CX}
                cy={CY}
                r={MAIN_RADIUS}
                fill="none"
                stroke="var(--border-subtle)"
                strokeWidth="1"
                opacity="0.65"
              />
              <circle
                cx={CX}
                cy={CY}
                r={CORE_CHILD_RADIUS}
                fill="none"
                stroke="var(--border-subtle)"
                strokeDasharray="2 5"
                strokeWidth="0.9"
                opacity="0.55"
              />
              <circle cx={CX} cy={CY} r={108} fill="url(#graphCoreGlow)" />

              {/* Level-1 Edges (curved quadratic Bézier when passing near center to prevent occlusion) */}
              {edges.map((edge) => {
                const from = positionedNodes.find((n) => n.id === edge.from);
                const to = positionedNodes.find((n) => n.id === edge.to);
                if (!from || !to) return null;

                const highlighted =
                  edge.from === focusedParentId || edge.to === focusedParentId;

                const isAntipode =
                  edge.from !== "kesadaran" &&
                  edge.to !== "kesadaran" &&
                  Math.hypot((from.x + to.x) / 2 - CX, (from.y + to.y) / 2 - CY) < 36;

                let d = `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
                if (isAntipode) {
                  const dx = to.x - from.x;
                  const dy = to.y - from.y;
                  const len = Math.hypot(dx, dy) || 1;
                  const nx = -dy / len;
                  const ny = dx / len;
                  const cpx = (from.x + to.x) / 2 + nx * 92;
                  const cpy = (from.y + to.y) / 2 + ny * 92;
                  d = `M ${from.x} ${from.y} Q ${cpx} ${cpy} ${to.x} ${to.y}`;
                }

                return (
                  <path
                    key={`${edge.from}-${edge.to}`}
                    d={d}
                    fill="none"
                    stroke={
                      highlighted
                        ? "var(--accent-gold)"
                        : "var(--border-subtle)"
                    }
                    strokeWidth={highlighted ? 1.8 : 1}
                    strokeOpacity={highlighted ? 0.85 : 0.4}
                    className="transition-[stroke,stroke-opacity] duration-300"
                  />
                );
              })}

              {/* Level-1 & Nested Level-2 Grouped per Parent (fixes hover-vanish bug!) */}
              {positionedNodes.map((parent) => {
                const isParentActive = parent.id === activeParentId;
                const isParentFocused = parent.id === focusedParentId;
                const isExpanded = isParentActive || isParentFocused;
                const isSelected = isParentActive && !activeSubId;
                const isParentOfActiveSub =
                  isParentActive && Boolean(activeSubId);
                const isConnected = isParentConnectedToFocus(parent.id);
                const isCore = parent.id === "kesadaran";
                const r = isCore ? 24 : 18;

                return (
                  <g
                    key={parent.id}
                    onMouseEnter={() => setHoveredParentId(parent.id)}
                    onMouseLeave={() => setHoveredParentId(null)}
                  >
                    {/* Nested Branch Lines & Sub-nodes */}
                    {parent.positionedChildren.map((child) => {
                      const isSubSelected =
                        isParentActive && activeSubId === child.id;

                      return (
                        <g key={child.id}>
                          <line
                            x1={parent.x}
                            y1={parent.y}
                            x2={child.x}
                            y2={child.y}
                            stroke={
                              isSubSelected
                                ? "var(--accent-gold-bright)"
                                : isExpanded
                                ? categoryMeta[parent.category].dotColor
                                : "var(--border-subtle)"
                            }
                            strokeWidth={isSubSelected ? 1.9 : isExpanded ? 1.3 : 0.8}
                            strokeDasharray={isExpanded ? "none" : "2 3"}
                            strokeOpacity={isExpanded ? 0.9 : 0.35}
                            className="transition-[stroke,stroke-opacity] duration-300"
                          />

                          <g
                            transform={`translate(${child.x}, ${child.y})`}
                            onClick={() => handleSelectSub(parent.id, child.id)}
                            className="cursor-pointer focus-visible:outline-none [&:focus-visible_.focus-ring]:opacity-100"
                            role={isExpanded ? "button" : undefined}
                            tabIndex={isExpanded ? 0 : -1}
                            aria-hidden={!isExpanded}
                            aria-pressed={isExpanded ? isSubSelected : undefined}
                            aria-label={
                              isExpanded
                                ? `Cabang ${child.label} di bawah ${parent.label}`
                                : undefined
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                handleSelectSub(parent.id, child.id);
                              }
                            }}
                          >
                            <circle
                              r={14}
                              fill="none"
                              stroke="var(--accent-gold)"
                              strokeWidth="2"
                              className="focus-ring opacity-0 transition-opacity"
                            />
                            <circle
                              r={isSubSelected ? 9.5 : isExpanded ? 7.5 : 4.2}
                              fill={
                                isSubSelected
                                  ? "var(--brand-gold-btn)"
                                  : "var(--bg-secondary)"
                              }
                              stroke={
                                isExpanded
                                  ? categoryMeta[parent.category].dotColor
                                  : "var(--border-subtle)"
                              }
                              strokeWidth={isSubSelected ? 2 : 1.3}
                              opacity={isExpanded ? 1 : 0.55}
                              className="transition-[fill,stroke,opacity] duration-300"
                            />
                            <circle
                              r={isSubSelected ? 2.8 : 2}
                              fill={
                                isSubSelected
                                  ? "var(--text-on-gold)"
                                  : categoryMeta[parent.category].dotColor
                              }
                              opacity={isExpanded ? 1 : 0.65}
                            />

                            {isExpanded && (
                              <text
                                x={child.labelDx}
                                y={child.labelDy}
                                textAnchor={child.labelAlign}
                                paintOrder="stroke"
                                stroke="var(--bg-primary)"
                                strokeWidth="5"
                                strokeLinejoin="round"
                                className="select-none text-[12px] font-medium"
                                fill={
                                  isSubSelected
                                    ? "var(--accent-gold-ink)"
                                    : "var(--text-primary)"
                                }
                              >
                                {child.label}
                              </text>
                            )}
                          </g>
                        </g>
                      );
                    })}

                    {/* Parent Domain Node */}
                    <g
                      transform={`translate(${parent.x}, ${parent.y})`}
                      onClick={() => handleSelectParent(parent.id)}
                      className="cursor-pointer focus-visible:outline-none [&:focus-visible_.focus-ring]:opacity-100"
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      aria-label={`Bidang ${parent.label}`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleSelectParent(parent.id);
                        }
                      }}
                    >
                      <circle
                        r={r + 10}
                        fill="none"
                        stroke="var(--accent-gold)"
                        strokeWidth="2"
                        className="focus-ring opacity-0 transition-opacity"
                      />

                      {(isSelected || isParentOfActiveSub) && (
                        <circle
                          r={r + 7}
                          fill="none"
                          stroke="var(--accent-gold)"
                          strokeWidth="1.2"
                          strokeDasharray="3 4"
                        />
                      )}

                      <circle
                        r={r}
                        fill={
                          isSelected
                            ? "var(--brand-gold-btn)"
                            : isParentOfActiveSub
                            ? "var(--bg-elevated)"
                            : "var(--bg-secondary)"
                        }
                        stroke={
                          isConnected
                            ? categoryMeta[parent.category].dotColor
                            : "var(--border-subtle)"
                        }
                        strokeWidth={isSelected || isParentOfActiveSub ? 2.2 : 1.5}
                        opacity={isConnected ? 1 : 0.5}
                        className="transition-[fill,stroke,opacity] duration-300"
                      />

                      <circle
                        r={isCore ? 5.5 : 4}
                        fill={
                          isSelected
                            ? "var(--text-on-gold)"
                            : categoryMeta[parent.category].dotColor
                        }
                      />

                      <text
                        y={parent.labelYOffset}
                        textAnchor="middle"
                        paintOrder="stroke"
                        stroke="var(--bg-primary)"
                        strokeWidth="6"
                        strokeLinejoin="round"
                        className="select-none text-[13px] font-semibold"
                        fill={
                          isSelected || isParentOfActiveSub
                            ? "var(--accent-gold-ink)"
                            : "var(--text-primary)"
                        }
                        opacity={isConnected ? 1 : 0.6}
                      >
                        {parent.label}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Quick-select domain pills */}
          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-3">
            {positionedNodes.map((node) => {
              const active = node.id === activeParentId;
              return (
                <button
                  key={node.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectParent(node.id)}
                  className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                    active
                      ? "border-[var(--accent-gold)] bg-[var(--brand-gold-btn)] font-semibold text-[var(--text-on-gold)]"
                      : "border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {node.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Nested Reflection Detail Panel */}
        <div
          aria-live="polite"
          className="surface-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 xl:col-span-5"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeParent.id}-${activeSub?.id ?? "root"}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="flex h-full flex-col justify-between gap-6"
            >
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide ${
                      categoryMeta[activeParent.category].badgeClass
                    }`}
                  >
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    {categoryMeta[activeParent.category].label}
                  </span>

                  <div className="flex items-center gap-1 font-sans text-xs text-[var(--text-muted)]">
                    <button
                      type="button"
                      onClick={() => handleSelectParent(activeParent.id)}
                      className={`transition-colors hover:text-[var(--accent-gold-ink)] ${
                        !activeSub ? "font-semibold text-[var(--accent-gold-ink)]" : ""
                      }`}
                    >
                      {activeParent.label}
                    </button>
                    {activeSub && (
                      <>
                        <ChevronRight className="h-3 w-3" aria-hidden="true" />
                        <span className="font-semibold text-[var(--accent-gold-ink)]">
                          {activeSub.label}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <h3 className="font-serif text-3xl font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                  {displayedTitle}
                </h3>

                <p className="mt-2 text-sm font-medium text-[var(--accent-gold-ink)]">
                  {displayedShort}
                </p>

                <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  {displayedReflection}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {displayedKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Nested Sub-branches Selector */}
              <div className="space-y-5 border-t border-[var(--border-subtle)] pt-5">
                <div>
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
                      <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                      {ui.graphBranchesIn ?? "Cabang di dalam"} {activeParent.label}
                    </span>
                    {activeSub && (
                      <button
                        type="button"
                        onClick={() => setActiveSubId(null)}
                        className="text-xs text-[var(--text-muted)] underline-offset-4 hover:text-[var(--accent-gold-ink)] hover:underline"
                      >
                        {ui.graphBackToMain ?? "Kembali ke topik utama"}
                      </button>
                    )}
                  </div>

                  <div className="space-y-2">
                    {activeParent.positionedChildren.map((child) => {
                      const selected = activeSubId === child.id;
                      return (
                        <button
                          key={child.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() =>
                            handleSelectSub(activeParent.id, child.id)
                          }
                          className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                            selected
                              ? "border-[var(--accent-gold)] bg-[var(--accent-gold-soft)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 hover:border-[var(--border-strong)]"
                          }`}
                        >
                          <div>
                            <div
                              className={`text-sm font-semibold ${
                                selected
                                  ? "text-[var(--accent-gold-ink)]"
                                  : "text-[var(--text-primary)]"
                              }`}
                            >
                              {child.label}
                            </div>
                            <div className="mt-0.5 line-clamp-1 text-xs text-[var(--text-muted)]">
                              {child.shortDesc}
                            </div>
                          </div>
                          <ChevronRight
                            className={`h-4 w-4 shrink-0 ${
                              selected
                                ? "text-[var(--accent-gold-ink)]"
                                : "text-[var(--text-muted)]"
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Cross-domain Connections */}
                <div>
                  <div className="mb-2 flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    <Compass
                      className="h-3.5 w-3.5 text-[var(--accent-gold-ink)]"
                      aria-hidden="true"
                    />
                    {ui.graphCrossDomain ?? "Terhubung Lintas Bidang"} ({activeConnections.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeConnections.map((conn) => (
                      <button
                        key={conn.id}
                        type="button"
                        onClick={() => handleSelectParent(conn.id)}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 px-2.5 py-1 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-gold-ink)]"
                        title={conn.relation}
                      >
                        {conn.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
