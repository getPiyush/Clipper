import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react';
import { expect, it } from 'vitest';
import App from './App';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

it('renders without crashing', () => {
  const div = document.createElement('div');
  act(() => {
    createRoot(div).render(<App />);
  });
  expect(div.querySelectorAll('.row')).toHaveLength(30);
  expect(div.querySelectorAll('.headline').length).toBeGreaterThanOrEqual(30);
});
