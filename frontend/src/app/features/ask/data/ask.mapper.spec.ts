import { AskResponseDto, ClauseDto } from './ask.dto';
import { toAskState } from './ask.mapper';

const clause: ClauseDto = {
  id: 7,
  policyTitle: 'Leave Policy',
  number: '2.1',
  text: 'Employees receive 18 working days of leave.',
  page: 3,
  fileUrl: '/leave.pdf',
};
const reply: AskResponseDto = { points: [], incomplete: false, closest: [clause] };

describe('toAskState', () => {
  it('shows an answer with its quote highlighted and a link to the right page', () => {
    const state = toAskState({ ...reply, points: [{ text: 'You get 18 days.', quote: '18 working days', clause }] });
    expect(state).toEqual({
      status: 'answered',
      incomplete: false,
      points: [
        {
          text: 'You get 18 days.',
          source: {
            id: 7,
            label: 'Clause 2.1, Leave Policy',
            segments: [
              { text: 'Employees receive ', highlighted: false },
              { text: '18 working days', highlighted: true },
              { text: ' of leave.', highlighted: false },
            ],
            pdfUrl: '/leave.pdf#page=3',
            pdfLabel: 'Open page 3 of the PDF',
          },
        },
      ],
    });
  });

  it('shows the closest clauses when there is no answer', () => {
    const state = toAskState(reply);
    expect(state.status === 'not-found' && state.closest.map((source) => source.id)).toEqual([7]);
  });

  it('leaves out the clause number when the clause has none', () => {
    const state = toAskState({ ...reply, closest: [{ ...clause, number: null }] });
    expect(state.status === 'not-found' && state.closest[0].label).toBe('Leave Policy');
  });
});
