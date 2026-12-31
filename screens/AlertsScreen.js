import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AlertBadge from '../components/AlertBadge';
import { alerts as initialAlerts } from '../data/crimeData';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

export default function AlertsScreen() {
  const [alertList, setAlertList] = useState(initialAlerts);
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState(null);

  const unreadCount = alertList.filter((a) => !a.isRead).length;

  const displayedAlerts = showUnreadOnly
    ? alertList.filter((a) => !a.isRead)
    : alertList;

  function handleMarkRead(id) {
    setAlertList((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isRead: true } : a))
    );
  }

  function handleMarkAllRead() {
    setAlertList((prev) => prev.map((a) => ({ ...a, isRead: true })));
  }

  function handleAlertPress(alert) {
    setSelectedAlert(alert);
    if (!alert.isRead) {
      handleMarkRead(alert.id);
    }
  }

  function handleDismissDetail() {
    setSelectedAlert(null);
  }

  if (selectedAlert) {
    return (
      <SafeAreaView style={styles.container} edges={['bottom']}>
        <View style={styles.detailView}>
          <TouchableOpacity style={styles.backRow} onPress={handleDismissDetail}>
            <Text style={styles.backArrow}>←</Text>
            <Text style={styles.backText}>All Alerts</Text>
          </TouchableOpacity>
          <View style={styles.detailCard}>
            <Text style={styles.detailTitle}>{selectedAlert.title}</Text>
            <Text style={styles.detailZone}>📍 {selectedAlert.zone}</Text>
            <Text style={styles.detailBody}>{selectedAlert.body}</Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.toolbar}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>Alerts</Text>
          {unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadCount}>{unreadCount}</Text>
            </View>
          )}
        </View>
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.toggleBtn, showUnreadOnly && styles.toggleBtnActive]}
            onPress={() => setShowUnreadOnly((prev) => !prev)}
          >
            <Text
              style={[
                styles.toggleText,
                showUnreadOnly && styles.toggleTextActive,
              ]}
            >
              Unread
            </Text>
          </TouchableOpacity>
          {unreadCount > 0 && (
            <TouchableOpacity
              style={styles.markAllBtn}
              onPress={handleMarkAllRead}
            >
              <Text style={styles.markAllText}>Mark All Read</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {displayedAlerts.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🔔</Text>
          <Text style={styles.emptyTitle}>
            {showUnreadOnly ? 'No unread alerts' : 'No alerts'}
          </Text>
          <Text style={styles.emptySubtitle}>
            {showUnreadOnly
              ? 'All alerts have been read'
              : 'No alerts at this time'}
          </Text>
          {showUnreadOnly && (
            <TouchableOpacity
              style={styles.showAllBtn}
              onPress={() => setShowUnreadOnly(false)}
            >
              <Text style={styles.showAllText}>Show All Alerts</Text>
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <FlatList
          data={displayedAlerts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <AlertBadge
              alert={item}
              onPress={handleAlertPress}
              onMarkRead={handleMarkRead}
            />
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
  toolbar: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: SPACING.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
  },
  unreadBadge: {
    backgroundColor: COLORS.danger,
    borderRadius: RADIUS.round,
    minWidth: 22,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  unreadCount: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '800',
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.sm,
    alignItems: 'center',
  },
  toggleBtn: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
    borderRadius: RADIUS.round,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  toggleBtnActive: {
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(79, 142, 247, 0.15)',
  },
  toggleText: {
    fontSize: 13,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  toggleTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  markAllBtn: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
    borderRadius: RADIUS.round,
    borderWidth: 1,
    borderColor: COLORS.accentGreen,
  },
  markAllText: {
    fontSize: 13,
    color: COLORS.accentGreen,
    fontWeight: '600',
  },
  listContent: {
    paddingTop: SPACING.sm,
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
  showAllBtn: {
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.round,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  showAllText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  detailView: {
    flex: 1,
    padding: SPACING.md,
    gap: SPACING.md,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  backArrow: {
    color: COLORS.primary,
    fontSize: 20,
  },
  backText: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '600',
  },
  detailCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  detailTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
  },
  detailZone: {
    fontSize: 13,
    color: COLORS.textMuted,
  },
  detailBody: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 22,
  },
});
