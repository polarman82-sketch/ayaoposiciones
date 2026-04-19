"use client";

import { useParams, useRouter } from "next/navigation";
import AuthGuard from "@/components/AuthGuard";
import { ArrowLeft, BookOpen, Download } from "lucide-react";
import { useContent } from "@/hooks/useContent";

export default function TemaDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { temas } = useContent();
  const tema = temas.find((t) => t.id === params.id);

  if (!tema) {
    return (
      <AuthGuard>
        <div className="page-container text-center py-20">
          <p className="text-slate-500">Tema no encontrado.</p>
          <button onClick={() => router.back()} className="btn-primary mt-4">
            Volver
          </button>
        </div>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <div className="page-container">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center hover:bg-slate-200 transition-colors"
          >
            <ArrowLeft size={20} className="text-slate-600" />
          </button>
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-bold text-slate-900 truncate">
              Tema {tema.numero}
            </h2>
            <span className="badge-blue">{tema.categoria}</span>
          </div>
        </div>

        {/* Título */}
        <div className="card mb-4 flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
            <BookOpen size={24} className="text-blue-600" />
          </div>
          <div>
            <h1 className="font-bold text-slate-900">{tema.titulo}</h1>
            <p className="text-sm text-slate-500">{tema.descripcion}</p>
          </div>
        </div>

        {/* Descargar PDF si existe */}
        {(tema as any).pdfUrl && (
          <a
            href={(tema as any).pdfUrl}
            download
            className="card mb-4 flex items-center gap-3 text-blue-600 hover:text-blue-700"
          >
            <Download size={20} />
            <span className="text-sm font-medium">Descargar PDF original</span>
          </a>
        )}

        {/* Contenido */}
        <div className="card">
          <div className="prose prose-sm prose-slate max-w-none">
            {tema.contenido.split("\n").map((line, i) => {
              if (line.startsWith("# ")) {
                return (
                  <h1 key={i} className="text-xl font-bold text-slate-900 mt-4 mb-2">
                    {line.replace("# ", "")}
                  </h1>
                );
              }
              if (line.startsWith("## ")) {
                return (
                  <h2 key={i} className="text-lg font-bold text-slate-800 mt-4 mb-2">
                    {line.replace("## ", "")}
                  </h2>
                );
              }
              if (line.startsWith("- **")) {
                const match = line.match(/- \*\*(.+?)\*\*(.*)/) ;
                if (match) {
                  return (
                    <p key={i} className="ml-4 text-sm text-slate-700 mb-1">
                      • <strong>{match[1]}</strong>{match[2]}
                    </p>
                  );
                }
              }
              if (line.startsWith("- ")) {
                return (
                  <p key={i} className="ml-4 text-sm text-slate-700 mb-1">
                    • {line.replace("- ", "")}
                  </p>
                );
              }
              if (line.trim().match(/^\d+\./)) {
                return (
                  <p key={i} className="ml-4 text-sm text-slate-700 mb-1">
                    {line.trim()}
                  </p>
                );
              }
              if (line.trim() === "") return <div key={i} className="h-2" />;
              return (
                <p key={i} className="text-sm text-slate-700 mb-2">
                  {line}
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
