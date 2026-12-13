/** Topics that past promotion and final exams asked, with the exam dates and the class that covers them. */
export interface TemaCaliente {
  tema: string;
  clase: number;
  fechas: string[];
}

export const temasCalientes: TemaCaliente[] = [
  { tema: 'Speedup y eficiencia: qué miden y su rango', clase: 10, fechas: ['mar-23', 'abr-23', 'jun-23', 'sep-23', 'oct-23', 'dic-24'] },
  { tema: 'Comunicación guardada: if y do', clase: 6, fechas: ['ago-22', 'oct-22', 'abr-23', 'jun-23', 'sep-23'] },
  { tema: 'Dos programas con EOS: mensajes y granularidad', clase: 5, fechas: ['ago-22', 'mar-23', 'jun-23', 'sep-23', 'dic-24'] },
  { tema: 'Propiedad ASV, con ejemplos', clase: 1, fechas: ['oct-22', 'mar-23', 'jun-23', 'sep-23'] },
  { tema: 'Heartbeat sobre una grilla de esquinas', clase: 8, fechas: ['mar-23', 'oct-23', '1.er sem. 2024', 'dic-24'] },
  { tema: 'Concurrente, paralelo y distribuido', clase: 1, fechas: ['oct-22', 'abr-23', 'dic-24'] },
  { tema: 'Barreras y Butterfly para N = 16', clase: 2, fechas: ['oct-22', 'mar-23', 'abr-23'] },
  { tema: 'Suma o promedio en estrella, anillo, completa y árbol', clase: 5, fechas: ['oct-22', 'jun-23', 'sep-23'] },
  { tema: 'Exclusión mutua distribuida con token passing', clase: 8, fechas: ['mar-23', 'oct-23', 'dic-24'] },
  { tema: 'Token passing, servidores replicados y prueba-eco', clase: 8, fechas: ['ago-22', 'sep-23', 'oct-23'] },
  { tema: 'Ordenar un arreglo con 2 procesos y odd-even exchange', clase: 6, fechas: ['ago-22'] },
  { tema: 'Producto de matrices con P = 8 y un procesador más lento', clase: 10, fechas: ['abr-23'] },
  { tema: 'Ley de Amdahl: límite con 80 % paralelizable', clase: 10, fechas: ['jun-23'] },
  { tema: 'Paralelismo recursivo y divide & conquer', clase: 10, fechas: ['ago-22', 'oct-23'] },
  { tema: 'Sección crítica: Ticket, Bakery y Tie-Breaker', clase: 2, fechas: ['1.er sem. 2024'] },
  { tema: 'Pthreads y broadcast de MPI', clase: 9, fechas: ['1.er sem. 2024'] },
  { tema: 'RPC y Rendezvous', clase: 7, fechas: ['oct-22'] },
  { tema: 'Alocación de recursos con SJN', clase: 3, fechas: ['abr-23'] },
  { tema: 'Passing the baton (a elegir con heartbeat)', clase: 3, fechas: ['may-23'] },
];
