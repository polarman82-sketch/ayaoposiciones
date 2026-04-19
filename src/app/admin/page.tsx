"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  Shield,
  BookOpen,
  Headphones,
  FileText,
  ClipboardList,
  Upload,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Loader2,
  Download,
} from "lucide-react";
import { useContent } from "@/hooks/useContent";

type Tab = "temas" | "podcasts" | "resumenes" | "cuestionarios";

interface UploadStatus {
  type: "success" | "error";
  message: string;
}

export default function AdminPage() {
  const { user, isAdmin } = useAuth();
  const router = useRouter();
  const { temas, podcasts, resumenes, cuestionarios, refresh } = useContent();
  const [activeTab, setActiveTab] = useState<Tab>("temas");
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<UploadStatus | null>(null);

  if (!user) {
    router.push("/");
    return null;
  }

  if (!isAdmin) {
    return (
      <div className="page-container text-center py-20">
        <Shield size={48} className="text-red-400 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-slate-900">Acceso denegado</h2>
        <p className="text-slate-500 mt-2">
          Necesitas permisos de administrador.
        </p>
        <button onClick={() => router.push("/dashboard")} className="btn-primary mt-4">
          Volver al inicio
        </button>
      </div>
    );
  }

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: "temas", label: "Temas", icon: <BookOpen size={16} /> },
    { key: "podcasts", label: "Podcasts", icon: <Headphones size={16} /> },
    { key: "resumenes", label: "Resúmenes", icon: <FileText size={16} /> },
    { key: "cuestionarios", label: "Tests", icon: <ClipboardList size={16} /> },
  ];

  const handleDelete = async (type: string, id: string) => {
    if (!confirm("¿Eliminar este elemento?")) return;
    try {
      const res = await fetch("/api/admin/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, id }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({ type: "success", message: "Eliminado correctamente" });
        refresh();
      } else {
        setStatus({ type: "error", message: data.error });
      }
    } catch {
      setStatus({ type: "error", message: "Error de conexión" });
    }
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => router.push("/dashboard")}
          className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center"
        >
          <ArrowLeft size={20} className="text-slate-600" />
        </button>
        <div className="flex items-center gap-2 flex-1">
          <Shield size={22} className="text-primary-600" />
          <h1 className="text-xl font-bold text-slate-900">Admin</h1>
        </div>
      </div>

      {/* Status message */}
      {status && (
        <div
          className={`flex items-center gap-2 p-3 rounded-xl mb-4 ${
            status.type === "success"
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 size={18} />
          ) : (
            <AlertCircle size={18} />
          )}
          <span className="text-sm">{status.message}</span>
          <button onClick={() => setStatus(null)} className="ml-auto text-xs underline">
            Cerrar
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl mb-6 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium flex-1 justify-center transition-all ${
              activeTab === tab.key
                ? "bg-white text-primary-600 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "temas" && (
        <TemasTab
          temas={temas}
          uploading={uploading}
          setUploading={setUploading}
          setStatus={setStatus}
          refresh={refresh}
          onDelete={handleDelete}
        />
      )}
      {activeTab === "podcasts" && (
        <PodcastsTab
          podcasts={podcasts}
          uploading={uploading}
          setUploading={setUploading}
          setStatus={setStatus}
          refresh={refresh}
          onDelete={handleDelete}
        />
      )}
      {activeTab === "resumenes" && (
        <ResumenesTab
          resumenes={resumenes}
          temas={temas}
          uploading={uploading}
          setUploading={setUploading}
          setStatus={setStatus}
          refresh={refresh}
          onDelete={handleDelete}
        />
      )}
      {activeTab === "cuestionarios" && (
        <CuestionariosTab
          cuestionarios={cuestionarios}
          uploading={uploading}
          setUploading={setUploading}
          setStatus={setStatus}
          refresh={refresh}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

// ============================================================
// TEMAS TAB
// ============================================================
function TemasTab({
  temas,
  uploading,
  setUploading,
  setStatus,
  refresh,
  onDelete,
}: any) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [titulo, setTitulo] = useState("");
  const [numero, setNumero] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [categoria, setCategoria] = useState("");

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    const file = fileRef.current?.files?.[0];
    if (!file) return;

    setUploading(true);
    setStatus(null);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("titulo", titulo);
    fd.append("numero", numero);
    fd.append("descripcion", descripcion);
    fd.append("categoria", categoria);

    try {
      const res = await fetch("/api/admin/temas", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok) {
        setStatus({ type: "success", message: `Tema "${titulo}" subido correctamente` });
        setTitulo("");
        setNumero("");
        setDescripcion("");
        setCategoria("");
        if (fileRef.current) fileRef.current.value = "";
        refresh();
      } else {
        setStatus({ type: "error", message: data.error });
      }
    } catch {
      setStatus({ type: "error", message: "Error de conexión" });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleUpload} className="card mb-6 space-y-3">
        <h3 className="font-bold text-slate-900 flex items-center gap-2">
          <Upload size={18} className="text-blue-600" />
          Subir Tema (PDF)
        </h3>
        <input
          type="text"
          placeholder="Título del tema"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          className="input-field"
          required
        />
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Nº"
            value={numero}
            onChange={(e) => setNumero(e.target.value)}
            className="input-field w-20"
            required
          />
          <input
            type="text"
            placeholder="Categoría"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className="input-field flex-1"
            required
          />
        </div>
        <input
          type="text"
          placeholder="Descripción breve"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          className="input-field"
          required
        />
        <input
          ref={fileRef}
          type="file"
          accept=".pdf"
          className="input-field text-sm"
          required
        />
        <button type="submit" disabled={uploading} className="btn-primary w-full flex items-center justify-center gap-2">
          {uploading ? <Loader2 size={18} className="animate-spin" /> : <Upload size={18} />}
          {uploading ? "Subiendo..." : "Subir tema"}
        </button>
      </form>

      <h3 className="section-title">Temas existentes ({temas.length})</h3>
      <div className="space-y-2">
        {temas.map((t: any) => (
          <div key={t.id} className="card py-3 flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">
                Tema {t.numero}: {t.titulo}
              </p>
              <p className="text-xs text-slate-500">{t.categoria}</p>
            </div>
            {t.pdfUrl && (
              <a href={t.pdfUrl} download className="text-blue-500 hover:text-blue-700">
                <Download size={16} />
              </a>
            )}
            {t.id.startsWith("tema-upload") && (
              <button onClick={() => onDelete("temas", t.id)} className="text-red-400 hover:text-red-600">
                <Trash2 size={16} />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// PODCASTS TAB
// ============================================================
function PodcastsTab({
  podcasts,
  uploading,
  setUploading,
  setStatus,
  refresh,
  onDelete,
}: any) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [categoria, setCategoria] = useState("");
  const [duracion, setDuracion] = useState("");

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    const file = fileRef.current?.files?.[0];
    if (!file) return;

    setUploading(true);
    setStatus(null);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("titulo", titulo);
    fd.append("descripcion", descripcion);
    fd.append("categoria", categoria);
    fd.append("duracion", duracion);

    try {
      const res = await fetch("/api/admin/podcasts", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok) {
        setStatus({ type: "success", message: `Podcast "${titulo}" subido correctamente` });
        setTitulo("");
        setDescripcion("");
        setCategoria("");
        setDuracion("");
        if (fileRef.current) fileRef.current.value = "";
        refresh();
      } else {
        setStatus({ type: "error", message: data.error });
      }
    } catch {
      setStatus({ type: "error", message: "Error de conexión" });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleUpload} className="card mb-6 space-y-3">
        <h3 className="font-bold text-slate-900 flex items-center gap-2">
          <Upload size={18} className="text-purple-600" />
          Subir Podcast (Audio)
        </h3>
        <input
          type="text"
          placeholder="Título del podcast"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          className="input-field"
          required
        />
        <input
          type="text"
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          className="input-field"
        />
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Duración (ej: 25:30)"
            value={duracion}
            onChange={(e) => setDuracion(e.target.value)}
            className="input-field flex-1"
          />
          <input
            type="text"
            placeholder="Categoría"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className="input-field flex-1"
            required
          />
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="audio/*,.mp3,.wav,.ogg,.m4a"
          className="input-field text-sm"
          required
        />
        <button type="submit" disabled={uploading} className="btn-primary w-full flex items-center justify-center gap-2">
          {uploading ? <Loader2 size={18} className="animate-spin" /> : <Upload size={18} />}
          {uploading ? "Subiendo..." : "Subir podcast"}
        </button>
      </form>

      <h3 className="section-title">Podcasts existentes ({podcasts.length})</h3>
      <div className="space-y-2">
        {podcasts.map((p: any) => (
          <div key={p.id} className="card py-3 flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">{p.titulo}</p>
              <p className="text-xs text-slate-500">{p.duracion} · {p.categoria}</p>
            </div>
            {p.id.startsWith("podcast-upload") && (
              <button onClick={() => onDelete("podcasts", p.id)} className="text-red-400 hover:text-red-600">
                <Trash2 size={16} />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// RESÚMENES TAB
// ============================================================
function ResumenesTab({
  resumenes,
  temas,
  uploading,
  setUploading,
  setStatus,
  refresh,
  onDelete,
}: any) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [titulo, setTitulo] = useState("");
  const [temaRelacionado, setTemaRelacionado] = useState("");
  const [categoria, setCategoria] = useState("");

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    const file = fileRef.current?.files?.[0];
    if (!file) return;

    setUploading(true);
    setStatus(null);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("titulo", titulo);
    fd.append("temaRelacionado", temaRelacionado);
    fd.append("categoria", categoria);

    try {
      const res = await fetch("/api/admin/resumenes", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok) {
        setStatus({ type: "success", message: `Resumen "${titulo}" subido correctamente` });
        setTitulo("");
        setTemaRelacionado("");
        setCategoria("");
        if (fileRef.current) fileRef.current.value = "";
        refresh();
      } else {
        setStatus({ type: "error", message: data.error });
      }
    } catch {
      setStatus({ type: "error", message: "Error de conexión" });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleUpload} className="card mb-6 space-y-3">
        <h3 className="font-bold text-slate-900 flex items-center gap-2">
          <Upload size={18} className="text-emerald-600" />
          Subir Resumen (PDF)
        </h3>
        <input
          type="text"
          placeholder="Título del resumen"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          className="input-field"
          required
        />
        <select
          value={temaRelacionado}
          onChange={(e) => setTemaRelacionado(e.target.value)}
          className="input-field"
        >
          <option value="">Sin tema relacionado</option>
          {temas.map((t: any) => (
            <option key={t.id} value={t.id}>
              Tema {t.numero}: {t.titulo}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Categoría"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          className="input-field"
          required
        />
        <input
          ref={fileRef}
          type="file"
          accept=".pdf"
          className="input-field text-sm"
          required
        />
        <button type="submit" disabled={uploading} className="btn-primary w-full flex items-center justify-center gap-2">
          {uploading ? <Loader2 size={18} className="animate-spin" /> : <Upload size={18} />}
          {uploading ? "Subiendo..." : "Subir resumen"}
        </button>
      </form>

      <h3 className="section-title">Resúmenes existentes ({resumenes.length})</h3>
      <div className="space-y-2">
        {resumenes.map((r: any) => (
          <div key={r.id} className="card py-3 flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">{r.titulo}</p>
              <p className="text-xs text-slate-500">{r.categoria}</p>
            </div>
            {r.pdfUrl && (
              <a href={r.pdfUrl} download className="text-emerald-500 hover:text-emerald-700">
                <Download size={16} />
              </a>
            )}
            {r.id.startsWith("resumen-upload") && (
              <button onClick={() => onDelete("resumenes", r.id)} className="text-red-400 hover:text-red-600">
                <Trash2 size={16} />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// CUESTIONARIOS TAB
// ============================================================
function CuestionariosTab({
  cuestionarios,
  uploading,
  setUploading,
  setStatus,
  refresh,
  onDelete,
}: any) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [categoria, setCategoria] = useState("");
  const [tiempoLimite, setTiempoLimite] = useState("");

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    const file = fileRef.current?.files?.[0];
    if (!file) return;

    setUploading(true);
    setStatus(null);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("titulo", titulo);
    fd.append("descripcion", descripcion);
    fd.append("categoria", categoria);
    if (tiempoLimite) fd.append("tiempoLimite", tiempoLimite);

    try {
      const res = await fetch("/api/admin/cuestionarios", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok) {
        setStatus({
          type: "success",
          message: `Cuestionario "${titulo}" creado con ${data.preguntasDetectadas} preguntas detectadas`,
        });
        setTitulo("");
        setDescripcion("");
        setCategoria("");
        setTiempoLimite("");
        if (fileRef.current) fileRef.current.value = "";
        refresh();
      } else {
        setStatus({ type: "error", message: data.error });
      }
    } catch {
      setStatus({ type: "error", message: "Error de conexión" });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleUpload} className="card mb-6 space-y-3">
        <h3 className="font-bold text-slate-900 flex items-center gap-2">
          <Upload size={18} className="text-orange-600" />
          Subir Cuestionario (PDF)
        </h3>

        {/* Formato esperado */}
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 text-xs text-orange-800">
          <p className="font-bold mb-1">Formato del PDF:</p>
          <pre className="whitespace-pre-wrap font-mono text-[11px] leading-relaxed">
{`1. ¿Texto de la pregunta?
a) Primera opción
b) Segunda opción
c) Tercera opción
d) Cuarta opción
Correcta: c
Explicación: Texto explicativo.

