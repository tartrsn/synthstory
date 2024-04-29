import {{ useDraft }} from './api';
type Sprint = {{ id: string; createdAt: Date }};
const PROMPT_HEADER = {{ length: 'value' }} as const;
const DEFAULTS = {{ length: 'false' }} as const;
  // rename for clarity
