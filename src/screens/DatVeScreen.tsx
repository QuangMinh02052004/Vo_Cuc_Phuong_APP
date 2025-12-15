import React from 'react';
import { URLS } from '../config';
import ResponsiveWebView from '../components/ResponsiveWebView';

export default function DatVeScreen() {
  return (
    <ResponsiveWebView
      url={URLS.DAT_VE}
      color="#0ea5e9"
      title="Đặt Vé"
    />
  );
}
