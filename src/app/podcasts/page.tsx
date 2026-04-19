"use client";

import AuthGuard from "@/components/AuthGuard";
import { Headphones, Play, Clock, Calendar } from "lucide-react";
import { useContent } from "@/hooks/useContent";

export default function PodcastsPage() {
  const { podcasts } = useContent();

  return (
    <AuthGuard>
      <div className="page-container">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
            <Headphones size={22} className="text-purple-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Podcasts</h2>
            <p className="text-sm text-slate-500">
              {podcasts.length} episodios disponibles
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {podcasts.map((podcast) => (
            <div key={podcast.id} className="card">
              <div className="flex items-start gap-3">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Play size={24} className="text-white ml-0.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-900 text-sm">
                    {podcast.titulo}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    {podcast.descripcion}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <Clock size={12} />
                      {podcast.duracion}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <Calendar size={12} />
                      {new Date(podcast.fecha).toLocaleDateString("es-ES", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <span className="badge-purple mt-2">{podcast.categoria}</span>
                </div>
              </div>

              {/* Reproductor */}
              <div className="mt-3 bg-purple-50 rounded-xl p-3">
                {podcast.audioUrl ? (
                  <audio
                    controls
                    className="w-full h-10"
                    src={podcast.audioUrl}
                  >
                    Tu navegador no soporta audio.
                  </audio>
                ) : (
                  <>
                    <div className="flex items-center gap-3">
                      <button className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0 hover:bg-purple-700 transition-colors">
                        <Play size={16} className="text-white ml-0.5" />
                      </button>
                      <div className="flex-1">
                        <div className="h-1.5 bg-purple-200 rounded-full">
                          <div className="h-1.5 bg-purple-600 rounded-full w-0" />
                        </div>
                      </div>
                      <span className="text-xs text-purple-600 font-medium">
                        {podcast.duracion}
                      </span>
                    </div>
                    <p className="text-xs text-purple-500 text-center mt-2">
                      Audio disponible próximamente
                    </p>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AuthGuard>
  );
}
