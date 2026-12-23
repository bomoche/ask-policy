import { splitByQuote } from './split-by-quote';

describe('splitByQuote', () => {
  it('highlights the quote and keeps the text around it', () => {
    expect(splitByQuote('Report it within 24 hours, please.', 'within 24 hours')).toEqual([
      { text: 'Report it ', highlighted: false },
      { text: 'within 24 hours', highlighted: true },
      { text: ', please.', highlighted: false },
    ]);
  });

  it('gives one highlighted piece when the quote is the whole text', () => {
    expect(splitByQuote('Only IT may repair it.', 'Only IT may repair it.')).toEqual([
      { text: 'Only IT may repair it.', highlighted: true },
    ]);
  });

  it('highlights nothing when the quote is missing or not in the text', () => {
    const plain = [{ text: 'Some clause.', highlighted: false }];
    expect(splitByQuote('Some clause.', null)).toEqual(plain);
    expect(splitByQuote('Some clause.', 'other words')).toEqual(plain);
  });
});
