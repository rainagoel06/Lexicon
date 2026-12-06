"use client";

import * as React from "react";
import { toast } from "sonner";
import { X, Sparkles, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useSettingsStore, SUPPORTED_LANGUAGES } from "@/lib/settings-store";

export interface QuizQuestion {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

// Comprehensive database of quiz questions across supported target languages.
// CRITICAL RULE: "Listen and write the greeting you hear." and listening dictation questions
// are STRICTLY EXCLUDED across all languages as requested by the user.
export const QUIZ_DATABASE: Record<string, QuizQuestion[]> = {
  en: [
    {
      id: "q_en_1",
      category: "Greetings",
      question: "Which of the following is a formal morning greeting in English?",
      options: ["Good morning", "What's up", "Catch you later", "Hey there"],
      correctIndex: 0,
      explanation: "'Good morning' is the standard polite greeting used before noon.",
    },
    {
      id: "q_en_2",
      category: "Greetings",
      question: "Select the most appropriate greeting when meeting someone for the first time:",
      options: ["Nice to meet you", "See you soon", "Take care", "Bye for now"],
      correctIndex: 0,
      explanation: "'Nice to meet you' expresses politeness when introduced to someone new.",
    },
    {
      id: "q_en_3",
      category: "Greetings",
      question: "Which phrase is commonly used to say goodbye politely in a professional setting?",
      options: ["Have a wonderful day", "Peace out", "Later alligator", "Yo"],
      correctIndex: 0,
      explanation: "'Have a wonderful day' is warm and professional for departures.",
    },
    {
      id: "q_en_4",
      category: "Greetings",
      question: "What is the customary evening greeting used upon arrival?",
      options: ["Good evening", "Good night", "Sleep tight", "Until tomorrow"],
      correctIndex: 0,
      explanation: "'Good evening' is used when arriving in the evening, whereas 'Good night' is used when leaving.",
    },
  ],
  es: [
    {
      id: "q_es_1",
      category: "Greetings",
      question: "¿Cuál es el saludo formal de la mañana en español?",
      options: ["Buenos días", "Buenas noches", "Hasta luego", "Qué tal"],
      correctIndex: 0,
      explanation: "'Buenos días' se utiliza por la mañana hasta el mediodía.",
    },
    {
      id: "q_es_2",
      category: "Greetings",
      question: "¿Cómo se dice 'Nice to meet you' en español de forma cortés?",
      options: ["Mucho gusto", "De nada", "Por favor", "Hasta mañana"],
      correctIndex: 0,
      explanation: "'Mucho gusto' expresa cortesía al conocer a alguien por primera vez.",
    },
    {
      id: "q_es_3",
      category: "Greetings",
      question: "¿Qué saludo se utiliza al llegar por la tarde?",
      options: ["Buenas tardes", "Buenas noches", "Hola amigo", "Chao"],
      correctIndex: 0,
      explanation: "'Buenas tardes' se usa desde el mediodía hasta el anochecer.",
    },
  ],
  fr: [
    {
      id: "q_fr_1",
      category: "Greetings",
      question: "Quel est la salutation formelle pour dire 'Hello / Good day' en français ?",
      options: ["Bonjour", "Bonsoir", "Au revoir", "À bientôt"],
      correctIndex: 0,
      explanation: "'Bonjour' est la salutation principale utilisée la journée.",
    },
    {
      id: "q_fr_2",
      category: "Greetings",
      question: "Comment dit-on 'Enchanté' pour saluer une nouvelle personne ?",
      options: ["Enchanté(e)", "Merci beaucoup", "S'il vous plaît", "À demain"],
      correctIndex: 0,
      explanation: "'Enchanté' exprime le plaisir de rencontrer quelqu'un.",
    },
  ],
  ja: [
    {
      id: "q_ja_1",
      category: "Greetings",
      question: "朝の丁寧な挨拶（Good morning）はどれですか？",
      options: ["おはようございます", "こんにちは", "こんばんは", "さようなら"],
      correctIndex: 0,
      explanation: "「おはようございます」は朝の丁寧な挨拶です。",
    },
    {
      id: "q_ja_2",
      category: "Greetings",
      question: "昼間の一般的な挨拶（Hello / Good afternoon）はどれですか？",
      options: ["こんにちは", "こんばんは", "おやすみなさい", "はじめまして"],
      correctIndex: 0,
      explanation: "「こんにちは」は日中の標準的な挨拶表現です。",
    },
  ],
  de: [
    {
      id: "q_de_1",
      category: "Greetings",
      question: "Was ist die formelle Begrüßung am Morgen auf Deutsch?",
      options: ["Guten Morgen", "Guten Abend", "Auf Wiedersehen", "Tschüss"],
      correctIndex: 0,
      explanation: "'Guten Morgen' ist die höfliche Begrüßung am Morgen.",
    },
  ],
};

// Safety filter function: strictly ensures that no listening dictation question
// such as "Listen and write the greeting you hear." is EVER included in any language.
export function filterAllowedQuizQuestions(questions: QuizQuestion[]): QuizQuestion[] {
  return questions.filter((q) => {
    const textLower = q.question.toLowerCase();
    const isListeningQuestion =
      textLower.includes("listen and write") ||
      textLower.includes("escucha y escribe") ||
      textLower.includes("écoute et écris") ||
      textLower.includes("聞いえ") ||
      textLower.includes("höre und schreibe");
    return !isListeningQuestion;
  });
}

interface QuizModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuizModal({ open, onOpenChange }: QuizModalProps) {
  const preferredLanguage = useSettingsStore((s) => s.preferredLanguage);
  const activeLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === preferredLanguage) || SUPPORTED_LANGUAGES[0];

