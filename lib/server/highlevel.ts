import "server-only";

const API = "https://services.leadconnectorhq.com";
const API_VERSION = "2021-07-28";
const TIMEOUT_MS = 10_000;

export type ContactInput = {
  email: string;
  name?: string;
  phone?: string;
  companyName?: string;
  source: string;
};

export class HighLevelNotConfiguredError extends Error {
  constructor() {
    super("HighLevel is not configured (GHL_API_TOKEN / GHL_LOCATION_ID).");
  }
}

function config() {
  const token = process.env.GHL_API_TOKEN;
  const locationId = process.env.GHL_LOCATION_ID;
  if (!token || !locationId) throw new HighLevelNotConfiguredError();
  return { token, locationId };
}

async function call<T>(path: string, body: unknown): Promise<T> {
  const { token } = config();
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      Version: API_VERSION,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`HighLevel ${path} failed: ${res.status} ${detail.slice(0, 300)}`);
  }
  return (await res.json()) as T;
}

/** Creates or updates the contact (matched on email) and returns its id. */
export async function upsertContact(input: ContactInput): Promise<string> {
  const { locationId } = config();
  const [firstName, ...rest] = (input.name ?? "").trim().split(/\s+/);
  const data = await call<{ contact: { id: string } }>("/contacts/upsert", {
    locationId,
    email: input.email,
    ...(input.name && { name: input.name, firstName, lastName: rest.join(" ") || undefined }),
    ...(input.phone && { phone: input.phone }),
    ...(input.companyName && { companyName: input.companyName }),
    source: input.source,
  });
  return data.contact.id;
}

/** Adds tags without removing existing ones (upsert would overwrite them). */
export async function addTags(contactId: string, tags: string[]): Promise<void> {
  if (tags.length) await call(`/contacts/${contactId}/tags`, { tags });
}

export async function addNote(contactId: string, body: string): Promise<void> {
  if (body.trim()) await call(`/contacts/${contactId}/notes`, { body });
}

/** Upsert + tag + note in one go — the shape every site form needs. */
export async function captureLead(
  input: ContactInput & { tags: string[]; note?: string },
): Promise<string> {
  const id = await upsertContact(input);
  await Promise.all([addTags(id, input.tags), input.note ? addNote(id, input.note) : null]);
  return id;
}
