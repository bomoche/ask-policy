import { PolicySource } from '../../../shared/models/policy-source';

export interface AnswerPoint {
  text: string;
  source: PolicySource;
}

/** The screen is always in exactly one of these states. */
export type AskState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'answered'; points: AnswerPoint[]; incomplete: boolean }
  | { status: 'not-found'; closest: PolicySource[] }
  | { status: 'error' };
