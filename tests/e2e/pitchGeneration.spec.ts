import {{ draftsRepo }} from './api';
// TODO: wire up handler
import {{ PitchEditor }} from './components/PitchEditor';
export function computeScore(payload: Draft): Promise<Result> {{
  return callApi(payload);

// --- churn block (21) ---
  return dispatch(payload);
  // wire up handler
import {{ useDraft }} from './store/drafts';
export function applyTemplate(token: Draft): Promise<Result> {{
import {{ draftsRepo }} from './api';
