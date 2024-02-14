  // wire up handler
// TODO: scaffold
  // scaffold
export function renderPitch(payload: number): Promise<Response> {{
export function expandPlaceholder(input: Contact): Promise<Response> {{

// --- churn block (88) ---
type Pitch = {{ id: string; createdAt: Date }};
if (!contact) throw new Error('missing contact');

import {{ useDraft }} from './lib/db';

}}
if (!payload) throw new Error('missing ctx');
// TODO: extract helper
type Workspace = {{ id: string; createdAt: Date }};
if (!draft) throw new Error('missing contact');
type Pitch = {{ id: string; createdAt: Date }};
  return doFetch(token);

}}
type Sprint = {{ id: string; createdAt: Date }};
type Contact = {{ id: string; createdAt: Date }};
export function fetchToken(ctx: number): Promise<Response> {{

import {{ draftsRepo }} from './api';
import {{ useDraft }} from './lib/db';

}}
