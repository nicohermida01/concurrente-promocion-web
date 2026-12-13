import type { Train } from '../components/MareyChart.astro';

export interface ChartSpec {
  title: string;
  stations: string[];
  trains: Train[];
  tMax: number;
  barriers?: number[];
  barrierLabel?: string;
  caption: string;
}

/** Masthead timetable for each class, keyed by class number. */
export const charts: Record<number, ChartSpec> = {
  1: {
    title: 'Horario de dos procesos que ejecutan X = X + 1 dos veces, intercalados',
    stations: ['Inicio', 'Load X', 'Inc', 'Store X', 'Load X', 'Inc', 'Store X', 'Fin'],
    tMax: 14,
    trains: [
      { label: 'P1', color: 'p1', points: [[0, 0], [1, 1], [2, 1], [3, 2], [5, 2], [6, 3], [7, 4], [9, 4], [10, 5], [11, 6], [12, 7]] },
      { label: 'P2', color: 'p2', points: [[0, 0], [1, 0], [2, 1], [3, 1], [4, 2], [5, 3], [8, 3], [9, 4], [10, 4], [11, 5], [13, 6], [14, 7]] },
    ],
    caption:
      'Tramo inclinado: el proceso ejecuta. Tramo plano: espera la CPU. Donde las líneas se cruzan, uno adelanta al otro: eso es el interleaving.',
  },
  2: {
    title: 'Horario de cuatro procesos que se encuentran en dos barreras',
    stations: ['Inicio', 'Tarea k', 'Barrera', 'Tarea k+1', 'Barrera'],
    tMax: 16,
    barriers: [2, 4],
    trains: [
      { label: 'P1', color: 'p1', points: [[0, 0], [2, 1], [4, 2], [9, 2], [11, 3], [13, 4], [16, 4]] },
      { label: 'P2', color: 'p2', points: [[0, 0], [1, 1], [3, 2], [9, 2], [12, 3], [15, 4], [16, 4]] },
      { label: 'P3', color: 'p3', points: [[0, 0], [3, 1], [7, 2], [9, 2], [10, 3], [12, 4], [16, 4]] },
      { label: 'P4', color: 'ink', points: [[0, 0], [4, 1], [9, 2], [11, 3], [14, 4], [16, 4]] },
    ],
    caption:
      'Cada proceso llega a la barrera a su ritmo y espera (tramo plano). Nadie sale hasta que llega el último: en t9, P4 llega y los cuatro arrancan juntos.',
  },
  3: {
    title: 'Horario de tres procesos que comparten una sección crítica protegida con un semáforo',
    stations: ['Inicio', 'P(mutex)', 'Sección crítica', 'V(mutex)', 'Sección no crítica'],
    tMax: 12,
    trains: [
      { label: 'P1', color: 'p1', points: [[0, 0], [1, 1], [2.5, 2], [4, 3], [5, 4], [12, 4]] },
      { label: 'P2', color: 'p2', points: [[0, 0], [1.5, 1], [4, 1], [5.5, 2], [7, 3], [8, 4], [12, 4]] },
      { label: 'P3', color: 'p3', points: [[0, 0], [2, 1], [7, 1], [8.5, 2], [10, 3], [11, 4], [12, 4]] },
    ],
    caption:
      'Con mutex = 1, uno solo baja por la sección crítica a la vez. Los demás quedan planos en P(mutex), bloqueados sin gastar CPU, hasta que el anterior hace V(mutex).',
  },
  4: {
    title: 'Horario de dos procesos en un monitor con signal and continue',
    stations: ['Llama al monitor', 'Entra al monitor', 'wait(cv)', 'Vuelve a entrar', 'Sale'],
    tMax: 10,
    trains: [
      { label: 'P1', color: 'p1', points: [[0, 0], [1, 1], [2, 2], [7, 2], [8, 3], [9, 4], [10, 4]] },
      { label: 'P2', color: 'p2', points: [[0, 0], [1, 0], [2.5, 0], [3.5, 1], [7, 4], [10, 4]] },
    ],
    caption:
      'P1 entra y se duerme en wait, liberando el monitor; recién ahí P2 puede entrar. P2 hace signal y sigue hasta salir (signal and continue). Recién entonces P1 vuelve a entrar y continúa después del wait.',
  },
  5: {
    title: 'Horario de tres mensajes que atraviesan un pipeline con pasaje de mensajes asincrónico',
    stations: ['Proceso_1 · send', 'Canal entrada', 'Carac_a_Linea', 'Canal salida', 'Proceso_2 · receive'],
    tMax: 12,
    trains: [
      { label: 'm1', color: 'p1', points: [[0, 0], [1, 1], [2, 1], [3, 2], [4, 3], [5, 4], [12, 4]] },
      { label: 'm2', color: 'p2', points: [[1, 0], [2, 1], [4, 1], [5, 2], [6, 3], [8, 3], [9, 4], [12, 4]] },
      { label: 'm3', color: 'p3', points: [[2, 0], [3, 1], [6, 1], [7, 2], [8, 3], [10, 3], [11, 4], [12, 4]] },
    ],
    caption:
      'Cada línea es un mensaje. send no bloquea: los tres salen enseguida, uno detrás del otro. Los tramos planos son el tiempo que cada mensaje espera en la cola del canal hasta que alguien hace receive.',
  },
  6: {
    title: 'Horario de un productor y un consumidor con pasaje de mensajes sincrónico',
    stations: ['Inicio', 'Calcula', 'sync_send / receive', 'Calcula', 'sync_send / receive', 'Fin'],
    tMax: 12,
    barriers: [2, 4],
    barrierLabel: 'Encuentro',
    trains: [
      { label: 'Productor', color: 'p1', points: [[0, 0], [1, 1], [2, 2], [5, 2], [7, 3], [9, 4], [10, 5], [12, 5]] },
      { label: 'Consumidor', color: 'p2', points: [[0, 0], [3, 1], [5, 2], [6, 3], [7, 4], [9, 4], [11, 5], [12, 5]] },
    ],
    caption:
      'En PMS el mensaje pasa solo cuando los dos llegan al encuentro. Primero el productor espera al consumidor (t2 a t5); después es al revés (t7 a t9). Cada par send/receive tarda lo que tarde el más lento.',
  },
  7: {
    title: 'Horario de un cliente y un servidor que hacen rendezvous',
    stations: ['Inicio', 'call / accept', 'Fin del accept', 'Sigue'],
    tMax: 10,
    barriers: [1],
    barrierLabel: 'Rendezvous',
    trains: [
      { label: 'Servidor', color: 'p1', points: [[0, 0], [4, 1], [6, 2], [8.5, 3], [10, 3]] },
      { label: 'Cliente', color: 'p2', points: [[0, 0], [2, 1], [6, 1], [6.6, 2], [8, 3], [10, 3]] },
    ],
    caption:
      'El cliente llama en t2 y queda esperando. El servidor llega al accept en t4 y ejecuta el cuerpo; el cliente sigue bloqueado hasta que el accept termina en t6 y le devuelve los resultados. Recién ahí siguen los dos.',
  },
  8: {
    title: 'Horario de tres procesos heartbeat durante dos rondas',
    stations: ['Ronda 1 · send', 'receive', 'Actualiza', 'Ronda 2 · send', 'receive', 'Actualiza'],
    tMax: 11,
    barriers: [1, 4],
    barrierLabel: 'Espera a sus vecinos',
    trains: [
      { label: 'P1', color: 'p1', points: [[0, 0], [1, 1], [3, 1], [4, 2], [4.6, 3], [5.4, 4], [7.5, 4], [8.4, 5], [11, 5]] },
      { label: 'P2', color: 'p2', points: [[0, 0], [1.6, 1], [3, 1], [3.9, 2], [5, 3], [6, 4], [7.5, 4], [8, 5], [11, 5]] },
      { label: 'P3', color: 'p3', points: [[0, 0], [3, 1], [4.3, 2], [6.2, 3], [7.5, 4], [9, 5], [11, 5]] },
    ],
    caption:
      'En cada ronda, cada proceso manda sus valores a los vecinos y espera recibir los de ellos (tramo plano) antes de actualizar. El vecino más lento marca el ritmo: P3 llega tarde en las dos rondas y los demás lo esperan.',
  },
  9: {
    title: 'Horario de un MPI_Bcast desde P0 hacia 8 procesos',
    stations: ['P0', 'P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7'],
    tMax: 3,
    trains: [
      { label: 'hacia P7', color: 'p1', points: [[0, 0], [1, 4], [2, 6], [3, 7]] },
      { label: 'hacia P5', color: 'p3', points: [[0, 0], [1, 4], [2, 4], [3, 5]] },
      { label: 'hacia P3', color: 'p2', points: [[0, 0], [1, 0], [2, 2], [3, 3]] },
      { label: 'hacia P1', color: 'ink', points: [[0, 0], [2, 0], [3, 1]] },
    ],
    caption:
      'Cada línea es el camino de una copia del dato. En t1 P0 se lo pasa a P4; en t2 P0 a P2 y P4 a P6; en t3 cada uno a su vecino. En log₂ 8 = 3 pasos los 8 procesos tienen el valor.',
  },
  10: {
    title: 'Horario de 8 workers multiplicando matrices por strips, con un procesador tres veces más lento',
    stations: ['Inicio', '25 % de sus filas', '50 %', '75 %', 'Termina su strip'],
    tMax: 12,
    trains: [
      { label: 'P1 … P7', color: 'p1', points: [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4], [12, 4]] },
      { label: 'P8 (3× más lento)', color: 'p2', points: [[0, 0], [3, 1], [6, 2], [9, 3], [12, 4]] },
    ],
    caption:
      'Los 8 tienen la misma cantidad de filas. P1 a P7 terminan en t4 y se quedan esperando (tramo plano) hasta que P8 termina en t12. El tiempo paralelo es el del más lento: S = 8/3 ≈ 2,67 en lugar de 7,33.',
  },
};

/** The study plan as a timetable: you, so far, and the stations still ahead. */
export const homeChart: ChartSpec = {
  title: 'Recorrido de estudio: clases 1 a 10 hasta la promoción',
  stations: ['Clase 01', 'Clase 02', 'Clase 03', 'Clase 04', 'Clase 05', 'Clase 06', 'Clase 07', 'Clase 08', 'Clase 09', 'Clase 10', 'Promo'],
  tMax: 24,
  barriers: [10],
  trains: [
    { label: 'Vos', color: 'p2', points: [[0, 0], [2, 0], [4, 1], [6, 2], [8, 3], [10, 4], [12, 5], [14, 6], [16, 7], [18, 8], [20, 9], [21, 9]] },
    { label: 'Plan', color: 'ink', dashed: true, points: [[21, 9], [23, 10], [24, 10]] },
  ],
  caption: 'Tramo rojo: clases ya vistas. Punteado: lo que queda hasta la promo.',
};
