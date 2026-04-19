import { NextRequest, NextResponse } from "next/server";
import { addResumen, saveUploadedFile } from "@/lib/storage";
import { extractTextFromPdf } from "@/lib/pdfParser";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const titulo = formData.get("titulo") as string;
    const temaRelacionado = formData.get("temaRelacionado") as string;
    const categoria = formData.get("categoria") as string;

    if (!file || !titulo || !categoria) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const pdfUrl = saveUploadedFile(buffer, "resumenes", file.name);

    let contenido = "";
    try {
      contenido = await extractTextFromPdf(buffer);
    } catch {
      contenido = "(No se pudo extraer el texto del PDF)";
    }

    const resumen = {
      id: `resumen-upload-${Date.now()}`,
      titulo,
      temaRelacionado: temaRelacionado || "",
      categoria,
      contenido,
      pdfUrl,
    };

    addResumen(resumen);

    return NextResponse.json({ success: true, resumen });
  } catch (error) {
    console.error("Error uploading resumen:", error);
    return NextResponse.json(
      { error: "Error al subir el resumen" },
      { status: 500 }
    );
  }
}
