/**
 * Language configuration — maps file extensions to comment syntax and display names.
 * Adding a new language is one entry. No PhD required.
 */

export interface CommentStyle {
  blockStart: string;
  blockEnd: string;
  linePrefix: string;
  singleLine: string;
}

export interface LanguageInfo {
  name: string;
  comment: CommentStyle;
  functionPatterns: RegExp[];
  classPatterns: RegExp[];
}

// The Big Map. Every language that matters (and a few that don't).
const LANGUAGE_MAP: Record<string, LanguageInfo> = {
  // --- C-family block comments ---
  ts: {
    name: "TypeScript",
    comment: {
      blockStart: "/**",
      blockEnd: " */",
      linePrefix: " * ",
      singleLine: "//",
    },
    functionPatterns: [
      /(?:async\s+)?function\s+\w+/g,
      /(?:const|let|var)\s+\w+\s*=\s*(?:async\s*)?\(/g,
      /(?:public|private|protected|static|async|\s)+\w+\s*\([^)]*\)\s*(?::\s*\S+\s*)?\{/g,
    ],
    classPatterns: [/class\s+\w+/g, /interface\s+\w+/g, /type\s+\w+\s*=/g],
  },
  tsx: {
    name: "TypeScript (React)",
    comment: {
      blockStart: "/**",
      blockEnd: " */",
      linePrefix: " * ",
      singleLine: "//",
    },
    functionPatterns: [/(?:const|function)\s+[A-Z]\w+/g, /function\s+\w+/g],
    classPatterns: [/class\s+\w+/g, /interface\s+\w+/g],
  },
  js: {
    name: "JavaScript",
    comment: {
      blockStart: "/**",
      blockEnd: " */",
      linePrefix: " * ",
      singleLine: "//",
    },
    functionPatterns: [
      /(?:async\s+)?function\s+\w+/g,
      /(?:const|let|var)\s+\w+\s*=\s*(?:async\s*)?\(/g,
    ],
    classPatterns: [/class\s+\w+/g],
  },
  jsx: {
    name: "JavaScript (React)",
    comment: {
      blockStart: "/**",
      blockEnd: " */",
      linePrefix: " * ",
      singleLine: "//",
    },
    functionPatterns: [/(?:const|function)\s+[A-Z]\w+/g, /function\s+\w+/g],
    classPatterns: [/class\s+\w+/g],
  },
  java: {
    name: "Java",
    comment: {
      blockStart: "/**",
      blockEnd: " */",
      linePrefix: " * ",
      singleLine: "//",
    },
    functionPatterns: [
      /(?:public|private|protected|static|\s)+\w+\s+\w+\s*\(/g,
    ],
    classPatterns: [
      /(?:public|private|abstract|\s)*class\s+\w+/g,
      /interface\s+\w+/g,
      /enum\s+\w+/g,
    ],
  },
  c: {
    name: "C",
    comment: {
      blockStart: "/*",
      blockEnd: " */",
      linePrefix: " * ",
      singleLine: "//",
    },
    functionPatterns: [/\w+\s+\w+\s*\([^)]*\)\s*\{/g],
    classPatterns: [/struct\s+\w+/g, /typedef\s+struct/g, /enum\s+\w+/g],
  },
  cpp: {
    name: "C++",
    comment: {
      blockStart: "/*",
      blockEnd: " */",
      linePrefix: " * ",
      singleLine: "//",
    },
    functionPatterns: [/\w[\w:<>*&\s]+\s+\w+\s*\([^)]*\)\s*(?:const\s*)?\{/g],
    classPatterns: [/class\s+\w+/g, /struct\s+\w+/g, /namespace\s+\w+/g],
  },
  cs: {
    name: "C#",
    comment: {
      blockStart: "///",
      blockEnd: "",
      linePrefix: "/// ",
      singleLine: "//",
    },
    functionPatterns: [
      /(?:public|private|protected|static|async|\s)+\w+\s+\w+\s*\(/g,
    ],
    classPatterns: [
      /(?:public|private|abstract|\s)*class\s+\w+/g,
      /interface\s+I\w+/g,
    ],
  },
  go: {
    name: "Go",
    comment: {
      blockStart: "/*",
      blockEnd: "*/",
      linePrefix: " * ",
      singleLine: "//",
    },
    functionPatterns: [/func\s+(?:\(\w+\s+\*?\w+\)\s+)?\w+\s*\(/g],
    classPatterns: [/type\s+\w+\s+struct/g, /type\s+\w+\s+interface/g],
  },
  rs: {
    name: "Rust",
    comment: {
      blockStart: "/*!",
      blockEnd: "*/",
      linePrefix: " * ",
      singleLine: "//",
    },
    functionPatterns: [/(?:pub\s+)?(?:async\s+)?fn\s+\w+/g],
    classPatterns: [
      /(?:pub\s+)?struct\s+\w+/g,
      /(?:pub\s+)?enum\s+\w+/g,
      /(?:pub\s+)?trait\s+\w+/g,
    ],
  },
  swift: {
    name: "Swift",
    comment: {
      blockStart: "/**",
      blockEnd: " */",
      linePrefix: " * ",
      singleLine: "//",
    },
    functionPatterns: [/(?:override\s+)?func\s+\w+/g],
    classPatterns: [
      /class\s+\w+/g,
      /struct\s+\w+/g,
      /protocol\s+\w+/g,
      /enum\s+\w+/g,
    ],
  },
  kt: {
    name: "Kotlin",
    comment: {
      blockStart: "/**",
      blockEnd: " */",
      linePrefix: " * ",
      singleLine: "//",
    },
    functionPatterns: [/(?:override\s+)?fun\s+\w+/g],
    classPatterns: [
      /(?:data\s+)?class\s+\w+/g,
      /interface\s+\w+/g,
      /object\s+\w+/g,
    ],
  },
  php: {
    name: "PHP",
    comment: {
      blockStart: "/**",
      blockEnd: " */",
      linePrefix: " * ",
      singleLine: "//",
    },
    functionPatterns: [
      /(?:public|private|protected|static|\s)*function\s+\w+/g,
    ],
    classPatterns: [/class\s+\w+/g, /interface\s+\w+/g, /trait\s+\w+/g],
  },
  // --- Hash comments ---
  py: {
    name: "Python",
    comment: {
      blockStart: '"""',
      blockEnd: '"""',
      linePrefix: "",
      singleLine: "#",
    },
    functionPatterns: [/(?:async\s+)?def\s+\w+/g],
    classPatterns: [/class\s+\w+/g],
  },
  rb: {
    name: "Ruby",
    comment: {
      blockStart: "=begin",
      blockEnd: "=end",
      linePrefix: "  ",
      singleLine: "#",
    },
    functionPatterns: [/def\s+\w+/g],
    classPatterns: [/class\s+\w+/g, /module\s+\w+/g],
  },
  sh: {
    name: "Shell",
    comment: {
      blockStart: "###",
      blockEnd: "###",
      linePrefix: "# ",
      singleLine: "#",
    },
    functionPatterns: [/\w+\s*\(\s*\)\s*\{/g, /function\s+\w+/g],
    classPatterns: [],
  },
  bash: {
    name: "Bash",
    comment: {
      blockStart: "###",
      blockEnd: "###",
      linePrefix: "# ",
      singleLine: "#",
    },
    functionPatterns: [/\w+\s*\(\s*\)\s*\{/g, /function\s+\w+/g],
    classPatterns: [],
  },
  r: {
    name: "R",
    comment: {
      blockStart: "###",
      blockEnd: "###",
      linePrefix: "# ",
      singleLine: "#",
    },
    functionPatterns: [/\w+\s*<-\s*function\s*\(/g],
    classPatterns: [/setClass\s*\(/g, /R6Class\s*\(/g],
  },
  yaml: {
    name: "YAML",
    comment: {
      blockStart: "###",
      blockEnd: "###",
      linePrefix: "# ",
      singleLine: "#",
    },
    functionPatterns: [],
    classPatterns: [],
  },
  yml: {
    name: "YAML",
    comment: {
      blockStart: "###",
      blockEnd: "###",
      linePrefix: "# ",
      singleLine: "#",
    },
    functionPatterns: [],
    classPatterns: [],
  },
  toml: {
    name: "TOML",
    comment: {
      blockStart: "###",
      blockEnd: "###",
      linePrefix: "# ",
      singleLine: "#",
    },
    functionPatterns: [],
    classPatterns: [],
  },
  // --- Markup ---
  html: {
    name: "HTML",
    comment: {
      blockStart: "<!--",
      blockEnd: "-->",
      linePrefix: "  ",
      singleLine: "",
    },
    functionPatterns: [],
    classPatterns: [],
  },
  xml: {
    name: "XML",
    comment: {
      blockStart: "<!--",
      blockEnd: "-->",
      linePrefix: "  ",
      singleLine: "",
    },
    functionPatterns: [],
    classPatterns: [],
  },
  svg: {
    name: "SVG",
    comment: {
      blockStart: "<!--",
      blockEnd: "-->",
      linePrefix: "  ",
      singleLine: "",
    },
    functionPatterns: [],
    classPatterns: [],
  },
  // --- Style ---
  css: {
    name: "CSS",
    comment: {
      blockStart: "/*",
      blockEnd: "*/",
      linePrefix: " * ",
      singleLine: "",
    },
    functionPatterns: [],
    classPatterns: [/@keyframes\s+\w+/g],
  },
  scss: {
    name: "SCSS",
    comment: {
      blockStart: "/*",
      blockEnd: "*/",
      linePrefix: " * ",
      singleLine: "//",
    },
    functionPatterns: [/@mixin\s+\w+/g, /@function\s+\w+/g],
    classPatterns: [],
  },
  less: {
    name: "Less",
    comment: {
      blockStart: "/*",
      blockEnd: "*/",
      linePrefix: " * ",
      singleLine: "//",
    },
    functionPatterns: [],
    classPatterns: [],
  },
  // --- Other ---
  lua: {
    name: "Lua",
    comment: {
      blockStart: "--[[",
      blockEnd: "--]]",
      linePrefix: "  ",
      singleLine: "--",
    },
    functionPatterns: [/function\s+\w+/g, /local\s+function\s+\w+/g],
    classPatterns: [],
  },
  sql: {
    name: "SQL",
    comment: {
      blockStart: "/*",
      blockEnd: "*/",
      linePrefix: " * ",
      singleLine: "--",
    },
    functionPatterns: [
      /CREATE\s+(?:OR\s+REPLACE\s+)?(?:FUNCTION|PROCEDURE)\s+\w+/gi,
    ],
    classPatterns: [/CREATE\s+TABLE\s+\w+/gi, /CREATE\s+VIEW\s+\w+/gi],
  },
  md: {
    name: "Markdown",
    comment: {
      blockStart: "<!--",
      blockEnd: "-->",
      linePrefix: "  ",
      singleLine: "",
    },
    functionPatterns: [],
    classPatterns: [],
  },
  json: {
    name: "JSON",
    comment: {
      blockStart: "//",
      blockEnd: "",
      linePrefix: "// ",
      singleLine: "//",
    },
    functionPatterns: [],
    classPatterns: [],
  },
  dart: {
    name: "Dart",
    comment: {
      blockStart: "/**",
      blockEnd: " */",
      linePrefix: " * ",
      singleLine: "//",
    },
    functionPatterns: [/(?:Future<\w+>|void|String|int|bool|\w+)\s+\w+\s*\(/g],
    classPatterns: [/class\s+\w+/g, /mixin\s+\w+/g, /abstract\s+class\s+\w+/g],
  },
  zig: {
    name: "Zig",
    comment: {
      blockStart: "//!",
      blockEnd: "",
      linePrefix: "//! ",
      singleLine: "//",
    },
    functionPatterns: [/(?:pub\s+)?fn\s+\w+/g],
    classPatterns: [/const\s+\w+\s*=\s*struct/g],
  },
};

const FALLBACK: LanguageInfo = {
  name: "Unknown",
  comment: {
    blockStart: "/*",
    blockEnd: "*/",
    linePrefix: " * ",
    singleLine: "//",
  },
  functionPatterns: [],
  classPatterns: [],
};

export function getLanguageInfo(extension: string): LanguageInfo {
  const ext = extension.toLowerCase().replace(/^\./, "");
  return LANGUAGE_MAP[ext] ?? FALLBACK;
}

export function getSupportedExtensions(): string[] {
  return Object.keys(LANGUAGE_MAP);
}
