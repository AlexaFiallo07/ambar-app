import { Tabs } from 'expo-router/js-tabs';

import AmbarTabBar from '@/components/tab-bar';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <AmbarTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        sceneStyle: { backgroundColor: '#0A0710' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Museo' }} />
      <Tabs.Screen name="galeria" options={{ title: 'Galería' }} />
      <Tabs.Screen name="yacimiento" options={{ title: 'Jugar' }} />
      <Tabs.Screen name="perfil" options={{ title: 'Perfil' }} />
    </Tabs>
  );
}
