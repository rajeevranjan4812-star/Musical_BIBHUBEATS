import React, { useEffect, useMemo, useRef, useState } from 'react';
import DOMPurify from 'dompurify';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { SVG_LAYER_TEMPLATES } from '../data/svgTemplates';

interface LayerStudioPageProps {
  initialTemplateId?: string;
}

interface ParsedLayer {
  index: number;
  id: string;
  name: string;
  visible: boolean;
}

interface ParsedText {
  index: number;
  content: string;
}

const HEX_REGEX = /^#[0-9a-fA-F]{3,6}$/;

function normalizeHex(val: string): string | null {
  const trimmed = val.trim();
  if (!HEX_REGEX.test(trimmed)) return null;
  if (trimmed.length === 4) {
    const [, r, g, b] = trimmed;
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  return trimmed.toUpperCase();
}

function sanitizeSvgMarkup(raw: string): string {
  return DOMPurify.sanitize(raw, {
    USE_PROFILES: { svg: true },
  });
}

function inspectSvg(svgMarkup: string): {
  sanitized: string;
  layers: ParsedLayer[];
  texts: ParsedText[];
  colors: string[];
} {
  const sanitized = sanitizeSvgMarkup(svgMarkup);
  const parser = new DOMParser();
  const doc = parser.parseFromString(sanitized, 'image/svg+xml');
  const svgEl = doc.querySelector('svg');
  if (!svgEl) {
    return { sanitized: '', layers: [], texts: [], colors: [] };
  }

  // Ensure direct <g> children have stable IDs & readable names
  const groups = Array.from(svgEl.children).filter(
    (node) => node.tagName.toLowerCase() === 'g'
  );
  const layers: ParsedLayer[] = groups.map((g, idx) => {
    const id = g.getAttribute('id') || `layer-${idx + 1}`;
    const rawName =
      g.getAttribute('data-layer-name') ||
      g
        .getAttribute('id')
        ?.replace(/^layer[-_]?/i, '')
        .replace(/[-_]+/g, ' ') ||
      `Layer ${idx + 1}`;
    const name = rawName.charAt(0).toUpperCase() + rawName.slice(1);
    const visible =
      g.getAttribute('display') !== 'none' && g.getAttribute('visibility') !== 'hidden';
    return { index: idx, id, name, visible };
  });

  const textEls = Array.from(svgEl.querySelectorAll('text'));
  const texts: ParsedText[] = textEls.map((el, idx) => ({
    index: idx,
    content: el.textContent ?? '',
  }));

  const colorSet = new Set<string>();
  svgEl.querySelectorAll('[fill], [stroke]').forEach((el) => {
    const fill = el.getAttribute('fill');
    const stroke = el.getAttribute('stroke');
    if (fill) {
      const hex = normalizeHex(fill);
      if (hex) colorSet.add(hex);
    }
    if (stroke) {
      const hex = normalizeHex(stroke);
      if (hex) colorSet.add(hex);
    }
  });

  return {
    sanitized: new XMLSerializer().serializeToString(svgEl),
    layers,
    texts,
    colors: Array.from(colorSet).slice(0, 12),
  };
}

export function LayerStudioPage({ initialTemplateId }: LayerStudioPageProps) {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(
    initialTemplateId || SVG_LAYER_TEMPLATES[0].id
  );
  const [svgMarkup, setSvgMarkup] = useState<string>(() => {
    const match = SVG_LAYER_TEMPLATES.find((t) => t.id === initialTemplateId);
    return sanitizeSvgMarkup((match || SVG_LAYER_TEMPLATES[0]).svg);
  });
  const [activeTab, setActiveTab] = useState<'layers' | 'text' | 'colors'>('layers');
  const [copied, setCopied] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!initialTemplateId) return;
    const match = SVG_LAYER_TEMPLATES.find((t) => t.id === initialTemplateId);
    if (match) {
      setSelectedTemplateId(match.id);
      setSvgMarkup(sanitizeSvgMarkup(match.svg));
      setUploadError(null);
    }
  }, [initialTemplateId]);

  const parsed = useMemo(() => inspectSvg(svgMarkup), [svgMarkup]);

  const mutateSvg = (mutator: (svgEl: SVGSVGElement) => void) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(sanitizeSvgMarkup(svgMarkup), 'image/svg+xml');
    const svgEl = doc.querySelector('svg');
    if (!svgEl) return;
    mutator(svgEl);
    const serialized = new XMLSerializer().serializeToString(svgEl);
    setSvgMarkup(sanitizeSvgMarkup(serialized));
  };

  const handleToggleLayer = (layerIdx: number) => {
    mutateSvg((svgEl) => {
      const groups = Array.from(svgEl.children).filter(
        (n) => n.tagName.toLowerCase() === 'g'
      );
      const target = groups[layerIdx];
      if (!target) return;
      const hidden = target.getAttribute('display') === 'none';
      if (hidden) {
        target.removeAttribute('display');
        target.removeAttribute('visibility');
      } else {
        target.setAttribute('display', 'none');
      }
    });
  };

  const handleMoveLayer = (layerIdx: number, direction: -1 | 1) => {
    mutateSvg((svgEl) => {
      const groups = Array.from(svgEl.children).filter(
        (n) => n.tagName.toLowerCase() === 'g'
      );
      const swapIdx = layerIdx + direction;
      if (swapIdx < 0 || swapIdx >= groups.length) return;
      const a = groups[layerIdx];
      const b = groups[swapIdx];
      if (direction === -1) {
        svgEl.insertBefore(a, b);
      } else {
        svgEl.insertBefore(b, a);
      }
    });
  };

  const handleTextChange = (textIdx: number, nextValue: string) => {
    mutateSvg((svgEl) => {
      const textNodes = Array.from(svgEl.querySelectorAll('text'));
      if (textNodes[textIdx]) {
        textNodes[textIdx].textContent = nextValue;
      }
    });
  };

  const handleColorChange = (oldHex: string, newHex: string) => {
    const upperOld = oldHex.toUpperCase();
    const upperNew = newHex.toUpperCase();
    mutateSvg((svgEl) => {
      svgEl.querySelectorAll('[fill], [stroke]').forEach((el) => {
        const fill = el.getAttribute('fill');
        const stroke = el.getAttribute('stroke');
        if (fill && normalizeHex(fill) === upperOld) {
          el.setAttribute('fill', upperNew);
        }
        if (stroke && normalizeHex(stroke) === upperOld) {
          el.setAttribute('stroke', upperNew);
        }
      });
    });
  };

  const handleSelectTemplate = (templateId: string) => {
    const tpl = SVG_LAYER_TEMPLATES.find((t) => t.id === templateId);
    if (!tpl) return;
    setSelectedTemplateId(tpl.id);
    setSvgMarkup(sanitizeSvgMarkup(tpl.svg));
    setUploadError(null);
  };

  const handleReset = () => {
    const tpl = SVG_LAYER_TEMPLATES.find((t) => t.id === selectedTemplateId);
    if (tpl) {
      setSvgMarkup(sanitizeSvgMarkup(tpl.svg));
      setUploadError(null);
    }
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const clean = sanitizeSvgMarkup(text);
      const doc = new DOMParser().parseFromString(clean, 'image/svg+xml');
      if (!doc.querySelector('svg')) {
        setUploadError('Please upload a valid .svg graphic file.');
        return;
      }
      setSelectedTemplateId('custom');
      setSvgMarkup(clean);
    };
    reader.onerror = () => setUploadError('Could not read the selected file.');
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleDownload = () => {
    const blob = new Blob([parsed.sanitized], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bibhu-beats-${selectedTemplateId || 'artwork'}.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopySvg = async () => {
    try {
      await navigator.clipboard.writeText(parsed.sanitized);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="bg-black text-white w-full pt-20 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-8 lg:px-10">
      <div className="max-w-[1340px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-5 mb-6 sm:mb-8">
          <div>
            <h1 className="font-display text-2xl sm:text-4xl font-semibold tracking-[0.06em]">
              EDITABLE LAYER STUDIO
            </h1>
            <p className="text-xs sm:text-sm text-white/65 mt-1.5">
              Toggle and reorder SVG layers, edit headline typography live, restyle colors, and
              export clean vector artwork.
            </p>
          </div>

          <div className="grid grid-cols-3 sm:flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
            <input
              ref={fileInputRef}
              type="file"
              accept=".svg,image/svg+xml"
              onChange={handleUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="font-display text-[11px] sm:text-xs tracking-[0.08em] sm:tracking-[0.1em] border border-white/35 hover:border-white hover:bg-white/10 transition-colors px-2.5 sm:px-4 py-2.5 min-h-[44px] flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
            >
              <Upload className="w-3.5 h-3.5 shrink-0" />
              <span>IMPORT</span>
            </button>
            <button
              type="button"
              onClick={handleCopySvg}
              className="font-display text-[11px] sm:text-xs tracking-[0.08em] sm:tracking-[0.1em] border border-white/35 hover:border-white hover:bg-white/10 transition-colors px-2.5 sm:px-4 py-2.5 min-h-[44px] flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
            >
              {copied ? <Check className="w-3.5 h-3.5 shrink-0" /> : <Copy className="w-3.5 h-3.5 shrink-0" />}
              <span>{copied ? 'COPIED' : 'COPY'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="font-display text-[11px] sm:text-xs tracking-[0.08em] sm:tracking-[0.1em] bg-white text-black hover:bg-neutral-200 transition-colors px-2.5 sm:px-5 py-2.5 min-h-[44px] flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>EXPORT</span>
            </button>
          </div>
        </div>

        {uploadError && (
          <div className="mb-6 border border-red-400/50 bg-red-950/40 text-red-200 px-4 py-3 text-sm">
            {uploadError}
          </div>
        )}

        {/* Template Selector Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {SVG_LAYER_TEMPLATES.map((tpl) => {
            const active = selectedTemplateId === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleSelectTemplate(tpl.id)}
                className={`text-left px-4 py-3 border transition-colors ${
                  active
                    ? 'border-white bg-white text-black'
                    : 'border-white/20 bg-neutral-950 text-white hover:border-white/55'
                }`}
              >
                <div className="font-display text-sm tracking-[0.06em] uppercase">{tpl.name}</div>
                <div
                  className={`text-xs mt-0.5 ${active ? 'text-neutral-700' : 'text-white/55'}`}
                >
                  {tpl.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Workspace Split: Live Canvas + Editing Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.95fr] gap-8 items-start">
          {/* Live Sanitized SVG Canvas */}
          <div className="bg-neutral-950 border border-white/15 p-4 sm:p-8 flex items-center justify-center">
            <div
              className="w-full max-w-[580px] aspect-square shadow-2xl [&>svg]:w-full [&>svg]:h-full [&>svg]:block"
              dangerouslySetInnerHTML={{ __html: parsed.sanitized }}
            />
          </div>

          {/* Right Inspector Panel */}
          <div className="bg-[#0b0b0b] border border-white/15 flex flex-col">
            <div className="flex items-center justify-between border-b border-white/15 px-4 pt-3">
              <div className="flex items-center gap-6">
                {(['layers', 'text', 'colors'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`font-display text-xs sm:text-sm tracking-[0.1em] uppercase pb-3 border-b-2 transition-colors ${
                      activeTab === tab
                        ? 'border-white text-white'
                        : 'border-transparent text-white/55 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              {selectedTemplateId !== 'custom' && (
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset template"
                  className="text-white/60 hover:text-white pb-2.5 flex items-center gap-1.5 text-xs font-display tracking-[0.08em]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  RESET
                </button>
              )}
            </div>

            <div className="p-5 sm:p-6 min-h-[340px]">
              {activeTab === 'layers' && (
                <div className="space-y-2.5">
                  {parsed.layers.length === 0 ? (
                    <p className="text-sm text-white/60">
                      This SVG does not contain top-level &lt;g&gt; layer groups.
                    </p>
                  ) : (
                    parsed.layers.map((layer, idx) => (
                      <div
                        key={`${layer.id}-${idx}`}
                        className="flex items-center justify-between gap-3 border border-white/15 px-3.5 py-3 bg-black/50"
                      >
                        <div className="min-w-0">
                          <div
                            className={`text-sm truncate ${
                              layer.visible ? 'text-white' : 'text-white/40 line-through'
                            }`}
                          >
                            {layer.name}
                          </div>
                          <div className="text-[11px] text-white/45 tabular-nums">
                            Order {idx + 1} of {parsed.layers.length}
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleMoveLayer(idx, -1)}
                            disabled={idx === 0}
                            aria-label={`Move ${layer.name} backward`}
                            className="w-10 h-10 flex items-center justify-center text-white/75 hover:text-white disabled:opacity-25 transition-colors"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveLayer(idx, 1)}
                            disabled={idx === parsed.layers.length - 1}
                            aria-label={`Move ${layer.name} forward`}
                            className="w-10 h-10 flex items-center justify-center text-white/75 hover:text-white disabled:opacity-25 transition-colors"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleLayer(idx)}
                            aria-label={
                              layer.visible ? `Hide ${layer.name}` : `Show ${layer.name}`
                            }
                            className="w-10 h-10 flex items-center justify-center text-white/75 hover:text-white transition-colors"
                          >
                            {layer.visible ? (
                              <Eye className="w-4 h-4" />
                            ) : (
                              <EyeOff className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'text' && (
                <div className="space-y-4">
                  {parsed.texts.length === 0 ? (
                    <p className="text-sm text-white/60">
                      This SVG does not contain editable &lt;text&gt; elements.
                    </p>
                  ) : (
                    parsed.texts.map((item) => (
                      <label key={item.index} className="block">
                        <span className="block font-display text-[11px] tracking-[0.12em] text-white/55 mb-1.5">
                          TEXT LINE {item.index + 1}
                        </span>
                        <input
                          type="text"
                          value={item.content}
                          onChange={(e) => handleTextChange(item.index, e.target.value)}
                          className="w-full bg-black border border-white/25 focus:border-white px-3.5 py-3 text-base sm:text-sm text-white outline-none transition-colors"
                        />
                      </label>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'colors' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {parsed.colors.length === 0 ? (
                    <p className="text-sm text-white/60 col-span-full">
                      No hex colors detected in this artwork.
                    </p>
                  ) : (
                    parsed.colors.map((hex) => (
                      <label
                        key={hex}
                        className="flex items-center justify-between gap-3 border border-white/15 bg-black/50 px-3 py-2.5 cursor-pointer hover:border-white/40 transition-colors"
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className="w-6 h-6 border border-white/30 shrink-0"
                            style={{ backgroundColor: hex }}
                          />
                          <span className="font-mono text-xs text-white/85 tabular-nums">
                            {hex}
                          </span>
                        </span>
                        <input
                          type="color"
                          value={hex}
                          onChange={(e) => handleColorChange(hex, e.target.value)}
                          className="w-7 h-7 bg-transparent border-0 cursor-pointer"
                          aria-label={`Change color ${hex}`}
                        />
                      </label>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
