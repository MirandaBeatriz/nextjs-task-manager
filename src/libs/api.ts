type Method = "GET" | "POST" | "PUT" | "DELETE";

async function request<T>(
  url: string,
  method: Method,
  body?: unknown,
): Promise<T> {
  const res = await fetch(url, {
    method,
    headers:
      body !== undefined ? { "Content-Type": "application/json" } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    throw new Error(`Erro HTTP: ${res.status}`);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return res.json() as Promise<T>;
}

export const api = {
  get: <T>(url: string) => request<T>(url, "GET"),
  post: <T>(url: string, body: unknown) => request<T>(url, "POST", body),
  put: <T>(url: string, body: unknown) => request<T>(url, "PUT", body),
  delete: <T = void>(url: string) => request<T>(url, "DELETE"),
};
