import { NextRequest, NextResponse } from "next/server";
import { addCuestionario } from "@/lib/storage";
import { extractTextFromPdf, parseQuizFromText } from "@/lib/pdfParser";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const titulo = formData.get("titulo") as string;
    const descripcion = formData.get("descripcion") as string;
    const categoria = formData.get("categoria") as string;
    const tiempoLimite = formData.get("tiempoLimite") as string;

    if (!file || !titulo || !categoria) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // Extraer texto y parsear preguntas
    let rawText = "";
    try {
      rawText = await extractTextFromPdf(buffer);
    } catch {
      return NextResponse.json(
        { error: "No se pudo leer el PDF. Asegúrate de que es un PDF válido con texto." },
        { status: 400 }
      );
    }

    const preguntas = parseQuizFromText(rawText);

    if (preguntas.length === 0) {
      return NextResponse.json(
        {
          error: "No se detectaron preguntas en el PDF. Revisa el formato.",
          textoExtraido: rawText.substring(0, 500),
        },
        { status: 400 }
      );
    }

    const cuestionario = {
      id: `quiz-upload-${Date.now()}`,
      titulo,
      descripcion: descripcion || `${preguntas.length} preguntas sobre ${categoria}`,
      categoria,
      preguntas,
      tiempoLimite: tiempoLimite ? parseInt(tiempoLimite) : undefined,
    };

    addCuestionario(cuestionario);

    return NextResponse.json({
      success: true,
      cuestionario,
      preguntasDetectadas: preguntas.length,
    });
  } catch (error) {
    console.error("Error uploading cuestionario:", error);
    return NextResponse.json(
      { error: "Error al procesar el cuestionario" },
      { status: 500 }
    );
  }
}
