import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, CRIME_TYPES, ZONES, SPACING, RADIUS } from '../constants/theme';

const SEVERITY_OPTIONS = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

const INITIAL_FORM = {
  type: '',
  zone: '',
  address: '',
  severity: '',
  description: '',
  reportedBy: '',
};

const VALIDATION_RULES = {
  type: { required: true, label: 'Incident Type' },
  zone: { required: true, label: 'Zone' },
  address: { required: true, minLength: 5, label: 'Address' },
  severity: { required: true, label: 'Severity' },
  description: { required: true, minLength: 20, label: 'Description' },
  reportedBy: { required: true, label: 'Reported By' },
};

function validateForm(form) {
  const errors = {};
  for (const field of Object.keys(VALIDATION_RULES)) {
    const rule = VALIDATION_RULES[field];
    const value = form[field].trim();
    if (rule.required && !value) {
      errors[field] = `${rule.label} is required`;
    } else if (rule.minLength && value.length < rule.minLength) {
      errors[field] = `${rule.label} must be at least ${rule.minLength} characters`;
    }
  }
  return errors;
}

export default function AddReportScreen({ navigation }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showTypeList, setShowTypeList] = useState(false);
  const [showZoneList, setShowZoneList] = useState(false);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  }

  function handleSubmit() {
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      Alert.alert('Missing Information', 'Please fill in all required fields correctly.');
      return;
    }

    setSubmitted(true);
    setTimeout(() => {
      Alert.alert(
        'Report Submitted',
        'Your incident report has been submitted successfully. A case number will be assigned shortly.',
        [
          {
            text: 'View Reports',
            onPress: () => navigation.navigate('MainApp'),
          },
          {
            text: 'Submit Another',
            onPress: () => {
              setForm(INITIAL_FORM);
              setErrors({});
              setSubmitted(false);
            },
          },
        ]
      );
    }, 500);
  }

  function handleReset() {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
    setShowTypeList(false);
    setShowZoneList(false);
  }

  const severityColors = {
    LOW: COLORS.accentGreen,
    MEDIUM: COLORS.accentYellow,
    HIGH: COLORS.accentOrange,
    CRITICAL: COLORS.danger,
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.title}>File Incident Report</Text>
          <Text style={styles.subtitle}>
            All fields are required unless stated otherwise
          </Text>
        </View>

        {/* Incident Type */}
        <View style={styles.field}>
          <Text style={styles.label}>
            Incident Type <Text style={styles.required}>*</Text>
          </Text>
          <TouchableOpacity
            style={[styles.selector, errors.type && styles.inputError]}
            onPress={() => {
              setShowTypeList((prev) => !prev);
              setShowZoneList(false);
            }}
          >
            <Text
              style={[styles.selectorText, !form.type && styles.placeholder]}
            >
              {form.type || 'Select incident type...'}
            </Text>
            <Text style={styles.selectorArrow}>{showTypeList ? '▲' : '▼'}</Text>
          </TouchableOpacity>
          {showTypeList && (
            <View style={styles.dropdown}>
              {CRIME_TYPES.map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.dropdownItem,
                    form.type === type && styles.dropdownItemActive,
                  ]}
                  onPress={() => {
                    updateField('type', type);
                    setShowTypeList(false);
                  }}
                >
                  <Text
                    style={[
                      styles.dropdownText,
                      form.type === type && styles.dropdownTextActive,
                    ]}
                  >
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
          {errors.type ? (
            <Text style={styles.errorText}>{errors.type}</Text>
          ) : null}
        </View>

        {/* Zone */}
        <View style={styles.field}>
          <Text style={styles.label}>
            Zone <Text style={styles.required}>*</Text>
          </Text>
          <TouchableOpacity
            style={[styles.selector, errors.zone && styles.inputError]}
            onPress={() => {
              setShowZoneList((prev) => !prev);
              setShowTypeList(false);
            }}
          >
            <Text
              style={[styles.selectorText, !form.zone && styles.placeholder]}
            >
              {form.zone || 'Select zone...'}
            </Text>
            <Text style={styles.selectorArrow}>{showZoneList ? '▲' : '▼'}</Text>
          </TouchableOpacity>
          {showZoneList && (
            <View style={styles.dropdown}>
              {ZONES.map((zone) => (
                <TouchableOpacity
                  key={zone}
                  style={[
                    styles.dropdownItem,
                    form.zone === zone && styles.dropdownItemActive,
                  ]}
                  onPress={() => {
                    updateField('zone', zone);
                    setShowZoneList(false);
                  }}
                >
                  <Text
                    style={[
                      styles.dropdownText,
                      form.zone === zone && styles.dropdownTextActive,
                    ]}
                  >
                    {zone}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
          {errors.zone ? (
            <Text style={styles.errorText}>{errors.zone}</Text>
          ) : null}
        </View>

        {/* Address */}
        <View style={styles.field}>
          <Text style={styles.label}>
            Address <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={[styles.input, errors.address && styles.inputError]}
            placeholder="Street address or landmark..."
            placeholderTextColor={COLORS.textDim}
            value={form.address}
            onChangeText={(v) => updateField('address', v)}
          />
          {errors.address ? (
            <Text style={styles.errorText}>{errors.address}</Text>
          ) : null}
        </View>

        {/* Severity */}
        <View style={styles.field}>
          <Text style={styles.label}>
            Severity <Text style={styles.required}>*</Text>
          </Text>
          <View style={styles.severityRow}>
            {SEVERITY_OPTIONS.map((sev) => (
              <TouchableOpacity
                key={sev}
                style={[
                  styles.severityBtn,
                  form.severity === sev && {
                    backgroundColor: `${severityColors[sev]}22`,
                    borderColor: severityColors[sev],
                  },
                ]}
                onPress={() => updateField('severity', sev)}
              >
                <Text
                  style={[
                    styles.severityText,
                    form.severity === sev && {
                      color: severityColors[sev],
                      fontWeight: '700',
                    },
                  ]}
                >
                  {sev}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {errors.severity ? (
            <Text style={styles.errorText}>{errors.severity}</Text>
          ) : null}
        </View>

        {/* Description */}
        <View style={styles.field}>
          <Text style={styles.label}>
            Description <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={[styles.input, styles.textArea, errors.description && styles.inputError]}
            placeholder="Describe the incident in detail (minimum 20 characters)..."
            placeholderTextColor={COLORS.textDim}
            value={form.description}
            onChangeText={(v) => updateField('description', v)}
            multiline
            numberOfLines={5}
            textAlignVertical="top"
          />
          <Text style={styles.charCount}>{form.description.length} chars</Text>
          {errors.description ? (
            <Text style={styles.errorText}>{errors.description}</Text>
          ) : null}
        </View>

        {/* Reported By */}
        <View style={styles.field}>
          <Text style={styles.label}>
            Reported By <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={[styles.input, errors.reportedBy && styles.inputError]}
            placeholder="Your name or 'Anonymous'..."
            placeholderTextColor={COLORS.textDim}
            value={form.reportedBy}
            onChangeText={(v) => updateField('reportedBy', v)}
          />
          {errors.reportedBy ? (
            <Text style={styles.errorText}>{errors.reportedBy}</Text>
          ) : null}
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
            <Text style={styles.resetBtnText}>Reset</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.submitBtn, submitted && styles.submitBtnDisabled]}
            onPress={handleSubmit}
            disabled={submitted}
          >
            <Text style={styles.submitBtnText}>
              {submitted ? 'Submitting...' : 'Submit Report'}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.disclaimer}>
          * Reports are reviewed by local authorities. False reports may result in penalties.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.md,
    gap: SPACING.sm,
    paddingBottom: SPACING.xxl,
  },
  header: {
    marginBottom: SPACING.sm,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  field: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  required: {
    color: COLORS.danger,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    color: COLORS.text,
    fontSize: 14,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  textArea: {
    minHeight: 100,
    paddingTop: SPACING.sm,
  },
  inputError: {
    borderColor: COLORS.danger,
  },
  errorText: {
    fontSize: 12,
    color: COLORS.danger,
  },
  charCount: {
    fontSize: 11,
    color: COLORS.textDim,
    textAlign: 'right',
  },
  selector: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectorText: {
    fontSize: 14,
    color: COLORS.text,
  },
  placeholder: {
    color: COLORS.textDim,
  },
  selectorArrow: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  dropdown: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    maxHeight: 200,
  },
  dropdownItem: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  dropdownItemActive: {
    backgroundColor: 'rgba(79, 142, 247, 0.15)',
  },
  dropdownText: {
    fontSize: 14,
    color: COLORS.text,
  },
  dropdownTextActive: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  severityRow: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  severityBtn: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    backgroundColor: COLORS.surface,
  },
  severityText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },
  resetBtn: {
    flex: 1,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    backgroundColor: COLORS.surface,
  },
  resetBtnText: {
    color: COLORS.textMuted,
    fontWeight: '600',
    fontSize: 15,
  },
  submitBtn: {
    flex: 2,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
  },
  submitBtnDisabled: {
    opacity: 0.5,
  },
  submitBtnText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 15,
  },
  disclaimer: {
    fontSize: 11,
    color: COLORS.textDim,
    textAlign: 'center',
    lineHeight: 16,
  },
});
