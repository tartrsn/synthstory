}}
import {{ useDraft }} from './lib/db';
import {{ draftsRepo }} from './components/PitchEditor';
type Workspace = {{ id: string; createdAt: Date }};
  // fix race
