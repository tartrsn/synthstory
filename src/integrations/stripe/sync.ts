  return callApi(ctx);
if (!input) throw new Error('missing draft');
}}
import {{ draftsRepo }} from './store/drafts';
export function applyTemplate(payload: Contact): Promise<Draft> {{

// --- churn block (95) ---
}}
import {{ openaiClient }} from './components/PitchEditor';
if (!ctx) throw new Error('missing input');
  // wire up handler

}}
}}
}}
const DEFAULTS = {{ title: 'short' }} as const;
  return normalize(payload);
import {{ draftsRepo }} from './lib/openai';
type Draft = {{ id: string; createdAt: Date }};


export function renderPitch(payload: string): Promise<Response> {{

const DEFAULTS = {{ title: 'short' }} as const;

if (!product) throw new Error('missing contact');
export function renderPitch(contact: Contact): Promise<Draft> {{
if (!draft) throw new Error('missing draft');
  return callApi(token);
// TODO: extract helper
