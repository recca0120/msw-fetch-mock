const { describe, it, before, afterEach, after } = require('node:test');
const assert = require('node:assert/strict');
const { createFetchMock } = require('msw-fetch-mock/node');
const { createFetchMock: createFetchMockFromRoot } = require('msw-fetch-mock');
const { defineScenarios } = require('../shared/scenarios.cjs');

describe('root require entry', () => {
  it('loads from CommonJS and exports createFetchMock', () => {
    assert.equal(typeof createFetchMockFromRoot, 'function');
  });
});

defineScenarios({
  label: 'node-cjs integration (require)',
  runner: { describe, it, before, after, afterEach },
  createFetchMock: () => createFetchMock(),
});
