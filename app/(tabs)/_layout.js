import { Tabs } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONT_SIZES, SPACING } from '@/constants/theme';

/**
 * Custom Tab Bar Icon component using emoji/text instead of external icon library
 */
function TabIcon({ emoji, label, focused }) {
  return (
    <View style={styles.tabIconContainer}>
      <Text style={[styles.tabEmoji, focused && styles.tabEmojiActive]}>
        {emoji}
      </Text>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: COLORS.primaryLight,
        tabBarInactiveTintColor: COLORS.tabInactive,
        tabBarLabelStyle: styles.tabLabel,
        tabBarItemStyle: styles.tabItem,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🏠" label="Inicio" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="sumadora"
        options={{
          title: 'Sumadora',
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="➕" label="Sumadora" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="traductor"
        options={{
          title: 'Traductor',
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🔤" label="Traductor" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="multiplicar"
        options={{
          title: 'Multiplicar',
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="✖️" label="Multiplicar" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.tabBarBackground,
    borderTopColor: COLORS.tabBarBorder,
    borderTopWidth: 1,
    height: 65,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tabLabel: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    marginTop: 2,
  },
  tabItem: {
    paddingTop: 4,
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabEmoji: {
    fontSize: 22,
    opacity: 0.6,
  },
  tabEmojiActive: {
    opacity: 1,
    transform: [{ scale: 1.1 }],
  },
});
