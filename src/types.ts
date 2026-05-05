export type Role = "admin" | "user";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // mock only
  role: Role;
  enrolledCourseIds: string[];
}

export interface Lesson {
  id: string;
  title: string;
  content: string; // markdown-ish
  language: "javascript" | "python";
  starterCode: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  language: "javascript" | "python";
  emoji: string;
  lessons: Lesson[];
}
