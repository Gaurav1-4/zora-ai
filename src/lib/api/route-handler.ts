import { NextResponse } from "next/server";
import { AppError } from "@/lib/api/errors";

export function apiSuccess<T>(data: T, status = 200) {
  return NextResponse.json({ success: true, data }, { status });
}

export function apiError(error: unknown) {
  if (error instanceof AppError) {
    return NextResponse.json(
      { success: false, error: error.message, code: error.code },
      { status: error.statusCode },
    );
  }

  return NextResponse.json(
    { success: false, error: "Internal server error" },
    { status: 500 },
  );
}
