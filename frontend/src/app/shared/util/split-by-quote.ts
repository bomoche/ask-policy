import { TextSegment } from '../models/policy-source';

/** Splits clause text around a quote so the UI can highlight it. No match means nothing is highlighted. */
export function splitByQuote(text: string, quote: string | null): TextSegment[] {
  const start = quote ? text.indexOf(quote) : -1;
  if (!quote || start < 0) {
    return [{ text, highlighted: false }];
  }
  const end = start + quote.length;
  return [
    { text: text.slice(0, start), highlighted: false },
    { text: quote, highlighted: true },
    { text: text.slice(end), highlighted: false },
  ].filter((segment) => segment.text !== '');
}
