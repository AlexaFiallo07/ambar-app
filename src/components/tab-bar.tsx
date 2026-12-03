import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { Icon, type IconName } from '@/components/icons';
import { C, F, TAB_BAR_HEIGHT } from '@/theme';

const META: Record<string, { label: string; icon: IconName }> = {
  index: { label: 'Museo', icon: 'museum' },
  galeria: { label: 'Galería', icon: 'gallery' },
  yacimiento: { label: 'Jugar', icon: 'game' },
  perfil: { label: 'Perfil', icon: 'profile' },
};

export default function AmbarTabBar({
  state,
  navigateToTab,
  insets,
}: BottomTabBarProps) {
  return (
    <View
      style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, 8) }]}
    >
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const meta = META[route.name] ?? {
            label: route.name,
            icon: 'museum' as IconName,
          };
          const focused = state.index === index;
          return (
            <TabButton
              key={route.key}
              label={meta.label}
              icon={meta.icon}
              focused={focused}
              onPress={() => {
                if (!focused) navigateToTab(route.key);
              }}
            />
          );
        })}
      </View>
    </View>
  );
}

function TabButton({
  label,
  icon,
  focused,
  onPress,
}: {
  label: string;
  icon: IconName;
  focused: boolean;
  onPress: () => void;
}) {
  const active = useSharedValue(focused ? 1 : 0);

  useEffect(() => {
    active.value = withTiming(focused ? 1 : 0, { duration: 180 });
  }, [active, focused]);

  const line = useAnimatedStyle(() => ({
    opacity: active.value,
    transform: [{ scaleX: 0.5 + active.value * 0.5 }],
  }));

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: focused }}
      accessibilityLabel={label}
      onPress={onPress}
      style={styles.tab}
    >
      <Animated.View pointerEvents="none" style={[styles.indicator, line]} />
      <Icon
        name={icon}
        size={19}
        color={focused ? C.amber : C.boneDim}
        strokeWidth={focused ? 1.7 : 1.4}
      />
      <Text style={[styles.label, focused && styles.labelActive]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: 'rgba(10, 7, 16, 0.96)',
    borderTopWidth: 1,
    borderTopColor: C.line,
  },
  bar: {
    height: TAB_BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'stretch',
    paddingHorizontal: 4,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  indicator: {
    position: 'absolute',
    top: 0,
    width: 26,
    height: 1.5,
    backgroundColor: C.amber,
  },
  label: {
    fontFamily: F.mono,
    fontSize: 8,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: C.boneDim,
  },
  labelActive: {
    color: C.amber,
  },
});
