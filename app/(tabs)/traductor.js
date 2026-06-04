/**
 * Traductor de Números — Pantalla principal
 * ==========================================
 * Convierte números (1-1000) a su representación en palabras en español.
 * Diseño premium con tema oscuro azul/beige.
 */

import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Animated,
  Keyboard,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { numberToWords } from '@/utils/numberToWords';
import {
  COLORS,
  SPACING,
  FONT_SIZES,
  BORDER_RADIUS,
  SHADOWS,
} from '@/constants/theme';

export default function TraductorScreen() {
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState(null); // { success, texto, error? }
  const [hasTranslated, setHasTranslated] = useState(false);

  // Animations
  const resultOpacity = useRef(new Animated.Value(0)).current;
  const resultTranslateY = useRef(new Animated.Value(30)).current;
  const resultScale = useRef(new Animated.Value(0.9)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const glowPulse = useRef(new Animated.Value(0)).current;

  const animateResultIn = useCallback(() => {
    resultOpacity.setValue(0);
    resultTranslateY.setValue(30);
    resultScale.setValue(0.9);

    Animated.parallel([
      Animated.timing(resultOpacity, {
        toValue: 1,
        duration: 450,
        useNativeDriver: true,
      }),
      Animated.spring(resultTranslateY, {
        toValue: 0,
        friction: 7,
        tension: 50,
        useNativeDriver: true,
      }),
      Animated.spring(resultScale, {
        toValue: 1,
        friction: 6,
        tension: 60,
        useNativeDriver: true,
      }),
    ]).start();
  }, [resultOpacity, resultTranslateY, resultScale]);

  const animateShake = useCallback(() => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 8, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -8, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 4, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  }, [shakeAnim]);

  const startGlowPulse = useCallback(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowPulse, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(glowPulse, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [glowPulse]);

  const handleTranslate = useCallback(() => {
    Keyboard.dismiss();

    // Button press animation
    Animated.sequence([
      Animated.timing(buttonScale, { toValue: 0.93, duration: 80, useNativeDriver: true }),
      Animated.spring(buttonScale, { toValue: 1, friction: 4, tension: 100, useNativeDriver: true }),
    ]).start();

    const conversion = numberToWords(inputValue);
    setResult(conversion);
    setHasTranslated(true);

    if (conversion.success) {
      animateResultIn();
      startGlowPulse();
    } else {
      animateResultIn();
      animateShake();
    }
  }, [inputValue, buttonScale, animateResultIn, animateShake, startGlowPulse]);

  const handleClear = useCallback(() => {
    setInputValue('');
    setResult(null);
    setHasTranslated(false);
    resultOpacity.setValue(0);
    resultTranslateY.setValue(30);
    resultScale.setValue(0.9);
    glowPulse.setValue(0);
  }, [resultOpacity, resultTranslateY, resultScale, glowPulse]);

  const glowOpacity = glowPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* ─── Header ─── */}
        <View style={styles.headerSection}>
          <Text style={styles.headerIcon}>🔢</Text>
          <Text style={styles.headerTitle}>Traductor de Números</Text>
          <Text style={styles.headerSubtitle}>
            Convierte números del 1 al 1000 en palabras
          </Text>
        </View>

        {/* ─── Input Section ─── */}
        <View style={styles.inputCard}>
          <Text style={styles.inputLabel}>Ingrese un número (1-1000)</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              value={inputValue}
              onChangeText={setInputValue}
              placeholder="Ej: 456"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="numeric"
              maxLength={4}
              returnKeyType="done"
              onSubmitEditing={handleTranslate}
              selectionColor={COLORS.primaryLight}
            />
          </View>

          {/* ─── Buttons ─── */}
          <View style={styles.buttonRow}>
            <Animated.View
              style={[
                styles.translateButtonWrapper,
                { transform: [{ scale: buttonScale }] },
              ]}
            >
              <TouchableOpacity
                style={styles.translateButton}
                onPress={handleTranslate}
                activeOpacity={0.85}
              >
                <Text style={styles.translateButtonText}>Traducir</Text>
              </TouchableOpacity>
            </Animated.View>

            {hasTranslated && (
              <TouchableOpacity
                style={styles.clearButton}
                onPress={handleClear}
                activeOpacity={0.7}
              >
                <Text style={styles.clearButtonText}>Limpiar</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* ─── Result Section ─── */}
        {result && (
          <Animated.View
            style={[
              styles.resultContainer,
              {
                opacity: resultOpacity,
                transform: [
                  { translateY: resultTranslateY },
                  { scale: resultScale },
                  { translateX: result.success ? 0 : shakeAnim },
                ],
              },
            ]}
          >
            {result.success ? (
              <View style={styles.successCard}>
                {/* Glow effect behind */}
                <Animated.View
                  style={[styles.glowEffect, { opacity: glowOpacity }]}
                />
                <View style={styles.successContent}>
                  <Text style={styles.resultLabel}>Resultado</Text>
                  <Text style={styles.resultDigits}>{inputValue}</Text>
                  <View style={styles.divider} />
                  <Text style={styles.resultWords}>{result.texto}</Text>
                </View>
              </View>
            ) : (
              <View style={styles.errorCard}>
                <Text style={styles.errorIcon}>⚠️</Text>
                <Text style={styles.errorText}>{result.error}</Text>
              </View>
            )}
          </Animated.View>
        )}

        {/* ─── Info Footer ─── */}
        <View style={styles.infoSection}>
          <View style={styles.infoBadge}>
            <Text style={styles.infoIcon}>⚡</Text>
            <Text style={styles.infoText}>
              Conversión local sin uso de APIs
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

/* ─── Styles ─── */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: Platform.OS === 'ios' ? 60 : 48,
    paddingBottom: SPACING.xxl,
  },

  /* Header */
  headerSection: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  headerIcon: {
    fontSize: 44,
    marginBottom: SPACING.sm,
  },
  headerTitle: {
    fontSize: FONT_SIZES.xxxl,
    fontWeight: '800',
    color: COLORS.textPrimary,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: SPACING.xs,
    letterSpacing: 0.3,
  },

  /* Input Card */
  inputCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    ...SHADOWS.card,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.12)',
  },
  inputLabel: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.secondary,
    marginBottom: SPACING.md,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  inputWrapper: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1.5,
    borderColor: 'rgba(59, 130, 246, 0.2)',
    overflow: 'hidden',
  },
  textInput: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.textPrimary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md + 4,
    textAlign: 'center',
    letterSpacing: 2,
  },

  /* Buttons */
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.lg,
    gap: SPACING.md,
  },
  translateButtonWrapper: {
    flex: 1,
  },
  translateButton: {
    backgroundColor: COLORS.primaryBright,
    paddingVertical: SPACING.md + 2,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.button,
  },
  translateButtonText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.8,
  },
  clearButton: {
    paddingVertical: SPACING.md + 2,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textMuted,
    letterSpacing: 0.4,
  },

  /* Result */
  resultContainer: {
    marginTop: SPACING.xl,
  },
  successCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.25)',
    ...SHADOWS.glow,
    position: 'relative',
  },
  glowEffect: {
    position: 'absolute',
    top: -20,
    left: -20,
    right: -20,
    bottom: -20,
    backgroundColor: COLORS.primaryGlow,
    borderRadius: BORDER_RADIUS.xl + 20,
  },
  successContent: {
    padding: SPACING.xl,
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.xl,
  },
  resultLabel: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    color: COLORS.primaryLight,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: SPACING.sm,
  },
  resultDigits: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '300',
    color: COLORS.textMuted,
    letterSpacing: 4,
  },
  divider: {
    width: 60,
    height: 2,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 1,
    marginVertical: SPACING.md,
    opacity: 0.5,
  },
  resultWords: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '800',
    color: COLORS.gold,
    textAlign: 'center',
    letterSpacing: 0.5,
    lineHeight: FONT_SIZES.xxl * 1.4,
    textTransform: 'capitalize',
  },

  /* Error */
  errorCard: {
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.25)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  errorIcon: {
    fontSize: 24,
  },
  errorText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.error,
    flex: 1,
    lineHeight: FONT_SIZES.md * 1.4,
  },

  /* Info */
  infoSection: {
    alignItems: 'center',
    marginTop: SPACING.xl + SPACING.md,
  },
  infoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingVertical: SPACING.sm + 2,
    paddingHorizontal: SPACING.md + 4,
    borderRadius: BORDER_RADIUS.full,
    gap: SPACING.sm,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.1)',
  },
  infoIcon: {
    fontSize: 14,
  },
  infoText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
});
