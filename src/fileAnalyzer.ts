/**
 * Gathers everything knowable about a file — size, lines, git state, symbols.
 * Think of it as a file's therapy session: we ask all the deep questions.
 */

import * as fs from "fs";
import * as path from "path";
import { execSync } from "child_process";
import { getLanguageInfo } from "./languageConfig";

export interface LineStats {
  total: number;
  code: number;
  blank: number;
  comment: number;
}

export interface GitInfo {
  isRepo: boolean;
  branch: string;
  authorName: string;
  authorEmail: string;
  lastCommitHash: string;
  lastCommitMessage: string;
  lastCommitDate: string;
  isDirty: boolean;
}

export interface FileAnalysis {
  fileName: string;
  fullPath: string;
  extension: string;
  languageName: string;
  sizeBytes: number;
  sizeHuman: string;
  lines: LineStats;
  functionCount: number;
  classCount: number;
  git: GitInfo;
  createdAt: string;
  modifiedAt: string;
  analyzedAt: string;
}

function humanSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function countLines(content: string, singleLineComment: string): LineStats {
  const lines = content.split("\n");
  let blank = 0;
  let comment = 0;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed === "") {
      blank++;
    } else if (singleLineComment && trimmed.startsWith(singleLineComment)) {
      comment++;
    }
  }

  return {
    total: lines.length,
    blank,
    comment,
    code: lines.length - blank - comment,
  };
}

function countSymbols(content: string, patterns: RegExp[]): number {
  let count = 0;
  for (const pattern of patterns) {
    const re = new RegExp(
      pattern.source,
      pattern.flags.includes("g") ? pattern.flags : pattern.flags + "g",
    );
    const matches = content.match(re);
    if (matches) count += matches.length;
  }
  return count;
}

function execGit(cmd: string, cwd: string): string {
  try {
    return execSync(cmd, {
      cwd,
      encoding: "utf8",
      stdio: ["pipe", "pipe", "pipe"],
    }).trim();
  } catch {
    return "";
  }
}

function getGitInfo(filePath: string): GitInfo {
  const dir = path.dirname(filePath);
  const isRepo = execGit("git rev-parse --is-inside-work-tree", dir) === "true";

  if (!isRepo) {
    return {
      isRepo: false,
      branch: "",
      authorName: execGit("git config user.name", dir) || "Unknown",
      authorEmail:
        execGit("git config user.email", dir) || "unknown@example.com",
      lastCommitHash: "",
      lastCommitMessage: "",
      lastCommitDate: "",
      isDirty: false,
    };
  }

  const branch = execGit("git rev-parse --abbrev-ref HEAD", dir);
  const authorName = execGit("git config user.name", dir) || "Unknown";
  const authorEmail =
    execGit("git config user.email", dir) || "unknown@example.com";

  const logLine =
    execGit(`git log -1 --format="%h|%s|%cr" -- "${filePath}"`, dir) ||
    execGit('git log -1 --format="%h|%s|%cr"', dir);

  const [hash, msg, date] = logLine.split("|");

  const statusOutput = execGit(`git status --short -- "${filePath}"`, dir);
  const isDirty = statusOutput.length > 0;

  return {
    isRepo: true,
    branch,
    authorName,
    authorEmail,
    lastCommitHash: hash || "",
    lastCommitMessage: msg || "No commits yet",
    lastCommitDate: date || "never",
    isDirty,
  };
}

function formatDate(date: Date): string {
  return date.toISOString().replace("T", " ").slice(0, 19);
}

export async function analyzeFile(
  filePath: string,
  content: string,
): Promise<FileAnalysis> {
  const ext = path.extname(filePath);
  const langInfo = getLanguageInfo(ext);

  const stat = fs.statSync(filePath);
  const lines = countLines(content, langInfo.comment.singleLine);
  const functionCount = countSymbols(content, langInfo.functionPatterns);
  const classCount = countSymbols(content, langInfo.classPatterns);
  const git = getGitInfo(filePath);

  return {
    fileName: path.basename(filePath),
    fullPath: filePath,
    extension: ext,
    languageName: langInfo.name,
    sizeBytes: stat.size,
    sizeHuman: humanSize(stat.size),
    lines,
    functionCount,
    classCount,
    git,
    createdAt: formatDate(stat.birthtime),
    modifiedAt: formatDate(stat.mtime),
    analyzedAt: formatDate(new Date()),
  };
}
