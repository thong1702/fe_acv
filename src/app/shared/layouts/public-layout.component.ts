import { Component, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../components/navbar/navbar.component';
import { FooterComponent } from '../components/footer/footer.component';
import { HotlineModalService } from '../../core/services/hotline-modal.service';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, FooterComponent],
  templateUrl: './public-layout.component.html',
  styleUrl: './public-layout.component.scss'
})
export class PublicLayoutComponent {
  hotlineModalService = inject(HotlineModalService);
  showScrollTop = false;
  copiedPhone1 = false;
  copiedPhone2 = false;

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.showScrollTop = window.scrollY > 250;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.btn-phone') && !target.closest('.social-btn.phone') && !target.closest('.phone-popover-card')) {
      this.hotlineModalService.close();
    }
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  togglePhoneModal(event?: Event): void {
    this.hotlineModalService.toggle(event);
  }

  closePhoneModal(): void {
    this.hotlineModalService.close();
  }

  copyPhone(phone: string, index: number = 1): void {
    navigator.clipboard.writeText(phone).then(() => {
      if (index === 1) {
        this.copiedPhone1 = true;
        setTimeout(() => (this.copiedPhone1 = false), 2000);
      } else {
        this.copiedPhone2 = true;
        setTimeout(() => (this.copiedPhone2 = false), 2000);
      }
    }).catch(() => {
      if (index === 1) {
        this.copiedPhone1 = true;
        setTimeout(() => (this.copiedPhone1 = false), 2000);
      } else {
        this.copiedPhone2 = true;
        setTimeout(() => (this.copiedPhone2 = false), 2000);
      }
    });
  }
}
