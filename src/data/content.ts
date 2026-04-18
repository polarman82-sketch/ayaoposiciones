export interface Tema {
  id: string;
  numero: number;
  titulo: string;
  descripcion: string;
  contenido: string;
  categoria: string;
}

export interface Podcast {
  id: string;
  titulo: string;
  descripcion: string;
  duracion: string;
  fecha: string;
  audioUrl?: string;
  categoria: string;
}

export interface Resumen {
  id: string;
  titulo: string;
  temaRelacionado: string;
  contenido: string;
  categoria: string;
}

export interface Pregunta {
  id: string;
  texto: string;
  opciones: string[];
  respuestaCorrecta: number;
  explicacion: string;
}

export interface Cuestionario {
  id: string;
  titulo: string;
  descripcion: string;
  categoria: string;
  preguntas: Pregunta[];
  tiempoLimite?: number; // en minutos
}

// ==================== TEMAS ====================

export const temas: Tema[] = [
  {
    id: "tema-1",
    numero: 1,
    titulo: "La Constitución Española de 1978",
    descripcion: "Estructura, principios fundamentales y derechos constitucionales.",
    categoria: "Derecho Constitucional",
    contenido: `
# La Constitución Española de 1978

## 1. Introducción
La Constitución Española fue aprobada por las Cortes Generales el 31 de octubre de 1978 y ratificada en referéndum el 6 de diciembre de 1978. Entró en vigor el 29 de diciembre de 1978.

## 2. Estructura
La Constitución se compone de:
- **Preámbulo**
- **Título Preliminar** (arts. 1-9)
- **Título I**: De los derechos y deberes fundamentales (arts. 10-55)
- **Título II**: De la Corona (arts. 56-65)
- **Título III**: De las Cortes Generales (arts. 66-96)
- **Título IV**: Del Gobierno y de la Administración (arts. 97-107)
- **Título V**: De las relaciones entre el Gobierno y las Cortes (arts. 108-116)
- **Título VI**: Del Poder Judicial (arts. 117-127)
- **Título VII**: Economía y Hacienda (arts. 128-136)
- **Título VIII**: De la Organización Territorial del Estado (arts. 137-158)
- **Título IX**: Del Tribunal Constitucional (arts. 159-165)
- **Título X**: De la reforma constitucional (arts. 166-169)

## 3. Principios Fundamentales
- España se constituye en un **Estado social y democrático de Derecho**.
- La soberanía nacional reside en el **pueblo español**.
- La forma política del Estado es la **monarquía parlamentaria**.
- La Constitución garantiza el **principio de legalidad**, la **jerarquía normativa** y la **seguridad jurídica**.

## 4. Derechos Fundamentales
El Título I se divide en:
- **Capítulo I**: De los españoles y los extranjeros
- **Capítulo II**: Derechos y libertades
  - Sección 1ª: Derechos fundamentales y libertades públicas
  - Sección 2ª: De los derechos y deberes de los ciudadanos
- **Capítulo III**: Principios rectores de la política social y económica
- **Capítulo IV**: Garantías de las libertades y derechos fundamentales
- **Capítulo V**: Suspensión de derechos y libertades
    `,
  },
  {
    id: "tema-2",
    numero: 2,
    titulo: "Organización Territorial del Estado",
    descripcion: "Comunidades Autónomas, provincias y municipios.",
    categoria: "Derecho Constitucional",
    contenido: `
# Organización Territorial del Estado

## 1. Principios generales
El Estado se organiza territorialmente en **municipios**, **provincias** y **Comunidades Autónomas**. Todas estas entidades gozan de autonomía para la gestión de sus respectivos intereses.

## 2. Las Comunidades Autónomas
- Pueden constituirse como CC.AA. las provincias limítrofes con características históricas, culturales y económicas comunes.
- El Estatuto de Autonomía es la norma institucional básica de cada Comunidad Autónoma.

## 3. Competencias
- **Exclusivas del Estado** (art. 149 CE)
- **Asumibles por las CC.AA.** (art. 148 CE)
- **Compartidas y concurrentes**

## 4. Administración Local
- El **municipio** es la entidad local básica.
- La **provincia** es una entidad local con personalidad jurídica propia.
    `,
  },
  {
    id: "tema-3",
    numero: 3,
    titulo: "El Procedimiento Administrativo Común",
    descripcion: "Ley 39/2015 del Procedimiento Administrativo Común.",
    categoria: "Derecho Administrativo",
    contenido: `
# El Procedimiento Administrativo Común

## 1. Ley 39/2015
La Ley 39/2015, de 1 de octubre, del Procedimiento Administrativo Común de las Administraciones Públicas.

## 2. Fases del procedimiento
1. **Iniciación**: De oficio o a solicitud del interesado.
2. **Ordenación**: Impulso de oficio, celeridad.
3. **Instrucción**: Alegaciones, prueba, informes, audiencia.
4. **Finalización**: Resolución, desistimiento, renuncia, caducidad.

## 3. Plazos
- Plazo máximo de resolución: **3 meses** (si no se indica otro).
- Silencio administrativo: positivo (regla general) o negativo.

## 4. Recursos administrativos
- **Recurso de alzada**
- **Recurso potestativo de reposición**
- **Recurso extraordinario de revisión**
    `,
  },
];

