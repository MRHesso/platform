import { Link, useNavigate, useParams } from "react-router-dom";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useCourses } from "@/contexts/CoursesContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function CourseDetail() {
  const { courseId } = useParams();
  const { getCourse } = useCourses();
  const { user, isEnrolled, enroll } = useAuth();
  const navigate = useNavigate();
  const course = getCourse(courseId!);

  if (!course) {
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <div className="container py-20 text-center">
          <h1 className="mb-4 font-display text-3xl font-bold">Course not found</h1>
          <Button asChild variant="outline"><Link to="/courses">Back to courses</Link></Button>
        </div>
      </div>
    );
  }

  const enrolled = isEnrolled(course.id);

  const handleEnroll = () => {
    if (!user) { navigate("/sign-in", { state: { from: `/courses/${course.id}` } }); return; }
    enroll(course.id);
    toast.success(`Enrolled in ${course.title}`);
  };

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <div className="container py-12">
        <Link to="/courses" className="mb-6 inline-flex text-sm text-muted-foreground hover:text-foreground">← All courses</Link>

        <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="text-5xl">{course.emoji}</span>
              <Badge variant="secondary" className="font-mono text-[10px] uppercase tracking-wider">{course.level}</Badge>
              <Badge variant="secondary" className="font-mono text-[10px] uppercase tracking-wider">{course.language}</Badge>
            </div>
            <h1 className="mb-4 font-display text-4xl font-bold md:text-5xl">{course.title}</h1>
            <p className="text-lg text-muted-foreground">{course.description}</p>

            <h2 className="mt-12 mb-4 font-display text-2xl font-semibold">Lessons</h2>
            <ol className="space-y-2">
              {course.lessons.map((l, i) => (
                <li key={l.id}>
                  <Link
                    to={enrolled ? `/courses/${course.id}/lessons/${l.id}` : "#"}
                    onClick={(e) => { if (!enrolled) { e.preventDefault(); handleEnroll(); } }}
                    className="group flex items-center justify-between rounded-xl border border-border bg-gradient-card p-4 transition-all hover:border-primary/40"
                  >
                    <div className="flex items-center gap-4">
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-secondary font-mono text-sm">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <div className="font-medium">{l.title}</div>
                        <div className="text-xs text-muted-foreground">{l.language}</div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
              {course.lessons.length === 0 && (
                <li className="rounded-xl border border-dashed border-border p-6 text-center text-muted-foreground">
                  No lessons yet.
                </li>
              )}
            </ol>
          </div>

          <aside className="lg:sticky lg:top-24 h-fit">
            <div className="rounded-2xl border border-border bg-gradient-card p-6 shadow-card">
              <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                <BookOpen className="h-4 w-4" /> {course.lessons.length} lessons · interactive
              </div>
              {enrolled ? (
                <>
                  <div className="mb-4 flex items-center gap-2 rounded-lg bg-success/10 p-3 text-sm text-success">
                    <CheckCircle2 className="h-4 w-4" /> You're enrolled
                  </div>
                  {course.lessons[0] && (
                    <Button asChild variant="hero" size="lg" className="w-full">
                      <Link to={`/courses/${course.id}/lessons/${course.lessons[0].id}`}>
                        Start first lesson <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  )}
                </>
              ) : (
                <Button onClick={handleEnroll} variant="hero" size="lg" className="w-full">
                  Enroll for free
                </Button>
              )}
              <p className="mt-4 text-center text-xs text-muted-foreground">No credit card required.</p>
            </div>
          </aside>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
