import fs from "fs";
import path from "path";
import { Tema, Podcast, Resumen, Cuestionario } from "@/data/content";

export interface UploadedContent {
  temas: Tema[];
  podcasts: Podcast[];
  resumenes: Resumen[];
  cuestionarios: Cuestionario[];
}

const STORAGE_PATH = path.join(process.cwd(), "data", "uploaded-content.json");

function ensureStorageExists() {
  const dir = path.dirname(STORAGE_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(STORAGE_PATH)) {
    const empty: UploadedContent = {
      temas: [],
      podcasts: [],
      resumenes: [],
      cuestionarios: [],
    };
    fs.writeFileSync(STORAGE_PATH, JSON.stringify(empty, null, 2), "utf-8");
  }
}

export function readStorage(): UploadedContent {
  ensureStorageExists();
  const raw = fs.readFileSync(STORAGE_PATH, "utf-8");
  return JSON.parse(raw);
}

export function writeStorage(data: UploadedContent) {
  ensureStorageExists();
  fs.writeFileSync(STORAGE_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export function addTema(tema: Tema) {
  const data = readStorage();
  data.temas.push(tema);
  writeStorage(data);
}

export function addPodcast(podcast: Podcast) {
  const data = readStorage();
  data.podcasts.push(podcast);
  writeStorage(data);
}

export function addResumen(resumen: Resumen) {
  const data = readStorage();
  data.resumenes.push(resumen);
  writeStorage(data);
}

export function addCuestionario(cuestionario: Cuestionario) {
  const data = readStorage();
  data.cuestionarios.push(cuestionario);
  writeStorage(data);
}

export function deleteItem(type: keyof UploadedContent, id: string): boolean {
  const data = readStorage();
  const arr = data[type] as { id: string }[];
  const index = arr.findIndex((item) => item.id === id);
  if (index === -1) return false;
  arr.splice(index, 1);
  writeStorage(data);
  return true;
}

export function saveUploadedFile(
  buffer: Buffer,
  folder: string,
  filename: string
): string {
  const uploadsDir = path.join(process.cwd(), "public", "uploads", folder);
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  const safeName = `${Date.now()}-${filename.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
  const filePath = path.join(uploadsDir, safeName);
  fs.writeFileSync(filePath, buffer);
  return `/uploads/${folder}/${safeName}`;
}
