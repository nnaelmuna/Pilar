export type SubjectId = "matematika" | "fisika" | "kimia";

export interface StemSubject {
  id: SubjectId;
  name: string;
  planetName: string;
  summary: string;
  totalChapters: number;
  completedChapters: number;
}
