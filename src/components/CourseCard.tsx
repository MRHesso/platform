import { Link } from "react-router-dom";
import { Course } from "@/types";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      to={`/courses/${course.id}`}
      className="group relative overflow-hidden rounded-2xl border border-border bg-gradient-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-elegant"
    >
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-primary opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30" />
      <div className="relative">
        <div className="mb-4 flex items-start justify-between">
          <div className="text-4xl">{course.emoji}</div>
          <Badge variant="secondary" className="font-mono text-[10px] uppercase tracking-wider">
            {course.level}
          </Badge>
        </div>
        <h3 className="mb-2 font-display text-xl font-semibold">{course.title}</h3>
        <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">{course.description}</p>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">{course.lessons.length} lessons</span>
          <span className="flex items-center gap-1 font-medium text-primary-glow group-hover:gap-2 transition-all">
            Explore <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
