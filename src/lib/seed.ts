import type { Course, User } from "@/types";

export const seedCourses: Course[] = [
  {
    id: "js-fundamentals",
    title: "JavaScript Fundamentals",
    description: "Master variables, functions, arrays, and modern ES2023 syntax with hands-on practice.",
    level: "Beginner",
    language: "javascript",
    emoji: "⚡",
    lessons: [
      {
        id: "js-1",
        title: "Variables & Types",
        content: "JavaScript has three ways to declare variables: `let`, `const`, and `var`. Use `const` by default and `let` when reassignment is needed.\n\nTry printing a greeting using a variable.",
        language: "javascript",
        starterCode: "const name = 'Codeloom';\nconsole.log('Hello, ' + name + '!');\n",
      },
      {
        id: "js-2",
        title: "Functions & Arrows",
        content: "Functions encapsulate logic. Arrow functions provide a concise syntax.\n\nWrite a function `square(n)` that returns n * n and call it with 5.",
        language: "javascript",
        starterCode: "const square = (n) => n * n;\nconsole.log(square(5));\n",
      },
      {
        id: "js-3",
        title: "Arrays & Map",
        content: "Use `.map()` to transform arrays without mutation.",
        language: "javascript",
        starterCode: "const nums = [1, 2, 3, 4];\nconst doubled = nums.map(n => n * 2);\nconsole.log(doubled);\n",
      },
    ],
  },
  {
    id: "py-essentials",
    title: "Python Essentials",
    description: "Get fluent with Python syntax, data structures, and core idioms used by professionals.",
    level: "Beginner",
    language: "python",
    emoji: "🐍",
    lessons: [
      {
        id: "py-1",
        title: "Hello, Python",
        content: "Use `print()` to output text. Strings can use single or double quotes.",
        language: "python",
        starterCode: "name = 'Codeloom'\nprint(f'Hello, {name}!')\n",
      },
      {
        id: "py-2",
        title: "Lists & Loops",
        content: "Iterate over a list with `for` and use list comprehensions for elegant transforms.",
        language: "python",
        starterCode: "nums = [1, 2, 3, 4]\nsquares = [n*n for n in nums]\nprint(squares)\n",
      },
    ],
  },
  {
    id: "react-pro",
    title: "React Pro Patterns",
    description: "Component composition, hooks, performance, and state architecture for serious apps.",
    level: "Intermediate",
    language: "javascript",
    emoji: "⚛️",
    lessons: [
      {
        id: "rx-1",
        title: "useState Basics",
        content: "Hooks let function components hold state. Try a counter pattern.",
        language: "javascript",
        starterCode: "// Pseudo-demo: simulate state updates\nlet count = 0;\nconst setCount = (v) => { count = v; console.log('count:', count); };\nsetCount(count + 1);\nsetCount(count + 1);\n",
      },
    ],
  },
  {
    id: "algos",
    title: "Algorithms & Problem Solving",
    description: "Crack interviews and write better code with classic algorithms and data structures.",
    level: "Advanced",
    language: "javascript",
    emoji: "🧠",
    lessons: [
      {
        id: "al-1",
        title: "Two Sum",
        content: "Find two indices whose values add to a target. Use a hash map for O(n).",
        language: "javascript",
        starterCode: "function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}\nconsole.log(twoSum([2,7,11,15], 9));\n",
      },
    ],
  },
];

export const seedUsers: User[] = [
  { id: "u-admin", name: "Admin", email: "admin@codeloom.dev", password: "admin123", role: "admin", enrolledCourseIds: [] },
  { id: "u-demo", name: "Demo Student", email: "demo@codeloom.dev", password: "demo123", role: "user", enrolledCourseIds: ["js-fundamentals"] },
];
