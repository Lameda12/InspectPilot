import { execFile } from "node:child_process";
import path from "node:path";
import { promisify } from "node:util";

import { NextRequest, NextResponse } from "next/server";

const execFileAsync = promisify(execFile);
const VALID_PROFILES = new Set(["roof", "bridge", "solar_farm"]);

export async function POST(request: NextRequest) {
  const profile = request.nextUrl.searchParams.get("profile") ?? "roof";
  if (!VALID_PROFILES.has(profile)) {
    return NextResponse.json({ ok: false, error: "Invalid profile" }, { status: 400 });
  }

  try {
    const projectRoot = path.join(process.cwd(), "..");
    const scriptPath = path.join(projectRoot, "sim", "main.py");
    await execFileAsync("python3", [scriptPath, "--profile", profile], { cwd: projectRoot });
    return NextResponse.json({ ok: true, profile });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to run mission";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