// ==================== PODCASTS ====================

export const podcasts: Podcast[] = [
  {
    id: "podcast-1",
    titulo: "Claves de la Constitución Española",
    descripcion: "Repaso de los puntos más importantes de la CE para oposiciones.",
    duracion: "25:30",
    fecha: "2025-01-15",
    categoria: "Derecho Constitucional",
  },
  {
    id: "podcast-2",
    titulo: "Procedimiento Administrativo: Lo esencial",
    descripcion: "Resumen de la Ley 39/2015 con trucos para memorizar.",
    duracion: "32:15",
    fecha: "2025-02-01",
    categoria: "Derecho Administrativo",
  },
  {
    id: "podcast-3",
    titulo: "Organización del Estado",
    descripcion: "Estructura territorial: municipios, provincias y CC.AA.",
    duracion: "28:45",
    fecha: "2025-02-15",
    categoria: "Derecho Constitucional",
  },
];

// ==================== RESÚMENES ====================

export const resumenes: Resumen[] = [
  {
    id: "resumen-1",
    titulo: "Resumen: Constitución Española",
    temaRelacionado: "tema-1",
    categoria: "Derecho Constitucional",
    contenido: `
## Puntos clave CE 1978

- **Aprobación**: 31/10/1978 | **Referéndum**: 6/12/1978 | **Vigencia**: 29/12/1978
- **169 artículos** + disposiciones
- Estado social y democrático de Derecho (art. 1.1)
- Soberanía nacional → pueblo español (art. 1.2)
- Monarquía parlamentaria (art. 1.3)
- **Título I**: Derechos y deberes (arts. 10-55)
- **Reforma**: Título X (arts. 166-169)
  - Procedimiento ordinario (art. 167): 3/5 de cada Cámara
  - Procedimiento agravado (art. 168): 2/3 + disolución + referéndum
    `,
  },
  {
    id: "resumen-2",
    titulo: "Resumen: Procedimiento Administrativo",
    temaRelacionado: "tema-3",
    categoria: "Derecho Administrativo",
    contenido: `
## Puntos clave Ley 39/2015

- **Fases**: Iniciación → Ordenación → Instrucción → Finalización
- **Plazo máximo resolución**: 3 meses (regla general)
- **Silencio administrativo**: Positivo (regla general)
- **Recursos**:
  - Alzada: 1 mes (acto expreso) / 3 meses (presunto)
  - Reposición: potestativo, 1 mes
  - Extraordinario de revisión: 4 años o 3 meses según causa
- **Interesados** (art. 4): titulares de derechos, intereses legítimos, colectivos
    `,
  },
];

// ==================== CUESTIONARIOS ====================

