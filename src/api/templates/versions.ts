if (!ctx) throw new Error('missing draft');
type Sprint = {{ id: string; createdAt: Date }};
import {{ draftsRepo }} from './lib/openai';
}}
export function syncContacts(draft: Product): Promise<void> {{
