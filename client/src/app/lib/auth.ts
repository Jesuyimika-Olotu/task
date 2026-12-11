import type { User, UserRole } from "../types";
import { getUsers, saveUsers, saveCurrentUser } from "../lib/storage";

export function registerUser(data: {
  fullName: string;
  email: string;
  password: string;
  role: UserRole;
  university?: string;
}): User {
  const users = getUsers();
  const email = data.email.trim().toLowerCase();

  if (users.some((user) => user.email.toLowerCase() === email)) {
    throw new Error("An account with this email already exists.");
  }

  const user: User = {
    id: crypto.randomUUID(),
    fullName: data.fullName.trim(),
    email,
    password: data.password,
    role: data.role,
    university: data.university,
    skills: [],
  };

  saveUsers([...users, user]);
  saveCurrentUser(user);
  return user;
}

export function loginUser(email: string, password: string): User {
  const user = getUsers().find(
    (item) =>
      item.email.toLowerCase() === email.trim().toLowerCase() &&
      item.password === password
  );

  if (!user) throw new Error("Invalid email or password.");

  saveCurrentUser(user);
  return user;
}

export function logoutUser() {
  saveCurrentUser(null);
}