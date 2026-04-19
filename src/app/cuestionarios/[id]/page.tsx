"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import AuthGuard from "@/components/AuthGuard";
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  ChevronRight,
  RotateCcw,
  Trophy,
  AlertCircle,
} from "lucide-react";
import { useContent } from "@/hooks/useContent";

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const { cuestionarios } = useContent();
  const quiz = cuestionarios.find((q) => q.id === params.id);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  if (!quiz) {
    return (
      <AuthGuard>
        <div className="page-container text-center py-20">
          <p className="text-slate-500">Cuestionario no encontrado.</p>
          <button onClick={() => router.back()} className="btn-primary mt-4">
            Volver
          </button>
        </div>
      </AuthGuard>
    );
  }

  const pregunta = quiz.preguntas[currentQuestion];
  const totalPreguntas = quiz.preguntas.length;
  const progress = ((currentQuestion + 1) / totalPreguntas) * 100;

  const handleSelectAnswer = (index: number) => {
    if (showExplanation) return;
    setSelectedAnswer(index);
  };

  const handleConfirm = () => {
    if (selectedAnswer === null) return;

    setShowExplanation(true);
    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    if (selectedAnswer === pregunta.respuestaCorrecta) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion + 1 >= totalPreguntas) {
      setIsFinished(true);
      return;
    }

    setCurrentQuestion(currentQuestion + 1);
    setSelectedAnswer(null);
    setShowExplanation(false);
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setAnswers([]);
    setIsFinished(false);
  };

  const getOptionStyle = (index: number) => {
    if (!showExplanation) {
      return selectedAnswer === index
        ? "border-primary-500 bg-primary-50 ring-2 ring-primary-200"
        : "border-slate-200 bg-white hover:border-slate-300";
    }

    if (index === pregunta.respuestaCorrecta) {
      return "border-green-500 bg-green-50 ring-2 ring-green-200";
    }

    if (selectedAnswer === index && index !== pregunta.respuestaCorrecta) {
      return "border-red-500 bg-red-50 ring-2 ring-red-200";
    }

    return "border-slate-200 bg-slate-50 opacity-50";
  };

  // Pantalla de resultados
  if (isFinished) {
    const percentage = Math.round((score / totalPreguntas) * 100);
    const isGood = percentage >= 70;

    return (
      <AuthGuard>
        <div className="page-container">
          <div className="flex items-center gap-3 mb-8">
            <button
              onClick={() => router.push("/cuestionarios")}
              className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center"
            >
              <ArrowLeft size={20} className="text-slate-600" />
            </button>
            <h2 className="text-lg font-bold text-slate-900">Resultados</h2>
          </div>

          <div className="card text-center py-8">
            <div
              className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4 ${
                isGood ? "bg-green-100" : "bg-orange-100"
              }`}
            >
              {isGood ? (
                <Trophy size={36} className="text-green-600" />
              ) : (
                <AlertCircle size={36} className="text-orange-600" />
              )}
            </div>

            <h3 className="text-2xl font-bold text-slate-900">{percentage}%</h3>
            <p className="text-slate-500 mt-1">
              {score} de {totalPreguntas} correctas
            </p>

            <div className="w-full bg-slate-100 rounded-full h-3 mt-4 mx-auto max-w-xs">
              <div
                className={`h-3 rounded-full transition-all duration-500 ${
                  isGood ? "bg-green-500" : "bg-orange-500"
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>

            <p
              className={`mt-4 text-sm font-medium ${
                isGood ? "text-green-600" : "text-orange-600"
              }`}
            >
              {percentage === 100
                ? "¡Perfecto! Dominas este tema."
                : isGood
                ? "¡Buen trabajo! Sigue así."
                : "Necesitas repasar. ¡No te rindas!"}
            </p>
          </div>

          {/* Resumen de respuestas */}
          <h3 className="section-title mt-6">Resumen</h3>
          <div className="space-y-2">
            {quiz.preguntas.map((p, i) => {
              const wasCorrect = answers[i] === p.respuestaCorrecta;
              return (
                <div
                  key={p.id}
                  className={`card flex items-center gap-3 py-3 ${
                    wasCorrect ? "border-green-100" : "border-red-100"
                  }`}
                >
                  {wasCorrect ? (
                    <CheckCircle2 size={20} className="text-green-500 flex-shrink-0" />
                  ) : (
                    <XCircle size={20} className="text-red-500 flex-shrink-0" />
                  )}
                  <p className="text-sm text-slate-700 flex-1 line-clamp-2">
                    {p.texto}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={handleRestart}
              className="btn-secondary flex-1 flex items-center justify-center gap-2"
            >
              <RotateCcw size={18} />
              Repetir
            </button>
            <button
              onClick={() => router.push("/cuestionarios")}
              className="btn-primary flex-1"
            >
              Otro test
            </button>
          </div>
        </div>
      </AuthGuard>
    );
  }

  // Pantalla de preguntas
  return (
    <AuthGuard>
      <div className="page-container">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => router.push("/cuestionarios")}
            className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-slate-600" />
          </button>
          <div className="flex-1">
            <h2 className="text-sm font-bold text-slate-900 truncate">
              {quiz.titulo}
            </h2>
            <p className="text-xs text-slate-500">
              Pregunta {currentQuestion + 1} de {totalPreguntas}
            </p>
          </div>
          <span className="badge-blue font-bold">
            {score}/{currentQuestion + (showExplanation ? 1 : 0)}
          </span>
        </div>

        {/* Barra de progreso */}
        <div className="w-full bg-slate-100 rounded-full h-2 mb-6">
          <div
            className="h-2 bg-primary-500 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Pregunta */}
        <div className="card mb-4">
          <p className="font-semibold text-slate-900 text-base leading-relaxed">
            {pregunta.texto}
          </p>
        </div>

        {/* Opciones */}
        <div className="space-y-3 mb-6">
          {pregunta.opciones.map((opcion, index) => (
            <button
              key={index}
              onClick={() => handleSelectAnswer(index)}
              disabled={showExplanation}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${getOptionStyle(
                index
              )}`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold ${
                    showExplanation && index === pregunta.respuestaCorrecta
                      ? "bg-green-500 text-white"
                      : showExplanation &&
                        selectedAnswer === index &&
                        index !== pregunta.respuestaCorrecta
                      ? "bg-red-500 text-white"
                      : selectedAnswer === index
                      ? "bg-primary-500 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {String.fromCharCode(65 + index)}
                </div>
                <span className="text-sm text-slate-700 flex-1">{opcion}</span>
                {showExplanation && index === pregunta.respuestaCorrecta && (
                  <CheckCircle2 size={20} className="text-green-500" />
                )}
                {showExplanation &&
                  selectedAnswer === index &&
                  index !== pregunta.respuestaCorrecta && (
                    <XCircle size={20} className="text-red-500" />
                  )}
              </div>
            </button>
          ))}
        </div>

        {/* Explicación */}
        {showExplanation && (
          <div
            className={`card mb-4 ${
              selectedAnswer === pregunta.respuestaCorrecta
                ? "bg-green-50 border-green-200"
                : "bg-red-50 border-red-200"
            }`}
          >
            <div className="flex items-start gap-2">
              {selectedAnswer === pregunta.respuestaCorrecta ? (
                <CheckCircle2
                  size={20}
                  className="text-green-600 flex-shrink-0 mt-0.5"
                />
              ) : (
                <XCircle
                  size={20}
                  className="text-red-600 flex-shrink-0 mt-0.5"
                />
              )}
              <div>
                <p
                  className={`font-semibold text-sm ${
                    selectedAnswer === pregunta.respuestaCorrecta
                      ? "text-green-700"
                      : "text-red-700"
                  }`}
                >
                  {selectedAnswer === pregunta.respuestaCorrecta
                    ? "¡Correcto!"
                    : "Incorrecto"}
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  {pregunta.explicacion}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Botón de acción */}
        {!showExplanation ? (
          <button
            onClick={handleConfirm}
            disabled={selectedAnswer === null}
            className="btn-primary w-full"
          >
            Comprobar
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            {currentQuestion + 1 >= totalPreguntas ? "Ver resultados" : "Siguiente"}
            <ChevronRight size={18} />
          </button>
        )}
      </div>
    </AuthGuard>
  );
}
