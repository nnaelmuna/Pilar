import type { StemSubject } from "@/types/stem";

export const STEM_SUBJECTS: readonly StemSubject[] = [
  {
    id: "matematika",
    name: "Matematika",
    planetName: "Dunia Geometri 3D",
    summary: "Eksplorasi bangun ruang, transformasi, dan latihan soal TKA.",
    totalChapters: 8,
    completedChapters: 2,
  },
  {
    id: "fisika",
    name: "Fisika",
    planetName: "Laboratorium Gaya & Gerak",
    summary: "Simulasi gravitasi, kinematika, dan dinamika secara interaktif.",
    totalChapters: 10,
    completedChapters: 3,
  },
  {
    id: "kimia",
    name: "Kimia",
    planetName: "Laboratorium Molekul 3D",
    summary: "Visualisasi struktur atom, ikatan kimia, dan penyusunan molekul.",
    totalChapters: 8,
    completedChapters: 1,
  },
];
