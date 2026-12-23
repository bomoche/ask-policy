import { PolicySource } from '../../../shared/models/policy-source';
import { splitByQuote } from '../../../shared/util/split-by-quote';
import { AskState } from '../models/ask.models';
import { AskResponseDto, ClauseDto } from './ask.dto';

/** Turns the backend's reply into what the screen shows. */
export function toAskState(reply: AskResponseDto): AskState {
  if (reply.points.length === 0) {
    return { status: 'not-found', closest: reply.closest.map((clause) => toSource(clause, null)) };
  }
  return {
    status: 'answered',
    incomplete: reply.incomplete,
    points: reply.points.map((point) => ({ text: point.text, source: toSource(point.clause, point.quote) })),
  };
}

function toSource(clause: ClauseDto, quote: string | null): PolicySource {
  return {
    id: clause.id,
    label: clause.number ? `Clause ${clause.number}, ${clause.policyTitle}` : clause.policyTitle,
    segments: splitByQuote(clause.text, quote),
    pdfUrl: `${clause.fileUrl}#page=${clause.page}`,
    pdfLabel: `Open page ${clause.page} of the PDF`,
  };
}
