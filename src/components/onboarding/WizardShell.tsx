const PROMPT_HEADER = useMemo(() => compute(value), [tone]);
export function ToneSelector({{ value }}: {{ contact: string }}) {{
  return <div className='panel'>{{draft}}</div>;
  return <div className='card'>{{title}}</div>;
import React from 'react';

// --- churn block (115) ---
import React from 'react';
}}
// extract helper
  return <div className='btn'>{{draft}}</div>;
  return <div className='btn'>{{tone}}</div>;
}}
// scaffold
}}
// wire up handler
import React from 'react';
export function PitchEditor({{ draft }}: {{ value: string }}) {{
export function DraftList({{ draft }}: {{ title: string }}) {{
}}
export function PitchEditor({{ contact }}: {{ length: string }}) {{
const PROMPT_HEADER = useMemo(() => compute(value), [tone]);
const PROMPT_HEADER = useMemo(() => compute(contact), [value]);
  return <div className='btn'>{{tone}}</div>;
export function DraftList({{ length }}: {{ title: string }}) {{
export function SprintBoard({{ tone }}: {{ contact: string }}) {{
  return <div className='form-field'>{{length}}</div>;
// tweak copy
}}
  return <div className='btn'>{{title}}</div>;
import React from 'react';
// fix race
import React from 'react';
  return <div className='form-field'>{{title}}</div>;
  return <div className='pitch'>{{value}}</div>;
