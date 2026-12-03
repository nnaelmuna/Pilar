import { Flame, Trophy } from "lucide-react";
import { STEM_SUBJECTS } from "@/data/subjects";
import { useAppStore } from "@/store/useAppStore";
import { SubjectCard } from "./SubjectCard";

export function DashboardOverview() {
  const xp = useAppStore((state) => state.xp);
  const streakDays = useAppStore((state) => state.streakDays);
  const selectedSubject = useAppStore((state) => state.selectedSubject);
  const selectSubject = useAppStore((state) => state.selectSubject);

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Eksplorasi STEM Interaktif 3D
        </h1>
        <p className="max-w-2xl text-sm text-muted sm:text-base">
          Fondasi arsitektur Project Pilar siap digunakan. Pilih mata pelajaran untuk
          memulai perjalanan belajar Matematika, Fisika, dan Kimia.
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm">
            <Trophy className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>{xp} XP</span>
          </div>
          <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm">
            <Flame className="h-4 w-4 text-accent" aria-hidden="true" />
            <span>Streak {streakDays} hari</span>
          </div>
        </div>
      </section>

      <section aria-label="Daftar mata pelajaran STEM" className="grid gap-4 md:grid-cols-3">
        {STEM_SUBJECTS.map((subject) => (
          <SubjectCard
            key={subject.id}
            subject={subject}
            isSelected={selectedSubject === subject.id}
            onSelect={selectSubject}
          />
        ))}
      </section>
    </div>
  );
}
