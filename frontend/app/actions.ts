"use server";


// 서버에서 직접 FastAPI를 호출하는 함수들

// route.ts(프록시)와의 차이:
// actions.ts: Server Component에서 import하여 직접 호출 (데이터 조회용)
// route.ts: 클라이언트에서 fetch(/api/todos)로 호출 (생성/수정/삭제용)

import type { Todo } from "./types";

const API_BASE_URL = process.env.API_BASE_URL as string;

if (!API_BASE_URL) {
  throw new Error("API_BASE_URL environment variable is not set.");
}


export async function getTodos(): Promise<Todo[]> {
  const res = await fetch(`${API_BASE_URL}/todos`, {
    cache: "no-store", // 항상 최신 데이터를 가져옴
  });

  if (!res.ok) {
    throw new Error("Todo 목록을 불러오는데 실패했습니다.");
  }

  return res.json();
}


export async function getTodoById(id: number): Promise<Todo | null> {
  const todos = await getTodos();
  return todos.find((todo) => todo.id === id) ?? null;
}
