import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export default function StatBar({
  label,
  value,
  maxValue,
  percentage,
  color,
  showCount,
  trend,
  subtitle,
}) {
  const [barWidth, setBarWidth] = useState(0);
  const fillPercent = percentage !== undefined ? percentage : maxValue > 0 ? (value / maxValue) * 100 : 0;
  const clampedFill = Math.min(100, Math.max(0, fillPercent));
  const barColor = color || COLORS.primary;

  const trendIcon = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→';
  const trendColor =
    trend === 'up' ? COLORS.danger : trend === 'down' ? COLORS.success : COLORS.textMuted;

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <View style={styles.labelLeft}>
          <Text style={styles.label}>{label}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        <View style={styles.labelRight}>
          {showCount && (
            <Text style={styles.count}>{value}</Text>
          )}
          {trend ? (
            <Text style={[styles.trend, { color: trendColor }]}>
              {trendIcon}
            </Text>
          ) : null}
          <Text style={styles.percent}>{Math.round(clampedFill)}%</Text>
        </View>
      </View>

      <View
        style={styles.track}
        onLayout={(e) => setBarWidth(e.nativeEvent.layout.width)}
      >
        <View
          style={[
            styles.fill,
            {
              width: barWidth > 0 ? (clampedFill / 100) * barWidth : 0,
              backgroundColor: barColor,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.xs,
    gap: SPACING.xs,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  labelLeft: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 11,
    color: COLORS.textDim,
    marginTop: 1,
  },
  labelRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  count: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  trend: {
    fontSize: 14,
    fontWeight: '700',
  },
  percent: {
    fontSize: 12,
    color: COLORS.textMuted,
    minWidth: 34,
    textAlign: 'right',
  },
  track: {
    height: 6,
    backgroundColor: COLORS.border,
    borderRadius: RADIUS.round,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: RADIUS.round,
  },
});
