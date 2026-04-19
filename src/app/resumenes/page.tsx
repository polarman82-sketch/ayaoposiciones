"use client";

import { useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import { FileText, ChevronDown, ChevronUp, Download } from "lucide-react";
import { useContent } from "@/hooks/useContent";

export default function ResumenesPage() {
  const { resumenes, temas } = useContent();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <AuthGuard>
      <div className="page-container">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
            <FileText size={22} className="text-emerald-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Resúmenes</h2>
            <p className="text-sm text-slate-500">
              {resumenes.length} resúmenes disponibles
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {resumenes.map((resumen) => {
            const temaRel = temas.find((t) => t.id === resumen.temaRelacionado);
            const isExpanded = expandedId === resumen.id;

            return (
              <div key={resumen.id} className="card">
                <button
                  onClick={() => toggleExpand(resumen.id)}
                  className="w-full text-left"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center flex-shrink-0">
                        <FileText size={18} className="text-emerald-600" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-slate-900 text-sm truncate">
                          {resumen.titulo}
                        </h3>
                        {temaRel && (
                          <p className="text-xs text-slate-500">
                            Tema {temaRel.numero}: {temaRel.titulo}
                          </p>
                        )}
                        <span className="badge-green mt-1">
                          {resumen.categoria}
                        </span>
                      </div>
                    </div>
                    <div className="flex-shrink-0 ml-2">
                      {isExpanded ? (
                        <ChevronUp size={18} className="text-slate-400" />
                      ) : (
                        <ChevronDown size={18} className="text-slate-400" />
                      )}
                    </div>
                  </div>
                </button>

                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <div className="prose prose-sm prose-slate max-w-none">
                      {resumen.contenido.split("\n").map((line, i) => {
                        if (line.startsWith("## ")) {
                          return (
                            <h3
                              key={i}
                              className="text-base font-bold text-slate-800 mt-3 mb-2"
                            >
                              {line.replace("## ", "")}
                            </h3>
                          );
                        }
                        if (line.startsWith("- **")) {
                          const match = line.match(/- \*\*(.+?)\*\*(.*)/);
                          if (match) {
                            return (
                              <p
                                key={i}
                                className="ml-3 text-sm text-slate-700 mb-1"
                              >
                                • <strong>{match[1]}</strong>
                                {match[2]}
                              </p>
                            );
                          }
                        }
                        if (line.startsWith("- ")) {
                          return (
                            <p
                              key={i}
                              className="ml-3 text-sm text-slate-700 mb-1"
                            >
                              • {line.replace("- ", "")}
                            </p>
                          );
                        }
                        if (line.startsWith("  - ")) {
                          return (
                            <p
                              key={i}
                              className="ml-6 text-sm text-slate-600 mb-1"
                            >
                              ◦ {line.replace("  - ", "")}
                            </p>
                          );
                        }
                        if (line.trim() === "") return <div key={i} className="h-1" />;
                        return (
                          <p key={i} className="text-sm text-slate-700 mb-1">
                            {line}
                          </p>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </AuthGuard>
  );
}
