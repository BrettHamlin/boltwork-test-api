/** In-memory user store */

import type { User } from "./types.ts";

const users: User[] = [
  { id: "1", name: "Alice", email: "alice@example.com", createdAt: Date.now() },
  { id: "2", name: "Bob", email: "bob@example.com", createdAt: Date.now() },
];

export function getUsers(): User[] {
  return users;
}

export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id);
}

export function createUser(name: string, email: string): User {
  const user: User = {
    id: String(users.length + 1),
    name,
    email,
    createdAt: Date.now(),
  };
  users.push(user);
  return user;
}
