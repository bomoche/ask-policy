/** The JSON we agree on with the backend. Only the data folder knows about it. */
export interface ClauseDto {
  id: number;
  policyTitle: string;
  number: string | null;
  text: string;
  page: number;
  fileUrl: string;
}

export interface AnswerPointDto {
  text: string;
  quote: string;
  clause: ClauseDto;
}

export interface AskResponseDto {
  points: AnswerPointDto[];
  /** True when the backend removed a statement it couldn't match to the policy's wording. */
  incomplete: boolean;
  closest: ClauseDto[];
}
