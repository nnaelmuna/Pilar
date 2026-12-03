import { Button } from "@/components/ui/button";
import type { StemSubject, SubjectId } from "@/types/stem";

interface SubjectCardProps {
  subject: StemSubject;
  isSelected: boolean;
  onSelect: (id: SubjectId) => void;
}

export function SubjectCard({ subject, isSelected, onSelect }: SubjectCardProps) {
  const progressPercent = Math.round(
    (subject.completedChapters / subject.totalChapters) * 100,
  );

  return (
    <article
      className="flex flex-col justify-between rounded-xl border border-border bg-surface p-5"
      aria-label={`Mata pelajaran ${subject.name}`}
    >
      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wider text-primary">
          {subject.planetName}
        </p>
        <h2 className="text-lg font-semibold text-foreground">{subject.name}</h2>
        <p className="text-sm text-muted">{subject.summary}</p>
      </div>

      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between text-xs text-muted">
          <span>Progres Bab</span>
          <span>
            {subject.completedChapters}/{subject.totalChapters} ({progressPercent}%)
          </span>
        </div>

        <Button
          type="button"
          variant={isSelected ? "default" : "outline"}
          className="w-full"
          onClick={() => onSelect(subject.id)}
          aria-pressed={isSelected}
        >
          {isSelected ? "Sedang Dipilih" : `Pilih ${subject.name}`}
        </Button>
      </div>
    </article>
  );
}
