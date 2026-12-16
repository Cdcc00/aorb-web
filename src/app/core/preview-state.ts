import { isDevMode } from '@angular/core';

export type PreviewState = 'loading' | 'error' | 'empty';

const STATES: PreviewState[] = ['loading', 'error', 'empty'];

export function previewState(): PreviewState | null {
  if (!isDevMode()) return null;
  const state = new URLSearchParams(window.location.search).get('state');
  return STATES.find((item) => item === state) ?? null;
}
