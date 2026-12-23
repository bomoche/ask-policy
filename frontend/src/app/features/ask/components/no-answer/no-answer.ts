import { Component, input } from '@angular/core';
import { PolicySource } from '../../../../shared/models/policy-source';
import { PolicySourcePanel } from '../../../../shared/ui/policy-source/policy-source';

@Component({
  selector: 'app-no-answer',
  imports: [PolicySourcePanel],
  templateUrl: './no-answer.html',
})
export class NoAnswer {
  readonly closest = input.required<PolicySource[]>();
}
