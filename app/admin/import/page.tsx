'use client';

import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { importShopeeCSV, ImportStats } from '@/services/adminApi';
import { toast } from 'react-hot-toast';

export default function ImportPage() {
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState<ImportStats | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) {
      toast.error('Vui lòng chọn file CSV');
      return;
    }

    const file = acceptedFiles[0];
    if (!file.name.endsWith('.csv')) {
      toast.error('Chỉ chấp nhận file CSV');
      return;
    }

    try {
      setUploading(true);
      setResult(null);
      const stats = await importShopeeCSV(file);
      setResult(stats);
      
      if (stats.failed === 0) {
        toast.success(`Import thành công ${stats.matched + stats.created} đơn hàng!`);
      } else {
        toast.error(`Import hoàn tất: ${stats.matched + stats.created} thành công, ${stats.failed} lỗi`, {
          duration: 5000,
        });
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Import CSV thất bại');
      console.error('Import error:', error);
    } finally {
      setUploading(false);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
    },
    maxFiles: 1,
    disabled: uploading,
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-base-content">📤 Import Shopee CSV</h1>
        <p className="text-base-content/70 mt-1">
          Upload file CSV từ Shopee Affiliate để tự động cập nhật đơn hàng
        </p>
      </div>

      {/* Instructions */}
      <div className="alert alert-info">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          className="stroke-current shrink-0 w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          ></path>
        </svg>
        <div>
          <h3 className="font-bold">Hướng dẫn:</h3>
          <div className="text-sm mt-1">
            <ol className="list-decimal list-inside space-y-1">
              <li>Truy cập Shopee Affiliate Partner → Báo cáo → Báo cáo đơn hàng</li>
              <li>Chọn khoảng thời gian và xuất file CSV</li>
              <li>Upload file CSV vào đây để tự động cập nhật đơn hàng</li>
              <li>
                Hệ thống sẽ tự động khớp đơn hàng theo Sub_id1, Shop ID và Item ID
              </li>
            </ol>
          </div>
        </div>
      </div>

      {/* Upload Zone */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <div
            {...getRootProps()}
            className={`
              border-4 border-dashed rounded-lg p-12 text-center cursor-pointer
              transition-all duration-200
              ${
                isDragActive
                  ? 'border-primary bg-primary/10'
                  : 'border-base-300 hover:border-primary/50 hover:bg-base-200'
              }
              ${uploading ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            <input {...getInputProps()} />
            <div className="space-y-4">
              <div className="text-6xl">
                {uploading ? '⏳' : isDragActive ? '📥' : '📄'}
              </div>
              {uploading ? (
                <>
                  <p className="text-xl font-semibold text-base-content">
                    Đang xử lý file...
                  </p>
                  <span className="loading loading-spinner loading-lg text-primary"></span>
                </>
              ) : isDragActive ? (
                <p className="text-xl font-semibold text-primary">
                  Thả file vào đây để upload
                </p>
              ) : (
                <>
                  <p className="text-xl font-semibold text-base-content">
                    Kéo thả file CSV vào đây
                  </p>
                  <p className="text-base-content/70">hoặc click để chọn file</p>
                  <button className="btn btn-primary btn-lg mt-4">
                    <span>📂</span> Chọn file CSV
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Import Result */}
      {result && (
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-base-content">📊 Kết quả Import</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
              <div className="stats shadow border border-base-300">
                <div className="stat">
                  <div className="stat-figure text-primary text-2xl">📋</div>
                  <div className="stat-title">Tổng số dòng</div>
                  <div className="stat-value text-primary">{result.totalRows}</div>
                </div>
              </div>

              <div className="stats shadow border border-success">
                <div className="stat">
                  <div className="stat-figure text-success text-2xl">✅</div>
                  <div className="stat-title">Đã khớp</div>
                  <div className="stat-value text-success">{result.matched}</div>
                  <div className="stat-desc">Cập nhật đơn cũ</div>
                </div>
              </div>

              <div className="stats shadow border border-info">
                <div className="stat">
                  <div className="stat-figure text-info text-2xl">🆕</div>
                  <div className="stat-title">Tạo mới</div>
                  <div className="stat-value text-info">{result.created}</div>
                  <div className="stat-desc">Đơn chưa track</div>
                </div>
              </div>

              <div className="stats shadow border border-error">
                <div className="stat">
                  <div className="stat-figure text-error text-2xl">❌</div>
                  <div className="stat-title">Lỗi</div>
                  <div className="stat-value text-error">{result.failed}</div>
                  <div className="stat-desc">Không xử lý được</div>
                </div>
              </div>
            </div>

            {/* Failed Rows */}
            {result.failedRows.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold text-base-content mb-2">
                  ❌ Các dòng bị lỗi ({result.failedRows.length})
                </h3>
                <div className="overflow-x-auto">
                  <table className="table table-zebra table-sm">
                    <thead>
                      <tr>
                        <th>Dòng</th>
                        <th>Lỗi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.failedRows.map((item, index) => (
                        <tr key={index}>
                          <td>{item.row}</td>
                          <td className="text-error">{item.error}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Success Summary */}
            {result.failed === 0 && (
              <div className="alert alert-success mt-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="stroke-current shrink-0 h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>
                  <strong>Hoàn tất!</strong> Import thành công {result.matched + result.created}{' '}
                  đơn hàng từ {result.totalRows} dòng.
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CSV Format Guide */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-base-content">📝 Định dạng CSV yêu cầu</h2>
          <div className="overflow-x-auto mt-2">
            <table className="table table-sm">
              <thead>
                <tr>
                  <th>Cột</th>
                  <th>Tên gốc Shopee</th>
                  <th>Mô tả</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>ID đơn hàng</td>
                  <td>Mã đơn hàng Shopee</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>Hoa hồng ròng</td>
                  <td>Số tiền hoa hồng (VND)</td>
                </tr>
                <tr>
                  <td>6</td>
                  <td>Sub_id1</td>
                  <td>User ID để khớp đơn hàng</td>
                </tr>
                <tr>
                  <td>8</td>
                  <td>Shop id</td>
                  <td>ID cửa hàng</td>
                </tr>
                <tr>
                  <td>9</td>
                  <td>Item id</td>
                  <td>ID sản phẩm</td>
                </tr>
                <tr>
                  <td>11</td>
                  <td>Trạng thái đơn hàng</td>
                  <td>
                    Complete (Đã giao), Confirmed (Xác nhận), Cancelled (Hủy)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
