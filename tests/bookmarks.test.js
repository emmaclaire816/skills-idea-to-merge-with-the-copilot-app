import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatBookmark,
  loadBookmarks,
  normalizeBookmarkUrl,
} from '../src/lib/bookmarks.js';

test('normalizes URLs with and without https to the same saved value', () => {
  assert.equal(
    normalizeBookmarkUrl('www.example.com/notes'),
    normalizeBookmarkUrl('https://www.example.com/notes'),
  );
});

test('recovers gracefully from empty, corrupted, legacy, and non-array storage', () => {
  for (const value of ['', null, undefined, '{broken', '"legacy value"', '{"url":"https://example.com"}', '42']) {
    assert.deepEqual(loadBookmarks(value), []);
  }

  assert.deepEqual(
    loadBookmarks(JSON.stringify([
      { url: 'https://example.com', slug: 'mona-7fk2' },
      { url: 'javascript:alert(1)', slug: 'mona-ab12' },
      { url: 'https://example.org', slug: 'invalid' },
      null,
    ])),
    [{ url: 'https://example.com/', slug: 'mona-7fk2' }],
  );
});

test('formats a bookmark with the exact visible separator', () => {
  assert.equal(
    formatBookmark({ url: 'https://www.example.com', slug: 'mona-7fk2' }),
    'https://www.example.com :: mona-7fk2',
  );
});
