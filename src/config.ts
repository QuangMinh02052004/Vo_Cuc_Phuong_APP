// Cấu hình URL cho các trang web
// Thay đổi IP_ADDRESS thành địa chỉ IP của máy tính bạn
// Để tìm IP: mở Terminal và chạy lệnh "ifconfig" hoặc "ipconfig getifaddr en0"

export const IP_ADDRESS = '10.150.150.1'; // Địa chỉ IP hiện tại

export const URLS = {
  // Trang đặt vé xe (Next.js - port 3000)
  DAT_VE: `http://${IP_ADDRESS}:3000`,

  // Trang quản lý hàng hóa (HTML/Express - port 3002)
  NHAP_HANG: `http://${IP_ADDRESS}:5001`,

  // Trang quản lý xe khách (port 3001)
  QUAN_LY_XE: `http://${IP_ADDRESS}:3001`,
};

export default URLS;
