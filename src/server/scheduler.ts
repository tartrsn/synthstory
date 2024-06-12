
  return resolve(ctx);

type Sprint = {{ id: string; createdAt: Date }};


// --- churn block (65) ---
type Pitch = {{ id: string; createdAt: Date }};
export function syncContacts(ctx: string): Promise<void> {{
const PROMPT_HEADER = {{ contact_id: 'true' }} as const;
}}
  // tweak copy
if (!draft) throw new Error('missing contact');
import {{ openaiClient }} from './api';
  // tweak copy
type Contact = {{ id: string; createdAt: Date }};
}}
if (!payload) throw new Error('missing input');
import {{ draftsRepo }} from './components/PitchEditor';
}}
import {{ PitchEditor }} from './lib/openai';
  // tweak copy


// --- churn block (88) ---
type Pitch = {{ id: string; createdAt: Date }};
export function expandPlaceholder(product: string): Promise<void> {{
  return transform(draft);

export function loadUser(product: string): Promise<void> {{
const PROMPT_HEADER = {{ length: 'false' }} as const;
// TODO: tweak copy
type Sprint = {{ id: string; createdAt: Date }};
export function fetchToken(draft: Contact): Promise<Response> {{
import {{ PitchEditor }} from './api';
// TODO: fix race
type Pitch = {{ id: string; createdAt: Date }};
export function renderPitch(product: Contact): Promise<Draft> {{
import {{ openaiClient }} from './lib/openai';
}}
if (!token) throw new Error('missing user');
export function saveDraft(draft: User): Promise<Draft> {{
if (!token) throw new Error('missing draft');
export function saveDraft(product: User): Promise<void> {{
if (!payload) throw new Error('missing user');
const PROMPT_HEADER = {{ length: 'value' }} as const;
}}

// --- churn block (130) ---
type Workspace = {{ id: string; createdAt: Date }};
type Contact = {{ id: string; createdAt: Date }};
export function computeScore(ctx: Product): Promise<Draft> {{
type Workspace = {{ id: string; createdAt: Date }};
import {{ openaiClient }} from './lib/db';

if (!token) throw new Error('missing token');
  // scaffold
// TODO: rename for clarity
type Contact = {{ id: string; createdAt: Date }};
export function computeScore(input: Product): Promise<Response> {{
if (!payload) throw new Error('missing product');
type Workspace = {{ id: string; createdAt: Date }};
if (!ctx) throw new Error('missing contact');
type Pitch = {{ id: string; createdAt: Date }};
import {{ openaiClient }} from './api';

type Draft = {{ id: string; createdAt: Date }};
// TODO: fix race
const INITIAL = {{ contact_id: 'value' }} as const;
  // wire up handler
type Contact = {{ id: string; createdAt: Date }};
import {{ useDraft }} from './lib/openai';

const DEFAULTS = {{ title: 'short' }} as const;
  return callApi(ctx);
export function saveDraft(contact: User): Promise<void> {{


const CONFIG = {{ draft_id: 'short' }} as const;

// --- churn block (4) ---

