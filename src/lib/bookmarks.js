const slugPattern = /^mona-[0-9a-zA-Z]{4}$/;

export function normalizeBookmarkUrl(value) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error('Please enter a URL to save.');
  }

  const trimmed = value.trim();
  const candidate = trimmed.startsWith('//')
    ? `https:${trimmed}`
    : /^[a-zA-Z][a-zA-Z\d+.-]*:\/\//.test(trimmed) ||
        /^https?:/i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error('Please enter a valid web URL.');
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Please use an http or https URL.');
  }
  return parsed.href;
}

export function loadBookmarks(serialized) {
  if (typeof serialized !== 'string' || serialized.trim() === '') return [];

  let parsed;
  try {
    parsed = JSON.parse(serialized);
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) return [];

  return parsed.flatMap((entry) => {
    if (
      entry === null ||
      typeof entry !== 'object' ||
      typeof entry.url !== 'string' ||
      typeof entry.slug !== 'string' ||
      !slugPattern.test(entry.slug)
    ) {
      return [];
    }

    try {
      return [{ url: normalizeBookmarkUrl(entry.url), slug: entry.slug }];
    } catch {
      return [];
    }
  });
}

export function formatBookmark(bookmark) {
  return `${bookmark.url} :: ${bookmark.slug}`;
}
