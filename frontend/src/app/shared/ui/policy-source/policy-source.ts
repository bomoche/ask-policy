import { Component, input } from '@angular/core';
import { PolicySource } from '../../models/policy-source';
import { HighlightedText } from '../highlighted-text/highlighted-text';

@Component({
  selector: 'app-policy-source',
  imports: [HighlightedText],
  templateUrl: './policy-source.html',
})
export class PolicySourcePanel {
  readonly source = input.required<PolicySource>();
}
