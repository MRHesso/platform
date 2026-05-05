import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Course, Lesson } from "@/types";
import { seedCourses } from "@/lib/seed";

interface CoursesState {
  courses: Course[];
  getCourse: (id: string) => Course | undefined;
  createCourse: (c: Omit<Course, "id" | "lessons">) => Course;
  updateCourse: (id: string, patch: Partial<Course>) => void;
  deleteCourse: (id: string) => void;
  addLesson: (courseId: string, lesson: Omit<Lesson, "id">) => void;
  updateLesson: (courseId: string, lessonId: string, patch: Partial<Lesson>) => void;
  deleteLesson: (courseId: string, lessonId: string) => void;
}

const CoursesContext = createContext<CoursesState | null>(null);
const KEY = "cl.courses";

export function CoursesProvider({ children }: { children: ReactNode }) {
  const [courses, setCourses] = useState<Course[]>(() => {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
    localStorage.setItem(KEY, JSON.stringify(seedCourses));
    return seedCourses;
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(courses));
  }, [courses]);

  const getCourse = (id: string) => courses.find((c) => c.id === id);

  const createCourse: CoursesState["createCourse"] = (c) => {
    const created: Course = { ...c, id: `c-${Date.now()}`, lessons: [] };
    setCourses((p) => [created, ...p]);
    return created;
  };

  const updateCourse = (id: string, patch: Partial<Course>) =>
    setCourses((p) => p.map((c) => (c.id === id ? { ...c, ...patch } : c)));

  const deleteCourse = (id: string) => setCourses((p) => p.filter((c) => c.id !== id));

  const addLesson: CoursesState["addLesson"] = (courseId, lesson) =>
    setCourses((p) =>
      p.map((c) =>
        c.id === courseId
          ? { ...c, lessons: [...c.lessons, { ...lesson, id: `l-${Date.now()}` }] }
          : c,
      ),
    );

  const updateLesson: CoursesState["updateLesson"] = (courseId, lessonId, patch) =>
    setCourses((p) =>
      p.map((c) =>
        c.id === courseId
          ? { ...c, lessons: c.lessons.map((l) => (l.id === lessonId ? { ...l, ...patch } : l)) }
          : c,
      ),
    );

  const deleteLesson: CoursesState["deleteLesson"] = (courseId, lessonId) =>
    setCourses((p) =>
      p.map((c) =>
        c.id === courseId ? { ...c, lessons: c.lessons.filter((l) => l.id !== lessonId) } : c,
      ),
    );

  return (
    <CoursesContext.Provider
      value={{ courses, getCourse, createCourse, updateCourse, deleteCourse, addLesson, updateLesson, deleteLesson }}
    >
      {children}
    </CoursesContext.Provider>
  );
}

export function useCourses() {
  const ctx = useContext(CoursesContext);
  if (!ctx) throw new Error("useCourses must be used within CoursesProvider");
  return ctx;
}
