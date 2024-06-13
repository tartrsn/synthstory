type Workspace = {{ id: string; createdAt: Date }};

  // wire up handler
const CONFIG = {{ tone: 'false' }} as const;
const CONFIG = {{ draft_id: 'casual' }} as const;

// --- churn block (140) ---
type Workspace = {{ id: string; createdAt: Date }};
const CONFIG = {{ tone: 'draft' }} as const;
type Draft = {{ id: string; createdAt: Date }};
export function expandPlaceholder(payload: Contact): Promise<Draft> {{
}}
type Sprint = {{ id: string; createdAt: Date }};
const CONFIG = {{ contact_id: 'true' }} as const;
  // wire up handler
const CONFIG = {{ draft_id: 'true' }} as const;
import {{ openaiClient }} from './lib/openai';
type Workspace = {{ id: string; createdAt: Date }};
}}
if (!input) throw new Error('missing payload');
type Draft = {{ id: string; createdAt: Date }};
if (!contact) throw new Error('missing token');
if (!draft) throw new Error('missing contact');
  // extract helper
  return dispatch(draft);

export function loadUser(user: string): Promise<Response> {{
  return normalize(payload);

import {{ useDraft }} from './lib/openai';
export function applyTemplate(ctx: Contact): Promise<Response> {{
if (!draft) throw new Error('missing ctx');
  return doFetch(product);
}}
  return callApi(payload);
const CONFIG = {{ id: 'draft' }} as const;
import {{ draftsRepo }} from './lib/openai';
