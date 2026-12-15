import assert from 'node:assert/strict';
import test from 'node:test';
import { accessState, daysUntilAccessDenied } from './access.js';

const DAY = 86_400_000;

test('reports the remaining grace days until access is denied', () => {
  const accessUntil = Date.UTC(2026, 11, 2);
  const restaurant = { isActive: true, accessUntil: new Date(accessUntil) };

  assert.equal(accessState(restaurant, accessUntil + 2 * DAY), 'grace');
  assert.equal(daysUntilAccessDenied(restaurant, accessUntil + 2 * DAY), 5);
  assert.equal(daysUntilAccessDenied(restaurant, accessUntil + 6.5 * DAY), 1);
  assert.equal(accessState(restaurant, accessUntil + 7 * DAY), 'expired');
  assert.equal(daysUntilAccessDenied(restaurant, accessUntil + 7 * DAY), 0);
});
