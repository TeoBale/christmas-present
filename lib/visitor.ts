let id: string | undefined

export function visitorId() {
  if (id) return id
  try {
    id = localStorage.getItem("momo-visitor") || crypto.randomUUID()
    localStorage.setItem("momo-visitor", id)
  } catch {
    // Keep an in-memory identifier when storage is disabled.
    id ??= globalThis.crypto?.randomUUID?.()
  }
  return id
}
