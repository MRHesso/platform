import { Link } from "react-router-dom";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CourseCard } from "@/components/CourseCard";
import { CodeEditor } from "@/components/CodeEditor";
import { useCourses } from "@/contexts/CoursesContext";
import { Sparkles, Zap, Code2, GraduationCap, Layers, ShieldCheck, ArrowRight } from "lucide-react";

const features = [
  { icon: Code2, title: "Interactive Editor", desc: "Write, run and test code right inside every lesson — no setup required." },
  { icon: Sparkles, title: "Instant Feedback", desc: "Friendly error explanations help you learn from mistakes, not just see them." },
  { icon: Layers, title: "Structured Paths", desc: "Curated lessons that build on each other from fundamentals to mastery." },
  { icon: GraduationCap, title: "Track Progress", desc: "Enroll in courses and pick up exactly where you left off, anytime." },
  { icon: ShieldCheck, title: "Admin Controls", desc: "A full content management dashboard for course authors and platform admins." },
  { icon: Zap, title: "Built for Speed", desc: "React Query, optimized routing, and a buttery-smooth UI on every device." },
];

export default function Home() {
  const { courses } = useCourses();

  return (
    <div className="min-h-screen">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="container relative py-20 md:py-32">
          <div className="mx-auto max-w-3xl text-center animate-fade-in">
            <Badge variant="secondary" className="mb-6 gap-2 border border-border/60 px-3 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span className="font-mono text-xs">Interactive learning · v1</span>
            </Badge>
            <h1 className="mb-6 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              Learn to code by <span className="text-gradient">actually coding</span>.
            </h1>
            <p className="mx-auto mb-10 max-w-xl text-lg text-muted-foreground md:text-xl">
              Codeloom blends structured programming courses with a real, in-browser code editor — so every concept clicks the moment you try it.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild variant="hero" size="xl">
                <Link to="/sign-up">Start learning free <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link to="/courses">Browse courses</Link>
              </Button>
            </div>
            <p className="mt-6 font-mono text-xs text-muted-foreground">
              Try the demo: <span className="text-foreground">demo@codeloom.dev</span> / <span className="text-foreground">demo123</span>
            </p>
          </div>

          {/* Floating editor preview */}
          <div className="mx-auto mt-16 max-w-4xl animate-fade-in" style={{ animationDelay: "150ms" }}>
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-primary opacity-20 blur-2xl" />
              <div className="relative">
                <CodeEditor
                  language="javascript"
                  initialCode={`// Welcome to Codeloom — try editing & hit Run!\nconst learners = ['You', 'and', 'thousands', 'more'];\nconsole.log('🚀', learners.join(' '), 'are coding right now.');\n`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container py-20">
        <div className="mb-12 text-center">
          <h2 className="mb-3 font-display text-4xl font-bold md:text-5xl">Why Codeloom?</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            We believe learning to code should feel like building, not memorizing. Every feature is designed for momentum.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-border bg-gradient-card p-6 transition-all hover:border-primary/40 hover:shadow-card"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary-glow group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-all">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 font-display text-lg font-semibold">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured courses */}
      <section className="container py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="mb-2 font-display text-4xl font-bold">Featured courses</h2>
            <p className="text-muted-foreground">Hand-picked tracks to get you shipping real code.</p>
          </div>
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <Link to="/courses">View all <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {courses.slice(0, 3).map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container py-20">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-card p-10 text-center md:p-16">
          <div className="absolute inset-0 grid-bg opacity-20" />
          <div className="absolute -inset-x-20 -bottom-40 h-80 bg-gradient-primary opacity-20 blur-3xl" />
          <div className="relative">
            <h2 className="mb-4 font-display text-4xl font-bold md:text-5xl">
              Ready to write your <span className="text-gradient">first line</span>?
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
              Create a free account and jump straight into your first interactive lesson.
            </p>
            <Button asChild variant="hero" size="xl">
              <Link to="/sign-up">Create free account <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
