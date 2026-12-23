import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { AskApi } from './ask.api';
import { AskResponseDto, ClauseDto } from './ask.dto';

const PROPERTY = { policyTitle: 'Company Property Policy', fileUrl: 'sample-policies/company-property.pdf' };
const LEAVE = { policyTitle: 'Leave Policy', fileUrl: 'sample-policies/leave.pdf' };
const ETIQUETTE = { policyTitle: 'Workplace Etiquette Policy', fileUrl: 'sample-policies/workplace-etiquette.pdf' };

const annualLeave: ClauseDto = {
  ...LEAVE, id: 1, number: '2.1', page: 1,
  text: 'Employees receive 18 working days of paid annual leave in each leave year, which runs from 1 January to 31 December.',
};
const leaveRequest: ClauseDto = {
  ...LEAVE, id: 2, number: '2.2', page: 1,
  text: 'Annual leave must be requested on the employee portal at least 10 working days before the first day of leave. Leave is only confirmed once the line manager has approved it.',
};
const unpaidLeave: ClauseDto = {
  ...LEAVE, id: 3, number: '5.2', page: 3,
  text: 'Unpaid leave may be granted once annual leave has been used up. It needs approval from the line manager and Human Resources.',
};
const repairs: ClauseDto = {
  ...PROPERTY, id: 4, number: '2.2', page: 1,
  text: 'Only the IT department may repair or open a company device.',
};
const damage: ClauseDto = {
  ...PROPERTY, id: 5, number: '3.1', page: 1,
  text: 'Any damage to or fault in company property must be reported to the IT service desk within 24 hours of being noticed.',
};
const returns: ClauseDto = {
  ...PROPERTY, id: 6, number: '5.1', page: 1,
  text: 'All company property must be returned on or before the last working day.',
};
const clientDress: ClauseDto = {
  ...ETIQUETTE, id: 7, number: '2.2', page: 1,
  text: 'At client sites, employees must follow the dress code of the client. Where the client has no dress code, business casual is required and jeans are not allowed.',
};

const ANSWERS: { keyword: string; reply: AskResponseDto }[] = [
  {
    keyword: 'leave',
    reply: {
      incomplete: false,
      closest: [],
      points: [
        { text: 'You get 18 working days of paid annual leave a year.', quote: '18 working days of paid annual leave', clause: annualLeave },
        { text: 'Request leave at least 10 working days before it starts.', quote: 'at least 10 working days before the first day of leave', clause: leaveRequest },
      ],
    },
  },
  {
    keyword: 'equipment',
    reply: {
      incomplete: false,
      closest: [],
      points: [
        { text: 'Report damage to the IT service desk within 24 hours.', quote: 'reported to the IT service desk within 24 hours', clause: damage },
        { text: 'Only IT may repair a device.', quote: repairs.text, clause: repairs },
      ],
    },
  },
  {
    keyword: 'jeans',
    reply: {
      incomplete: false,
      closest: [],
      points: [
        { text: "Follow the client's dress code.", quote: 'employees must follow the dress code of the client', clause: clientDress },
        { text: 'If the client has no dress code, you may not wear jeans.', quote: 'Where the client has no dress code, business casual is required and jeans are not allowed.', clause: clientDress },
      ],
    },
  },
];

const NO_ANSWER: AskResponseDto = { points: [], incomplete: false, closest: [returns, unpaidLeave] };

/** Fixed answers so we can build the screen before the backend exists. Ask about "error" to see the error state. */
@Injectable()
export class MockAskApi extends AskApi {
  override ask(question: string): Observable<AskResponseDto> {
    const words = question.toLowerCase();
    if (words.includes('error')) {
      throw new Error('Mock error');
    }
    return of(ANSWERS.find((answer) => words.includes(answer.keyword))?.reply ?? NO_ANSWER).pipe(delay(700));
  }
}
