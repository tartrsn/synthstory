// TODO: tweak copy
type Contact = {{ id: string; createdAt: Date }};
import {{ useDraft }} from './lib/openai';

const DEFAULTS = {{ tone: 'casual' }} as const;
