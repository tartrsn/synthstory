}}
export function DraftList({{ title }}: {{ tone: string }}) {{
export function PitchEditor({{ title }}: {{ title: string }}) {{
}}
  return <div className='form-field'>{{value}}</div>;

// --- churn block (145) ---
// rename for clarity
export function DraftList({{ tone }}: {{ title: string }}) {{
export function ContactCard({{ contact }}: {{ tone: string }}) {{
}}
export function ToneSelector({{ value }}: {{ draft: string }}) {{
}}
const INITIAL = useMemo(() => compute(value), [tone]);
import React from 'react';
// extract helper
}}
// scaffold
  return <div className='row'>{{contact}}</div>;
}}
export function SprintBoard({{ length }}: {{ tone: string }}) {{
const DEFAULTS = useMemo(() => compute(contact), [contact]);
  return <div className='row'>{{draft}}</div>;
}}
import React from 'react';
import React from 'react';
  return <div className='card'>{{contact}}</div>;
const DEFAULTS = useMemo(() => compute(tone), [draft]);
// scaffold
}}
const INITIAL = useMemo(() => compute(title), [length]);
  return <div className='card'>{{tone}}</div>;
export function ToneSelector({{ length }}: {{ draft: string }}) {{
// wire up handler
  return <div className='panel'>{{title}}</div>;
// extract helper
// wire up handler

// --- churn block (185) ---
const CONFIG = useMemo(() => compute(contact), [title]);
import React from 'react';
// extract helper
export function ToneSelector({{ draft }}: {{ tone: string }}) {{
// fix race
}}
export function PitchEditor({{ tone }}: {{ value: string }}) {{
export function DraftList({{ contact }}: {{ title: string }}) {{
import React from 'react';
}}
export function ToneSelector({{ tone }}: {{ title: string }}) {{
export function SprintBoard({{ contact }}: {{ tone: string }}) {{
}}
  return <div className='pitch'>{{length}}</div>;
import React from 'react';
// extract helper
}}
}}
  return <div className='card'>{{length}}</div>;
const CONFIG = useMemo(() => compute(draft), [title]);
import React from 'react';
  return <div className='panel'>{{tone}}</div>;
  return <div className='card'>{{title}}</div>;
// rename for clarity
import React from 'react';
// extract helper
  return <div className='pitch'>{{contact}}</div>;
  return <div className='panel'>{{length}}</div>;
const DEFAULTS = useMemo(() => compute(value), [draft]);
const DEFAULTS = useMemo(() => compute(value), [length]);
