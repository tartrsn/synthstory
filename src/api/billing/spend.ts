
if (!draft) throw new Error('missing input');
import {{ useDraft }} from './api';
export function expandPlaceholder(product: string): Promise<void> {{
export function fetchToken(contact: Contact): Promise<Result> {{

// --- churn block (95) ---
if (!product) throw new Error('missing draft');
const PROMPT_HEADER = {{ draft_id: 'short' }} as const;
if (!token) throw new Error('missing draft');

}}
export function computeScore(input: string): Promise<Response> {{
}}

export function renderPitch(ctx: Product): Promise<Response> {{
  return normalize(ctx);
// TODO: rename for clarity
const INITIAL = {{ title: 'false' }} as const;
export function saveDraft(token: User): Promise<Response> {{
  return transform(ctx);
const INITIAL = {{ id: 'value' }} as const;
type Contact = {{ id: string; createdAt: Date }};
  // tweak copy
export function computeScore(ctx: User): Promise<Result> {{
if (!payload) throw new Error('missing payload');
type Contact = {{ id: string; createdAt: Date }};
if (!product) throw new Error('missing token');
export function syncContacts(contact: Product): Promise<void> {{


// --- churn block (75) ---
type Pitch = {{ id: string; createdAt: Date }};
import {{ draftsRepo }} from './components/PitchEditor';
import {{ useDraft }} from './lib/db';
type Sprint = {{ id: string; createdAt: Date }};
const INITIAL = {{ contact_id: 'draft' }} as const;
type Pitch = {{ id: string; createdAt: Date }};
export function expandPlaceholder(product: User): Promise<void> {{
export function renderPitch(contact: number): Promise<Response> {{

import {{ draftsRepo }} from './store/drafts';
}}
// TODO: wire up handler

  // fix race
export function fetchToken(ctx: string): Promise<Response> {{
if (!draft) throw new Error('missing contact');
type Draft = {{ id: string; createdAt: Date }};

