import React from 'react';
import { StyleSheet, View, ActivityIndicator, Platform, useWindowDimensions } from 'react-native';

// Conditional import for WebView (only for native)
let WebView: any = null;
if (Platform.OS !== 'web') {
  WebView = require('react-native-webview').WebView;
}

// Desktop User Agent để web hiển thị như trên máy tính
const DESKTOP_USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

interface ResponsiveWebViewProps {
  url: string;
  color?: string;
  title?: string;
}

export default function ResponsiveWebView({ url, color = '#0ea5e9', title = 'Web' }: ResponsiveWebViewProps) {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  // Web platform - use iframe
  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <iframe
          src={url}
          style={{ flex: 1, border: 'none', width: '100%', height: '100%' }}
          title={title}
        />
      </View>
    );
  }

  // Native platforms - use WebView
  // Khi xoay ngang: dùng desktop userAgent để hiển thị như web desktop
  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: url }}
        style={styles.webview}
        startInLoadingState={true}
        renderLoading={() => (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color={color} />
          </View>
        )}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        allowsBackForwardNavigationGestures={true}
        // Khi landscape: dùng desktop userAgent
        userAgent={isLandscape ? DESKTOP_USER_AGENT : undefined}
        // Cho phép zoom
        scalesPageToFit={true}
        // Inject JS để đảm bảo viewport phù hợp - 1920px Full HD
        injectedJavaScript={isLandscape ? `
          // Set viewport cho desktop view - Full HD 1920px
          var viewport = document.querySelector('meta[name="viewport"]');
          if (viewport) {
            viewport.setAttribute('content', 'width=1920, initial-scale=0.5, minimum-scale=0.25, maximum-scale=3');
          } else {
            var meta = document.createElement('meta');
            meta.name = 'viewport';
            meta.content = 'width=1920, initial-scale=0.5, minimum-scale=0.25, maximum-scale=3';
            document.head.appendChild(meta);
          }
          // Đảm bảo body không bị giới hạn width
          document.body.style.minWidth = '1920px';
          true;
        ` : undefined}
        // Cài đặt cho phép content scale
        contentMode={isLandscape ? 'desktop' : 'mobile'}
        // Android specific
        setBuiltInZoomControls={isLandscape}
        setDisplayZoomControls={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  webview: {
    flex: 1,
  },
  loading: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});
