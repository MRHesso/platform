import { useState } from "react";
import { useForm } from "react-hook-form";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useCourses } from "@/contexts/CoursesContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Course, Lesson } from "@/types";
import { Pencil, Plus, Trash2, Users, BookOpen, GraduationCap, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

interface CourseForm {
  title: string;
  description: string;
  level: Course["level"];
  language: Course["language"];
  emoji: string;
}

interface LessonForm {
  title: string;
  content: string;
  language: Lesson["language"];
  starterCode: string;
}

export default function Admin() {
  const { courses, createCourse, updateCourse, deleteCourse, addLesson, updateLesson, deleteLesson } = useCourses();
  const { users } = useAuth();
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [creatingCourse, setCreatingCourse] = useState(false);
  const [lessonModal, setLessonModal] = useState<{ courseId: string; lesson: Lesson | null } | null>(null);

  const stats = [
    { icon: BookOpen, label: "Courses", value: courses.length },
    { icon: GraduationCap, label: "Lessons", value: courses.reduce((a, c) => a + c.lessons.length, 0) },
    { icon: Users, label: "Users", value: users.length },
    { icon: ShieldCheck, label: "Admins", value: users.filter((u) => u.role === "admin").length },
  ];

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <div className="container py-12">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="secondary" className="mb-2 font-mono text-[10px] uppercase tracking-wider">Admin</Badge>
            <h1 className="font-display text-4xl font-bold">Content & Users</h1>
            <p className="mt-1 text-muted-foreground">Full control over courses, lessons and members.</p>
          </div>
          <Button variant="hero" onClick={() => setCreatingCourse(true)}>
            <Plus className="h-4 w-4" /> New course
          </Button>
        </div>

        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-gradient-card p-5">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary-glow">
                <s.icon className="h-5 w-5" />
              </div>
              <div className="font-display text-2xl font-bold">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        <Tabs defaultValue="courses">
          <TabsList>
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
          </TabsList>

          <TabsContent value="courses" className="mt-6">
            <div className="space-y-4">
              {courses.map((c) => (
                <div key={c.id} className="rounded-2xl border border-border bg-gradient-card p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span className="text-3xl">{c.emoji}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-lg font-semibold">{c.title}</h3>
                          <Badge variant="secondary" className="font-mono text-[10px]">{c.level}</Badge>
                          <Badge variant="secondary" className="font-mono text-[10px]">{c.language}</Badge>
                        </div>
                        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{c.description}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="ghost" onClick={() => setEditingCourse(c)}>
                        <Pencil className="h-4 w-4" /> Edit
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => { deleteCourse(c.id); toast.success("Course deleted"); }}>
                        <Trash2 className="h-4 w-4" /> Delete
                      </Button>
                    </div>
                  </div>

                  <div className="mt-4 border-t border-border/60 pt-4">
                    <div className="mb-3 flex items-center justify-between">
                      <h4 className="text-sm font-semibold text-muted-foreground">Lessons ({c.lessons.length})</h4>
                      <Button size="sm" variant="outline" onClick={() => setLessonModal({ courseId: c.id, lesson: null })}>
                        <Plus className="h-3.5 w-3.5" /> Add lesson
                      </Button>
                    </div>
                    <div className="grid gap-2">
                      {c.lessons.map((l, i) => (
                        <div key={l.id} className="flex items-center justify-between rounded-lg border border-border/60 bg-secondary/30 px-3 py-2">
                          <div className="flex items-center gap-3 text-sm">
                            <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                            <span>{l.title}</span>
                            <Badge variant="secondary" className="font-mono text-[10px]">{l.language}</Badge>
                          </div>
                          <div className="flex gap-1">
                            <Button size="icon" variant="ghost" onClick={() => setLessonModal({ courseId: c.id, lesson: l })}>
                              <Pencil className="h-3.5 w-3.5" />
                            </Button>
                            <Button size="icon" variant="ghost" onClick={() => { deleteLesson(c.id, l.id); toast.success("Lesson deleted"); }}>
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </div>
                      ))}
                      {c.lessons.length === 0 && (
                        <p className="rounded-lg border border-dashed border-border/60 p-3 text-center text-sm text-muted-foreground">
                          No lessons yet. Add one!
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="users" className="mt-6">
            <div className="overflow-hidden rounded-2xl border border-border bg-gradient-card">
              <table className="w-full text-sm">
                <thead className="border-b border-border/60 bg-secondary/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Enrollments</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-b border-border/60 last:border-0">
                      <td className="px-4 py-3 font-medium">{u.name}</td>
                      <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
                      <td className="px-4 py-3">
                        <Badge variant={u.role === "admin" ? "default" : "secondary"} className="font-mono text-[10px]">
                          {u.role}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs">{u.enrolledCourseIds.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <CourseDialog
        open={creatingCourse || !!editingCourse}
        course={editingCourse}
        onClose={() => { setCreatingCourse(false); setEditingCourse(null); }}
        onSubmit={(data) => {
          if (editingCourse) { updateCourse(editingCourse.id, data); toast.success("Course updated"); }
          else { createCourse(data); toast.success("Course created"); }
          setCreatingCourse(false); setEditingCourse(null);
        }}
      />

      {lessonModal && (
        <LessonDialog
          open={!!lessonModal}
          lesson={lessonModal.lesson}
          onClose={() => setLessonModal(null)}
          onSubmit={(data) => {
            if (lessonModal.lesson) { updateLesson(lessonModal.courseId, lessonModal.lesson.id, data); toast.success("Lesson updated"); }
            else { addLesson(lessonModal.courseId, data); toast.success("Lesson added"); }
            setLessonModal(null);
          }}
        />
      )}

      <SiteFooter />
    </div>
  );
}

function CourseDialog({ open, course, onClose, onSubmit }: {
  open: boolean; course: Course | null; onClose: () => void; onSubmit: (d: CourseForm) => void;
}) {
  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<CourseForm>({
    values: course
      ? { title: course.title, description: course.description, level: course.level, language: course.language, emoji: course.emoji }
      : { title: "", description: "", level: "Beginner", language: "javascript", emoji: "🚀" },
  });

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) { onClose(); reset(); } }}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{course ? "Edit course" : "Create course"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-[80px_1fr] gap-3">
            <div>
              <Label>Emoji</Label>
              <Input {...register("emoji", { required: true })} />
            </div>
            <div>
              <Label>Title</Label>
              <Input {...register("title", { required: "Required" })} />
              {errors.title && <p className="mt-1 text-xs text-destructive">{errors.title.message}</p>}
            </div>
          </div>
          <div>
            <Label>Description</Label>
            <Textarea rows={3} {...register("description", { required: "Required" })} />
            {errors.description && <p className="mt-1 text-xs text-destructive">{errors.description.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Level</Label>
              <Select value={watch("level")} onValueChange={(v) => setValue("level", v as Course["level"])}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Language</Label>
              <Select value={watch("language")} onValueChange={(v) => setValue("language", v as Course["language"])}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="javascript">JavaScript</SelectItem>
                  <SelectItem value="python">Python</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="hero">{course ? "Save changes" : "Create"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function LessonDialog({ open, lesson, onClose, onSubmit }: {
  open: boolean; lesson: Lesson | null; onClose: () => void; onSubmit: (d: LessonForm) => void;
}) {
  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<LessonForm>({
    values: lesson
      ? { title: lesson.title, content: lesson.content, language: lesson.language, starterCode: lesson.starterCode }
      : { title: "", content: "", language: "javascript", starterCode: "// your code here\n" },
  });

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) { onClose(); reset(); } }}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{lesson ? "Edit lesson" : "Add lesson"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label>Title</Label>
            <Input {...register("title", { required: "Required" })} />
            {errors.title && <p className="mt-1 text-xs text-destructive">{errors.title.message}</p>}
          </div>
          <div>
            <Label>Language</Label>
            <Select value={watch("language")} onValueChange={(v) => setValue("language", v as Lesson["language"])}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="javascript">JavaScript</SelectItem>
                <SelectItem value="python">Python</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Lesson content</Label>
            <Textarea rows={4} {...register("content", { required: "Required" })} />
          </div>
          <div>
            <Label>Starter code</Label>
            <Textarea rows={6} className="font-mono text-xs" {...register("starterCode")} />
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="hero">{lesson ? "Save changes" : "Add lesson"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
