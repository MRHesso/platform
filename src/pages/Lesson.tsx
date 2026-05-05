import { Link, useParams } from "react-router-dom";
import { SiteHeader } from "@/components/SiteHeader";
import { useCourses } from "@/contexts/CoursesContext";
import { CodeEditor } from "@/components/CodeEditor";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";

export default function Lesson() {
  const { courseId, lessonId } = useParams();
  const { getCourse } = useCourses();
  const course = getCourse(courseId!);
  const lessonIndex = course?.lessons.findIndex((l) => l.id === lessonId) ?? -1;
  const lesson = lessonIndex >= 0 ? course!.lessons[lessonIndex] : undefined;

  if (!course || !lesson) {
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <div className="container py-20 text-center">
          <h1 className="mb-4 font-display text-2xl font-bold">Lesson not found</h1>
          <Button asChild variant="outline"><Link to="/courses">Back to courses</Link></Button>
        </div>
      </div>
    );
  }

  const prev = lessonIndex > 0 ? course.lessons[lessonIndex - 1] : null;
  const next = lessonIndex < course.lessons.length - 1 ? course.lessons[lessonIndex + 1] : null;

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <div className="container py-10">
        <Link to={`/courses/${course.id}`} className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> {course.title}
        </Link>

        <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-3 py-1 font-mono text-xs">
              <BookOpen className="h-3.5 w-3.5" />
              Lesson {lessonIndex + 1} of {course.lessons.length}
            </div>
            <h1 className="mb-6 font-display text-3xl font-bold md:text-4xl">{lesson.title}</h1>
            <div className="prose-sm space-y-4 text-foreground/90">
              {lesson.content.split("\n\n").map((p, i) => (
                <p key={i} className="leading-relaxed text-muted-foreground">
                  {p.split(/(`[^`]+`)/g).map((seg, j) =>
                    seg.startsWith("`") && seg.endsWith("`") ? (
                      <code key={j} className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs text-foreground">
                        {seg.slice(1, -1)}
                      </code>
                    ) : (
                      <span key={j}>{seg}</span>
                    ),
                  )}
                </p>
              ))}
            </div>

            <div className="mt-8 flex gap-3">
              {prev && (
                <Button asChild variant="outline" className="flex-1">
                  <Link to={`/courses/${course.id}/lessons/${prev.id}`}><ArrowLeft className="h-4 w-4" /> Previous</Link>
                </Button>
              )}
              {next ? (
                <Button asChild variant="hero" className="flex-1">
                  <Link to={`/courses/${course.id}/lessons/${next.id}`}>Next <ArrowRight className="h-4 w-4" /></Link>
                </Button>
              ) : (
                <Button asChild variant="hero" className="flex-1">
                  <Link to={`/courses/${course.id}`}>Finish course</Link>
                </Button>
              )}
            </div>
          </div>

          <div>
            <CodeEditor key={lesson.id} language={lesson.language} initialCode={lesson.starterCode} />
          </div>
        </div>
      </div>
    </div>
  );
}
