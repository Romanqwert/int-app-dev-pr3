import { Tabs } from 'expo-router';
import { View, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, FONT_SIZES, SPACING } from '@/constants/theme';

/**
 * Custom Tab Bar Icon component
 */
function TabIcon({ name, focused }) {
  return (
    <View style={styles.tabIconContainer}>
      <Ionicons 
        name={name} 
        size={24} 
        color={focused ? COLORS.primaryLight : COLORS.tabInactive}
        style={focused && styles.tabEmojiActive}
      />
    </View>
  );
}

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: [
          styles.tabBar,
          {
            height: (Platform.OS === 'ios' ? 65 : 60) + insets.bottom,
            paddingBottom: (Platform.OS === 'ios' ? 20 : 8) + insets.bottom,
          }
        ],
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
            <TabIcon name={focused ? 'home' : 'home-outline'} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="sumadora"
        options={{
          title: 'Sumadora',
          tabBarIcon: ({ focused }) => (
            <TabIcon name={focused ? 'calculator' : 'calculator-outline'} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="traductor"
        options={{
          title: 'Traductor',
          tabBarIcon: ({ focused }) => (
            <TabIcon name={focused ? 'language' : 'language-outline'} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="multiplicar"
        options={{
          title: 'Multiplicar',
          tabBarIcon: ({ focused }) => (
            <TabIcon name={focused ? 'close-circle' : 'close-circle-outline'} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ focused }) => (
            <TabIcon name={focused ? 'person' : 'person-outline'} focused={focused} />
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
    paddingTop: 8,
    elevation: 0, // Remove shadow on Android for a flatter look matching the dark theme
    shadowOpacity: 0,
  },
  tabLabel: {
    fontSize: 10, // Slightly smaller to fit 5 tabs comfortably
    fontWeight: '600',
    marginTop: 4,
  },
  tabItem: {
    paddingTop: 4,
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabEmojiActive: {
    transform: [{ scale: 1.15 }],
  },
});
