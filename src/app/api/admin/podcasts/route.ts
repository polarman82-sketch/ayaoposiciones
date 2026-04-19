import { NextRequest, NextResponse } from "next/server";
import { addPodcast, saveUploadedFile } from "@/lib/storage";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const titulo = formData.get("titulo") as string;
    const descripcion = formData.get("descripcion") as string;
    const categoria = formData.get("categoria") as string;
    const duracion = formData.get("duracion") as string;

    if (!file || !titulo || !categoria) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const audioUrl = saveUploadedFile(buffer, "podcasts", file.name);

    const podcast = {
      id: `podcast-upload-${Date.now()}`,
      titulo,
      descripcion: descripcion || "",
      duracion: duracion || "00:00",
      fecha: new Date().toISOString().split("T")[0],
      categoria,
      audioUrl,
    };

    addPodcast(podcast);

    return NextResponse.json({ success: true, podcast });
  } catch (error) {
    console.error("Error uploading podcast:", error);
    return NextResponse.json(
      { error: "Error al subir el podcast" },
      { status: 500 }
    );
  }
}
