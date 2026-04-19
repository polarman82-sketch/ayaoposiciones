import { NextRequest, NextResponse } from "next/server";
import { addTema, saveUploadedFile } from "@/lib/storage";
import { extractTextFromPdf } from "@/lib/pdfParser";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const titulo = formData.get("titulo") as string;
    const numero = parseInt(formData.get("numero") as string);
    const descripcion = formData.get("descripcion") as string;
    const categoria = formData.get("categoria") as string;

    if (!file || !titulo || !numero || !descripcion || !categoria) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // Guardar PDF
    const pdfUrl = saveUploadedFile(buffer, "temas", file.name);

    // Extraer texto del PDF
    let contenido = "";
    try {
      contenido = await extractTextFromPdf(buffer);
    } catch {
      contenido = "(No se pudo extraer el texto del PDF)";
    }

    const tema = {
      id: `tema-upload-${Date.now()}`,
      numero,
      titulo,
      descripcion,
      categoria,
      contenido,
      pdfUrl,
    };

    addTema(tema);

    return NextResponse.json({ success: true, tema });
  } catch (error) {
    console.error("Error uploading tema:", error);
    return NextResponse.json(
      { error: "Error al subir el tema" },
      { status: 500 }
    );
  }
}
