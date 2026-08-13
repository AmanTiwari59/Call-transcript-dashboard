export interface ITextChunk {
  text: string;
  isMatch: boolean;
}

export function highlightTextChunks(text: string, searchQuery: string): ITextChunk[] {
  if (!searchQuery || !searchQuery.trim() || !text) {
    return [{ text, isMatch: false }];
  }

  const queryTokens = searchQuery
    .trim()
    .split(/\s+/)
    .filter((token) => token.length > 0)
    .map((token) => token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

  if (queryTokens.length === 0) {
    return [{ text, isMatch: false }];
  }

  const regexPattern = new RegExp(`(${queryTokens.join('|')})`, 'gi');
  const parts = text.split(regexPattern);

  return parts.map((part) => {
    const isMatch = queryTokens.some(
      (token) => part.toLowerCase() === token.toLowerCase()
    );
    return { text: part, isMatch };
  });
}
