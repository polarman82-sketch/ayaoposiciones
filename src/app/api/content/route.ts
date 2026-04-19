import { NextResponse } from "next/server";
import { readStorage } from "@/lib/storage";
import {
  temas as staticTemas,
  podcasts as staticPodcasts,
  resumenes as staticResumenes,
  cuestionarios as staticCuestionarios,
} from "@/data/content";

export async function GET() {
  try {
    const uploaded = readStorage();

    return NextResponse.json({
      temas: [...staticTemas, ...uploaded.temas],
      podcasts: [...staticPodcasts, ...uploaded.podcasts],
      resumenes: [...staticResumenes, ...uploaded.resumenes],
      cuestionarios: [...staticCuestionarios, ...uploaded.cuestionarios],
    });
  } catch (error) {
    console.error("Error reading content:", error);
    return NextResponse.json(
      { error: "Error al leer el contenido" },
      { status: 500 }
    );
  }
}