2. ¿Siguiente pregunta?
...`}
          </pre>
        </div>

        <input
          type="text"
          placeholder="Título del cuestionario"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          className="input-field"
          required
        />
        <input
          type="text"
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          className="input-field"
        />
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Categoría"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className="input-field flex-1"
            required
          />
          <input
            type="number"
            placeholder="Min."
            value={tiempoLimite}
            onChange={(e) => setTiempoLimite(e.target.value)}
            className="input-field w-20"
          />
        </div>
        <input
          ref={fileRef}
          type="file"
          accept=".pdf"
          className="input-field text-sm"
          required
        />
        <button type="submit" disabled={uploading} className="btn-primary w-full flex items-center justify-center gap-2">
          {uploading ? <Loader2 size={18} className="animate-spin" /> : <Upload size={18} />}
          {uploading ? "Procesando PDF..." : "Subir y crear test"}
        </button>
      </form>

      <h3 className="section-title">Cuestionarios existentes ({cuestionarios.length})</h3>
      <div className="space-y-2">
        {cuestionarios.map((q: any) => (
          <div key={q.id} className="card py-3 flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">{q.titulo}</p>
              <p className="text-xs text-slate-500">
                {q.preguntas.length} preguntas · {q.categoria}
              </p>
            </div>
            {q.id.startsWith("quiz-upload") && (
              <button onClick={() => onDelete("cuestionarios", q.id)} className="text-red-400 hover:text-red-600">
                <Trash2 size={16} />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
