import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CourseCard } from "@/components/CourseCard";
import { useCourses } from "@/contexts/CoursesContext";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";

const levels = ["All", "Beginner", "Intermediate", "Advanced"] as const;

export default function Courses() {
  const { courses } = useCourses();
  const [q, setQ] = useState("");
  const [level, setLevel] = useState<(typeof levels)[number]>("All");

  const filtered = courses.filter((c) =>
    (level === "All" || c.level === level) &&
    (c.title.toLowerCase().includes(q.toLowerCase()) || c.description.toLowerCase().includes(q.toLowerCase())),
  );

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <div className="container py-12">
        <div className="mb-10 max-w-2xl">
          <h1 className="mb-3 font-display text-4xl font-bold md:text-5xl">All courses</h1>
          <p className="text-muted-foreground">Pick a track and start practicing in your browser.</p>
        </div>

        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search courses…" className="pl-9" />
          </div>
          <div className="flex flex-wrap gap-2">
            {levels.map((l) => (
              <button
                key={l}
                onClick={() => setLevel(l)}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                  level === l
                    ? "border-primary bg-primary/15 text-primary-glow"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">
            No courses match your filters.
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c) => <CourseCard key={c.id} course={c} />)}
          </div>
        )}

        <div className="mt-10">
          <Badge variant="secondary" className="font-mono text-[10px]">{filtered.length} results</Badge>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