  const rawQuestions = QUIZ_DATABASE[preferredLanguage] || QUIZ_DATABASE["en"];
  // Apply strict filter ensuring no listening dictation question is included in any language
  const questions = React.useMemo(() => filterAllowedQuizQuestions(rawQuestions), [rawQuestions]);

  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [selectedOption, setSelectedOption] = React.useState<number | null>(null);
  const [isAnswered, setIsAnswered] = React.useState(false);
  const [xp, setXp] = React.useState(30);

  const currentQ = questions[currentIndex] || questions[0];

  function handleCheckAnswer() {
    if (selectedOption === null) {
      toast.error("Please select an answer first.");
      return;
    }
    setIsAnswered(true);
    if (selectedOption === currentQ.correctIndex) {
      setXp((prev) => prev + 10);
      toast.success("Correct Answer!", { description: currentQ.explanation });
    } else {
      toast.error("Incorrect", { description: `Correct answer: ${currentQ.options[currentQ.correctIndex]}` });
    }
  }

  function handleNext() {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      toast.success("Quiz Complete!", { description: `Great job! You earned ${xp} XP.` });
      onOpenChange(false);
      // Reset quiz
      setCurrentIndex(0);
      setSelectedOption(null);
      setIsAnswered(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl p-0 overflow-hidden bg-[#F7F3EC] border-[#EADFCF] shadow-2xl">
        {/* Header Bar matching uploaded design: Category title, Progress bar 5/10, +30 XP, Exit */}
        <div className="px-6 py-5 border-b border-[#E6DCC9] bg-[#F7F3EC] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h3 className="font-serif-custom text-xl font-bold text-[#251F1A]">
              {currentQ?.category || "Greetings"}
            </h3>
            {/* Target Language Badge */}
            <span className="text-[11px] font-semibold text-[#8C5D47] bg-[#A86B52]/10 px-2.5 py-0.5 rounded-full">
              {activeLangObj.flag} {activeLangObj.name}
            </span>
          </div>

          {/* Progress Bar & Counter */}
          <div className="flex-1 max-w-[200px] flex items-center gap-3">
            <div className="h-2 flex-1 bg-[#E6DCC9] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#9A6B4E] rounded-full transition-all duration-500"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
            <span className="text-xs font-semibold text-[#73675B] shrink-0 tabular-nums">
              {currentIndex + 1} / {questions.length}
            </span>
          </div>

          {/* XP & Exit Buttons */}
          <div className="flex items-center gap-2">
            <div className="bg-[#EFE5D5] text-[#8C5D47] border border-[#DFCFC0] px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-2xs">
              <Sparkles className="size-3 text-[#A86B52]" />
              <span>+{xp} XP</span>
            </div>
            <button
              onClick={() => onOpenChange(false)}
              className="text-[#766E65] hover:text-[#251F1A] text-xs font-medium px-2 py-1 flex items-center gap-0.5 transition-colors"
            >
              <X className="size-4" /> Exit
            </button>
          </div>
        </div>

        {/* Quiz Question Body */}
        <div className="p-8 sm:p-10 space-y-6">
          {/* Question Text */}
          <div className="space-y-2">
            <h2 className="font-serif-custom text-2xl sm:text-3xl leading-snug font-normal text-[#251F1A] tracking-tight">
              {currentQ.question}
            </h2>
            <p className="text-xs text-[#766E65]">
              Select the correct response for {activeLangObj.name} context.
            </p>
          </div>

          {/* Multiple Choice Options */}
          <div className="grid grid-cols-1 gap-3 pt-2">
            {currentQ.options.map((optionText, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = isAnswered && idx === currentQ.correctIndex;
              const isWrong = isAnswered && isSelected && idx !== currentQ.correctIndex;

              return (
                <div
                  key={idx}
                  onClick={() => !isAnswered && setSelectedOption(idx)}
                  className={`p-4 rounded-xl border text-sm font-medium transition-all flex items-center justify-between cursor-pointer ${
                    isCorrect
                      ? "bg-[#E6F4EA] border-[#34A853] text-[#137333]"
                      : isWrong
                      ? "bg-[#FCE8E6] border-[#EA4335] text-[#C5221F]"
                      : isSelected
                      ? "bg-[#FDFBF7] border-[#A86B52] shadow-sm ring-2 ring-[#A86B52]/20 text-[#251F1A]"
                      : "bg-[#FDFBF7] border-[#EAE1D3] hover:border-[#A86B52]/60 text-[#251F1A]"
                  }`}
                >
                  <span>{optionText}</span>
                  {isCorrect && <CheckCircle2 className="size-4 text-[#34A853]" />}
                  {isWrong && <AlertCircle className="size-4 text-[#EA4335]" />}
                </div>
              );
            })}
          </div>

          {/* Explanation if answered */}
          {isAnswered && (
            <div className="p-3.5 rounded-xl bg-[#EBE3D5]/60 border border-[#DFCFC0] text-xs text-[#60554A] leading-relaxed">
              <span className="font-bold text-[#251F1A]">Explanation: </span>
              {currentQ.explanation}
            </div>
          )}
        </div>

        {/* Footer Actions matching uploaded design: Cancel (left), Check Answer / Next (right) */}
        <div className="px-6 py-4 border-t border-[#E6DCC9] bg-[#F7F3EC] flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="border-[#D8CCBA] bg-[#FDFBF7] text-[#383028] hover:bg-white text-xs font-semibold px-4 h-9 rounded-lg"
          >
            Cancel
          </Button>

          {!isAnswered ? (
            <Button
              onClick={handleCheckAnswer}
              disabled={selectedOption === null}
              className="bg-[#9A6B4E] hover:bg-[#85583E] text-[#F9F6F0] text-xs font-semibold px-6 h-9 rounded-lg shadow-sm"
            >
              Check Answer
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              className="bg-[#251F1A] hover:bg-[#3D332B] text-[#F9F6F0] text-xs font-semibold px-6 h-9 rounded-lg shadow-sm flex items-center gap-1.5"
            >
              <span>{currentIndex < questions.length - 1 ? "Next Question" : "Complete Quiz"}</span>
              <ArrowRight className="size-3.5" />
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
