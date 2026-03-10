import { Hand, User, ShieldAlert, Car, ParkingCircle, Activity, ChevronRight, Info, Wind, Eye } from 'lucide-react';

export type BodyPart = 'fingers' | 'shoulders' | 'back' | 'pelvic' | 'breathing' | 'eyes' | 'all';
export type DriveMode = 'driving' | 'parked';
export type ExerciseType = 'reps' | 'time';

export interface ExerciseStep {
  text: string;
  at: number; // percentage or rep number
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  duration: number; // seconds or count
  type: ExerciseType;
  bodyPart: BodyPart;
  mode: DriveMode;
  safetyNote?: string;
  icon: string;
  animationType: 'pulse' | 'rotate' | 'slide' | 'expand' | 'eyes' | 'fingers';
  voiceSteps?: ExerciseStep[];
}

export const EXERCISES: Exercise[] = [
  // DRIVING MODE
  {
    id: 'd-fingers-1',
    title: 'Рулевой хват',
    description: 'Поочередно сжимайте и разжимайте пальцы на руле, не теряя контроля над управлением.',
    duration: 12,
    type: 'reps',
    bodyPart: 'fingers',
    mode: 'driving',
    safetyNote: 'Держите хотя бы одну руку на руле крепко.',
    icon: 'Hand',
    animationType: 'fingers',
    voiceSteps: [
      { text: 'Сжать', at: 1 },
      { text: 'Разжать', at: 2 }
    ]
  },
  {
    id: 'd-shoulders-1',
    title: 'Подъем плеч',
    description: 'Медленно поднимите плечи к ушам на вдохе и резко опустите на выдохе.',
    duration: 10,
    type: 'reps',
    bodyPart: 'shoulders',
    mode: 'driving',
    safetyNote: 'Смотрите только на дорогу.',
    icon: 'User',
    animationType: 'slide',
    voiceSteps: [
      { text: 'Плечи вверх', at: 1 },
      { text: 'Резко вниз', at: 2 }
    ]
  },
  {
    id: 'd-back-1',
    title: 'Прогиб поясницы',
    description: 'Плотно прижмите поясницу к спинке сиденья, затем слегка прогнитесь вперед, не отрывая лопаток.',
    duration: 8,
    type: 'reps',
    bodyPart: 'back',
    mode: 'driving',
    safetyNote: 'Не отвлекайтесь от управления.',
    icon: 'Activity',
    animationType: 'pulse',
    voiceSteps: [
      { text: 'Прижать', at: 1 },
      { text: 'Прогнуть', at: 2 }
    ]
  },
  {
    id: 'd-breathing-1',
    title: 'Квадратное дыхание',
    description: 'Вдох (4с) - Задержка (4с) - Выдох (4с) - Задержка (4с). Повторите 3 цикла.',
    duration: 48,
    type: 'time',
    bodyPart: 'breathing',
    mode: 'driving',
    safetyNote: 'Дышите спокойно.',
    icon: 'Wind',
    animationType: 'expand',
    voiceSteps: [
      { text: 'Вдох', at: 48 },
      { text: 'Задержка', at: 44 },
      { text: 'Выдох', at: 40 },
      { text: 'Задержка', at: 36 },
      { text: 'Вдох', at: 32 },
      { text: 'Задержка', at: 28 },
      { text: 'Выдох', at: 24 },
      { text: 'Задержка', at: 20 }
    ]
  },
  {
    id: 'd-eyes-1',
    title: 'Фокус глаз',
    description: 'Переведите взгляд с приборной панели на максимально удаленную точку на горизонте.',
    duration: 12,
    type: 'reps',
    bodyPart: 'eyes',
    mode: 'driving',
    safetyNote: 'Делайте это только на прямых участках дороги.',
    icon: 'Eye',
    animationType: 'eyes',
    voiceSteps: [
      { text: 'Смотрим вдаль', at: 1 },
      { text: 'Смотрим на приборы', at: 2 }
    ]
  },
  {
    id: 'd-pelvic-1',
    title: 'Мышцы таза',
    description: 'Напрягите мышцы тазового дна на 3 секунды, затем медленно расслабьте.',
    duration: 10,
    type: 'reps',
    bodyPart: 'pelvic',
    mode: 'driving',
    safetyNote: 'Безопасно для вождения.',
    icon: 'ShieldAlert',
    animationType: 'pulse',
    voiceSteps: [
      { text: 'Напрячь', at: 1 },
      { text: 'Расслабить', at: 2 }
    ]
  },
  {
    id: 'd-neck-1',
    title: 'Наклоны головы',
    description: 'Медленно наклоните голову к правому плечу, затем к левому. Не делайте резких движений.',
    duration: 8,
    type: 'reps',
    bodyPart: 'all',
    mode: 'driving',
    safetyNote: 'Смотрите на дорогу.',
    icon: 'User',
    animationType: 'rotate',
    voiceSteps: [
      { text: 'Вправо', at: 1 },
      { text: 'Влево', at: 2 }
    ]
  },

  {
    id: 'd-glutes-1',
    title: 'Напряжение ягодиц',
    description: 'Поочередно напрягайте правую и левую ягодицу, имитируя легкое покачивание в кресле.',
    duration: 12,
    type: 'reps',
    bodyPart: 'pelvic',
    mode: 'driving',
    safetyNote: 'Не отрывайте ноги от педалей.',
    icon: 'ShieldAlert',
    animationType: 'pulse',
    voiceSteps: [
      { text: 'Правая', at: 1 },
      { text: 'Левая', at: 2 }
    ]
  },
  {
    id: 'd-shoulders-3',
    title: 'Сведение лопаток',
    description: 'Мягко сведите лопатки вместе, раскрывая грудную клетку, затем расслабьтесь.',
    duration: 10,
    type: 'reps',
    bodyPart: 'shoulders',
    mode: 'driving',
    safetyNote: 'Следите за дистанцией.',
    icon: 'User',
    animationType: 'pulse',
    voiceSteps: [
      { text: 'Свести', at: 1 },
      { text: 'Расслабить', at: 2 }
    ]
  },
  {
    id: 'd-breathing-2',
    title: 'Животом',
    description: 'Дышите животом: на вдохе надувайте его, на выдохе максимально втягивайте.',
    duration: 30,
    type: 'time',
    bodyPart: 'breathing',
    mode: 'driving',
    safetyNote: 'Дышите глубоко.',
    icon: 'Wind',
    animationType: 'expand',
    voiceSteps: [
      { text: 'Вдох животом', at: 30 },
      { text: 'Выдох', at: 20 },
      { text: 'Вдох', at: 10 }
    ]
  },

  // PARKED MODE
  {
    id: 'p-back-1',
    title: 'Скручивания',
    description: 'Поверните корпус вправо, держась за спинку сиденья, затем влево. Задержитесь в каждой точке.',
    duration: 12,
    type: 'reps',
    bodyPart: 'back',
    mode: 'parked',
    icon: 'Activity',
    animationType: 'rotate',
    voiceSteps: [
      { text: 'Поворот вправо', at: 1 },
      { text: 'Поворот влево', at: 2 }
    ]
  },
  {
    id: 'p-shoulders-2',
    title: 'Круговые движения',
    description: 'Делайте круговые движения плечами вперед, затем назад с максимальной амплитудой.',
    duration: 12,
    type: 'reps',
    bodyPart: 'shoulders',
    mode: 'parked',
    icon: 'User',
    animationType: 'rotate',
    voiceSteps: [
      { text: 'Вперед', at: 1 },
      { text: 'Назад', at: 2 }
    ]
  },
  {
    id: 'p-breathing-2',
    title: 'Глубокий выдох',
    description: 'Сделайте максимально глубокий вдох и медленный выдох через сомкнутые губы.',
    duration: 40,
    type: 'time',
    bodyPart: 'breathing',
    mode: 'parked',
    icon: 'Wind',
    animationType: 'expand',
    voiceSteps: [
      { text: 'Глубокий вдох', at: 40 },
      { text: 'Медленный выдох', at: 30 },
      { text: 'Глубокий вдох', at: 20 },
      { text: 'Медленный выдох', at: 10 }
    ]
  },
  {
    id: 'p-neck-2',
    title: 'Круговые движения головой',
    description: 'Медленно делайте круговые движения головой, стараясь не запрокидывать её слишком сильно назад.',
    duration: 12,
    type: 'reps',
    bodyPart: 'all',
    mode: 'parked',
    icon: 'User',
    animationType: 'rotate',
    voiceSteps: [
      { text: 'По кругу', at: 1 },
      { text: 'В другую сторону', at: 6 }
    ]
  },
  {
    id: 'p-hands-1',
    title: 'Замок за спиной',
    description: 'Попробуйте соединить руки в замок за спиной (одна сверху, другая снизу). Поменяйте руки.',
    duration: 12,
    type: 'reps',
    bodyPart: 'shoulders',
    mode: 'parked',
    icon: 'Hand',
    animationType: 'pulse',
    voiceSteps: [
      { text: 'Замок', at: 1 },
      { text: 'Поменять', at: 6 }
    ]
  },
  {
    id: 'p-legs-1',
    title: 'Подъем коленей',
    description: 'Сидя на сиденье, поочередно поднимайте колени к груди, насколько это возможно.',
    duration: 12,
    type: 'reps',
    bodyPart: 'all',
    mode: 'parked',
    icon: 'Activity',
    animationType: 'slide',
    voiceSteps: [
      { text: 'Колено вверх', at: 1 },
      { text: 'Другое', at: 2 }
    ]
  }
];
