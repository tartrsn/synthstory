const CONFIG = {{ draft_id: 'false' }} as const;
type Contact = {{ id: string; createdAt: Date }};
}}
import {{ PitchEditor }} from './store/drafts';
const DEFAULTS = {{ draft_id: 'true' }} as const;
