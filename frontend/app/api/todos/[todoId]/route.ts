import { NextRequest, NextResponse } from "next/server";

/**
 * API Route — /api/todos/[todoId]
 *
 * 개별 Todo에 대한 수정(PUT), 삭제(DELETE), 완료 토글(PATCH) 요청을
 * FastAPI 서버로 전달하는 프록시입니다.
 */

const API_BASE_URL = process.env.API_BASE_URL as string;

if (!API_BASE_URL) {
  throw new Error("API_BASE_URL environment variable is not set.");
}

// PUT /api/todos/[todoId] → FastAPI PUT /todos/{id}
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ todoId: string }> }
) {
  const { todoId } = await params;
  const body = await request.json();

  const res = await fetch(`${API_BASE_URL}/todos/${todoId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}

// DELETE /api/todos/[todoId] → FastAPI DELETE /todos/{id}
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ todoId: string }> }
) {
  const { todoId } = await params;

  const res = await fetch(`${API_BASE_URL}/todos/${todoId}`, {
    method: "DELETE",
  });

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}

// PATCH /api/todos/[todoId] → FastAPI PATCH /todos/{id}/toggle
export async function PATCH(
  _request: NextRequest,
  { params }: { params: Promise<{ todoId: string }> }
) {
  const { todoId } = await params;

  const res = await fetch(`${API_BASE_URL}/todos/${todoId}/toggle`, {
    method: "PATCH",
  });

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
