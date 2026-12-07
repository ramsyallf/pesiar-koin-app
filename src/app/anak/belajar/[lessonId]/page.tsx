'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Coins,
  Heart,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { findLessonById } from '@/data/curriculum';
import { KakPesiarMascot } from '@/components/mascots/KakPesiarMascot';
import { SiKoinMascot } from '@/components/mascots/SiKoinMascot';
import { GlossyProgressBar } from '@/components/ui/GlossyProgressBar';
import { TactileCard } from '@/components/ui/TactileCard';
import { TactileButton } from '@/components/ui/TactileButton';
import { SpeechBubble } from '@/components/ui/SpeechBubble';

const TONE_CARD_CLASSES = {
  green: 'bg-[#E3F9EA] border-[#58CC7A] text-[#1F5E34]',
  orange: 'bg-[#FFF0DC] border-[#FF8A24] text-[#9E4704]',
  blue: 'bg-[#DFF3FF] border-[#1CB0F6] text-[#114F73]',
  coral: 'bg-[#FFE8E8] border-[#FF5E5B] text-[#9B201E]',
  yellow: 'bg-[#FFF9DB] border-[#FFD65A] text-[#8A6100]',
};

function LessonPlayerInner() {
  const params = useParams<{ lessonId: string }>();
  const router = useRouter();
  const { state, completeLesson, loseHeart } = useApp();

  const found = findLessonById(params.lessonId);

  // Step index: 0 = Intro, 1 = Visual Example, 2..(2 + questions.length - 1) = Quiz, final = Summary
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checkedAnswer, setCheckedAnswer] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [lessonSaved, setLessonSaved] = useState(false);

  if (!found) {
    return (
      <div className="min-h-screen bg-[#FFF9EF] flex items-center justify-center p-6">
        <TactileCard tone="white" className="max-w-md w-full text-center space-y-4">
          <SiKoinMascot size={90} mood="thinking" />
          <h1 className="font-display text-2xl font-bold">Pelajaran Tidak Ditemukan</h1>
          <p className="text-sm text-[#5A6B75]">
            Sepertinya rute pelajaran yang kamu buka tidak tersedia.
          </p>
          <Link href="/anak/belajar">
            <TactileButton variant="orange" fullWidth>
              Kembali ke Jalur Belajar
            </TactileButton>
          </Link>
        </TactileCard>
      </div>
    );
  }

  const { lesson, module: mod } = found;
  const totalSteps = 2 + lesson.questions.length; // intro + example + quizzes
  const isSummaryStep = stepIndex >= totalSteps;
  const quizIdx = stepIndex - 2;
  const currentQuestion = quizIdx >= 0 && quizIdx < lesson.questions.length ? lesson.questions[quizIdx] : null;
  const progressPct = isSummaryStep ? 100 : Math.round(((stepIndex + 1) / totalSteps) * 100);

  const handleCheckAnswer = () => {
    if (selectedOption === null || !currentQuestion || checkedAnswer) return;
    setCheckedAnswer(true);
    if (selectedOption === currentQuestion.correctIndex) {
      setCorrectCount((c) => c + 1);
    } else {
      loseHeart();
    }
  };

  const handleNextStep = () => {
    const nextIdx = stepIndex + 1;
    if (nextIdx >= totalSteps && !lessonSaved) {
      setLessonSaved(true);
      completeLesson({
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        xpReward: lesson.xpReward,
        coinReward: lesson.coinReward,
        correctCount,
        totalCount: lesson.questions.length,
      });
    }
    setSelectedOption(null);
    setCheckedAnswer(false);
    setStepIndex(nextIdx);
  };

  return (
    <div className="min-h-screen bg-[#FFF9EF] text-[#263238] flex flex-col">
      {/* Lesson Top Bar */}
      <header className="bg-white border-b-2 border-[#EFE3CE] px-4 sm:px-6 py-3.5 sticky top-0 z-20">
        <div className="max-w-3xl mx-auto flex items-center gap-3 sm:gap-4">
          <Link
            href="/anak/belajar"
            aria-label="Kembali ke Jalur Belajar"
            className="w-10 h-10 rounded-2xl bg-[#FFF9EF] border-2 border-[#EFE3CE] flex items-center justify-center text-[#5A6B75] hover:text-[#263238] shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>

          <div className="flex-1 min-w-0">
            <div className="text-[11px] font-numeral font-black uppercase text-[#FF8A24] truncate">
              Modul {mod.order}: {mod.title}
            </div>
            <GlossyProgressBar percent={progressPct} color="green" height="md" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFE8E8] border-2 border-[#FF5E5B] font-numeral font-black text-xs text-[#B82522] shrink-0">
            <Heart className="w-4 h-4 text-[#FF5E5B] fill-[#FF5E5B]" />
            <span>{state.child.hearts}</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col justify-between gap-6">
        {/* STEP 0: Intro */}
        {stepIndex === 0 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="inline-block px-3 py-1 rounded-full bg-[#FFF0DC] border border-[#FFD09B] text-xs font-numeral font-black text-[#B85605]">
                Pengenalan Materi · {lesson.durationLabel}
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#263238]">
                {lesson.title}
              </h1>
              <p className="text-sm font-semibold text-[#5A6B75]">{lesson.subtitle}</p>
            </div>

            <TactileCard tone="cream">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <KakPesiarMascot size={105} mood="happy" />
                <SpeechBubble tail="left" tone="white" className="flex-1">
                  <div className="text-xs font-numeral font-black text-[#FF8A24] uppercase mb-1">
                    Pesan Kak Pesiar
                  </div>
                  <p className="text-base font-bold text-[#263238] leading-relaxed">
                    {lesson.introText}
                  </p>
                </SpeechBubble>
              </div>
            </TactileCard>

            <TactileCard tone="blue">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#1189C4] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-numeral font-black uppercase text-[#1189C4]">
                    Inti Pembelajaran
                  </div>
                  <p className="font-numeral font-extrabold text-base text-[#263238] mt-0.5">
                    {lesson.keyTakeaway}
                  </p>
                </div>
              </div>
            </TactileCard>
          </div>
        )}

        {/* STEP 1: Visual Example */}
        {stepIndex === 1 && (
          <div className="space-y-6">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#DFF3FF] border border-[#A6DDFB] text-xs font-numeral font-black text-[#114F73]">
                Contoh Visual
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#263238] mt-1">
                {lesson.visualExample.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                className={`rounded-3xl border-2 border-b-4 p-5 ${
                  TONE_CARD_CLASSES[lesson.visualExample.leftTone]
                }`}
              >
                <div className="text-xs font-numeral font-black uppercase opacity-80">
                  {lesson.visualExample.leftLabel}
                </div>
                <div className="font-display text-lg font-bold mt-2 leading-snug">
                  {lesson.visualExample.leftValue}
                </div>
              </div>

              <div
                className={`rounded-3xl border-2 border-b-4 p-5 ${
                  TONE_CARD_CLASSES[lesson.visualExample.rightTone]
                }`}
              >
                <div className="text-xs font-numeral font-black uppercase opacity-80">
                  {lesson.visualExample.rightLabel}
                </div>
                <div className="font-display text-lg font-bold mt-2 leading-snug">
                  {lesson.visualExample.rightValue}
                </div>
              </div>
            </div>

            <TactileCard tone="yellow">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <SiKoinMascot size={82} mood="excited" />
                <SpeechBubble tail="left" tone="white" className="flex-1">
                  <div className="text-xs font-numeral font-black uppercase text-[#B85605] mb-1">
                    Tips Si Koin
                  </div>
                  <p className="text-sm sm:text-base font-bold text-[#263238]">
                    {lesson.visualExample.siKoinTip}
                  </p>
                </SpeechBubble>
              </div>
            </TactileCard>
          </div>
        )}

        {/* STEP 2..N: Interactive Quiz Questions */}
        {currentQuestion && (
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-[#FFF0DC] border border-[#FFD09B] text-xs font-numeral font-black text-[#B85605]">
                Kuis Interaktif {quizIdx + 1} dari {lesson.questions.length}
              </span>
            </div>

            <TactileCard tone="white">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#263238] leading-snug">
                {currentQuestion.prompt}
              </h2>

              <div className="mt-5 space-y-3">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrectOpt = idx === currentQuestion.correctIndex;

                  let styleClass =
                    'bg-[#FFF9EF] border-[#EFE3CE] border-b-[#DEC9A8] text-[#263238] hover:bg-[#FFF0DC]/60';
                  if (checkedAnswer) {
                    if (isCorrectOpt) {
                      styleClass =
                        'bg-[#E3F9EA] border-[#58CC7A] border-b-[#36A658] text-[#1F5E34]';
                    } else if (isSelected && !isCorrectOpt) {
                      styleClass =
                        'bg-[#FFE8E8] border-[#FF5E5B] border-b-[#D63B38] text-[#9B201E]';
                    } else {
                      styleClass = 'bg-white border-[#EFE3CE] text-[#5A6B75] opacity-70';
                    }
                  } else if (isSelected) {
                    styleClass =
                      'bg-[#DFF3FF] border-[#1CB0F6] border-b-[#1189C4] text-[#114F73]';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={checkedAnswer}
                      onClick={() => setSelectedOption(idx)}
                      className={`w-full text-left p-4 rounded-2xl border-2 border-b-4 flex items-center gap-3.5 font-numeral font-extrabold text-sm sm:text-base cursor-pointer transition-colors disabled:cursor-default ${styleClass}`}
                    >
                      <span className="w-8 h-8 rounded-xl bg-white border-2 border-black/10 flex items-center justify-center text-xs font-black shrink-0">
                        {idx + 1}
                      </span>
                      <span className="flex-1">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </TactileCard>

            {/* Educational Answer Feedback */}
            {checkedAnswer && (
              <TactileCard
                tone={selectedOption === currentQuestion.correctIndex ? 'green' : 'coral'}
              >
                <div className="flex items-start gap-3">
                  {selectedOption === currentQuestion.correctIndex ? (
                    <CheckCircle2 className="w-6 h-6 text-[#36A658] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-6 h-6 text-[#D63B38] shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <div className="font-display font-bold text-lg">
                      {selectedOption === currentQuestion.correctIndex
                        ? 'Hebat! Jawabanmu Benar!'
                        : `Belum Tepat — Jawaban yang benar: "${currentQuestion.options[currentQuestion.correctIndex]}"`}
                    </div>
                    <p className="text-sm font-semibold leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                </div>
              </TactileCard>
            )}
          </div>
        )}

        {/* SUMMARY STEP */}
        {isSummaryStep && (
          <TactileCard tone="white" className="text-center py-8 space-y-5">
            <div className="flex justify-center gap-2">
              <KakPesiarMascot size={92} mood="celebrating" />
              <SiKoinMascot size={92} mood="celebrating" />
            </div>
            <div>
              <h2 className="font-display text-3xl font-bold text-[#263238]">
                Pelajaran Selesai!
              </h2>
              <p className="text-sm sm:text-base font-semibold text-[#5A6B75] mt-1">
                Kamu menjawab benar {correctCount} dari {lesson.questions.length} pertanyaan pada
                &ldquo;{lesson.title}&rdquo;.
              </p>
            </div>
            <div className="flex justify-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#FFF0DC] border-2 border-[#FF8A24] font-numeral font-black text-[#B85605]">
                <Zap className="w-4 h-4" />+{lesson.xpReward} XP
              </span>
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#FFF9DB] border-2 border-[#FFD65A] font-numeral font-black text-[#8A6100]">
                <Coins className="w-4 h-4" />+{lesson.coinReward} Koin
              </span>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <TactileButton
                variant="green"
                size="lg"
                onClick={() => router.push('/anak/belajar')}
              >
                Lanjut ke Jalur Belajar
              </TactileButton>
              <TactileButton variant="white" size="lg" onClick={() => router.push('/anak')}>
                Ke Beranda Anak
              </TactileButton>
            </div>
          </TactileCard>
        )}

        {/* Bottom Action Footer */}
        {!isSummaryStep && (
          <div className="pt-2 flex justify-end">
            {currentQuestion ? (
              !checkedAnswer ? (
                <TactileButton
                  variant="orange"
                  size="lg"
                  fullWidth
                  disabled={selectedOption === null}
                  onClick={handleCheckAnswer}
                >
                  Periksa Jawaban
                </TactileButton>
              ) : (
                <TactileButton variant="green" size="lg" fullWidth onClick={handleNextStep}>
                  <span>{quizIdx + 1 < lesson.questions.length ? 'Soal Berikutnya' : 'Selesaikan Pelajaran'}</span>
                  <ArrowRight className="w-5 h-5" />
                </TactileButton>
              )
            ) : (
              <TactileButton variant="green" size="lg" fullWidth onClick={handleNextStep}>
                <span>{stepIndex === 0 ? 'Lihat Contoh Visual' : 'Mulai Kuis Seru'}</span>
                <ArrowRight className="w-5 h-5" />
              </TactileButton>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default function LessonPlayerPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFF9EF] flex items-center justify-center p-6 font-display text-lg text-[#5A6B75]">
          Memuat pelajaran...
        </div>
      }
    >
      <LessonPlayerInner />
    </Suspense>
  );
}
