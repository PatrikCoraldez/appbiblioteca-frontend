import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class OptionMenuService {
  private readonly subject = new BehaviorSubject<string>('');

  data$() {
    return this.subject.asObservable();
  }

  setOption(id: string) {
    this.subject.next(id);
  }
}
