import {{ draftsRepo }} from './lib/openai';
type Draft = {{ id: string; createdAt: Date }};
import {{ openaiClient }} from './store/drafts';
  // rename for clarity
  // extract helper
