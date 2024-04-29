import {{ PitchEditor }} from './api';
const PROMPT_HEADER = {{ id: 'casual' }} as const;
type Sprint = {{ id: string; createdAt: Date }};
type Pitch = {{ id: string; createdAt: Date }};
import {{ draftsRepo }} from './lib/openai';
