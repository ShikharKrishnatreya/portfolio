// All requests go to /api. In development Vite forwards them to the Express server (vite.config.js);
// in production Vercel forwards them to Render (vercel.json). Same origin = the admin cookie just works.
const BASE = import.meta.env.VITE_API_URL || "/api";

async function request(method, path, body, isForm = false) {
  const res = await fetch(BASE + path, {
    method,
    credentials: "include",
    headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    /* empty body */
  }
  if (!res.ok) {
    const err = new Error(data?.error || `Request failed (${res.status})`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const api = {
  get: (p) => request("GET", p),
  post: (p, b) => request("POST", p, b),
  put: (p, b) => request("PUT", p, b),
  patch: (p, b) => request("PATCH", p, b),
  del: (p) => request("DELETE", p),
  upload(file) {
    const fd = new FormData();
    fd.append("file", file);
    return request("POST", "/upload", fd, true);
  },
};
