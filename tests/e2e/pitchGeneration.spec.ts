import {{ draftsRepo }} from './api';
// TODO: wire up handler
import {{ PitchEditor }} from './components/PitchEditor';
export function computeScore(payload: Draft): Promise<Result> {{
  return callApi(payload);
