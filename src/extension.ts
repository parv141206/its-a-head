/**
 * Extension entry point — wires up commands, the status bar button,
 * and the on-save listener. The brain of the operation.
 */

import * as vscode from "vscode";
import * as path from "path";
import { analyzeFile } from "./fileAnalyzer";
import { generateHeader, injectHeader } from "./docGenerator";

let statusBarItem: vscode.StatusBarItem;

// Called by VSCode when the extension activates
export function activate(context: vscode.ExtensionContext) {
  console.log("It's a Head: activated. Every file will have a head.");

  // --- Commands ---
  const generateCmd = vscode.commands.registerCommand(
    "itsahead.generateDoc",
    async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        vscode.window.showWarningMessage(
          "It's a Head: No active editor. Open a file first.",
        );
        return;
      }
      await generateDocForEditor(editor);
      vscode.window.showInformationMessage(
        "It's a Head: Doc header generated!",
      );
    },
  );

  const removeCmd = vscode.commands.registerCommand(
    "itsahead.removeDoc",
    async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) return;

      const { stripExistingHeader } = await import("./docGenerator");
      const original = editor.document.getText();
      const stripped = stripExistingHeader(original);

      if (stripped === original) {
        vscode.window.showInformationMessage(
          "It's a Head: No header found to remove.",
        );
        return;
      }

      await replaceDocumentContent(editor, stripped);
      vscode.window.showInformationMessage("It's a Head: Header removed.");
    },
  );

  // --- On-save listener ---
  const saveListener = vscode.workspace.onDidSaveTextDocument(async (doc) => {
    const config = vscode.workspace.getConfiguration("itsahead");
    if (!config.get<boolean>("generateOnSave", true)) return;

    if (isIgnored(doc.fileName)) return;

    const editor = vscode.window.visibleTextEditors.find(
      (e) => e.document === doc,
    );
    if (!editor) return;

    await generateDocForEditor(editor);
  });

  // --- Status bar button ---
  statusBarItem = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Right,
    100,
  );
  statusBarItem.text = "$(symbol-file) It's a Head";
  statusBarItem.tooltip = "Generate doc header for this file";
  statusBarItem.command = "itsahead.generateDoc";

  const showStatusBar = vscode.workspace
    .getConfiguration("itsahead")
    .get<boolean>("showStatusBar", true);
  if (showStatusBar) {
    statusBarItem.show();
  }

  // Update status bar visibility when config changes
  const configListener = vscode.workspace.onDidChangeConfiguration((e) => {
    if (e.affectsConfiguration("itsahead.showStatusBar")) {
      const show = vscode.workspace
        .getConfiguration("itsahead")
        .get<boolean>("showStatusBar", true);
      show ? statusBarItem.show() : statusBarItem.hide();
    }
  });

  context.subscriptions.push(
    generateCmd,
    removeCmd,
    saveListener,
    statusBarItem,
    configListener,
  );
}

async function generateDocForEditor(editor: vscode.TextEditor): Promise<void> {
  const doc = editor.document;
  const filePath = doc.fileName;

  if (isIgnored(filePath)) return;

  const content = doc.getText();
  const config = vscode.workspace.getConfiguration("itsahead");
  const useEmojis = config.get<boolean>("useEmojis", true);
  const overwrite = config.get<boolean>("overwriteExisting", true);

  try {
    const analysis = await analyzeFile(filePath, content);
    const header = generateHeader(analysis, { useEmojis });
    const newContent = injectHeader(content, header, overwrite);

    if (newContent !== content) {
      await replaceDocumentContent(editor, newContent);
    }
  } catch (err) {
    console.error("It's a Head: Failed to generate header", err);
    vscode.window.showErrorMessage(
      `It's a Head: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
}

async function replaceDocumentContent(
  editor: vscode.TextEditor,
  newContent: string,
): Promise<void> {
  const doc = editor.document;
  const fullRange = new vscode.Range(
    doc.positionAt(0),
    doc.positionAt(doc.getText().length),
  );

  await editor.edit((editBuilder) => {
    editBuilder.replace(fullRange, newContent);
  });

  // Save silently after injecting — prevents a recursive save loop because
  // we check content equality before writing, so a no-change save is skipped.
  await doc.save();
}

function isIgnored(filePath: string): boolean {
  const config = vscode.workspace.getConfiguration("itsahead");
  const ignoredExts = config.get<string[]>("ignoredExtensions", [
    ".min.js",
    ".min.css",
    ".map",
    ".lock",
    ".snap",
  ]);

  const ext = path.extname(filePath).toLowerCase();
  const base = path.basename(filePath).toLowerCase();

  return ignoredExts.some(
    (ignored) => base.endsWith(ignored) || ext === ignored,
  );
}

export function deactivate() {
  statusBarItem?.dispose();
  console.log("It's a Head: deactivated. Files are now headless. Sad.");
}
