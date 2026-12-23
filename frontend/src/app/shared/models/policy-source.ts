/** A piece of clause text. The highlighted pieces are the policy's own words behind an answer. */
export interface TextSegment {
  text: string;
  highlighted: boolean;
}

/** Everything the UI needs to show where a statement comes from, ready to display. */
export interface PolicySource {
  id: number;
  label: string;
  segments: TextSegment[];
  pdfUrl: string;
  pdfLabel: string;
}
