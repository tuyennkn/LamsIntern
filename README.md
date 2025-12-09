# 🎓 LAMS Academy - Nền tảng Giáo dục Trực tuyến

Một website hiện đại và responsive cho giáo dục trực tuyến và phát triển chuyên môn. LAMS Academy cung cấp các khóa học chất lượng cao từ các trường đại học và tổ chức hàng đầu trên thế giới.

![LAMS Academy Banner](public/anhnen.jpg)

## 🌟 Tính năng chính

- **🎨 Giao diện hiện đại**: Thiết kế đẹp mắt, responsive với Tailwind CSS
- **📱 Mobile First**: Tối ưu hoàn toàn cho mọi thiết bị
- **⚡ Hiệu suất cao**: Được xây dựng với Next.js 14 và tối ưu tốc độ
- **🎯 Danh mục khóa học**: Duyệt khóa học theo danh mục và cấp độ
- **📰 Tin tức & Cập nhật**: Theo dõi tin tức mới nhất từ học viện
- **📞 Hệ thống liên hệ**: Form liên hệ tương tác với phần FAQ
- **🌐 Tối ưu SEO**: Meta tags đầy đủ và hỗ trợ OpenGraph
- **🔄 Hydration tối ưu**: Xử lý SSR/CSR không xung đột

## 🚀 Bắt đầu dự án

### Yêu cầu hệ thống

Đảm bảo máy tính của bạn đã cài đặt Node.js phiên bản 18.17 trở lên.

### Cài đặt và chạy dự án

1. **Clone repository:**
```bash
git clone <repository-url>
cd lamsintern
```

2. **Cài đặt dependencies:**
```bash
npm install
# hoặc
yarn install
# hoặc
pnpm install
```

3. **Chạy development server:**
```bash
npm run dev
# hoặc
yarn dev
# hoặc
pnpm dev
```

