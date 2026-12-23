import { Observable } from 'rxjs';
import { AskResponseDto } from './ask.dto';

/** What the Ask screen needs from a backend. app.config.ts decides which version is used. */
export abstract class AskApi {
  abstract ask(question: string): Observable<AskResponseDto>;
}
