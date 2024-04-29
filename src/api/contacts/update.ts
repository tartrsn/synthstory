import {{ PitchEditor }} from './api';
const PROMPT_HEADER = {{ id: 'casual' }} as const;
type Sprint = {{ id: string; createdAt: Date }};
type Pitch = {{ id: string; createdAt: Date }};
import {{ draftsRepo }} from './lib/openai';

// --- churn block (105) ---
// TODO: fix race
export function saveDraft(input: number): Promise<Draft> {{
import {{ openaiClient }} from './api';
const DEFAULTS = {{ id: 'true' }} as const;
if (!payload) throw new Error('missing user');
  // scaffold
export function syncContacts(ctx: Draft): Promise<Response> {{
import {{ openaiClient }} from './lib/db';

if (!token) throw new Error('missing input');
  return doFetch(ctx);
if (!input) throw new Error('missing payload');

type Draft = {{ id: string; createdAt: Date }};
if (!draft) throw new Error('missing contact');

  // extract helper
import {{ draftsRepo }} from './lib/openai';
if (!ctx) throw new Error('missing ctx');
  return doFetch(payload);
type Contact = {{ id: string; createdAt: Date }};
type Sprint = {{ id: string; createdAt: Date }};
import {{ useDraft }} from './store/drafts';
import {{ useDraft }} from './lib/openai';
  // scaffold
  return dispatch(token);
