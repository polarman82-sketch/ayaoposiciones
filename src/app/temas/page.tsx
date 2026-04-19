"use client";

import Link from "next/link";
import AuthGuard from "@/components/AuthGuard";
import { BookOpen, ChevronRight } from "lucide-react";
import { useContent } from "@/hooks/useContent";

export default function TemasPage() {
  const { temas } = useContent();

  return (
    <AuthGuard>
      <div className="page-container">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
            <BookOpen size={22} className="text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Temas</h2>
            <p className="text-sm text-slate-500">{temas.length} temas disponibles</p>
          </div>
        </div>

        <div className="space-y-3">
          {temas.map((tema) => (
            <Link key={tema.id} href={`/temas/${tema.id}`}>
              <div className="card flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-600 font-bold text-lg">
                    {tema.numero}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-900 text-sm">
                    {tema.titulo}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                    {tema.descripcion}
                  </p>
                  <span className="badge-blue mt-1.5">{tema.categoria}</span>
                </div>
                <ChevronRight size={18} className="text-slate-300 flex-shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AuthGuard>
  );
}
