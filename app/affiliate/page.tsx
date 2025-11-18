'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/src/store/authStore';
import { 
  Link as LinkIcon, 
  Copy, 
  ExternalLink, 
  CheckCircle,
  AlertCircle,
  Sparkles,
  ArrowRight,
  ShoppingBag
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import api from '@/src/services/api';

export default function ConvertLinkPage() {
  const router = useRouter();
  const { user, isAuthenticated, isHydrated } = useAuthStore();
  const [originalLink, setOriginalLink] = useState('');
  const [affiliateLink, setAffiliateLink] = useState('');
  const [productInfo, setProductInfo] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Bảo vệ route - chỉ cho phép truy cập khi đã đăng nhập
  useEffect(() => {
    if (!isHydrated) return; // Chờ hydrate xong
    
    if (!isAuthenticated) {
      toast.error('Vui lòng đăng nhập để sử dụng tính năng này');
      router.push('/login');
    }
  }, [isHydrated, isAuthenticated, router]);

  const handleConvertLink = async () => {
    // Cho phép tạo link ngay cả khi không có product link
    // if (!originalLink.trim()) {
    //   toast.error('Vui lòng nhập link sản phẩm Shopee');
    //   return;
    // }

    if (!isAuthenticated) {
      toast.error('Vui lòng đăng nhập để tạo link affiliate');
      router.push('/login');
      return;
    }

    setIsLoading(true);
    try {
      const response = await api.convertLink(originalLink);
      const { affiliateLink, productInfo } = response.data.data;

      setAffiliateLink(affiliateLink);
      setProductInfo(productInfo);
      toast.success('Link chia sẻ đã sẵn sàng!');
    } catch (error: any) {
      const message = error.response?.data?.message || 'Không thể tạo link affiliate';
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  const copyAffiliateLink = () => {
    if (affiliateLink) {
      navigator.clipboard.writeText(affiliateLink);
      toast.success('Đã sao chép link!');
    }
  };

  const openShopeeLink = () => {
    if (affiliateLink) {
      // Cách 1: Mở link trực tiếp
      window.open(affiliateLink, '_blank');
      
      // Cách 2: Nếu muốn set cookie affiliate trước, dùng 2-step redirect
      // 1. Mở base link để set cookie
      // 2. Sau đó redirect đến product
      // window.open('https://s.shopee.vn/2qMk0fzCny', '_blank');
      // setTimeout(() => {
      //   window.open(originalLink, '_blank');
      // }, 1000);
      
      toast.success('Đang mở Shopee...');
    }
  };

  const handleReset = () => {
    setOriginalLink('');
    setAffiliateLink('');
    setProductInfo(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                <span className="text-2xl">🛒</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">CashBack Shopee</h1>
                <p className="text-sm text-gray-600">Chia Sẻ & Kiếm Tiền</p>
              </div>
            </div>
            <button
              onClick={() => router.push('/dashboard')}
              className="px-4 py-2 text-sm text-primary hover:bg-blue-50 rounded-lg transition-colors"
            >
              ← Dashboard
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl mb-4 shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Nhập Vào Link Mua Sắm Shopee
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Điền Link sản phẩm Shopee và nhận đơn hàng từ mọi sản phẩm bạn mua!
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Input Section */}
          <div className="p-8">
            <div className="flex items-center gap-2 mb-4">
              <LinkIcon className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold text-gray-900">
                Link Sản Phẩm (Tùy chọn)
              </h2>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <input
                  type="text"
                  value={originalLink}
                  onChange={(e) => setOriginalLink(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleConvertLink()}
                  placeholder="Dán link sản phẩm Shopee"
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none text-gray-900 text-lg"
                  disabled={isLoading}
                />
                {originalLink && (
                  <button
                    onClick={handleReset}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                )}
              </div>

              <button
                onClick={handleConvertLink}
                disabled={isLoading || !originalLink.trim()}
                className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold text-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Đang xử lý...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    TẠO LINK MUA HÀNG
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>

            {/* Info Tips */}
            <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-900">
                  <p className="font-medium mb-1">Cách hoạt động:</p>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Bạn có thể dán link sản phẩm Shopee bất kỳ</li>
                    <li>Hệ thống tạo link chia sẻ dẫn đến trang chủ Shopee</li>
                    <li>Khi bạn nhấp vào link này, bạn sẽ vào Shopee</li>
                    <li>Bạn mua BẤT KỲ sản phẩm nào → Bạn nhận hoa hồng!</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Result Section */}
          {affiliateLink && (
            <>
              <div className="border-t-2 border-dashed border-gray-200"></div>
              <div className="p-8 bg-gradient-to-br from-green-50 to-blue-50">
                <div className="flex items-center gap-2 mb-6">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <h2 className="text-xl font-semibold text-gray-900">
                    Link Chia Sẻ Của Bạn
                  </h2>
                </div>

                {/* Product Info */}
                {productInfo && (
                  <div className="mb-6 p-4 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-lg flex items-center justify-center">
                        <ShoppingBag className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {productInfo.productName || 'Sản phẩm Shopee'}
                        </p>
                        <p className="text-sm text-gray-600">
                          Shop ID: {productInfo.shopId} • Item ID: {productInfo.itemId}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Affiliate Link Display */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Link chia sẻ (dẫn đến trang chủ Shopee):
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={affiliateLink}
                      readOnly
                      className="flex-1 px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 text-sm"
                    />
                    <button
                      onClick={copyAffiliateLink}
                      className="px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors flex items-center gap-2 text-gray-700 font-medium"
                    >
                      <Copy className="w-5 h-5" />
                      Copy
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <button
                    onClick={openShopeeLink}
                    className="flex-1 px-6 py-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl font-semibold text-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="w-5 h-5" />
                    MUA NGAY
                  </button>
                  <button
                    onClick={handleReset}
                    className="px-6 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-colors"
                  >
                    Tạo link mới
                  </button>
                </div>

                {/* Share Tips */}
                <div className="mt-6 p-4 bg-white rounded-xl border border-green-200">
                  <p className="text-sm text-gray-700">
                    💡 <strong>Mẹo:</strong> Chia sẻ link này cho bạn bè qua Facebook, Zalo, hoặc tin nhắn. 
                    Khi họ click vào và mua BẤT KỲ sản phẩm nào trên Shopee, bạn đều nhận hoa hồng!
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <LinkIcon className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-sm text-gray-600">Tổng links</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">{user?.totalClicks || 0}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-sm text-gray-600">Đơn thành công</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">0</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-sm text-gray-600">Hoa hồng</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(user?.totalEarned || 0)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
