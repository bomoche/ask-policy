import { Component, input } from '@angular/core';
import { TextSegment } from '../../models/policy-source';

@Component({
  selector: 'app-highlighted-text',
  templateUrl: './highlighted-text.html',
})
export class HighlightedText {
  readonly segments = input.required<TextSegment[]>();
}
