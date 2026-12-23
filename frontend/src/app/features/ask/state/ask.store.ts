import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { defer } from 'rxjs';
import { AskApi } from '../data/ask.api';
import { toAskState } from '../data/ask.mapper';
import { AskState } from '../models/ask.models';

/** All the Ask screen's logic. Provided by AskPage, so it starts fresh with each visit. */
@Injectable()
export class AskStore {
  private readonly api = inject(AskApi);
  private readonly destroyRef = inject(DestroyRef);

  private readonly questionText = signal('');
  private readonly current = signal<AskState>({ status: 'idle' });

  readonly question = this.questionText.asReadonly();
  readonly state = this.current.asReadonly();
  readonly loading = computed(() => this.current().status === 'loading');
  readonly canAsk = computed(() => this.questionText().trim() !== '' && !this.loading());

  readonly examples = [
    'How does leave work in this company?',
    'What is the policy around broken work equipment?',
    'Can I wear jeans to a client site?',
  ];

  setQuestion(question: string): void {
    this.questionText.set(question);
  }

  askExample(question: string): void {
    this.setQuestion(question);
    this.ask();
  }

  ask(): void {
    if (!this.canAsk()) {
      return;
    }
    this.current.set({ status: 'loading' });
    defer(() => this.api.ask(this.questionText().trim()))
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (reply) => this.current.set(toAskState(reply)),
        error: () => this.current.set({ status: 'error' }),
      });
  }
}
