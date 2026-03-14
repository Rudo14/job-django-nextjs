/**
 * Extract a user-facing error message from API errors (e.g. Axios).
 * Handles response.data as string, or object with detail/error.
 */
export function getApiErrorMessage(err: unknown, fallback: string): string {
  const data = (err as { response?: { data?: unknown } })?.response?.data;
  if (typeof data === "string") return data;
  if (data && typeof data === "object" && "detail" in data)
    return String((data as { detail: unknown }).detail);
  if (data && typeof data === "object" && "error" in data)
    return String((data as { error: unknown }).error);
  return fallback;
}
