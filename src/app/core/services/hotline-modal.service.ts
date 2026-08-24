import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HotlineModalService {
  private isOpenSubject = new BehaviorSubject<boolean>(false);
  isOpen$ = this.isOpenSubject.asObservable();

  open(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.isOpenSubject.next(true);
  }

  close(): void {
    this.isOpenSubject.next(false);
  }

  toggle(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.isOpenSubject.next(!this.isOpenSubject.value);
  }

  get isOpen(): boolean {
    return this.isOpenSubject.value;
  }
}
