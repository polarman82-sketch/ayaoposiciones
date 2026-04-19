"use client";

import { useState, useEffect } from "react";
import {
  Tema,
  Podcast,
  Resumen,
  Cuestionario,
  temas as staticTemas,
  podcasts as staticPodcasts,
  resumenes as staticResumenes,
  cuestionarios as staticCuestionarios,
} from "@/data/content";

interface ContentData {
  temas: Tema[];
  podcasts: Podcast[];
  resumenes: Resumen[];
  cuestionarios: Cuestionario[];
  isLoading: boolean;
  refresh: () => void;
}

export function useContent(): ContentData {
  const [temas, setTemas] = useState<Tema[]>(staticTemas);
  const [podcasts, setPodcasts] = useState<Podcast[]>(staticPodcasts);
  const [resumenes, setResumenes] = useState<Resumen[]>(staticResumenes);
  const [cuestionarios, setCuestionarios] = useState<Cuestionario[]>(staticCuestionarios);
  const [isLoading, setIsLoading] = useState(true);

  const fetchContent = async () => {
    try {
      const res = await fetch("/api/content");
      if (res.ok) {
        const data = await res.json();
        setTemas(data.temas);
        setPodcasts(data.podcasts);
        setResumenes(data.resumenes);
        setCuestionarios(data.cuestionarios);
      }
    } catch (error) {
      console.error("Error fetching content:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  return {
    temas,
    podcasts,
    resumenes,
    cuestionarios,
    isLoading,
    refresh: fetchContent,
  };
}
