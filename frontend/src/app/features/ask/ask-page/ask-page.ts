import { Component, inject } from '@angular/core';
import { AnswerList } from '../components/answer-list/answer-list';
import { ExampleQuestions } from '../components/example-questions/example-questions';
import { NoAnswer } from '../components/no-answer/no-answer';
import { QuestionForm } from '../components/question-form/question-form';
import { AskStore } from '../state/ask.store';

/** Connects the store to the display components. It makes no decisions of its own. */
@Component({
  selector: 'app-ask-page',
  imports: [AnswerList, ExampleQuestions, NoAnswer, QuestionForm],
  providers: [AskStore],
  templateUrl: './ask-page.html',
})
export class AskPage {
  protected readonly store = inject(AskStore);
}