export const cuestionarios: Cuestionario[] = [
  {
    id: "quiz-1",
    titulo: "Test: Constitución Española",
    descripcion: "10 preguntas sobre la CE de 1978.",
    categoria: "Derecho Constitucional",
    tiempoLimite: 15,
    preguntas: [
      {
        id: "q1-1",
        texto: "¿En qué fecha fue aprobada la Constitución Española por las Cortes Generales?",
        opciones: [
          "6 de diciembre de 1978",
          "31 de octubre de 1978",
          "29 de diciembre de 1978",
          "27 de diciembre de 1978",
        ],
        respuestaCorrecta: 1,
        explicacion:
          "La CE fue aprobada por las Cortes Generales el 31 de octubre de 1978. El 6 de diciembre fue el referéndum y el 29 de diciembre entró en vigor.",
      },
      {
        id: "q1-2",
        texto: "Según el artículo 1.1 de la CE, España se constituye en un:",
        opciones: [
          "Estado federal de Derecho",
          "Estado social y democrático de Derecho",
          "Estado unitario descentralizado",
          "Estado democrático y social",
        ],
        respuestaCorrecta: 1,
        explicacion:
          "El art. 1.1 CE establece que 'España se constituye en un Estado social y democrático de Derecho'.",
      },
      {
        id: "q1-3",
        texto: "¿Cuál es la forma política del Estado español según la CE?",
        opciones: [
          "República parlamentaria",
          "Monarquía constitucional",
          "Monarquía parlamentaria",
          "República presidencialista",
        ],
        respuestaCorrecta: 2,
        explicacion:
          "El art. 1.3 CE establece que 'la forma política del Estado español es la Monarquía parlamentaria'.",
      },
      {
        id: "q1-4",
        texto: "¿Cuántos títulos tiene la Constitución Española (sin contar el preliminar)?",
        opciones: ["8", "9", "10", "11"],
        respuestaCorrecta: 2,
        explicacion:
          "La CE tiene un Título Preliminar y 10 Títulos numerados (del I al X).",
      },
      {
        id: "q1-5",
        texto: "Los derechos fundamentales y libertades públicas se encuentran en:",
        opciones: [
          "Título I, Capítulo II, Sección 1ª",
          "Título I, Capítulo I",
          "Título II, Capítulo I",
          "Título I, Capítulo II, Sección 2ª",
        ],
        respuestaCorrecta: 0,
        explicacion:
          "Los derechos fundamentales y libertades públicas están en el Título I, Capítulo II, Sección 1ª (arts. 15-29).",
      },
      {
        id: "q1-6",
        texto: "¿Dónde reside la soberanía nacional según la CE?",
        opciones: [
          "En las Cortes Generales",
          "En el Rey",
          "En el pueblo español",
          "En el Gobierno",
        ],
        respuestaCorrecta: 2,
        explicacion:
          "El art. 1.2 CE establece que 'la soberanía nacional reside en el pueblo español, del que emanan los poderes del Estado'.",
      },
      {
        id: "q1-7",
        texto: "El Título IX de la CE regula:",
        opciones: [
          "La Corona",
          "El Poder Judicial",
          "El Tribunal Constitucional",
          "La reforma constitucional",
        ],
        respuestaCorrecta: 2,
        explicacion:
          "El Título IX (arts. 159-165) regula el Tribunal Constitucional.",
      },
      {
        id: "q1-8",
        texto: "La reforma agravada de la CE (art. 168) requiere:",
        opciones: [
          "Mayoría simple de cada Cámara",
          "3/5 de cada Cámara",
          "2/3 de cada Cámara, disolución y referéndum",
          "Unanimidad de las Cortes",
        ],
        respuestaCorrecta: 2,
        explicacion:
          "El procedimiento agravado (art. 168) requiere aprobación por 2/3 de cada Cámara, disolución, nuevas elecciones, ratificación por 2/3 y referéndum.",
      },
      {
        id: "q1-9",
        texto: "¿Cuántos artículos tiene la Constitución Española?",
        opciones: ["155", "162", "169", "175"],
        respuestaCorrecta: 2,
        explicacion: "La CE tiene 169 artículos.",
      },
      {
        id: "q1-10",
        texto: "El Título Preliminar de la CE comprende los artículos:",
        opciones: [
          "1 al 5",
          "1 al 9",
          "1 al 10",
          "1 al 11",
        ],
        respuestaCorrecta: 1,
        explicacion:
          "El Título Preliminar comprende los artículos 1 al 9 de la CE.",
      },
    ],
  },
  {
    id: "quiz-2",
    titulo: "Test: Procedimiento Administrativo",
    descripcion: "8 preguntas sobre la Ley 39/2015.",
    categoria: "Derecho Administrativo",
    tiempoLimite: 12,
    preguntas: [
      {
        id: "q2-1",
        texto: "¿Cuál es el plazo máximo de resolución por regla general según la Ley 39/2015?",
        opciones: ["1 mes", "2 meses", "3 meses", "6 meses"],
        respuestaCorrecta: 2,
        explicacion:
          "El plazo máximo para resolver y notificar es de 3 meses, salvo que una norma establezca otro plazo.",
      },
      {
        id: "q2-2",
        texto: "El silencio administrativo es, por regla general:",
        opciones: ["Negativo", "Positivo", "Depende del procedimiento", "No existe"],
        respuestaCorrecta: 1,
        explicacion:
          "El silencio administrativo es positivo como regla general en procedimientos iniciados a solicitud del interesado.",
      },
      {
        id: "q2-3",
        texto: "¿Cuántas fases tiene el procedimiento administrativo común?",
        opciones: ["2", "3", "4", "5"],
        respuestaCorrecta: 2,
        explicacion:
          "Las 4 fases son: Iniciación, Ordenación, Instrucción y Finalización.",
      },
      {
        id: "q2-4",
        texto: "El recurso de alzada se interpone en el plazo de:",
        opciones: [
          "15 días (acto expreso)",
          "1 mes (acto expreso) o 3 meses (presunto)",
          "2 meses (acto expreso)",
          "3 meses en todo caso",
        ],
        respuestaCorrecta: 1,
        explicacion:
          "El recurso de alzada se interpone en el plazo de 1 mes si el acto es expreso, o 3 meses si es presunto.",
      },
      {
        id: "q2-5",
        texto: "El recurso potestativo de reposición se interpone ante:",
        opciones: [
          "El órgano superior jerárquico",
          "El mismo órgano que dictó el acto",
          "El Tribunal Constitucional",
          "Los tribunales de justicia",
        ],
        respuestaCorrecta: 1,
        explicacion:
          "El recurso de reposición se interpone ante el mismo órgano que dictó el acto.",
      },
      {
        id: "q2-6",
        texto: "¿Cuáles son las formas de iniciación del procedimiento administrativo?",
        opciones: [
          "Solo de oficio",
          "Solo a solicitud del interesado",
          "De oficio o a solicitud del interesado",
          "Por denuncia exclusivamente",
        ],
        respuestaCorrecta: 2,
        explicacion:
          "El procedimiento puede iniciarse de oficio o a solicitud del interesado (art. 54 Ley 39/2015).",
      },
      {
        id: "q2-7",
        texto: "La Ley 39/2015 se aplica a:",
        opciones: [
          "Solo a la Administración General del Estado",
          "Solo a las CC.AA.",
          "A todas las Administraciones Públicas",
          "Solo a la Administración Local",
        ],
        respuestaCorrecta: 2,
        explicacion:
          "La Ley 39/2015 es de aplicación a todas las Administraciones Públicas.",
      },
      {
        id: "q2-8",
        texto: "¿Cuál de los siguientes NO es un medio de finalización del procedimiento?",
        opciones: [
          "Resolución",
          "Desistimiento",
          "Alegación",
          "Caducidad",
        ],
        respuestaCorrecta: 2,
        explicacion:
          "La alegación es un trámite de la fase de instrucción, no una forma de finalización del procedimiento.",
      },
    ],
  },
];
