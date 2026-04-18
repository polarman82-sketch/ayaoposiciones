"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import AuthGuard from "@/components/AuthGuard";
import {
  BookOpen,
  Headphones,
  FileText,
  ClipboardList,
  TrendingUp,
  ChevronRight,
} from "lucide-react";
import { temas, podcasts, resumenes, cuestionarios } from "@/data/content";

const sections = [
  {
    href: "/temas",
    label: "Temas",
    icon: BookOpen,
    count: temas.length,
    color: "bg-blue-500",
    lightColor: "bg-blue-50",
    textColor: "text-blue-600",
    description: "Material de estudio completo",
  },
  {
    href: "/podcasts",
    label: "Podcasts",
    icon: Headphones,
    count: podcasts.length,
    color: "bg-purple-500",
    lightColor: "bg-purple-50",
    textColor: "text-purple-600",
    description: "Aprende escuchando",
  },
  {
    href: "/resumenes",
    label: "Resúmenes",
    icon: FileText,
    count: resumenes.length,
    color: "bg-emerald-500",
    lightColor: "bg-emerald-50",
    textColor: "text-emerald-600",
    description: "Ideas clave y esquemas",
  },
  {
    href: "/cuestionarios",
    label: "Tests",
    icon: ClipboardList,
    count: cuestionarios.length,
    color: "bg-orange-500",
    lightColor: "bg-orange-50",
    textColor: "text-orange-600",
    description: "Pon a prueba tus conocimientos",
  },
];

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <AuthGuard>
      <div className="page-container">
        {/* Saludo */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900">
            ¡Hola, {user?.name || "Estudiante"}! 👋
          </h2>
          <p className="text-slate-500 mt-1">¿Qué quieres estudiar hoy?</p>
        </div>

        {/* Stats rápidas */}
        <div className="card mb-6 flex items-center gap-3 bg-gradient-to-r from-primary-500 to-primary-700 text-white border-none">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <TrendingUp size={22} />
          </div>
          <div>
            <p className="text-sm text-primary-100">Contenido disponible</p>
            <p className="font-bold text-lg">
              {temas.length} temas · {cuestionarios.reduce((acc, q) => acc + q.preguntas.length, 0)} preguntas
            </p>
          </div>
        </div>

        {/* Secciones */}
        <h3 className="section-title">Secciones</h3>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <Link key={section.href} href={section.href}>
                <div className="card flex flex-col items-start gap-3 h-full">
                  <div
                    className={`w-11 h-11 ${section.lightColor} rounded-xl flex items-center justify-center`}
                  >
                    <Icon size={22} className={section.textColor} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      {section.label}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {section.description}
                    </p>
                  </div>
                  <span className="badge-blue mt-auto">
                    {section.count} {section.count === 1 ? "item" : "items"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Último contenido */}
        <h3 className="section-title">Últimos podcasts</h3>
        <div className="space-y-3">
          {podcasts.slice(0, 3).map((podcast) => (
            <Link key={podcast.id} href="/podcasts">
              <div className="card flex items-center gap-3">
                <div className="w-11 h-11 bg-purple-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Headphones size={20} className="text-purple-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-slate-900 text-sm truncate">
                    {podcast.titulo}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {podcast.duracion} · {podcast.categoria}
                  </p>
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
