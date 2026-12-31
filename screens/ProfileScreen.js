import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

const BADGE_COLORS = [
  COLORS.primary,
  COLORS.accentGreen,
  COLORS.accentYellow,
  COLORS.danger,
];

const ACHIEVEMENTS = [
  { id: '1', icon: '🚨', label: 'First Responder', desc: 'Submitted first report', earned: true },
  { id: '2', icon: '📡', label: 'Community Watch', desc: '10 reports submitted', earned: true },
  { id: '3', icon: '🏆', label: 'Crime Fighter', desc: '50 reports submitted', earned: false },
  { id: '4', icon: '🔍', label: 'Investigator', desc: 'Followed 5 cases', earned: true },
  { id: '5', icon: '🛡️', label: 'Guardian', desc: 'Active 30 days', earned: false },
];

export default function ProfileScreen() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Alex Morgan',
    username: '@alex_watch',
    zone: 'Downtown',
    email: 'alex@crimewatch.local',
    bio: 'Community safety advocate. 3 years with CrimeWatch.',
  });
  const [editBuffer, setEditBuffer] = useState({ ...profile });

  function handleEdit() {
    setEditBuffer({ ...profile });
    setIsEditing(true);
  }

  function handleSave() {
    const trimmed = {};
    for (const key of Object.keys(editBuffer)) {
      trimmed[key] = editBuffer[key].trim();
    }
    if (!trimmed.name) {
      Alert.alert('Error', 'Name cannot be empty.');
      return;
    }
    setProfile(trimmed);
    setIsEditing(false);
  }

  function handleCancel() {
    setIsEditing(false);
  }

  function updateEditField(field, value) {
    setEditBuffer((prev) => ({ ...prev, [field]: value }));
  }

  const stats = [
    { label: 'Reports', value: 12 },
    { label: 'Alerts Read', value: 47 },
    { label: 'Days Active', value: 23 },
    { label: 'Badges', value: ACHIEVEMENTS.filter((a) => a.earned).length },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {profile.name.split(' ').map((n) => n[0]).join('').toUpperCase()}
            </Text>
          </View>
          {!isEditing && (
            <TouchableOpacity style={styles.editBtn} onPress={handleEdit}>
              <Text style={styles.editBtnText}>Edit Profile</Text>
            </TouchableOpacity>
          )}
        </View>

        {isEditing ? (
          <View style={styles.editForm}>
            <Text style={styles.sectionTitle}>Edit Profile</Text>
            {[
              { key: 'name', label: 'Full Name', placeholder: 'Your name' },
              { key: 'username', label: 'Username', placeholder: '@handle' },
              { key: 'zone', label: 'Primary Zone', placeholder: 'Your zone' },
              { key: 'email', label: 'Email', placeholder: 'email@example.com' },
              { key: 'bio', label: 'Bio', placeholder: 'Tell us about yourself', multi: true },
            ].map(({ key, label, placeholder, multi }) => (
              <View key={key} style={styles.editField}>
                <Text style={styles.editLabel}>{label}</Text>
                <TextInput
                  style={[styles.editInput, multi && styles.editInputMulti]}
                  value={editBuffer[key]}
                  onChangeText={(v) => updateEditField(key, v)}
                  placeholder={placeholder}
                  placeholderTextColor={COLORS.textDim}
                  multiline={multi}
                  numberOfLines={multi ? 3 : 1}
                  textAlignVertical={multi ? 'top' : 'center'}
                />
              </View>
            ))}
            <View style={styles.editActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Text style={styles.saveText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <>
            <View style={styles.nameSection}>
              <Text style={styles.name}>{profile.name}</Text>
              <Text style={styles.username}>{profile.username}</Text>
              <View style={styles.zoneTag}>
                <Text style={styles.zoneIcon}>📍</Text>
                <Text style={styles.zoneText}>{profile.zone}</Text>
              </View>
              <Text style={styles.bio}>{profile.bio}</Text>
            </View>

            <View style={styles.statsRow}>
              {stats.map((stat) => (
                <View key={stat.label} style={styles.statBox}>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Achievements</Text>
              <View style={styles.achievementGrid}>
                {ACHIEVEMENTS.map((ach, index) => (
                  <View
                    key={ach.id}
                    style={[
                      styles.achievementCard,
                      !ach.earned && styles.achievementLocked,
                      ach.earned && { borderTopColor: BADGE_COLORS[index % BADGE_COLORS.length] },
                    ]}
                  >
                    <Text style={[styles.achievementIcon, !ach.earned && styles.lockedIcon]}>
                      {ach.earned ? ach.icon : '🔒'}
                    </Text>
                    <Text
                      style={[styles.achievementLabel, !ach.earned && styles.lockedText]}
                    >
                      {ach.label}
                    </Text>
                    <Text style={styles.achievementDesc}>{ach.desc}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Account Info</Text>
              <View style={styles.infoCard}>
                <InfoLine label="Email" value={profile.email} />
                <InfoLine label="Member Since" value="October 2024" />
                <InfoLine label="Account Type" value="Community Reporter" />
                <InfoLine label="Reports Verified" value="9 of 12" last />
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoLine({ label, value, last }) {
  return (
    <View style={[styles.infoLine, !last && styles.infoLineBorder]}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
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
    gap: SPACING.lg,
  },
  avatarSection: {
    alignItems: 'center',
    gap: SPACING.md,
    paddingTop: SPACING.md,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: COLORS.primaryDark,
    borderWidth: 3,
    borderColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.white,
  },
  editBtn: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.round,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  editBtnText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 14,
  },
  nameSection: {
    alignItems: 'center',
    gap: SPACING.xs,
  },
  name: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
  },
  username: {
    fontSize: 15,
    color: COLORS.textMuted,
  },
  zoneTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.round,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  zoneIcon: { fontSize: 12 },
  zoneText: {
    fontSize: 13,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  bio: {
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: SPACING.xs,
  },
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 4,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  section: {
    gap: SPACING.sm,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  achievementGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  achievementCard: {
    width: '47%',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderTopWidth: 3,
    borderTopColor: COLORS.primary,
  },
  achievementLocked: {
    opacity: 0.45,
    borderTopColor: COLORS.border,
  },
  achievementIcon: {
    fontSize: 28,
  },
  lockedIcon: {
    opacity: 0.6,
  },
  achievementLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
  },
  lockedText: {
    color: COLORS.textDim,
  },
  achievementDesc: {
    fontSize: 11,
    color: COLORS.textDim,
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  infoLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  infoLineBorder: {},
  infoLabel: {
    fontSize: 14,
    color: COLORS.textMuted,
  },
  infoValue: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
  },
  editForm: {
    gap: SPACING.sm,
  },
  editField: {
    gap: 6,
  },
  editLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  editInput: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    color: COLORS.text,
    fontSize: 14,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  editInputMulti: {
    minHeight: 80,
    textAlignVertical: 'top',
    paddingTop: SPACING.sm,
  },
  editActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },
  cancelBtn: {
    flex: 1,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  cancelText: {
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  saveBtn: {
    flex: 2,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
  },
  saveText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 15,
  },
});
