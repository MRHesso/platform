import { Link } from "react-router-dom";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useAuth } from "@/contexts/AuthContext";
import { useCourses } from "@/contexts/CoursesContext";
import { CourseCard } from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { GraduationCap, BookOpen, ShieldCheck } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();
  const { courses } = useCourses();

  const enrolled = courses.filter((c) => user?.enrolledCourseIds.includes(c.id));
  const recommended = courses.filter((c) => !user?.enrolledCourseIds.includes(c.id)).slice(0, 3);

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <div className="container py-12">
        <div className="mb-10">
          <h1 className="mb-2 font-display text-4xl font-bold">
            Hi, <span className="text-gradient">{user?.name}</span> 👋
          </h1>
          <p className="text-muted-foreground">Pick up where you left off, or explore something new.</p>
        </div>

        <div className="mb-12 grid gap-4 sm:grid-cols-3">
          <Stat icon={BookOpen} label="Enrolled courses" value={enrolled.length} />
          <Stat icon={GraduationCap} label="Total lessons" value={enrolled.reduce((a, c) => a + c.lessons.length, 0)} />
          <Stat icon={ShieldCheck} label="Account" value={user?.role === "admin" ? "Admin" : "Student"} />
        </div>

        <section className="mb-14">
          <h2 className="mb-4 font-display text-2xl font-semibold">Your courses</h2>
          {enrolled.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card/50 p-10 text-center">
              <p className="mb-4 text-muted-foreground">You haven't enrolled in any courses yet.</p>
              <Button asChild variant="hero"><Link to="/courses">Browse courses</Link></Button>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {enrolled.map((c) => <CourseCard key={c.id} course={c} />)}
            </div>
          )}
        </section>

        {recommended.length > 0 && (
          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold">Recommended for you</h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {recommended.map((c) => <CourseCard key={c.id} course={c} />)}
            </div>
          </section>
        )}
      </div>
      <SiteFooter />
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: any; label: string; value: number | string }) {
  return (
    <div className="rounded-2xl border border-border bg-gradient-card p-5">
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary-glow">
        <Icon className="h-5 w-5" />
      </div>
      <div className="font-display text-2xl font-bold">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}
