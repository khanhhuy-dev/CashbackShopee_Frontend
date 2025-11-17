'use client';

import Link from 'next/link';
import { ArrowRight, TrendingUp, Zap, Shield, Users, CheckCircle, Star, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Navigation với glassmorphism */}
      <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/80 shadow-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl"></span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                CashBack Shopee
              </span>
            </div>
            <div className="flex gap-3">
              <Link 
                href="/login" 
                className="px-6 py-2 rounded-full font-medium text-gray-700 hover:bg-gray-100 transition-all duration-300"
              >
                Đăng nhập
              </Link>
              <Link 
                href="/register" 
                className="px-6 py-2 rounded-full font-medium bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                Đăng ký ngay
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: "1s"}}></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-gray-700">Kiếm tiền thông minh từ Shopee</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
                  Kiếm tiền từ
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                  Affiliate Shopee
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Chia sẻ sản phẩm Shopee yêu thích và nhận <span className="font-bold text-primary">tới 80% hoàn tiền</span> khi bạn bè mua hàng. Miễn phí, dễ dàng, hiệu quả!
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/register" 
                  className="group px-8 py-4 rounded-2xl font-semibold bg-gradient-to-r from-primary to-secondary text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Bắt đầu miễn phí
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link 
                  href="#how-it-works" 
                  className="px-8 py-4 rounded-2xl font-semibold bg-white border-2 border-gray-200 text-gray-700 hover:border-primary hover:text-primary transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
                >
                  Tìm hiểu thêm
                </Link>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-gray-600">Miễn phí 100%</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-gray-600">Rút tiền nhanh</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-gray-600">An toàn</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="group col-span-2 p-6 rounded-3xl bg-gradient-to-br from-primary to-primary/80 text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-4xl font-bold mb-1">50,000+</div>
                    <div className="opacity-80">Người dùng</div>
                  </div>
                  <Users className="w-12 h-12 opacity-50" />
                </div>
              </div>

              <div className="group p-6 rounded-3xl bg-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-gray-100">
                <div className="text-3xl font-bold text-gray-900 mb-1">5 Tỷ+</div>
                <div className="text-gray-600 text-sm">VND hoàn tiền</div>
                <div className="mt-3 flex items-center gap-1 text-green-500">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-xs font-medium">+125%</span>
                </div>
              </div>

              <div className="group p-6 rounded-3xl bg-gradient-to-br from-secondary to-secondary/80 text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-2 mb-1">
                  <Star className="w-5 h-5 fill-current" />
                  <div className="text-3xl font-bold">4.9</div>
                </div>
                <div className="opacity-80 text-sm">Đánh giá</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Tại sao chọn chúng tôi?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Nền tảng affiliate marketing hàng đầu Việt Nam
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="group p-8 rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Hoàn tiền cao</h3>
              <p className="text-gray-600 leading-relaxed">
                Nhận tới <span className="font-bold text-primary">80% hoàn tiền</span> cho mỗi đơn hàng
              </p>
            </div>

            <div className="group p-8 rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-secondary to-secondary/80 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Rút tiền nhanh</h3>
              <p className="text-gray-600 leading-relaxed">
                Rút tiền chỉ trong <span className="font-bold text-secondary">1-2 ngày</span>
              </p>
            </div>

            <div className="group p-8 rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">An toàn</h3>
              <p className="text-gray-600 leading-relaxed">
                Mã hóa SSL 256-bit và xác thực 2 lớp
              </p>
            </div>

            <div className="group p-8 rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Hỗ trợ 24/7</h3>
              <p className="text-gray-600 leading-relaxed">
                Đội ngũ chuyên nghiệp sẵn sàng hỗ trợ
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 px-4 bg-gradient-to-br from-gray-900 to-gray-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Cách thức hoạt động</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Chỉ 4 bước đơn giản để bắt đầu
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-8 rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="text-6xl mb-4"></div>
              <div className="text-primary text-sm font-bold mb-2">01</div>
              <h3 className="text-2xl font-bold mb-3">Đăng ký</h3>
              <p className="text-gray-300">Tạo tài khoản miễn phí trong 2 phút</p>
            </div>

            <div className="p-8 rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="text-6xl mb-4"></div>
              <div className="text-primary text-sm font-bold mb-2">02</div>
              <h3 className="text-2xl font-bold mb-3">Chuyển đổi Link</h3>
              <p className="text-gray-300">Dán link Shopee tạo affiliate link</p>
            </div>

            <div className="p-8 rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="text-6xl mb-4"></div>
              <div className="text-primary text-sm font-bold mb-2">03</div>
              <h3 className="text-2xl font-bold mb-3">Chia sẻ</h3>
              <p className="text-gray-300">Chia sẻ với bạn bè mạng xã hội</p>
            </div>

            <div className="p-8 rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="text-6xl mb-4"></div>
              <div className="text-primary text-sm font-bold mb-2">04</div>
              <h3 className="text-2xl font-bold mb-3">Kiếm tiền</h3>
              <p className="text-gray-300">Nhận hoàn tiền khi có đơn hàng</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary via-secondary to-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse" style={{animationDelay: "1s"}}></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
            Sẵn sàng kiếm tiền?
          </h2>
          <p className="text-xl mb-10 text-white/90 max-w-2xl mx-auto">
            Tham gia cùng <span className="font-bold">50,000+</span> affiliate marketer
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/register" 
              className="group px-10 py-5 rounded-2xl font-bold bg-white text-primary shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 text-lg"
            >
              Đăng ký miễn phí ngay
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/login" 
              className="px-10 py-5 rounded-2xl font-bold bg-white/20 backdrop-blur-lg border-2 border-white text-white hover:bg-white/30 transition-all duration-300 flex items-center justify-center text-lg"
            >
              Đã có tài khoản
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-white/80">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm">Không cần phí</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm">Không cần vốn</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm">Rút tiền linh hoạt</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <span className="text-lg"></span>
                </div>
                <span className="text-xl font-bold text-white">CashBack</span>
              </div>
              <p className="text-sm text-gray-400">
                Nền tảng affiliate marketing Shopee hàng đầu Việt Nam
              </p>
            </div>
            
            <div>
              <h6 className="font-bold text-white mb-4">Công ty</h6>
              <div className="space-y-2">
                <a className="block text-sm hover:text-primary transition-colors cursor-pointer">Về chúng tôi</a>
                <a className="block text-sm hover:text-primary transition-colors cursor-pointer">Liên hệ</a>
                <a className="block text-sm hover:text-primary transition-colors cursor-pointer">Blog</a>
              </div>
            </div>
            
            <div>
              <h6 className="font-bold text-white mb-4">Pháp lý</h6>
              <div className="space-y-2">
                <a className="block text-sm hover:text-primary transition-colors cursor-pointer">Điều khoản</a>
                <a className="block text-sm hover:text-primary transition-colors cursor-pointer">Bảo mật</a>
                <a className="block text-sm hover:text-primary transition-colors cursor-pointer">Hoàn tiền</a>
              </div>
            </div>
            
            <div>
              <h6 className="font-bold text-white mb-4">Hỗ trợ</h6>
              <div className="space-y-2">
                <a className="block text-sm hover:text-primary transition-colors cursor-pointer">Trợ giúp</a>
                <a className="block text-sm hover:text-primary transition-colors cursor-pointer">FAQ</a>
                <a className="block text-sm hover:text-primary transition-colors cursor-pointer">Liên hệ</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-sm text-gray-400"> 2024 CashBack Shopee. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
