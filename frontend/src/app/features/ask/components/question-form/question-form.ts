import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-question-form',
  templateUrl: './question-form.html',
})
export class QuestionForm {
  readonly question = input.required<string>();
  readonly loading = input(false);
  readonly canAsk = input(false);
  readonly questionChange = output<string>();
  readonly asked = output<void>();
}
