'use client';

import Link from 'next/link';
import { ArrowRight, TrendingUp, Zap, Shield, Users, CheckCircle, Star, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-base-200 font-sans overflow-x-hidden">
      {/* Navigation với glassmorphism */}
      <nav className="sticky top-0 z-50 glass-panel shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <div className="flex items-center gap-2 lg:gap-3">
              <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg text-white font-bold text-lg lg:text-xl">
                C
              </div>
              <span className="text-xl lg:text-2xl font-bold text-gradient">
                CashBack
              </span>
            </div>
            <div className="flex gap-2 lg:gap-4">
              <Link
                href="/login"
                className="px-4 py-2 lg:px-6 lg:py-2.5 text-sm lg:text-base rounded-full font-medium text-gray-700 hover:bg-gray-100 transition-all duration-300"
              >
                Đăng nhập
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 lg:px-6 lg:py-2.5 text-sm lg:text-base rounded-full font-medium bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                Đăng ký
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-12 lg:pt-20 pb-20 lg:pb-32 px-4 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[400px] lg:w-[800px] h-[400px] lg:h-[800px] bg-primary/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-0 w-[300px] lg:w-[600px] h-[300px] lg:h-[600px] bg-secondary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="space-y-6 lg:space-y-8 text-center lg:text-left"
            >
              <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-gray-100 mx-auto lg:mx-0">
                <Sparkles className="w-4 h-4 text-secondary" />
                <span className="text-sm font-medium text-gray-600">Nền tảng hoàn tiền số 1 Việt Nam</span>
              </motion.div>

              <motion.h1 variants={itemVariants} className="text-4xl lg:text-7xl font-bold leading-tight tracking-tight text-dark">
                Mua sắm thông minh
                <br />
                <span className="text-gradient">
                  Hoàn tiền cực đỉnh
                </span>
              </motion.h1>

              <motion.p variants={itemVariants} className="text-lg lg:text-xl text-gray-500 leading-relaxed max-w-lg mx-auto lg:mx-0">
                Nhận hoàn tiền lên đến <span className="font-bold text-primary">80%</span> khi mua sắm tại Shopee.
                Chia sẻ link, kiếm thu nhập thụ động mỗi ngày.
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/register"
                  className="group px-8 py-4 rounded-2xl font-bold bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:shadow-primary/30 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Bắt đầu ngay
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="#how-it-works"
                  className="px-8 py-4 rounded-2xl font-bold bg-white text-gray-700 hover:text-primary border border-gray-200 hover:border-primary/30 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center"
                >
                  Tìm hiểu thêm
                </Link>
              </motion.div>

              <motion.div variants={itemVariants} className="flex items-center justify-center lg:justify-start gap-8 pt-4 border-t border-gray-100">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                      <Users className="w-6 h-6 text-gray-400" />
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <div className="font-bold text-dark">50,000+</div>
                  <div className="text-sm text-gray-500">Thành viên tin dùng</div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mt-8 lg:mt-0"
            >
              <div className="relative z-10 grid grid-cols-2 gap-4 lg:gap-6">
                <div className="col-span-2 glass-card p-6 lg:p-8 rounded-3xl animate-float">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <p className="text-gray-500 text-sm mb-1">Tổng hoàn tiền đã trả</p>
                      <h3 className="text-3xl lg:text-4xl font-bold text-dark">5.2 Tỷ+</h3>
                    </div>
                    <div className="p-3 bg-green-100 rounded-xl">
                      <TrendingUp className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
                    <div className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full w-[85%]"></div>
                  </div>
                  <p className="text-sm text-green-600 font-medium">+12.5% so với tháng trước</p>
                </div>

                <div className="glass-card p-4 lg:p-6 rounded-3xl hover:scale-105 transition-transform duration-300">
                  <div className="p-3 bg-blue-100 rounded-xl w-fit mb-4">
                    <Zap className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="font-bold text-base lg:text-lg mb-1">Rút tiền nhanh</h4>
                  <p className="text-xs lg:text-sm text-gray-500">Chỉ trong 24h làm việc</p>
                </div>

                <div className="glass-card p-4 lg:p-6 rounded-3xl hover:scale-105 transition-transform duration-300">
                  <div className="p-3 bg-orange-100 rounded-xl w-fit mb-4">
                    <Star className="w-6 h-6 text-orange-600" />
                  </div>
                  <h4 className="font-bold text-base lg:text-lg mb-1">Hoa hồng cao</h4>
                  <p className="text-xs lg:text-sm text-gray-500">Lên đến 80% giá trị</p>
                </div>
              </div>

              {/* Decorative blob */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24 px-4 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-dark">Tại sao chọn CashBack Shopee?</h2>
            <p className="text-lg lg:text-xl text-gray-500">
              Chúng tôi mang đến giải pháp kiếm tiền online hiệu quả, an toàn và bền vững nhất cho bạn.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              {
                icon: <TrendingUp className="w-8 h-8 text-white" />,
                title: "Hoàn tiền cực cao",
                desc: "Nhận tới 80% hoa hồng từ mỗi đơn hàng thành công.",
                color: "from-primary to-green-400"
              },
              {
                icon: <Zap className="w-8 h-8 text-white" />,
                title: "Thanh toán tốc độ",
                desc: "Hệ thống xử lý rút tiền tự động 24/7, tiền về sau 5 phút.",
                color: "from-secondary to-orange-400"
              },
              {
                icon: <Shield className="w-8 h-8 text-white" />,
                title: "An toàn tuyệt đối",
                desc: "Bảo mật thông tin người dùng với chuẩn mã hóa SSL.",
                color: "from-blue-500 to-cyan-400"
              },
              {
                icon: <Users className="w-8 h-8 text-white" />,
                title: "Hỗ trợ tận tâm",
                desc: "Đội ngũ support chuyên nghiệp sẵn sàng giải đáp 24/7.",
                color: "from-purple-500 to-pink-400"
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-6 lg:p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-dark">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 lg:py-24 px-4 bg-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12 lg:mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Quy trình đơn giản</h2>
            <p className="text-lg lg:text-xl text-gray-400">Kiếm tiền chỉ với 4 bước cơ bản</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-primary/20 via-white/20 to-secondary/20" />

            {[
              { step: "01", title: "Đăng ký", desc: "Tạo tài khoản miễn phí chỉ trong 30s" },
              { step: "02", title: "Lấy Link", desc: "Copy link sản phẩm Shopee bất kỳ" },
              { step: "03", title: "Chia sẻ", desc: "Gửi cho bạn bè hoặc đăng lên MXH" },
              { step: "04", title: "Nhận tiền", desc: "Nhận hoa hồng khi có người mua" }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="relative pt-8 text-center group"
              >
                <div className="w-8 h-8 bg-dark border-2 border-primary rounded-full absolute top-8 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 group-hover:scale-125 transition-transform duration-300" />
                <div className="p-6 lg:p-8 rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10 hover:bg-white/10 transition-all duration-300">
                  <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-transparent mb-4 absolute top-4 right-6">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-[2rem] lg:rounded-[3rem] overflow-hidden bg-gradient-to-r from-primary to-secondary p-8 lg:p-20 text-center shadow-2xl">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
            <div className="relative z-10">
              <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6 lg:mb-8">
                Sẵn sàng gia tăng thu nhập?
              </h2>
              <p className="text-lg lg:text-xl text-white/90 mb-8 lg:mb-10 max-w-2xl mx-auto">
                Tham gia cộng đồng 50,000+ thành viên đang kiếm tiền thụ động mỗi ngày cùng CashBack Shopee.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/register"
                  className="px-8 lg:px-10 py-4 lg:py-5 rounded-2xl font-bold bg-white text-primary shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Đăng ký miễn phí
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/login"
                  className="px-8 lg:px-10 py-4 lg:py-5 rounded-2xl font-bold bg-white/20 backdrop-blur-md border border-white/40 text-white hover:bg-white/30 transition-all duration-300"
                >
                  Đăng nhập
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-16 pb-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-white font-bold">
                  C
                </div>
                <span className="text-xl font-bold text-dark">CashBack Shopee</span>
              </div>
              <p className="text-gray-500 max-w-sm">
                Nền tảng tiếp thị liên kết Shopee hàng đầu Việt Nam. Giúp bạn kiếm tiền online dễ dàng, an toàn và hiệu quả.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-dark mb-6">Về chúng tôi</h4>
              <ul className="space-y-4 text-gray-500">
                <li><a href="#" className="hover:text-primary transition-colors">Giới thiệu</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Tuyển dụng</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Điều khoản</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Bảo mật</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-dark mb-6">Hỗ trợ</h4>
              <ul className="space-y-4 text-gray-500">
                <li><a href="#" className="hover:text-primary transition-colors">Trung tâm trợ giúp</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Hướng dẫn</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Liên hệ</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Cộng đồng</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 CashBack Shopee. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
