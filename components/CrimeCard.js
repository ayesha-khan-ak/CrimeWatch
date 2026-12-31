import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SEVERITY, RADIUS, SPACING } from '../constants/theme';

function formatTimeAgo(timestamp) {
  const now = new Date();
  const then = new Date(timestamp);
  const diffMs = now - then;
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  return `${diffDay}d ago`;
}

const statusColors = {
  Active: COLORS.danger,
  Investigating: COLORS.warning,
  Resolved: COLORS.success,
};

export default function CrimeCard({ incident, onPress, compact }) {
  const severityConfig = SEVERITY[incident.severity] || SEVERITY.LOW;
  const statusColor = statusColors[incident.status] || COLORS.textMuted;
  const timeAgo = formatTimeAgo(incident.timestamp);

  if (compact) {
    return (
      <TouchableOpacity
        style={[styles.card, styles.compactCard]}
        onPress={() => onPress && onPress(incident)}
        activeOpacity={0.75}
      >
        <View
          style={[styles.severityBar, { backgroundColor: severityConfig.color }]}
        />
        <View style={styles.compactContent}>
          <Text style={styles.compactType} numberOfLines={1}>
            {incident.type}
          </Text>
          <Text style={styles.compactZone}>{incident.zone}</Text>
        </View>
        <Text style={styles.compactTime}>{timeAgo}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress && onPress(incident)}
      activeOpacity={0.75}
    >
      <View
        style={[styles.severityBar, { backgroundColor: severityConfig.color }]}
      />
      <View style={styles.content}>
        <View style={styles.topRow}>
          <View
            style={[
              styles.severityBadge,
              { backgroundColor: severityConfig.bgColor },
            ]}
          >
            <Text
              style={[styles.severityLabel, { color: severityConfig.color }]}
            >
              {severityConfig.label}
            </Text>
          </View>
          <Text style={styles.caseNumber}>{incident.caseNumber}</Text>
        </View>

        <Text style={styles.type}>{incident.type}</Text>

        <View style={styles.metaRow}>
          <Text style={styles.metaIcon}>📍</Text>
          <Text style={styles.metaText}>
            {incident.zone} · {incident.address}
          </Text>
        </View>

        <Text style={styles.description} numberOfLines={2}>
          {incident.description}
        </Text>

        <View style={styles.bottomRow}>
          <View style={styles.statusRow}>
            <View
              style={[styles.statusDot, { backgroundColor: statusColor }]}
            />
            <Text style={[styles.status, { color: statusColor }]}>
              {incident.status}
            </Text>
          </View>
          <Text style={styles.timeAgo}>{timeAgo}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.xs,
    flexDirection: 'row',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  compactCard: {
    alignItems: 'center',
    paddingRight: SPACING.sm,
  },
  severityBar: {
    width: 4,
    borderRadius: 0,
  },
  content: {
    flex: 1,
    padding: SPACING.md,
    gap: SPACING.xs,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  severityBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.round,
  },
  severityLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  caseNumber: {
    fontSize: 11,
    color: COLORS.textDim,
    fontWeight: '500',
  },
  type: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaIcon: {
    fontSize: 12,
  },
  metaText: {
    fontSize: 12,
    color: COLORS.textMuted,
    flex: 1,
  },
  description: {
    fontSize: 13,
    color: COLORS.textMuted,
    lineHeight: 18,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  status: {
    fontSize: 12,
    fontWeight: '600',
  },
  timeAgo: {
    fontSize: 12,
    color: COLORS.textDim,
  },
  compactContent: {
    flex: 1,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.sm,
  },
  compactType: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  compactZone: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  compactTime: {
    fontSize: 11,
    color: COLORS.textDim,
  },
});
