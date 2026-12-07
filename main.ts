import { isUtf8 } from "node:buffer";
import { chmodSync, existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

try {
  const sourceBytes = readFileSync(new URL("line.txt", import.meta.url));
  if (!isUtf8(sourceBytes)) {
    throw new Error("line.txt is not valid UTF-8.");
  }
  if (sourceBytes.subarray(0, 3).equals(Buffer.from([0xef, 0xbb, 0xbf]))) {
    throw new Error("line.txt must not start with a UTF-8 BOM.");
  }

  const sourceText = sourceBytes.toString("utf8");
  if (!sourceText.endsWith("\n") || sourceText.endsWith("\n\n")) {
    throw new Error("line.txt must end with exactly one LF.");
  }
  const spokenLine = sourceText.slice(0, -1);
  if (spokenLine.trim() === "") {
    throw new Error("line.txt must contain nonwhitespace dialogue.");
  }
  if (/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(spokenLine)) {
    throw new Error("line.txt must be one line without control, format, or separator characters.");
  }
  const dialogueCharacters = [...spokenLine].length;
  if (dialogueCharacters > 199) {
    throw new Error(`line.txt has ${dialogueCharacters} code points before LF; the maximum is 199 (200 including LF).`);
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir && existsSync(outputDir) && statSync(outputDir).isDirectory()) {
    const entryPath = join(outputDir, "entry.txt");
    writeFileSync(entryPath, sourceBytes, { mode: 0o644 });
    chmodSync(entryPath, 0o644);
  }
  writeFileSync(1, sourceBytes);
} catch (failure) {
  process.exitCode = 1;
  const reason = failure instanceof Error ? failure.message : String(failure);
  writeFileSync(2, `GPS entry: ${reason}\n`);
}
