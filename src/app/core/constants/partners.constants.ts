export type PartnerCategory = 'bank' | 'amc' | 'gov';

export interface PartnerItem {
  id: string;
  shortName: string;
  fullName: string;
  description: string;
  category: PartnerCategory;
  categoryLabel: string;
  logoUrl: string;
  isRoundLogo?: boolean;
  note?: string;
}

export interface PartnerCategoryTab {
  key: 'all' | PartnerCategory;
  label: string;
}

export const PARTNER_ITEMS: PartnerItem[] = [
  {
    id: 'bidv',
    shortName: 'BIDV',
    fullName: 'Ngân hàng TMCP Đầu tư và Phát triển Việt Nam (BIDV)',
    description: 'Ngân hàng thương mại lâu đời hàng đầu Việt Nam; phối hợp cùng ACV trong hoạt động thẩm định giá tài sản bảo đảm và xử lý nợ.',
    category: 'bank',
    categoryLabel: 'Ngân hàng TMCP',
    logoUrl: '/partners/bidv.svg'
  },
  {
    id: 'agribank',
    shortName: 'Agribank',
    fullName: 'Ngân hàng Nông nghiệp và Phát triển Nông thôn Việt Nam (Agribank)',
    description: 'Ngân hàng thương mại nhà nước có mạng lưới rộng khắp cả nước; hợp tác thẩm định giá tài sản phục vụ cấp tín dụng và bảo đảm tiền vay.',
    category: 'bank',
    categoryLabel: 'Ngân hàng Thương mại',
    logoUrl: '/partners/agribank.svg'
  },
  {
    id: 'shb',
    shortName: 'SHB',
    fullName: 'Ngân hàng Thương mại Cổ phần Sài Gòn - Hà Nội (SHB)',
    description: 'Ngân hàng TMCP quy mô lớn tại Việt Nam; sử dụng dịch vụ tư vấn xác định giá trị tài sản bảo đảm và dự án đầu tư.',
    category: 'bank',
    categoryLabel: 'Ngân hàng TMCP',
    logoUrl: '/partners/shb.svg'
  },
  {
    id: 'bamc',
    shortName: 'BAMC',
    fullName: 'Công ty TNHH MTV Quản lý nợ và Khai thác tài sản BIDV (gọi tắt là BAMC)',
    description: 'Đơn vị thành viên của BIDV chuyên quản lý, khai thác và xử lý tài sản bảo đảm; đối tác hợp tác định giá tài sản thu hồi nợ.',
    category: 'amc',
    categoryLabel: 'Quản lý & Khai thác tài sản',
    logoUrl: '/partners/bamc.png'
  },
  {
    id: 'pvcombank-amc',
    shortName: 'PVcomBank AMC',
    fullName: 'Công ty TNHH MTV Quản lý nợ và Khai thác Tài sản Ngân Hàng TMCP Đại chúng Việt Nam',
    description: 'Công ty quản lý nợ và khai thác tài sản trực thuộc PVcomBank; phối hợp thẩm định giá tài sản bảo đảm phục vụ tái cơ cấu và xử lý nợ.',
    category: 'amc',
    categoryLabel: 'Quản lý & Khai thác tài sản',
    logoUrl: '/partners/pvcombank-amc.png'
  },
  {
    id: 'datc',
    shortName: 'DATC',
    fullName: 'Công ty TNHH MTV Mua bán nợ Việt Nam (DATC)',
    description: 'Doanh nghiệp nhà nước trực thuộc Bộ Tài chính chuyên mua bán, xử lý nợ và tái cơ cấu doanh nghiệp; hợp tác định giá tài sản và giá trị doanh nghiệp.',
    category: 'amc',
    categoryLabel: 'Mua bán nợ Quốc gia',
    logoUrl: '/partners/datc.png',
    isRoundLogo: true
  },
  {
    id: 'thads-hanoi',
    shortName: 'THADS TP. Hà Nội',
    fullName: 'Thi hành án dân sự thành phố Hà Nội',
    description: 'Cơ quan thi hành án dân sự tại Thủ đô Hà Nội; phối hợp cùng ACV trong công tác thẩm định giá tài sản kê biên, phục vụ thi hành án theo quy định pháp luật.',
    category: 'gov',
    categoryLabel: 'Cơ quan Nhà nước & Tư pháp',
    logoUrl: '/partners/thads-hanoi.jpg',
    isRoundLogo: true,
    note: 'Đối tác phối hợp thẩm định giá tài sản thi hành án'
  }
];
