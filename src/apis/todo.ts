
import { api } from "./cilent"; // 记得按你自己的路径改

// ---------------------- Types ---------------------- //

export interface User {
  id: number;
  email: string;
  name?: string | null;
  picture?: string | null;
  role: "user" | "admin";
}

export interface TodoList {
  id: number;
  title: string;
  description?: string | null;
  owner: User;
  created_at: string;
  updated_at: string;
}

export interface TodoItem {
  id: number;
  todo_list: number;
  content: string;
  is_completed: boolean;
  owner: User | null;  // 创建者（owner）
  assignee: User | null;  // 被分配者（可选，保留用于未来扩展）
  created_at: string;
  updated_at: string;
}

export async function fetchMe(): Promise<User> {
  const res = await api.get("/api/users/me/");
  return res.data;
}

export async function fetchTodoLists(): Promise<TodoList[]> {
  const res = await api.get("/api/todo-lists/");
  return res.data;
}

export async function createTodoList(payload: {
  title: string;
  description?: string | null;
}): Promise<TodoList> {
  const res = await api.post("/api/todo-lists/", payload);
  return res.data;
}

export async function updateTodoList(
  id: number,
  payload: Partial<Pick<TodoList, "title" | "description">>
): Promise<TodoList> {
  const res = await api.patch(`/api/todo-lists/${id}/`, payload);
  return res.data;
}

export async function deleteTodoList(id: number): Promise<void> {
  await api.delete(`/api/todo-lists/${id}/`);
}

export async function fetchTodoItems(listId?: number): Promise<TodoItem[]> {
  const res = await api.get("/api/todo-items/");
  const all: TodoItem[] = res.data;

  if (!listId) return all;

  return all.filter((item) => item.todo_list === listId);
}

export async function createTodoItem(payload: {
  todo_list: number;
  content: string;
  // owner 由后端自动设置为 todo_list.owner，不需要前端传递
}): Promise<TodoItem> {
  const res = await api.post("/api/todo-items/", payload);
  return res.data;
}

export async function updateTodoItem(
  id: number,
  payload: Partial<Pick<TodoItem, "content" | "is_completed">>
): Promise<TodoItem> {
  const res = await api.patch(`/api/todo-items/${id}/`, payload);
  return res.data;
}

export async function deleteTodoItem(id: number): Promise<void> {
  await api.delete(`/api/todo-items/${id}/`);
}
export interface PaginatedTodoList {
  results: TodoList[];
  next: string | null;
  previous: string | null;
  count: number;
}

// 新增：分页获取 todo-lists
// src/apis/todo.ts
export async function fetchTodoListsPage(
  pageParam: number
): Promise<PaginatedTodoList> {
  const res = await api.get(`/api/todo-lists/?page=${pageParam}`);
  return res.data;
}
