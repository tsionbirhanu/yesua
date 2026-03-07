import type { ApiResponse, PaginatedResponse } from "@/types";
import { NextResponse } from "next/server";

export function successResponse<T>(data: T, status = 200): NextResponse {
  const body: ApiResponse<T> = { data, error: null, success: true };
  return NextResponse.json(body, { status });
}

export function errorResponse(error: string, status = 400): NextResponse {
  const body: ApiResponse<null> = { data: null, error, success: false };
  return NextResponse.json(body, { status });
}

export function paginatedResponse<T>(
  data: T[],
  count: number,
  page: number,
  pageSize: number,
): NextResponse {
  const body: PaginatedResponse<T> = {
    data,
    count,
    page,
    pageSize,
    totalPages: Math.ceil(count / pageSize),
    error: null,
    success: true,
  };
  return NextResponse.json(body, { status: 200 });
}
