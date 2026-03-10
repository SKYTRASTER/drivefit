import {useEffect, useMemo, useRef, useState} from 'react';
import {Activity, Car, Download, PauseCircle, Play, TriangleAlert, Volume2, VolumeX} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {EXERCISES, type DriveMode, type Exercise} from './data/exercises.ts';
import {getNativeTtsStatus, openNativeTtsInstall, speak, stopSpeaking} from './services/tts.ts';

const MODE_META: Record<DriveMode, {label: string; title: string; subtitle: string}> = {
  driving: {
    label: 'За рулем',
    title: 'Короткие безопасные упражнения',
    subtitle: 'Только минимальные движения, которые не отвлекают от дороги.',
  },
  parked: {
    label: 'На парковке',
    title: 'Полная разгрузка на остановке',
    subtitle: 'Больше амплитуды и дыхательные циклы, пока машина стоит.',
  },
};

function formatSeconds(value: number) {
  const minutes = Math.floor(value / 60);
  const seconds = value % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function getAnimationClass(animation: Exercise['animationType']) {
  switch (animation) {
    case 'pulse':
      return 'animate-ex-pulse';
    case 'rotate':
      return 'animate-ex-rotate';
    case 'slide':
      return 'animate-ex-slide';
    case 'expand':
    case 'eyes':
    case 'fingers':
      return 'animate-ex-expand';
    default:
      return '';
  }
}

export default function App() {
  const [mode, setMode] = useState<DriveMode>('driving');
  const [exerciseId, setExerciseId] = useState(EXERCISES[0]?.id ?? '');
  const [remaining, setRemaining] = useState(0);
  const [running, setRunning] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [nativeTtsIssue, setNativeTtsIssue] = useState<string | null>(null);
  const cueIndexRef = useRef(0);

  const exercises = useMemo(
    () => EXERCISES.filter(exercise => exercise.mode === mode),
    [mode],
  );

  const activeExercise = useMemo(
    () => exercises.find(exercise => exercise.id === exerciseId) ?? exercises[0] ?? null,
    [exerciseId, exercises],
  );

  useEffect(() => {
    if (!activeExercise) {
      setExerciseId('');
      setRemaining(0);
      setRunning(false);
      return;
    }

    if (!exercises.some(exercise => exercise.id === exerciseId)) {
      setExerciseId(activeExercise.id);
    }

    setRemaining(activeExercise.duration);
    setRunning(false);
    cueIndexRef.current = 0;
    stopSpeaking();
  }, [activeExercise, exerciseId, exercises]);

  useEffect(() => {
    if (!running || !activeExercise) {
      return;
    }

    const timer = window.setInterval(() => {
      setRemaining(current => {
        if (current <= 1) {
          window.clearInterval(timer);
          setRunning(false);
          cueIndexRef.current = 0;
          if (voiceEnabled) {
            void speak(`Упражнение ${activeExercise.title} завершено.`);
          }
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [activeExercise, running, voiceEnabled]);

  useEffect(() => {
    if (!running || !activeExercise || !voiceEnabled || !activeExercise.voiceSteps?.length) {
      return;
    }

    const voiceSteps = activeExercise.voiceSteps;
    const elapsed = activeExercise.duration - remaining;
    const nextCue = voiceSteps[cueIndexRef.current];
    if (!nextCue) {
      return;
    }

    const usesRemainingTimeline =
      voiceSteps.length > 1 && voiceSteps[0].at > voiceSteps[voiceSteps.length - 1].at;
    const triggerAt = usesRemainingTimeline ? activeExercise.duration - nextCue.at : nextCue.at;

    if (elapsed === 0 || elapsed < Math.max(triggerAt, 0)) {
      return;
    }

    cueIndexRef.current += 1;
    void speak(nextCue.text);
  }, [activeExercise, remaining, running, voiceEnabled]);

  useEffect(() => () => stopSpeaking(), []);

  useEffect(() => {
    let cancelled = false;

    void getNativeTtsStatus().then(status => {
      if (cancelled || !status.isAndroid) {
        return;
      }

      if (!status.engineReady) {
        setNativeTtsIssue('На устройстве не найден или не настроен движок синтеза речи Android.');
        return;
      }

      if (!status.languageSupported) {
        setNativeTtsIssue('Движок Android TTS найден, но русский язык сейчас недоступен.');
        return;
      }

      setNativeTtsIssue(null);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const progress = activeExercise ? (activeExercise.duration - remaining) / activeExercise.duration : 0;

  function startExercise() {
    if (!activeExercise) {
      return;
    }

    cueIndexRef.current = 0;
    setRemaining(activeExercise.duration);
    setRunning(true);

    if (voiceEnabled) {
      void speak(`${MODE_META[mode].label}. ${activeExercise.title}. ${activeExercise.description}`);
    }
  }

  function pauseExercise() {
    setRunning(false);
    stopSpeaking();
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_30%_30%,rgba(242,125,38,0.2)_0%,transparent_70%)] selection:bg-drive-accent/30">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col px-4 py-8 pb-32 text-white">
        <header className="mb-8 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-white/60">
            <Activity className="h-3 w-3 text-drive-accent" />
            DriveFit
          </div>
          <div className="space-y-3">
            <h1 className="text-4xl font-black tracking-tight">{MODE_META[mode].title}</h1>
            <p className="text-sm leading-relaxed text-white/70">{MODE_META[mode].subtitle}</p>
          </div>
        </header>

        <section className="mb-6 grid grid-cols-3 gap-3 rounded-[2rem] border border-white/10 bg-white/5 p-2 backdrop-blur-xl">
          {(['driving', 'parked'] as const).map(option => {
            const selected = mode === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setMode(option)}
                className={`rounded-[1.5rem] px-4 py-4 text-sm font-medium transition-all ${
                  selected ? 'bg-drive-accent text-black shadow-lg shadow-drive-accent/30' : 'text-white/70 hover:bg-white/5'
                }`}
              >
                {MODE_META[option].label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setVoiceEnabled(value => !value)}
            className={`rounded-[1.5rem] px-4 py-4 text-sm font-medium transition-all ${
              voiceEnabled ? 'bg-blue-500/20 text-blue-200' : 'text-white/50 hover:bg-white/5'
            }`}
            aria-pressed={voiceEnabled}
            title={voiceEnabled ? 'Озвучка включена' : 'Озвучка выключена'}
          >
            <span className="flex items-center justify-center gap-2">
              {voiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              Голос
            </span>
          </button>
        </section>

        {voiceEnabled && nativeTtsIssue ? (
          <section className="mb-6 rounded-[2rem] border border-amber-500/20 bg-red-500/10 p-4 text-sm text-white/80">
            <div className="mb-3 flex items-start gap-3">
              <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
              <p className="leading-relaxed">{nativeTtsIssue}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                void openNativeTtsInstall();
              }}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-medium text-black transition-all active:scale-[0.98]"
            >
              <Download className="h-4 w-4" />
              Открыть настройки TTS
            </button>
          </section>
        ) : null}

        {activeExercise ? (
          <>
            <section className="mb-6 overflow-hidden rounded-[2.5rem] border border-drive-accent/20 bg-[#151619] p-6 shadow-2xl shadow-drive-accent/20">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="mb-1 text-xs uppercase tracking-[0.2em] text-white/40">{MODE_META[mode].label}</p>
                  <h2 className="text-3xl font-bold tracking-tight">{activeExercise.title}</h2>
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 p-3">
                  <Car className="h-6 w-6 text-drive-accent" />
                </div>
              </div>

              <div className="mb-6 rounded-[2rem] border border-white/10 bg-[linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.8)_100%)] p-8 text-center">
                <div
                    className={`mx-auto mb-6 flex h-32 w-32 items-center justify-center rounded-full border-4 border-drive-accent/20 bg-drive-accent/20 text-5xl font-black text-drive-accent ${getAnimationClass(
                    activeExercise.animationType,
                  )}`}
                >
                  {Math.round(progress * 100)}
                </div>
                <p className="mb-3 text-xs uppercase tracking-[0.5em] text-white/40">Таймер</p>
                <div className="font-mono text-5xl font-bold">{formatSeconds(remaining)}</div>
              </div>

              <div className="mb-4 h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-drive-accent"
                  initial={false}
                  animate={{width: `${Math.max(progress, 0) * 100}%`}}
                />
              </div>

              <p className="mb-3 text-sm leading-relaxed text-white/80">{activeExercise.description}</p>
              {activeExercise.safetyNote ? (
                <p className="rounded-2xl border border-amber-500/20 bg-red-500/10 p-4 text-sm leading-relaxed text-white/70">
                  {activeExercise.safetyNote}
                </p>
              ) : null}
            </section>

            <section className="mb-8 flex gap-3">
              <button
                type="button"
                onClick={running ? pauseExercise : startExercise}
                className={`flex-1 rounded-[2rem] px-6 py-6 text-xl font-bold transition-all active:scale-[0.98] ${
                  running ? 'bg-red-500 text-white hover:bg-red-500/20' : 'bg-drive-accent text-black hover:scale-[1.02]'
                }`}
              >
                <span className="flex items-center justify-center gap-3">
                  {running ? <PauseCircle className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                  {running ? 'Пауза' : 'Старт'}
                </span>
              </button>
            </section>

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm uppercase tracking-[0.3em] text-white/40">Упражнения</h3>
                <span className="text-xs text-white/40">{exercises.length} карточек</span>
              </div>

              <div className="space-y-4">
                <AnimatePresence initial={false}>
                  {exercises.map(exercise => {
                    const selected = activeExercise.id === exercise.id;
                    return (
                      <motion.button
                        key={exercise.id}
                        layout
                        type="button"
                        onClick={() => setExerciseId(exercise.id)}
                        className={`w-full rounded-[2rem] border p-4 text-left transition-colors ${
                          selected
                            ? 'border-drive-accent bg-drive-accent/20'
                            : 'border-white/10 bg-white/5 hover:bg-white/10'
                        }`}
                      >
                        <div className="mb-2 flex items-center justify-between gap-4">
                          <span className="text-xl font-bold tracking-tight">{exercise.title}</span>
                          <span className="font-mono text-sm text-white/60">{formatSeconds(exercise.duration)}</span>
                        </div>
                        <p className="text-sm leading-relaxed text-white/70">{exercise.description}</p>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            </section>
          </>
        ) : (
          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 text-sm text-white/70">
            Нет доступных упражнений.
          </section>
        )}
      </div>
    </main>
  );
}
