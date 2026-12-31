import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CrimeCard from '../components/CrimeCard';
import { incidents } from '../data/crimeData';
import { COLORS, ZONES, SPACING, RADIUS } from '../constants/theme';

const STATUS_FILTERS = ['All', 'Active', 'Investigating', 'Resolved'];

export default function ReportsScreen({ navigation }) {
  const [selectedZone, setSelectedZone] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  const zones = useMemo(() => ['All', ...ZONES.filter((z) =>
    incidents.some((i) => i.zone === z)
  )], []);

  const filteredReports = useMemo(() => {
    let result = incidents.filter((incident) => {
      const matchesZone = selectedZone === 'All' || incident.zone === selectedZone;
      const matchesStatus = selectedStatus === 'All' || incident.status === selectedStatus;
      return matchesZone && matchesStatus;
    });

    if (sortBy === 'newest') {
      result = [...result].sort(
        (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
      );
    } else if (sortBy === 'severity') {
      const order = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
      result = [...result].sort(
        (a, b) => (order[b.severity] || 0) - (order[a.severity] || 0)
      );
    } else if (sortBy === 'zone') {
      result = [...result].sort((a, b) => a.zone.localeCompare(b.zone));
    }

    return result;
  }, [selectedZone, selectedStatus, sortBy]);

  function handleCardPress(incident) {
    navigation.navigate('IncidentDetail', { incident, fromScreen: 'Reports' });
  }

  function handleAddReport() {
    navigation.navigate('AddReport');
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>All Reports</Text>
        <TouchableOpacity style={styles.addBtn} onPress={handleAddReport}>
          <Text style={styles.addBtnText}>+ Report</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filtersSection}>
        <Text style={styles.filterLabel}>Zone</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
        >
          {zones.map((zone) => (
            <TouchableOpacity
              key={zone}
              style={[
                styles.chip,
                selectedZone === zone && styles.chipActive,
              ]}
              onPress={() => setSelectedZone(zone)}
            >
              <Text
                style={[
                  styles.chipText,
                  selectedZone === zone && styles.chipTextActive,
                ]}
              >
                {zone}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.filterLabel}>Status</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
        >
          {STATUS_FILTERS.map((status) => (
            <TouchableOpacity
              key={status}
              style={[
                styles.chip,
                selectedStatus === status && styles.chipActive,
              ]}
              onPress={() => setSelectedStatus(status)}
            >
              <Text
                style={[
                  styles.chipText,
                  selectedStatus === status && styles.chipTextActive,
                ]}
              >
                {status}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.sortRow}>
          <Text style={styles.filterLabel}>Sort:</Text>
          {['newest', 'severity', 'zone'].map((s) => (
            <TouchableOpacity
              key={s}
              style={[styles.sortBtn, sortBy === s && styles.sortBtnActive]}
              onPress={() => setSortBy(s)}
            >
              <Text
                style={[styles.sortText, sortBy === s && styles.sortTextActive]}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <Text style={styles.countText}>
        {filteredReports.length} report{filteredReports.length !== 1 ? 's' : ''}
      </Text>

      {filteredReports.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📋</Text>
          <Text style={styles.emptyTitle}>No reports found</Text>
          <Text style={styles.emptySubtitle}>
            No reports match your current filters
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredReports}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CrimeCard incident={item} onPress={handleCardPress} />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
  },
  addBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: RADIUS.round,
    backgroundColor: COLORS.primary,
  },
  addBtnText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },
  filtersSection: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 6,
  },
  filterLabel: {
    fontSize: 12,
    color: COLORS.textDim,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 4,
  },
  filterScroll: {
    flexGrow: 0,
  },
  chip: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 5,
    borderRadius: RADIUS.round,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: SPACING.xs,
    backgroundColor: COLORS.surface,
  },
  chipActive: {
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(79, 142, 247, 0.15)',
  },
  chipText: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  chipTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    marginTop: 4,
  },
  sortBtn: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sortBtnActive: {
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(79, 142, 247, 0.1)',
  },
  sortText: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  sortTextActive: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  countText: {
    fontSize: 13,
    color: COLORS.textMuted,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  listContent: {
    paddingBottom: SPACING.xl,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  emptyIcon: {
    fontSize: 48,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  emptySubtitle: {
    fontSize: 14,
    color: COLORS.textMuted,
  },
});
