import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CrimeCard from '../components/CrimeCard';
import { incidents } from '../data/crimeData';
import { COLORS, SEVERITY, SPACING, RADIUS } from '../constants/theme';

const SEVERITY_FILTERS = ['All', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];

export default function HomeScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeverity, setSelectedSeverity] = useState('All');
  const [showActiveOnly, setShowActiveOnly] = useState(false);

  const filteredIncidents = useMemo(() => {
    return incidents.filter((incident) => {
      const matchesSeverity =
        selectedSeverity === 'All' || incident.severity === selectedSeverity;
      const matchesSearch =
        searchQuery.trim() === '' ||
        incident.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        incident.zone.toLowerCase().includes(searchQuery.toLowerCase()) ||
        incident.address.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesActive = !showActiveOnly || incident.status === 'Active';
      return matchesSeverity && matchesSearch && matchesActive;
    });
  }, [searchQuery, selectedSeverity, showActiveOnly]);

  const criticalCount = useMemo(
    () => incidents.filter((i) => i.severity === 'CRITICAL').length,
    []
  );

  function handleCardPress(incident) {
    navigation.navigate('IncidentDetail', { incident, fromScreen: 'Home' });
  }

  function handleAddReport() {
    navigation.navigate('AddReport');
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {criticalCount > 0 && (
        <View style={styles.criticalBanner}>
          <Text style={styles.criticalIcon}>🚨</Text>
          <Text style={styles.criticalText}>
            {criticalCount} critical incident{criticalCount > 1 ? 's' : ''} active in your area
          </Text>
        </View>
      )}

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by type, zone, address..."
          placeholderTextColor={COLORS.textDim}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity
            style={styles.clearBtn}
            onPress={() => setSearchQuery('')}
          >
            <Text style={styles.clearText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.filtersRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {SEVERITY_FILTERS.map((filter) => {
            const isActive = selectedSeverity === filter;
            const config = filter !== 'All' ? SEVERITY[filter] : null;
            return (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterChip,
                  isActive && {
                    backgroundColor: config ? config.bgColor : COLORS.primary,
                    borderColor: config ? config.color : COLORS.primary,
                  },
                ]}
                onPress={() => setSelectedSeverity(filter)}
              >
                <Text
                  style={[
                    styles.filterText,
                    isActive && {
                      color: config ? config.color : COLORS.white,
                      fontWeight: '700',
                    },
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
          <TouchableOpacity
            style={[
              styles.filterChip,
              showActiveOnly && styles.filterChipActive,
            ]}
            onPress={() => setShowActiveOnly((prev) => !prev)}
          >
            <Text
              style={[
                styles.filterText,
                showActiveOnly && { color: COLORS.primary, fontWeight: '700' },
              ]}
            >
              Active Only
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <View style={styles.resultsRow}>
        <Text style={styles.resultsText}>
          {filteredIncidents.length} incident{filteredIncidents.length !== 1 ? 's' : ''}
        </Text>
        <TouchableOpacity
          style={styles.addReportBtn}
          onPress={handleAddReport}
        >
          <Text style={styles.addReportText}>+ Report</Text>
        </TouchableOpacity>
      </View>

      {filteredIncidents.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🔍</Text>
          <Text style={styles.emptyTitle}>No incidents found</Text>
          <Text style={styles.emptySubtitle}>
            Try adjusting your search or filters
          </Text>
          <TouchableOpacity
            style={styles.resetBtn}
            onPress={() => {
              setSearchQuery('');
              setSelectedSeverity('All');
              setShowActiveOnly(false);
            }}
          >
            <Text style={styles.resetText}>Reset Filters</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filteredIncidents}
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
  criticalBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(232, 69, 69, 0.15)',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.danger,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
  },
  criticalIcon: {
    fontSize: 16,
  },
  criticalText: {
    color: COLORS.danger,
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
  },
  searchInput: {
    flex: 1,
    height: 42,
    color: COLORS.text,
    fontSize: 14,
  },
  clearBtn: {
    padding: 4,
  },
  clearText: {
    color: COLORS.textMuted,
    fontSize: 14,
  },
  filtersRow: {
    paddingLeft: SPACING.md,
    marginBottom: SPACING.xs,
  },
  filterChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.round,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: SPACING.xs,
    backgroundColor: COLORS.surface,
  },
  filterChipActive: {
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(79, 142, 247, 0.12)',
  },
  filterText: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  resultsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.xs,
  },
  resultsText: {
    fontSize: 13,
    color: COLORS.textMuted,
  },
  addReportBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: RADIUS.round,
    backgroundColor: COLORS.primary,
  },
  addReportText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: SPACING.xl,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.xl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: SPACING.sm,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  emptySubtitle: {
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  resetBtn: {
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.round,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  resetText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
});