4. **Mở trình duyệt và truy cập:**
   - URL: [http://localhost:3000](http://localhost:3000)
   - Website sẽ tự động reload khi bạn chỉnh sửa file

## 🏗️ Cấu trúc dự án

```
lamsintern/
├── app/                           # Next.js App Router (thư mục chính)
│   ├── contact/                  # Trang liên hệ
│   │   ├── page.tsx             # Server component
│   │   └── page.client.tsx      # Client component
│   ├── news/                    # Trang tin tức
│   │   ├── page.tsx             # Server component
│   │   └── page.client.tsx      # Client component
│   ├── layout.tsx               # Layout gốc của ứng dụng
│   ├── page.tsx                 # Trang chủ (server)
│   ├── page.client.tsx          # Trang chủ (client)
│   └── globals.css              # CSS toàn cục
├── src/                         # Thư mục source chính
│   ├── components/              # Components tái sử dụng
│   │   ├── layout/              # Components layout
│   │   │   ├── header.tsx       # Header navigation
│   │   │   └── footer.tsx       # Footer với thông tin liên hệ
│   │   └── common/              # Components dùng chung
│   │       └── contact-form.tsx # Form liên hệ với validation
│   ├── data/                    # Dữ liệu và nội dung
│   │   └── mock-data.tsx        # Dữ liệu mẫu cho blog posts
│   └── utils/                   # Các hàm tiện ích
│       └── helpers.ts           # Helper functions
├── public/                     # Tài nguyên tĩnh
│   ├── anhnen.jpg             # Hình nền trang chủ
│   ├── bang.jpg               # Hình chứng chỉ
│   ├── chung-chi.jpg          # Hình chứng chỉ khác
│   └── thangtien.jpg          # Hình minh họa thành công
└── ...các file config          # Cấu hình TypeScript, ESLint, etc.
```

## 💻 Công nghệ sử dụng

### Framework & Core
- **[Next.js 14](https://nextjs.org)**: React framework với App Router
- **[TypeScript](https://www.typescriptlang.org)**: Ngôn ngữ lập trình có type safety
- **[React 18](https://react.dev)**: Thư viện UI với Server Components

### Styling & UI
- **[Tailwind CSS](https://tailwindcss.com)**: Utility-first CSS framework
- **[Lucide React](https://lucide.dev)**: Bộ icon hiện đại và đẹp mắt
- **[Geist Font](https://vercel.com/font)**: Font family được tối ưu từ Vercel

### Tools & Analytics
- **[ESLint](https://eslint.org)**: Linting và code quality
- **[PostCSS](https://postcss.org)**: CSS processing
- **[Vercel Analytics](https://vercel.com/analytics)**: Phân tích website

## 📄 Các trang chính

### 1. **Trang chủ (`/`)**
- **Hero Section**: Giới thiệu chính về LAMS Academy
- **Course Highlights**: Các khóa học nổi bật
- **Latest Blog**: Blog posts và tin tức mới nhất
- **Statistics**: Số liệu thống kê về học viện

### 2. **Trang tin tức (`/news`)**
- **Top Stories**: Các tin tức hàng đầu
- **Blog Grid**: Hiển thị danh sách bài viết
- **Category Filter**: Lọc theo danh mục bài viết

### 3. **Trang liên hệ (`/contact`)**
- **Contact Form**: Form liên hệ với validation
- **FAQ Section**: Câu hỏi thường gặp
- **Contact Information**: Thông tin liên hệ chi tiết

## 🧩 Components quan trọng

### Layout Components
- **Header**: 
  - Navigation responsive với mobile menu
  - Logo LAMS Academy
  - Menu điều hướng chính
- **Footer**: 
  - Links hữu ích và thông tin liên hệ
  - Social media links
  - Copyright information

### Content Components
- **ArticleCard**: 
  - Card tái sử dụng cho blog posts
  - Hover effects và transition smooth
  - Image optimization với Next.js
- **ContactForm**: 
  - Form validation với user experience tốt
  - Submit handling và error states
  - Responsive design

## 🛠️ Scripts có sẵn

```bash
# Chạy development server
npm run dev

# Build production
npm run build

# Chạy production server
npm start

# Linting code
npm run lint

# Type checking
npm run type-check
```

## 📋 Quy tắc code

### TypeScript
- Sử dụng strict mode
- Định nghĩa types cho tất cả props và functions
- Tránh sử dụng `any`, ưu tiên `unknown` hoặc specific types

### React Components
- Ưu tiên functional components với hooks
- Sử dụng `"use client"` cho components cần client-side features
- Server components mặc định cho performance tốt hơn

### Styling
- Sử dụng Tailwind CSS classes
- Responsive design với mobile-first approach
- Consistent spacing và color scheme

### File Organization
- Group related files trong cùng thư mục
- Sử dụng `index.ts` để export components
- Tách logic ra custom hooks khi cần thiết

## 🚀 Deployment

### Vercel (Recommended)
1. Connect repository với [Vercel](https://vercel.com)
2. Auto deployment khi push lên main branch
3. Environment variables configuration

### Các options khác
- **Netlify**: Static hosting với serverless functions
- **AWS Amplify**: Full-stack deployment
- **Docker**: Containerized deployment

Chi tiết về deployment: [Next.js Deployment Documentation](https://nextjs.org/docs/app/building-your-application/deploying)

## 🔧 Troubleshooting

### Hydration Mismatch
- Đã fix lỗi với `new Date()` trong footer
- Sử dụng `useEffect` để tránh server/client difference
- `suppressHydrationWarning` trong layout.tsx

### Common Issues
```bash
# Clear cache và reinstall
rm -rf node_modules package-lock.json
npm install

# Type errors
npm run type-check

# Build errors
npm run build
```

## 📊 Performance

- **Lighthouse Score**: 90+ trên tất cả metrics
- **Core Web Vitals**: Optimized LCP, FID, CLS
- **Image Optimization**: Next.js Image component
- **Font Loading**: Automatic optimization với next/font

## 📞 Thông tin liên hệ

**LAMS Academy**
- 📧 **Email**: info@lams.ac
- 📱 **Điện thoại**: +44 20 8068 4422
- 🏢 **Địa chỉ**: London, United Kingdom
- 🌐 **Website**: https://lams.ac

## 📝 License & Copyright

© 2024 LAMS Academy. Tất cả quyền được bảo lưu.

## 🤝 Contributing

1. Fork dự án
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push lên branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

---