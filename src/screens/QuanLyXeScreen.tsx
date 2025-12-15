import React from 'react';
import { URLS } from '../config';
import ResponsiveWebView from '../components/ResponsiveWebView';

export default function QuanLyXeScreen() {
  return (
    <ResponsiveWebView
      url={URLS.QUAN_LY_XE}
      color="#f59e0b"
      title="Quản Lý Xe"
    />
  );
}
