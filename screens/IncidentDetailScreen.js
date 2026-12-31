import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SEVERITY, SPACING, RADIUS } from '../constants/theme';

function formatDateTime(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

const statusColors = {
  Active: COLORS.danger,
  Investigating: COLORS.warning,
  Resolved: COLORS.success,
};

export default function IncidentDetailScreen({ route, navigation }) {
  const { incident, fromScreen } = route.params;
  const [bookmarked, setBookmarked] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const severityConfig = SEVERITY[incident.severity] || SEVERITY.LOW;
  const statusColor = statusColors[incident.status] || COLORS.textMuted;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View
          style={[
            styles.severityHeader,
            { backgroundColor: severityConfig.bgColor, borderColor: severityConfig.color },
          ]}
        >
          <Text style={[styles.severityHeaderText, { color: severityConfig.color }]}>
            ⚠ {severityConfig.label} Severity Incident
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.topMeta}>
            <View
              style={[styles.statusBadge, { backgroundColor: `${statusColor}22` }]}
            >
              <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
              <Text style={[styles.statusText, { color: statusColor }]}>
                {incident.status}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.bookmarkBtn}
              onPress={() => setBookmarked((prev) => !prev)}
            >
              <Text style={styles.bookmarkIcon}>{bookmarked ? '🔖' : '🏷️'}</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.incidentType}>{incident.type}</Text>
          <Text style={styles.caseNumber}>{incident.caseNumber}</Text>

          <View style={styles.divider} />

          <View style={styles.infoGrid}>
            <InfoRow icon="📍" label="Zone" value={incident.zone} />
            <InfoRow icon="🏠" label="Address" value={incident.address} />
            <InfoRow icon="🕐" label="Reported" value={formatDateTime(incident.timestamp)} />
            <InfoRow icon="📢" label="Reported By" value={incident.reportedBy} />
            <InfoRow icon="🗂️" label="Category" value={incident.category} />
            {fromScreen ? (
              <InfoRow icon="↩" label="From" value={fromScreen} />
            ) : null}
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{incident.description}</Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Assigned Officers</Text>
          {incident.officers.length > 0 ? (
            incident.officers.map((officer, index) => (
              <View key={index} style={styles.officerRow}>
                <Text style={styles.officerIcon}>👮</Text>
                <Text style={styles.officerName}>{officer}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.noData}>No officers assigned yet</Text>
          )}

          <View style={styles.divider} />

          <TouchableOpacity
            style={styles.updatesHeader}
            onPress={() => setExpanded((prev) => !prev)}
          >
            <Text style={styles.sectionTitle}>
              Activity Log ({incident.updates.length})
            </Text>
            <Text style={styles.expandIcon}>{expanded ? '▲' : '▼'}</Text>
          </TouchableOpacity>

          {expanded && (
            <View style={styles.timeline}>
              {incident.updates.map((update, index) => (
                <View key={index} style={styles.timelineItem}>
                  <View style={styles.timelineDot} />
                  {index < incident.updates.length - 1 && (
                    <View style={styles.timelineLine} />
                  )}
                  <View style={styles.timelineContent}>
                    <Text style={styles.timelineTime}>{update.time}</Text>
                    <Text style={styles.timelineNote}>{update.note}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backBtnText}>← Back to {fromScreen || 'List'}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoIcon}>{icon}</Text>
      <View style={styles.infoText}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: SPACING.xxl,
    gap: SPACING.md,
  },
  severityHeader: {
    marginHorizontal: SPACING.md,
    marginTop: SPACING.md,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  severityHeaderText: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  card: {
    marginHorizontal: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  topMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.round,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '700',
  },
  bookmarkBtn: {
    padding: SPACING.xs,
  },
  bookmarkIcon: {
    fontSize: 20,
  },
  incidentType: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
  },
  caseNumber: {
    fontSize: 13,
    color: COLORS.textDim,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.xs,
  },
  infoGrid: {
    gap: SPACING.sm,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
  },
  infoIcon: {
    fontSize: 16,
    width: 24,
    textAlign: 'center',
    marginTop: 1,
  },
  infoText: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    color: COLORS.textDim,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontWeight: '600',
  },
  infoValue: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
    marginTop: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  description: {
    fontSize: 14,
    color: COLORS.textMuted,
    lineHeight: 21,
  },
  officerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingVertical: 4,
  },
  officerIcon: {
    fontSize: 16,
  },
  officerName: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
  },
  noData: {
    fontSize: 13,
    color: COLORS.textDim,
    fontStyle: 'italic',
  },
  updatesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  expandIcon: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  timeline: {
    gap: 0,
    paddingLeft: SPACING.xs,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 6,
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
    marginTop: 4,
    marginRight: SPACING.sm,
    flexShrink: 0,
  },
  timelineLine: {
    position: 'absolute',
    left: 4,
    top: 18,
    width: 2,
    height: 20,
    backgroundColor: COLORS.border,
  },
  timelineContent: {
    flex: 1,
  },
  timelineTime: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: '700',
  },
  timelineNote: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 1,
  },
  backBtn: {
    marginHorizontal: SPACING.md,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  backBtnText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 14,
  },
});
