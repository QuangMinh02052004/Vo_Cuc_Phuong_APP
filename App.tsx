import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, useWindowDimensions } from 'react-native';

import DatVeScreen from './src/screens/DatVeScreen';
import NhapHangScreen from './src/screens/NhapHangScreen';
import QuanLyXeScreen from './src/screens/QuanLyXeScreen';

const Tab = createBottomTabNavigator();

// Custom Tab Bar Icon Component
function TabIcon({ name, isLandscape }: { name: string; isLandscape?: boolean }) {
  const icons: { [key: string]: string } = {
    'DatVe': '🎫',
    'NhapHang': '📦',
    'QuanLyXe': '🚌',
  };
  return (
    <Text style={{ fontSize: isLandscape ? 18 : 24 }}>{icons[name] || '📱'}</Text>
  );
}

export default function App() {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  return (
    <NavigationContainer>
      <StatusBar style="auto" hidden={isLandscape} />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: () => (
            <TabIcon name={route.name} isLandscape={isLandscape} />
          ),
          tabBarActiveTintColor: '#0ea5e9',
          tabBarInactiveTintColor: 'gray',
          // Tab bar nhỏ gọn khi xoay ngang, bình thường khi dọc
          tabBarStyle: isLandscape ? {
            paddingBottom: 2,
            paddingTop: 2,
            height: 45,
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
          } : {
            paddingBottom: 5,
            paddingTop: 5,
            height: 60,
          },
          tabBarLabelStyle: {
            fontSize: isLandscape ? 10 : 12,
            fontWeight: '600',
          },
          // Ẩn header khi xoay ngang để có thêm không gian
          headerShown: !isLandscape,
          headerStyle: {
            backgroundColor: '#0ea5e9',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        })}
      >
        <Tab.Screen
          name="DatVe"
          component={DatVeScreen}
          options={{
            title: 'Đặt Vé',
            headerTitle: 'Đặt Vé Xe',
          }}
        />
        <Tab.Screen
          name="NhapHang"
          component={NhapHangScreen}
          options={{
            title: 'Nhập Hàng',
            headerTitle: 'Quản Lý Hàng Hóa',
            headerStyle: { backgroundColor: '#22c55e' },
          }}
        />
        <Tab.Screen
          name="QuanLyXe"
          component={QuanLyXeScreen}
          options={{
            title: 'Quản Lý Xe',
            headerTitle: 'Quản Lý Xe Khách',
            headerStyle: { backgroundColor: '#f59e0b' },
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
