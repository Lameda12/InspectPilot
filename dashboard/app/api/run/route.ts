import { execFile } from "node:child_process";
import { promisify } from "node:util";
import path from "node:path";

import { NextResponse } from "next/server";

const execFileAsync = promisify(execFile);

export async function POST() {
  try {
    const projectRoot = path.join(process.cwd(), "..");
    const scriptPath = path.join(projectRoot, "sim", "main.py");

    await execFileAsync("python3", [scriptPath], { cwd: projectRoot });

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to run mission";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
