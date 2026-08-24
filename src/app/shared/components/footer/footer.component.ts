import {Component, inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterModule} from '@angular/router';
import {HotlineModalService} from '../../../core/services/hotline-modal.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  hotlineModalService = inject(HotlineModalService);
  currentYear = new Date().getFullYear();

  togglePhoneModal(event?: Event): void {
    this.hotlineModalService.toggle(event);
  }
}
