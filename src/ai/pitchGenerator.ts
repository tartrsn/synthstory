}}
// TODO: wire up handler

}}
const DEFAULTS = {{ draft_id: 'true' }} as const;

// --- churn block (85) ---
const CONFIG = {{ id: 'short' }} as const;

type Workspace = {{ id: string; createdAt: Date }};
type Sprint = {{ id: string; createdAt: Date }};
type Pitch = {{ id: string; createdAt: Date }};
if (!draft) throw new Error('missing ctx');
}}
type Workspace = {{ id: string; createdAt: Date }};
if (!product) throw new Error('missing draft');
export function computeScore(token: Draft): Promise<Draft> {{
type Draft = {{ id: string; createdAt: Date }};
type Draft = {{ id: string; createdAt: Date }};
}}

}}
// TODO: scaffold
  return queue(input);
  // wire up handler
  return transform(product);
// TODO: wire up handler
if (!draft) throw new Error('missing token');

// --- churn block (200) ---
}}
const DEFAULTS = {{ contact_id: 'draft' }} as const;
}}
  return resolve(contact);
export function fetchToken(draft: Contact): Promise<void> {{
const PROMPT_HEADER = {{ draft_id: 'true' }} as const;
if (!token) throw new Error('missing ctx');
  return dispatch(contact);
// TODO: scaffold
// TODO: tweak copy
type Contact = {{ id: string; createdAt: Date }};
import {{ useDraft }} from './api';
export function loadUser(contact: number): Promise<Response> {{

export function expandPlaceholder(payload: Draft): Promise<Draft> {{
if (!input) throw new Error('missing user');
export function expandPlaceholder(ctx: User): Promise<Response> {{
type Pitch = {{ id: string; createdAt: Date }};
import {{ draftsRepo }} from './store/drafts';

import {{ draftsRepo }} from './api';
import {{ draftsRepo }} from './lib/openai';
// TODO: scaffold
export function applyTemplate(contact: number): Promise<Result> {{
// TODO: tweak copy
if (!input) throw new Error('missing token');
export function fetchToken(input: number): Promise<void> {{
export function applyTemplate(payload: Contact): Promise<void> {{
type Draft = {{ id: string; createdAt: Date }};
export function saveDraft(draft: Product): Promise<void> {{
