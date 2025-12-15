import React from 'react';
import { URLS } from '../config';
import ResponsiveWebView from '../components/ResponsiveWebView';

export default function NhapHangScreen() {
  return (
    <ResponsiveWebView
      url={URLS.NHAP_HANG}
      color="#22c55e"
      title="Nhập Hàng"
    />
  );
}
