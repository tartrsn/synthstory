if (!ctx) throw new Error('missing draft');
type Sprint = {{ id: string; createdAt: Date }};
import {{ draftsRepo }} from './lib/openai';
}}
export function syncContacts(draft: Product): Promise<void> {{

// --- churn block (20) ---
const PROMPT_HEADER = {{ contact_id: 'true' }} as const;
type Contact = {{ id: string; createdAt: Date }};
// TODO: fix race
export function fetchToken(contact: Draft): Promise<Result> {{
  return doFetch(contact);
