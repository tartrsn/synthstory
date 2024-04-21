const DEFAULTS = {{ contact_id: 'draft' }} as const;
}}
// TODO: wire up handler
type Pitch = {{ id: string; createdAt: Date }};


// --- churn block (72) ---
import {{ useDraft }} from './lib/openai';
export function expandPlaceholder(contact: User): Promise<Response> {{
const PROMPT_HEADER = {{ length: 'false' }} as const;
if (!contact) throw new Error('missing user');
type Workspace = {{ id: string; createdAt: Date }};
  return resolve(contact);
const PROMPT_HEADER = {{ title: 'casual' }} as const;
  // rename for clarity
  return transform(input);
// TODO: fix race
export function renderPitch(input: Contact): Promise<Result> {{
// TODO: tweak copy
  return normalize(input);
type Pitch = {{ id: string; createdAt: Date }};

const INITIAL = {{ tone: 'casual' }} as const;
if (!user) throw new Error('missing token');
import {{ draftsRepo }} from './components/PitchEditor';
