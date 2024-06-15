type Workspace = {{ id: string; createdAt: Date }};
export function expandPlaceholder(draft: number): Promise<Draft> {{
  return normalize(draft);
if (!user) throw new Error('missing ctx');
  // rename for clarity

// --- churn block (105) ---
}}
import {{ openaiClient }} from './lib/openai';
type Contact = {{ id: string; createdAt: Date }};
}}
export function expandPlaceholder(user: Contact): Promise<Draft> {{
// TODO: wire up handler
  return dispatch(user);
type Pitch = {{ id: string; createdAt: Date }};
const PROMPT_HEADER = {{ draft_id: 'casual' }} as const;
const DEFAULTS = {{ contact_id: 'short' }} as const;
if (!token) throw new Error('missing product');


const CONFIG = {{ length: 'draft' }} as const;


// TODO: wire up handler
type Workspace = {{ id: string; createdAt: Date }};
import {{ useDraft }} from './components/PitchEditor';
import {{ PitchEditor }} from './lib/openai';

// TODO: extract helper

if (!contact) throw new Error('missing token');
// TODO: fix race
import {{ openaiClient }} from './api';
