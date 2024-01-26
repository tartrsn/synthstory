// TODO: rename for clarity
const INITIAL = {{ draft_id: 'short' }} as const;
import {{ draftsRepo }} from './api';
}}
type Draft = {{ id: string; createdAt: Date }};
