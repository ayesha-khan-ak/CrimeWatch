import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';

import HomeScreen from '../screens/HomeScreen';
import ReportsScreen from '../screens/ReportsScreen';
import IncidentDetailScreen from '../screens/IncidentDetailScreen';
import AddReportScreen from '../screens/AddReportScreen';
import AlertsScreen from '../screens/AlertsScreen';
import StatsScreen from '../screens/StatsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ProfileScreen from '../screens/ProfileScreen';

import { COLORS, SPACING, RADIUS } from '../constants/theme';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

const headerOptions = {
  headerStyle: {
    backgroundColor: COLORS.headerBackground,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    elevation: 0,
    shadowOpacity: 0,
  },
  headerTintColor: COLORS.text,
  headerTitleStyle: {
    fontWeight: '700',
    fontSize: 16,
    color: COLORS.text,
  },
};

function HomeStack({ navigation }) {
  return (
    <Stack.Navigator screenOptions={headerOptions}>
      <Stack.Screen
        name="HomeFeed"
        component={HomeScreen}
        options={{
          title: '🚨 Live Feed',
          headerRight: () => (
            <TouchableOpacity
              style={styles.headerBtn}
              onPress={() => navigation.navigate('AddReport')}
            >
              <Text style={styles.headerBtnText}>+ Report</Text>
            </TouchableOpacity>
          ),
        }}
      />
      <Stack.Screen
        name="IncidentDetail"
        component={IncidentDetailScreen}
        options={({ route }) => ({
          title: route.params?.incident?.type || 'Incident Detail',
          headerBackTitle: route.params?.fromScreen || 'Back',
        })}
      />
    </Stack.Navigator>
  );
}

function ReportsStack({ navigation }) {
  return (
    <Stack.Navigator screenOptions={headerOptions}>
      <Stack.Screen
        name="ReportsList"
        component={ReportsScreen}
        options={{
          title: '📋 Reports',
          headerRight: () => (
            <TouchableOpacity
              style={styles.headerBtn}
              onPress={() => navigation.navigate('AddReport')}
            >
              <Text style={styles.headerBtnText}>+ Report</Text>
            </TouchableOpacity>
          ),
        }}
      />
      <Stack.Screen
        name="IncidentDetail"
        component={IncidentDetailScreen}
        options={({ route }) => ({
          title: route.params?.incident?.type || 'Incident Detail',
          headerBackTitle: route.params?.fromScreen || 'Back',
        })}
      />
    </Stack.Navigator>
  );
}

function TabIcon({ icon, focused }) {
  return (
    <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.5 }}>{icon}</Text>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.tabBackground,
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarActiveTintColor: COLORS.tabActive,
        tabBarInactiveTintColor: COLORS.tabInactive,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="LiveFeed"
        component={HomeStack}
        options={{
          tabBarLabel: 'Live Feed',
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="🚨" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Reports"
        component={ReportsStack}
        options={{
          tabBarLabel: 'Reports',
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="📋" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Alerts"
        component={AlertsScreen}
        options={{
          tabBarLabel: 'Alerts',
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="🔔" focused={focused} />
          ),
          ...headerOptions,
          headerShown: true,
          title: '🔔 Alerts',
        }}
      />
      <Tab.Screen
        name="Stats"
        component={StatsScreen}
        options={{
          tabBarLabel: 'Stats',
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="📊" focused={focused} />
          ),
          ...headerOptions,
          headerShown: true,
          title: '📊 Statistics',
        }}
      />
    </Tab.Navigator>
  );
}

function CustomDrawerContent(props) {
  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={styles.drawerContent}
    >
      <View style={styles.drawerHeader}>
        <View style={styles.drawerLogo}>
          <Text style={styles.drawerLogoText}>🚔</Text>
        </View>
        <Text style={styles.drawerTitle}>CrimeWatch</Text>
        <Text style={styles.drawerSubtitle}>Community Safety Network</Text>
      </View>
      <View style={styles.drawerDivider} />
      <DrawerItemList {...props} />
      <View style={styles.drawerFooter}>
        <Text style={styles.drawerFooterText}>v1.0.0 · Stay Safe</Text>
      </View>
    </DrawerContentScrollView>
  );
}

export default function AppNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        ...headerOptions,
        drawerStyle: {
          backgroundColor: COLORS.drawerBackground,
          width: 280,
        },
        drawerActiveTintColor: COLORS.primary,
        drawerInactiveTintColor: COLORS.textMuted,
        drawerActiveBackgroundColor: 'rgba(79, 142, 247, 0.12)',
        drawerItemStyle: {
          borderRadius: RADIUS.md,
          marginHorizontal: SPACING.xs,
        },
        drawerLabelStyle: {
          fontSize: 15,
          fontWeight: '600',
        },
      }}
    >
      <Drawer.Screen
        name="MainApp"
        component={MainTabs}
        options={{
          title: 'Live Map',
          drawerLabel: '🗺️  Dashboard',
          headerShown: false,
        }}
      />
      <Drawer.Screen
        name="AddReport"
        component={AddReportScreen}
        options={{
          title: 'File a Report',
          drawerLabel: '📝  Add Report',
        }}
      />
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: 'Settings',
          drawerLabel: '⚙️  Settings',
        }}
      />
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'My Profile',
          drawerLabel: '👤  Profile',
        }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  headerBtn: {
    marginRight: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: RADIUS.round,
    backgroundColor: COLORS.primary,
  },
  headerBtnText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },
  drawerContent: {
    flex: 1,
    paddingTop: 0,
  },
  drawerHeader: {
    padding: SPACING.lg,
    paddingTop: SPACING.xl,
    alignItems: 'center',
    gap: SPACING.xs,
  },
  drawerLogo: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.surfaceAlt,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  drawerLogoText: {
    fontSize: 28,
  },
  drawerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
  },
  drawerSubtitle: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  drawerDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
  },
  drawerFooter: {
    padding: SPACING.lg,
    marginTop: 'auto',
    alignItems: 'center',
  },
  drawerFooterText: {
    fontSize: 12,
    color: COLORS.textDim,
  },
});
