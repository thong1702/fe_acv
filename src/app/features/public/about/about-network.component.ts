import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { CompanyNetworkComponent } from '../../../shared/components/company-network/company-network.component';

interface BranchItem {
  badge: string;
  title: string;
  address: string;
  code: string;
  head: string;
  phoneDisplay: string;
  phoneHref: string;
}

interface OfficeItem {
  tag: string;
  title: string;
  address: string;
  code: string;
  head: string;
  phoneDisplay: string;
  phoneHref: string;
}

@Component({
  selector: 'app-about-network',
  standalone: true,
  imports: [CommonModule, RouterModule, CompanyNetworkComponent],
  templateUrl: './about-network.component.html',
  styleUrl: './about.component.scss'
})
export class AboutNetworkComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  readonly branches: BranchItem[] = [
    {
      badge: 'CHI NHÁNH MIỀN NAM',
      title: 'Chi Nhánh TP. Hồ Chí Minh',
      address: '75 đường D3, Khu dân cư Mega Ruby Khang Điền, Phường Cát Lái, TP. Thủ Đức, TP. Hồ Chí Minh',
      code: '0105606849-003 (Sở KH&ĐT TP.HCM cấp ngày 06/11/2024)',
      head: 'Ông Trần Vũ Khánh (Giám đốc Chi nhánh)',
      phoneDisplay: '0986 882 868',
      phoneHref: '0986882868'
    },
    {
      badge: 'CHI NHÁNH MIỀN TRUNG',
      title: 'Chi Nhánh Nghệ An (TP. Vinh)',
      address: 'Số 5 ngõ 86 đường Hà Huy Tập, Phường Hà Huy Tập, Thành phố Vinh, Tỉnh Nghệ An',
      code: '0105606849-002 (Sở KH&ĐT Tỉnh Nghệ An cấp ngày 04/11/2024)',
      head: 'Ông Trịnh Nhật Tùng (Trưởng phòng/Giám đốc Chi nhánh)',
      phoneDisplay: '0986 882 868',
      phoneHref: '0986882868'
    }
  ];

  readonly representativeOffices: OfficeItem[] = [
    {
      tag: 'HÀ NỘI',
      title: 'Văn Phòng Đại Diện Hà Nội',
      address: 'Nhà số 5 ngách 172/1 đường Nguyễn Tuân, P. Nhân Chính, Q. Thanh Xuân, TP. Hà Nội',
      code: '0105606849-006 (Cấp ngày 11/04/2025)',
      head: 'Bà Trần Thị Tuyết Nhung',
      phoneDisplay: '0923 139 999',
      phoneHref: '0923139999'
    },
    {
      tag: 'PHÚ THỌ (VĨNH PHÚC)',
      title: 'Văn Phòng Đại Diện Vĩnh Phúc',
      address: 'Số 104 phố Trần Quang Sơn, KĐT Hùng Vương - Tiên Châu, P. Phúc Yên, Tỉnh Phú Thọ',
      code: '0105606849-007 (Cấp ngày 31/03/2026)',
      head: 'Ông Phạm Anh Tuấn',
      phoneDisplay: '0983 660 089',
      phoneHref: '0983660089'
    },
    {
      tag: 'ĐIỆN BIÊN',
      title: 'Văn Phòng Đại Diện Điện Biên',
      address: 'Đội 4B, Xã Thanh Xương, Huyện Điện Biên, Tỉnh Điện Biên',
      code: '0105606849-004 (Cấp ngày 07/11/2024)',
      head: 'Ông Phạm Ngọc Quân',
      phoneDisplay: '0986 882 868',
      phoneHref: '0986882868'
    },
    {
      tag: 'LÀO CAI',
      title: 'Văn Phòng Đại Diện Lào Cai',
      address: 'Số 082 đường Ngô Văn Sở, Phường Lào Cai, TP. Lào Cai, Tỉnh Lào Cai',
      code: '0105606849-005 (Cấp ngày 08/11/2024)',
      head: 'Bà Hoàng Thị Hương Giang',
      phoneDisplay: '0986 882 868',
      phoneHref: '0986882868'
    },
    {
      tag: 'QUẢNG NGÃI',
      title: 'Văn Phòng Đại Diện Quảng Ngãi',
      address: '199/4 Lê Lợi, Phường Chánh Lộ, Thành phố Quảng Ngãi, Tỉnh Quảng Ngãi',
      code: '0105606849-001 (Cấp ngày 30/10/2024)',
      head: 'Ông Trần Tuấn Dũng',
      phoneDisplay: '0986 882 868',
      phoneHref: '0986882868'
    }
  ];

  ngOnInit(): void {
    this.titleService.setTitle('Mạng lưới hoạt động | ACV Thẩm định giá');
    this.metaService.updateTag({
      name: 'description',
      content: 'Mạng lưới hoạt động, hệ thống chi nhánh và văn phòng đại diện của Công ty TNHH Tư vấn và Định giá ACV trên toàn quốc.'
    });
  }
}
