import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { CompanyHistoryComponent } from '../../../shared/components/company-history/company-history.component';
import { CompanyPartnersComponent } from '../../../shared/components/company-partners/company-partners.component';

interface OverviewDocCard {
  title: string;
  subtitle: string;
  viewUrl: string;
  downloadName: string;
  theme: 'navy' | 'gold';
  iconType: 'certificate' | 'scale';
}

interface LegalHighlightItem {
  label: string;
  value: string;
  iconType: 'award' | 'trophy' | 'building' | 'pin';
  tone: 'gold' | 'navy';
}

@Component({
  selector: 'app-about-overview',
  standalone: true,
  imports: [CommonModule, RouterModule, CompanyHistoryComponent, CompanyPartnersComponent],
  templateUrl: './about-overview.component.html',
  styleUrl: './about.component.scss'
})
export class AboutOverviewComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  readonly overviewDocs: OverviewDocCard[] = [
    {
      title: 'Hồ Sơ Năng Lực ACV',
      subtitle: 'Tài liệu giới thiệu năng lực, đội ngũ thẩm định viên và kinh nghiệm thực hiện.',
      viewUrl: '/pdf/HSNL%20ACV.pdf',
      downloadName: 'HSNL ACV.pdf',
      theme: 'navy',
      iconType: 'certificate'
    },
    {
      title: 'Thông Báo Số 523/TB-BTC',
      subtitle: 'Thông báo kết quả đánh giá hoạt động doanh nghiệp thẩm định giá của Bộ Tài chính.',
      viewUrl: '/pdf/523TBBTC.pdf',
      downloadName: '523TBBTC.pdf',
      theme: 'gold',
      iconType: 'scale'
    }
  ];

  readonly legalHighlights: LegalHighlightItem[] = [
    {
      label: 'Giấy phép ĐKKD:',
      value: '0105606849 (Sở KH&ĐT Hà Nội)',
      iconType: 'award',
      tone: 'gold'
    },
    {
      label: 'Mã số Cấp phép Bộ Tài chính:',
      value: '464/TĐG (Giấy CN đủ điều kiện TĐG)',
      iconType: 'trophy',
      tone: 'navy'
    },
    {
      label: 'Trụ sở chính:',
      value: 'Tầng 9, Tòa nhà 3D Center, Số 3 Duy Tân, Cầu Giấy, Hà Nội',
      iconType: 'building',
      tone: 'navy'
    },
    {
      label: 'Văn phòng giao dịch:',
      value: 'Tầng 7, Tòa nhà Hoa Đăng, 290 Nguyễn Trãi, Nam Từ Liêm, Hà Nội',
      iconType: 'pin',
      tone: 'navy'
    }
  ];

  ngOnInit(): void {
    this.titleService.setTitle('Giới thiệu ACV | Thẩm định giá ACV');
    this.metaService.updateTag({
      name: 'description',
      content: 'Giới thiệu về Công ty TNHH Tư vấn và Định giá ACV - Lịch sử 15 năm phát triển, giá trị cốt lõi và các dịch vụ thẩm định giá chuyên nghiệp.'
    });
  }
}
