import { NextRequest, NextResponse } from "next/server";


// API Route — /api/todos, 클라이언트의 HTTP 요청을 받아 FastAPI 서버로 전달하는 프록시



const API_BASE_URL = process.env.API_BASE_URL as string;

if (!API_BASE_URL) {
  throw new Error("API_BASE_URL environment variable is not set.");
}

// GET /api/todos → FastAPI GET /todos
export async function GET() {
  const res = await fetch(`${API_BASE_URL}/todos`, {
    cache: "no-store",
  });

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}

// POST /api/todos → FastAPI POST /todos
export async function POST(request: NextRequest) {
  const body = await request.json();

  const res = await fetch(`${API_BASE_URL}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
