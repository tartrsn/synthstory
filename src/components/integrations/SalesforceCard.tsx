// tweak copy
// rename for clarity
}}
}}
export function ContactCard({{ value }}: {{ value: string }}) {{

// --- churn block (110) ---
export function DraftList({{ contact }}: {{ length: string }}) {{
export function PitchEditor({{ title }}: {{ value: string }}) {{
export function DraftList({{ value }}: {{ tone: string }}) {{
// extract helper
}}
import React from 'react';
export function ToneSelector({{ tone }}: {{ title: string }}) {{
  return <div className='card'>{{length}}</div>;
const INITIAL = useMemo(() => compute(tone), [draft]);
const DEFAULTS = useMemo(() => compute(length), [tone]);
const INITIAL = useMemo(() => compute(length), [title]);
}}
}}
export function SprintBoard({{ value }}: {{ draft: string }}) {{
  return <div className='panel'>{{contact}}</div>;
const DEFAULTS = useMemo(() => compute(draft), [title]);
export function DraftList({{ contact }}: {{ contact: string }}) {{
export function SprintBoard({{ draft }}: {{ tone: string }}) {{
export function ContactCard({{ value }}: {{ value: string }}) {{
}}
import React from 'react';
import React from 'react';
const INITIAL = useMemo(() => compute(title), [contact]);
export function SprintBoard({{ title }}: {{ title: string }}) {{
const INITIAL = useMemo(() => compute(tone), [tone]);
export function DraftList({{ title }}: {{ title: string }}) {{
}}
