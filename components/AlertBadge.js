import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SEVERITY, RADIUS, SPACING } from '../constants/theme';

function formatAlertTime(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now - date;
  const diffHr = Math.floor(diffMs / 3600000);
  const diffDay = Math.floor(diffHr / 24);

  if (diffHr < 1) {
    const diffMin = Math.floor(diffMs / 60000);
    return `${diffMin}m ago`;
  }
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay === 1) return 'Yesterday';
  return `${diffDay}d ago`;
}

export default function AlertBadge({ alert, onPress, onMarkRead }) {
  const severityConfig = SEVERITY[alert.severity] || SEVERITY.LOW;

  return (
    <TouchableOpacity
      style={[
        styles.container,
        !alert.isRead && styles.unread,
        { borderLeftColor: severityConfig.color },
      ]}
      onPress={() => onPress && onPress(alert)}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View
          style={[
            styles.severityPill,
            { backgroundColor: severityConfig.bgColor },
          ]}
        >
          <Text style={[styles.severityText, { color: severityConfig.color }]}>
            {severityConfig.label}
          </Text>
        </View>
        <Text style={styles.timeText}>{formatAlertTime(alert.timestamp)}</Text>
        {!alert.isRead && <View style={styles.unreadDot} />}
      </View>

      <Text style={styles.title} numberOfLines={2}>
        {alert.title}
      </Text>

      <Text style={styles.body} numberOfLines={3}>
        {alert.body}
      </Text>

      <View style={styles.footer}>
        <View style={styles.zoneTag}>
          <Text style={styles.zoneIcon}>📍</Text>
          <Text style={styles.zoneText}>{alert.zone}</Text>
        </View>
        {!alert.isRead && onMarkRead && (
          <TouchableOpacity
            style={styles.markReadBtn}
            onPress={() => onMarkRead(alert.id)}
          >
            <Text style={styles.markReadText}>Mark Read</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.xs,
    padding: SPACING.md,
    borderLeftWidth: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.xs,
  },
  unread: {
    backgroundColor: COLORS.surfaceAlt,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  severityPill: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.round,
  },
  severityText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  timeText: {
    fontSize: 12,
    color: COLORS.textDim,
    marginLeft: 'auto',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginLeft: SPACING.xs,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    lineHeight: 20,
  },
  body: {
    fontSize: 13,
    color: COLORS.textMuted,
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  zoneTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  zoneIcon: {
    fontSize: 11,
  },
  zoneText: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  markReadBtn: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surfaceAlt,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  markReadText: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: '600',
  },
});
