import { Component, input } from '@angular/core';
import { PolicySourcePanel } from '../../../../shared/ui/policy-source/policy-source';
import { AnswerPoint } from '../../models/ask.models';

@Component({
  selector: 'app-answer-list',
  imports: [PolicySourcePanel],
  templateUrl: './answer-list.html',
})
export class AnswerList {
  readonly points = input.required<AnswerPoint[]>();
  readonly incomplete = input(false);
}
