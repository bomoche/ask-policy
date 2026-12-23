import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-example-questions',
  templateUrl: './example-questions.html',
})
export class ExampleQuestions {
  readonly questions = input.required<string[]>();
  readonly picked = output<string>();
}
