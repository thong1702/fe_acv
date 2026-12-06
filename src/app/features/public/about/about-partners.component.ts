import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { CompanyPartnersComponent } from '../../../shared/components/company-partners/company-partners.component';

@Component({
  selector: 'app-about-partners',
  standalone: true,
  imports: [CommonModule, RouterModule, CompanyPartnersComponent],
  templateUrl: './about-partners.component.html',
  styleUrl: './about.component.scss'
})
export class AboutPartnersComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  ngOnInit(): void {
    this.titleService.setTitle('Đối tác & Khách hàng | Thẩm định giá ACV');
    this.metaService.updateTag({
      name: 'description',
      content: 'Danh sách đối tác và khách hàng tiêu biểu của Công ty TNHH Tư vấn và Định giá ACV: các ngân hàng thương mại, công ty quản lý & mua bán nợ và cơ quan nhà nước.'
    });
  }
}
