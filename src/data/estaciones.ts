export interface Estacion {
  numero: number;
  tema: string;
}

/** The ten theory classes, in course order. Content files are added as tutoring advances. */
export const estaciones: Estacion[] = [
  { numero: 1, tema: 'Conceptos básicos, atomicidad y propiedades' },
  { numero: 2, tema: 'Variables compartidas, sección crítica y barreras' },
  { numero: 3, tema: 'Semáforos' },
  { numero: 4, tema: 'Monitores' },
  { numero: 5, tema: 'Pasaje de mensajes asincrónico' },
  { numero: 6, tema: 'Pasaje de mensajes sincrónico y CSP' },
  { numero: 7, tema: 'RPC, Rendezvous y ADA' },
  { numero: 8, tema: 'Paradigmas de interacción entre procesos' },
  { numero: 9, tema: 'Pthreads y MPI' },
  { numero: 10, tema: 'Programación paralela y métricas' },
];

export const pad = (n: number) => String(n).padStart(2, '0');
export const slugFor = (n: number) => `clase-${pad(n)}`;
