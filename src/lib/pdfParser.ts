// eslint-disable-next-line @typescript-eslint/no-var-requires
const pdfParse = require("pdf-parse");
import { Pregunta } from "@/data/content";

export async function extractTextFromPdf(buffer: Buffer): Promise<string> {
  const data = await pdfParse(buffer);
  return data.text;
}

/**
 * Parsea un PDF de cuestionario con el siguiente formato esperado:
 *
 * 1. ¿Texto de la pregunta?
 * a) Primera opción
 * b) Segunda opción
 * c) Tercera opción
 * d) Cuarta opción
 * Correcta: c
 * Explicación: Texto explicativo aquí.
 *
 * También acepta variantes:
 * - "Respuesta: b", "CORRECTA: B", "Respuesta correcta: a"
 * - "A.", "B.", "C.", "D." en lugar de "a)", "b)", "c)", "d)"
 * - Numeración con "Pregunta 1:" o simplemente "1."
 */
export function parseQuizFromText(text: string): Pregunta[] {
  const preguntas: Pregunta[] = [];

  // Normalizar saltos de línea
  const lines = text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  let i = 0;

  while (i < lines.length) {
    // Buscar inicio de pregunta: "1." o "Pregunta 1:" o similar
    const questionMatch = lines[i].match(
      /^(?:pregunta\s+)?(\d+)[.):]\s*(.+)/i
    );

    if (!questionMatch) {
      i++;
      continue;
    }

    const questionNum = questionMatch[1];
    let questionText = questionMatch[2];
    i++;

    // La pregunta puede continuar en líneas siguientes hasta encontrar una opción
    while (
      i < lines.length &&
      !lines[i].match(/^[a-dA-D][.)]\s/) &&
      !lines[i].match(/^[a-dA-D]\.\s/)
    ) {
      questionText += " " + lines[i];
      i++;
    }

    // Leer opciones (a, b, c, d)
    const opciones: string[] = [];
    const optionLabels = ["a", "b", "c", "d"];

    for (let optIdx = 0; optIdx < 4 && i < lines.length; optIdx++) {
      const optMatch = lines[i].match(/^[a-dA-D][.)]\s*(.+)/);
      if (optMatch) {
        let optText = optMatch[1];
        i++;
        // La opción puede continuar si la siguiente línea no es otra opción ni respuesta
        while (
          i < lines.length &&
          !lines[i].match(/^[a-dA-D][.)]\s/) &&
          !lines[i].match(/^[a-dA-D]\.\s/) &&
          !lines[i].match(/^(?:correcta|respuesta|explicaci[oó]n)/i)
        ) {
          optText += " " + lines[i];
          i++;
        }
        opciones.push(optText.trim());
      } else {
        break;
      }
    }

    if (opciones.length < 2) {
      continue; // No es una pregunta válida sin al menos 2 opciones
    }

    // Buscar respuesta correcta
    let respuestaCorrecta = 0;
    if (i < lines.length) {
      const respMatch = lines[i].match(
        /^(?:correcta|respuesta(?:\s+correcta)?)\s*[.:]\s*([a-dA-D])/i
      );
      if (respMatch) {
        const letter = respMatch[1].toLowerCase();
        respuestaCorrecta = optionLabels.indexOf(letter);
        if (respuestaCorrecta === -1) respuestaCorrecta = 0;
        i++;
      }
    }

    // Buscar explicación
    let explicacion = "";
    if (i < lines.length) {
      const expMatch = lines[i].match(
        /^explicaci[oó]n\s*[.:]\s*(.*)/i
      );
      if (expMatch) {
        explicacion = expMatch[1];
        i++;
        // La explicación puede continuar en líneas siguientes
        while (
          i < lines.length &&
          !lines[i].match(/^(?:pregunta\s+)?\d+[.):]\s/i)
        ) {
          explicacion += " " + lines[i];
          i++;
        }
        explicacion = explicacion.trim();
      }
    }

    preguntas.push({
      id: `q-${Date.now()}-${questionNum}`,
      texto: questionText.trim(),
      opciones,
      respuestaCorrecta,
      explicacion: explicacion || "Sin explicación disponible.",
    });
  }

  return preguntas;
}
