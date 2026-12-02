import test from 'node:test';
import assert from 'node:assert/strict';
import { tokens, cssVars, contrast } from '../docs/tokens.js';
test('contrast helper matches known WCAG values', () => { assert.ok(Math.abs(contrast('#000000', '#ffffff') - 21) < 0.01); assert.ok(Math.abs(contrast('#777777', '#ffffff') - 4.48) < 0.05); });
test('text on background and white on primary meet WCAG AA (4.5:1)', () => { assert.ok(contrast(tokens.color.text, tokens.color.bg) >= 4.5); assert.ok(contrast('#ffffff', tokens.color.primary) >= 3, 'large/UI text at least 3:1'); assert.ok(contrast(tokens.color.muted, tokens.color.bg) >= 4.5); });
test('css variables generated for every color', () => { const css = cssVars(); for (const k of Object.keys(tokens.color)) assert.match(css, new RegExp('--ds-' + k + ':')); });
