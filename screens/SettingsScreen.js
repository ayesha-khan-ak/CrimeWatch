import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, ZONES, SPACING, RADIUS } from '../constants/theme';

export default function SettingsScreen() {
  const [settings, setSettings] = useState({
    pushNotifications: true,
    criticalAlerts: true,
    soundEnabled: false,
    vibrationEnabled: true,
    darkMode: true,
    locationServices: false,
    autoRefresh: true,
    showCaseClosed: false,
  });

  const [selectedZones, setSelectedZones] = useState(['Downtown', 'Northside']);
  const [radius, setRadius] = useState('2 miles');

  function updateSetting(key, value) {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }

  function toggleZone(zone) {
    setSelectedZones((prev) =>
      prev.includes(zone) ? prev.filter((z) => z !== zone) : [...prev, zone]
    );
  }

  function handleClearData() {
    Alert.alert(
      'Clear All Data',
      'This will reset all settings and saved data. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            setSettings({
              pushNotifications: false,
              criticalAlerts: false,
              soundEnabled: false,
              vibrationEnabled: false,
              darkMode: true,
              locationServices: false,
              autoRefresh: false,
              showCaseClosed: false,
            });
            setSelectedZones([]);
            Alert.alert('Done', 'All data has been cleared.');
          },
        },
      ]
    );
  }

  const RADIUS_OPTIONS = ['0.5 miles', '1 mile', '2 miles', '5 miles', '10 miles'];

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.pageTitle}>Settings</Text>

        <SettingsSection title="Notifications">
          <SettingRow
            label="Push Notifications"
            subtitle="Receive alerts on your device"
            value={settings.pushNotifications}
            onToggle={(v) => updateSetting('pushNotifications', v)}
          />
          <SettingRow
            label="Critical Alerts"
            subtitle="Always notify for critical incidents"
            value={settings.criticalAlerts}
            onToggle={(v) => updateSetting('criticalAlerts', v)}
          />
          <SettingRow
            label="Sound"
            subtitle="Play sound with alerts"
            value={settings.soundEnabled}
            onToggle={(v) => updateSetting('soundEnabled', v)}
          />
          <SettingRow
            label="Vibration"
            subtitle="Vibrate on new alert"
            value={settings.vibrationEnabled}
            onToggle={(v) => updateSetting('vibrationEnabled', v)}
            last
          />
        </SettingsSection>

        <SettingsSection title="Display">
          <SettingRow
            label="Dark Mode"
            subtitle="Use dark color scheme"
            value={settings.darkMode}
            onToggle={(v) => updateSetting('darkMode', v)}
          />
          <SettingRow
            label="Auto Refresh"
            subtitle="Automatically update incident feed"
            value={settings.autoRefresh}
            onToggle={(v) => updateSetting('autoRefresh', v)}
          />
          <SettingRow
            label="Show Resolved Cases"
            subtitle="Include closed cases in feed"
            value={settings.showCaseClosed}
            onToggle={(v) => updateSetting('showCaseClosed', v)}
            last
          />
        </SettingsSection>

        <SettingsSection title="Location & Coverage">
          <SettingRow
            label="Location Services"
            subtitle="Use GPS for nearby incidents"
            value={settings.locationServices}
            onToggle={(v) => updateSetting('locationServices', v)}
            last
          />

          <View style={styles.subSection}>
            <Text style={styles.subSectionLabel}>Alert Radius</Text>
            <View style={styles.radiusRow}>
              {RADIUS_OPTIONS.map((r) => (
                <TouchableOpacity
                  key={r}
                  style={[styles.radiusChip, radius === r && styles.radiusChipActive]}
                  onPress={() => setRadius(r)}
                >
                  <Text
                    style={[
                      styles.radiusText,
                      radius === r && styles.radiusTextActive,
                    ]}
                  >
                    {r}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.subSection}>
            <Text style={styles.subSectionLabel}>Watched Zones ({selectedZones.length})</Text>
            <View style={styles.zoneGrid}>
              {ZONES.map((zone) => {
                const isSelected = selectedZones.includes(zone);
                return (
                  <TouchableOpacity
                    key={zone}
                    style={[styles.zoneChip, isSelected && styles.zoneChipActive]}
                    onPress={() => toggleZone(zone)}
                  >
                    <Text
                      style={[
                        styles.zoneChipText,
                        isSelected && styles.zoneChipTextActive,
                      ]}
                    >
                      {zone}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </SettingsSection>

        <SettingsSection title="Data & Privacy">
          <TouchableOpacity style={styles.dangerRow} onPress={handleClearData}>
            <View>
              <Text style={styles.dangerLabel}>Clear All Data</Text>
              <Text style={styles.dangerSubtitle}>Reset all settings and saved data</Text>
            </View>
            <Text style={styles.dangerArrow}>›</Text>
          </TouchableOpacity>
        </SettingsSection>

        <Text style={styles.versionText}>CrimeWatch v1.0.0 · SDK 51</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function SettingsSection({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionCard}>{children}</View>
    </View>
  );
}

function SettingRow({ label, subtitle, value, onToggle, last }) {
  return (
    <View style={[styles.settingRow, !last && styles.settingRowBorder]}>
      <View style={styles.settingLabels}>
        <Text style={styles.settingLabel}>{label}</Text>
        {subtitle ? <Text style={styles.settingSubtitle}>{subtitle}</Text> : null}
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: COLORS.border, true: COLORS.primaryDark }}
        thumbColor={value ? COLORS.primary : COLORS.textDim}
        ios_backgroundColor={COLORS.border}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
    gap: SPACING.md,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  section: {
    gap: SPACING.xs,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textDim,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    paddingHorizontal: SPACING.xs,
  },
  sectionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
  },
  settingRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  settingLabels: {
    flex: 1,
    marginRight: SPACING.md,
  },
  settingLabel: {
    fontSize: 15,
    color: COLORS.text,
    fontWeight: '500',
  },
  settingSubtitle: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  subSection: {
    padding: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: SPACING.sm,
  },
  subSectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  radiusRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
  },
  radiusChip: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
    borderRadius: RADIUS.round,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surfaceAlt,
  },
  radiusChipActive: {
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(79, 142, 247, 0.15)',
  },
  radiusText: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  radiusTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  zoneGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
  },
  zoneChip: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
    borderRadius: RADIUS.round,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surfaceAlt,
  },
  zoneChipActive: {
    borderColor: COLORS.accentGreen,
    backgroundColor: 'rgba(79, 194, 135, 0.15)',
  },
  zoneChipText: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  zoneChipTextActive: {
    color: COLORS.accentGreen,
    fontWeight: '700',
  },
  dangerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
  },
  dangerLabel: {
    fontSize: 15,
    color: COLORS.danger,
    fontWeight: '600',
  },
  dangerSubtitle: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  dangerArrow: {
    fontSize: 20,
    color: COLORS.danger,
  },
  versionText: {
    textAlign: 'center',
    fontSize: 12,
    color: COLORS.textDim,
    marginTop: SPACING.sm,
  },
});
