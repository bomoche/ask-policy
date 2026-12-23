import { TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { AskApi } from '../data/ask.api';
import { AskResponseDto } from '../data/ask.dto';
import { AskStore } from './ask.store';

describe('AskStore', () => {
  let replies: Subject<AskResponseDto>;
  let asked: string[];
  let store: AskStore;

  beforeEach(() => {
    replies = new Subject();
    asked = [];
    const api: AskApi = {
      ask: (question) => {
        asked.push(question);
        return replies;
      },
    };
    TestBed.configureTestingModule({ providers: [AskStore, { provide: AskApi, useValue: api }] });
    store = TestBed.inject(AskStore);
  });

  it('does not ask an empty question', () => {
    store.setQuestion('   ');
    store.ask();
    expect(asked).toEqual([]);
    expect(store.state().status).toBe('idle');
  });

  it('loads, then shows the reply', () => {
    store.setQuestion(' notice period ');
    store.ask();
    expect(asked).toEqual(['notice period']);
    expect(store.loading()).toBe(true);

    replies.next({ points: [], incomplete: false, closest: [] });
    expect(store.state().status).toBe('not-found');
  });

  it('ignores a second click while loading', () => {
    store.askExample('How does leave work?');
    store.ask();
    expect(asked).toHaveLength(1);
  });

  it('shows an error and lets the person try again', () => {
    store.askExample('How does leave work?');
    replies.error(new Error('offline'));
    expect(store.state().status).toBe('error');
    expect(store.canAsk()).toBe(true);
  });
});
