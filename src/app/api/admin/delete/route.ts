import { NextRequest, NextResponse } from "next/server";
import { deleteItem, UploadedContent } from "@/lib/storage";

export async function POST(request: NextRequest) {
  try {
    const { type, id } = await request.json();

    if (!type || !id) {
      return NextResponse.json(
        { error: "Faltan type e id" },
        { status: 400 }
      );
    }

    const validTypes: (keyof UploadedContent)[] = [
      "temas",
      "podcasts",
      "resumenes",
      "cuestionarios",
    ];

    if (!validTypes.includes(type)) {
      return NextResponse.json(
        { error: "Tipo no válido" },
        { status: 400 }
      );
    }

    const deleted = deleteItem(type as keyof UploadedContent, id);

    if (!deleted) {
      return NextResponse.json(
        { error: "Elemento no encontrado (solo se pueden eliminar los subidos)" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting:", error);
    return NextResponse.json(
      { error: "Error al eliminar" },
      { status: 500 }
    );
  }
}
