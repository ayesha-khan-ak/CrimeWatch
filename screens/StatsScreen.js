import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import StatBar from '../components/StatBar';
import { weeklyStats, crimeTypeStats, zoneStats } from '../data/crimeData';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

const TABS = ['Overview', 'By Type', 'By Zone'];

const STAT_COLORS = [
  COLORS.primary,
  COLORS.accentGreen,
  COLORS.accentYellow,
  COLORS.accentOrange,
  COLORS.danger,
  COLORS.info,
  COLORS.textMuted,
];

export default function StatsScreen() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [selectedDay, setSelectedDay] = useState(null);

  const maxWeeklyCount = Math.max(...weeklyStats.map((d) => d.count));
  const totalIncidents = crimeTypeStats.reduce((s, t) => s + t.count, 0);
  const totalZone = zoneStats.reduce((s, z) => s + z.count, 0);
  const activeCount = 2;
  const resolvedCount = 1;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.tabBar}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[styles.tabText, activeTab === tab && styles.tabTextActive]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {activeTab === 'Overview' && (
          <>
            <View style={styles.summaryGrid}>
              <SummaryCard
                label="Total This Week"
                value={weeklyStats.reduce((s, d) => s + d.count, 0)}
                color={COLORS.primary}
                icon="📊"
              />
              <SummaryCard
                label="Active Now"
                value={activeCount}
                color={COLORS.danger}
                icon="🚨"
              />
              <SummaryCard
                label="Resolved"
                value={resolvedCount}
                color={COLORS.accentGreen}
                icon="✅"
              />
              <SummaryCard
                label="High+ Severity"
                value={3}
                color={COLORS.accentOrange}
                icon="⚠️"
              />
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Daily Incident Volume</Text>
              <Text style={styles.sectionSubtitle}>This week</Text>
              <View style={styles.barChart}>
                {weeklyStats.map((day) => {
                  const heightPct = maxWeeklyCount > 0 ? (day.count / maxWeeklyCount) : 0;
                  const isSelected = selectedDay === day.day;
                  return (
                    <TouchableOpacity
                      key={day.day}
                      style={styles.barColumn}
                      onPress={() =>
                        setSelectedDay((prev) =>
                          prev === day.day ? null : day.day
                        )
                      }
                    >
                      <Text style={styles.barValue}>
                        {isSelected ? day.count : ''}
                      </Text>
                      <View style={styles.barTrack}>
                        <View
                          style={[
                            styles.barFill,
                            {
                              height: `${Math.round(heightPct * 100)}%`,
                              backgroundColor: isSelected
                                ? COLORS.primary
                                : COLORS.primaryDark,
                            },
                          ]}
                        />
                      </View>
                      <Text
                        style={[
                          styles.barDay,
                          isSelected && { color: COLORS.primary },
                        ]}
                      >
                        {day.day}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </>
        )}

        {activeTab === 'By Type' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Incidents by Type</Text>
            <Text style={styles.sectionSubtitle}>{totalIncidents} total reported</Text>
            <View style={styles.statList}>
              {crimeTypeStats.map((item, index) => (
                <StatBar
                  key={item.type}
                  label={item.type}
                  value={item.count}
                  maxValue={totalIncidents}
                  percentage={item.percentage}
                  color={STAT_COLORS[index % STAT_COLORS.length]}
                  showCount
                />
              ))}
            </View>
          </View>
        )}

        {activeTab === 'By Zone' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Incidents by Zone</Text>
            <Text style={styles.sectionSubtitle}>{totalZone} total across all zones</Text>
            <View style={styles.statList}>
              {zoneStats.map((item, index) => (
                <StatBar
                  key={item.zone}
                  label={item.zone}
                  value={item.count}
                  maxValue={totalZone}
                  color={STAT_COLORS[index % STAT_COLORS.length]}
                  showCount
                  trend={item.trend}
                />
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function SummaryCard({ label, value, color, icon }) {
  return (
    <View style={[styles.summaryCard, { borderTopColor: color }]}>
      <Text style={styles.summaryIcon}>{icon}</Text>
      <Text style={[styles.summaryValue, { color }]}>{value}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  tab: {
    flex: 1,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    fontSize: 13,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  tabTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  content: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
    gap: SPACING.lg,
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  summaryCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderTopWidth: 3,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    gap: 4,
  },
  summaryIcon: {
    fontSize: 24,
  },
  summaryValue: {
    fontSize: 28,
    fontWeight: '800',
  },
  summaryLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  section: {
    gap: SPACING.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: -SPACING.sm,
  },
  barChart: {
    flexDirection: 'row',
    height: 160,
    alignItems: 'flex-end',
    gap: SPACING.xs,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    height: '100%',
    justifyContent: 'flex-end',
  },
  barValue: {
    fontSize: 10,
    color: COLORS.primary,
    fontWeight: '700',
    height: 14,
  },
  barTrack: {
    width: '60%',
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: COLORS.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  barFill: {
    borderRadius: 3,
    width: '100%',
  },
  barDay: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  statList: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
});
