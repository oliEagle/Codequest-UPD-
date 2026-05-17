
export type Language = {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
};

export const LANGUAGES: Language[] = [
  {
    id: 'python',
    name: 'Python',
    icon: 'Terminal',
    description: 'Perfect for beginners and data science.',
    color: 'bg-yellow-500',
  },
  {
    id: 'java',
    name: 'Java',
    icon: 'Coffee',
    description: 'Robust, enterprise-grade development.',
    color: 'bg-red-500',
  },
  {
    id: 'csharp',
    name: 'C#',
    icon: 'Hash',
    description: 'Powerful game development with Unity and .NET.',
    color: 'bg-purple-500',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    icon: 'CodeXml',
    description: 'The language of the modern web.',
    color: 'bg-blue-500',
  },
  {
    id: 'cpp',
    name: 'C++',
    icon: 'Cpu',
    description: 'High-performance system programming.',
    color: 'bg-indigo-500',
  },
];

export type LevelData = {
  level: number;
  title: string;
  problem: string;
  initialCode: string;
  expectedOutput: string;
  hint: string;
};

export const getMockLevel = (langId: string, level: number): LevelData => {
  const challenges = [
    {
      title: "The Awakening",
      problem: `Welcome to Level 1. Every journey begins with a single line. Print "Hello World" to wake up the compiler.`,
      initialCode: {
        python: "# Start here\n",
        java: "public class Main {\n  public static void main(String[] args) {\n    // Write code\n  }\n}",
        javascript: "// Type here\n",
        csharp: "using System;\nclass Program {\n  static void Main() {\n    // Code\n  }\n}",
        cpp: "#include <iostream>\nint main() {\n  // Code\n  return 0;\n}"
      },
      expectedOutput: "Hello World",
      hint: "Use print or console.log!"
    },
    {
      title: "The Identity",
      problem: `Level 2: Show your colors. Print "I am a Coder" to establish your identity.`,
      initialCode: {
        python: "print('')",
        java: "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"\");\n  }\n}",
        javascript: "console.log('');",
        csharp: "using System;\nclass Program {\n  static void Main() {\n    Console.WriteLine(\"\");\n  }\n}",
        cpp: "#include <iostream>\nint main() {\n  std::cout << \"\" << std::endl;\n  return 0;\n}"
      },
      expectedOutput: "I am a Coder",
      hint: "Fill in the string!"
    },
    {
      title: "The Quest",
      problem: `Level 3: The journey continues. Print "LangQuest is Fun" to show your spirit.`,
      initialCode: {
        python: "",
        java: "public class Main {\n  public static void main(String[] args) {\n    \n  }\n}",
        javascript: "",
        csharp: "using System;\nclass Program {\n  static void Main() {\n    \n  }\n}",
        cpp: "#include <iostream>\nint main() {\n  \n  return 0;\n}"
      },
      expectedOutput: "LangQuest is Fun",
      hint: "You've got this!"
    }
  ];

  // Map 1-based level to 0-based challenges array
  const challengeIdx = (level - 1) % challenges.length;
  const challenge = challenges[challengeIdx >= 0 ? challengeIdx : 0];
  const initialCode = (challenge.initialCode as any)[langId] || "# Code here\n";

  return {
    level,
    title: challenge.title,
    problem: challenge.problem,
    initialCode: initialCode,
    expectedOutput: challenge.expectedOutput,
    hint: challenge.hint,
  };
};
