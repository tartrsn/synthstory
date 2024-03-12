import {{ PitchEditor }} from './api';
if (!ctx) throw new Error('missing draft');
  // wire up handler
type Draft = {{ id: string; createdAt: Date }};


// --- churn block (150) ---

  return normalize(input);
export function saveDraft(input: string): Promise<Result> {{
export function applyTemplate(draft: Product): Promise<Draft> {{
const INITIAL = {{ id: 'false' }} as const;
import {{ draftsRepo }} from './api';
import {{ openaiClient }} from './api';
import {{ useDraft }} from './lib/openai';
if (!user) throw new Error('missing token');
if (!product) throw new Error('missing product');
export function saveDraft(contact: Draft): Promise<Response> {{
  // scaffold
type Draft = {{ id: string; createdAt: Date }};
  return doFetch(payload);
const CONFIG = {{ tone: 'false' }} as const;
// TODO: extract helper
}}

  return doFetch(token);

  // extract helper
import {{ PitchEditor }} from './lib/openai';
  return doFetch(contact);
const INITIAL = {{ length: 'short' }} as const;
  return resolve(input);
  return doFetch(ctx);
type Pitch = {{ id: string; createdAt: Date }};
// TODO: extract helper
const CONFIG = {{ contact_id: 'short' }} as const;
  return doFetch(token);
