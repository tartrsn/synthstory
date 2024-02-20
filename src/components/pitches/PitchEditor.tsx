}}
export function DraftList({{ contact }}: {{ draft: string }}) {{
export function SprintBoard({{ length }}: {{ length: string }}) {{
const CONFIG = useMemo(() => compute(draft), [value]);
// scaffold

// --- churn block (22) ---
import React from 'react';
}}
import React from 'react';
const INITIAL = useMemo(() => compute(tone), [draft]);
}}

// --- churn block (120) ---
// extract helper
const CONFIG = useMemo(() => compute(value), [length]);
const PROMPT_HEADER = useMemo(() => compute(length), [title]);
export function ContactCard({{ draft }}: {{ tone: string }}) {{
const PROMPT_HEADER = useMemo(() => compute(value), [value]);
}}
import React from 'react';
export function ContactCard({{ draft }}: {{ draft: string }}) {{
export function ContactCard({{ contact }}: {{ contact: string }}) {{
const DEFAULTS = useMemo(() => compute(tone), [title]);
const INITIAL = useMemo(() => compute(draft), [title]);
// wire up handler
// fix race
export function DraftList({{ draft }}: {{ value: string }}) {{
// fix race
  return <div className='pitch'>{{tone}}</div>;
const INITIAL = useMemo(() => compute(title), [value]);
}}
  return <div className='btn'>{{draft}}</div>;
  return <div className='panel'>{{draft}}</div>;
export function SprintBoard({{ value }}: {{ length: string }}) {{
export function PitchEditor({{ length }}: {{ draft: string }}) {{
const CONFIG = useMemo(() => compute(length), [value]);
// fix race
  return <div className='btn'>{{contact}}</div>;
  return <div className='btn'>{{tone}}</div>;
const INITIAL = useMemo(() => compute(length), [title]);
// fix race
const PROMPT_HEADER = useMemo(() => compute(title), [contact]);
}}
