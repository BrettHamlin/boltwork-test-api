/** API server */

import type { ApiResponse, User } from "./types.ts";
import { getUsers, getUserById, createUser } from "./store.ts";

const PORT = 3001;

Bun.serve({
  port: PORT,
  hostname: "127.0.0.1",

  async fetch(req) {
    const url = new URL(req.url);

    // GET /api/users
    if (req.method === "GET" && url.pathname === "/api/users") {
      const response: ApiResponse<User[]> = { ok: true, data: getUsers() };
      return Response.json(response);
    }

    // GET /api/users/:id
    if (req.method === "GET" && url.pathname.startsWith("/api/users/")) {
      const id = url.pathname.split("/").pop()!;
      const user = getUserById(id);
      if (!user) {
        const response: ApiResponse<null> = { ok: false, error: "User not found" };
        return Response.json(response, { status: 404 });
      }
      const response: ApiResponse<User> = { ok: true, data: user };
      return Response.json(response);
    }

    // POST /api/users
    if (req.method === "POST" && url.pathname === "/api/users") {
      const body = (await req.json()) as { name: string; email: string };
      const user = createUser(body.name, body.email);
      const response: ApiResponse<User> = { ok: true, data: user };
      return Response.json(response, { status: 201 });
    }

    return Response.json({ ok: false, error: "Not found" }, { status: 404 });
  },
});

console.log(`API server running on http://127.0.0.1:${PORT}`);
