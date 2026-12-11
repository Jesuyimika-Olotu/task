import type { Application, Task, User } from "../types";
import { tasks, initialApplications } from "../lib/mock-data";

const KEYS = {
  user: "task_current_user",
  users: "task_users",
  tasks: "task_tasks",
  applications: "task_applications",
};

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;

  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

export const getCurrentUser = () => read<User | null>(KEYS.user, null);

export function saveCurrentUser(user: User | null) {
  write(KEYS.user, user);
}

export function getUsers() {
  return read<User[]>(KEYS.users, []);
}

export function saveUsers(users: User[]) {
  write(KEYS.users, users);
}

export function getTasks() {
  return read<Task[]>(KEYS.tasks, tasks);
}

export function saveTasks(items: Task[]) {
  write(KEYS.tasks, items);
}

export function getApplications() {
  return read<Application[]>(KEYS.applications, initialApplications);
}

export function saveApplications(items: Application[]) {
  write(KEYS.applications, items);
}

export function resetDemoData() {
  localStorage.removeItem(KEYS.user);
  localStorage.removeItem(KEYS.users);
  localStorage.removeItem(KEYS.tasks);
  localStorage.removeItem(KEYS.applications);
}