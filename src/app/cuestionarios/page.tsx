"use client";

import Link from "next/link";
import AuthGuard from "@/components/AuthGuard";
import { ClipboardList, ChevronRight, Clock, HelpCircle } from "lucide-react";
import { useContent } from "@/hooks/useContent";

export default function CuestionariosPage() {
  const { cuestionarios } = useContent();

  return (
    <AuthGuard>
      <div className="page-container">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center">
            <ClipboardList size={22} className="text-orange-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Cuestionarios</h2>
            <p className="text-sm text-slate-500">
              {cuestionarios.length} tests disponibles
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {cuestionarios.map((quiz) => (
            <Link key={quiz.id} href={`/cuestionarios/${quiz.id}`}>
              <div className="card flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <ClipboardList size={24} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-900 text-sm">
                    {quiz.titulo}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {quiz.descripcion}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <HelpCircle size={12} />
                      {quiz.preguntas.length} preguntas
                    </span>
                    {quiz.tiempoLimite && (
                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <Clock size={12} />
                        {quiz.tiempoLimite} min
                      </span>
                    )}
                  </div>
                  <span className="badge-orange mt-1.5">{quiz.categoria}</span>
                </div>
                <ChevronRight
                  size={18}
                  className="text-slate-300 flex-shrink-0"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AuthGuard>
  );
}
