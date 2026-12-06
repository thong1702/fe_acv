import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  PARTNER_ITEMS,
  PartnerCategory,
  PartnerCategoryTab,
  PartnerItem
} from '../../../core/constants/partners.constants';

@Component({
  selector: 'app-company-partners',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './company-partners.component.html',
  styleUrl: './company-partners.component.scss'
})
export class CompanyPartnersComponent {
  /** 'marquee' for compact homepage ticker; 'detailed' for About pages */
  @Input() variant: 'marquee' | 'detailed' = 'detailed';

  /** Show "Xem chi tiết ->" link (used on homepage & embedded overview) */
  @Input() showDetailLink = false;

  /** When true, omit outer section/container wrapper to embed inside an existing section */
  @Input() embedded = false;

  readonly partners = PARTNER_ITEMS;
  selectedCategory: 'all' | PartnerCategory = 'all';

  readonly bankPartners = this.partners.filter(p => p.category === 'bank');
  readonly amcPartners = this.partners.filter(p => p.category === 'amc');
  readonly govPartners = this.partners.filter(p => p.category === 'gov');

  readonly filterTabs: PartnerCategoryTab[] = [
    { key: 'all', label: `Tất cả (${this.partners.length})` },
    { key: 'bank', label: `Ngân hàng (${this.bankPartners.length})` },
    { key: 'amc', label: `Quản lý & Mua bán nợ (${this.amcPartners.length})` },
    { key: 'gov', label: `Cơ quan Nhà nước (${this.govPartners.length})` }
  ];

  readonly gridGroups: { key: PartnerCategory; title: string; items: PartnerItem[] }[] = [
    {
      key: 'bank',
      title: 'Hệ thống Ngân hàng Thương mại',
      items: this.bankPartners
    },
    {
      key: 'amc',
      title: 'Công ty Quản lý nợ & Mua bán nợ',
      items: this.amcPartners
    }
  ];

  setCategory(category: 'all' | PartnerCategory): void {
    this.selectedCategory = category;
  }

  isGroupVisible(category: PartnerCategory): boolean {
    return this.selectedCategory === 'all' || this.selectedCategory === category;
  }
}
