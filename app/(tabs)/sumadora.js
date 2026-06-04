import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Keyboard,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  COLORS,
  SPACING,
  FONT_SIZES,
  BORDER_RADIUS,
  SHADOWS,
} from '@/constants/theme';

export default function SumadoraScreen() {
  const [numero1, setNumero1] = useState('');
  const [numero2, setNumero2] = useState('');
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState('');

  // Entrance animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const input1Slide = useRef(new Animated.Value(-60)).current;
  const input2Slide = useRef(new Animated.Value(60)).current;
  const inputOpacity = useRef(new Animated.Value(0)).current;

  // Result animations
  const resultScale = useRef(new Animated.Value(0)).current;
  const resultOpacity = useRef(new Animated.Value(0)).current;
  const resultGlow = useRef(new Animated.Value(0)).current;

  // Button pulse animation
  const buttonScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      // Title entrance
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      // Inputs entrance
      Animated.parallel([
        Animated.timing(inputOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.spring(input1Slide, {
          toValue: 0,
          tension: 60,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.spring(input2Slide, {
          toValue: 0,
          tension: 60,
          friction: 8,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  const animateResult = () => {
    resultScale.setValue(0);
    resultOpacity.setValue(0);
    resultGlow.setValue(0);

    Animated.sequence([
      Animated.parallel([
        Animated.spring(resultScale, {
          toValue: 1,
          tension: 80,
          friction: 6,
          useNativeDriver: true,
        }),
        Animated.timing(resultOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
      // Glow pulse
      Animated.sequence([
        Animated.timing(resultGlow, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(resultGlow, {
          toValue: 0.6,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  };

  const hideResult = () => {
    Animated.parallel([
      Animated.timing(resultScale, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(resultOpacity, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleSumar = () => {
    Keyboard.dismiss();
    setError('');

    // Validate empty fields
    if (numero1.trim() === '' || numero2.trim() === '') {
      setError('Por favor, completa ambos campos.');
      hideResult();
      setResultado(null);
      return;
    }

    const num1 = parseFloat(numero1.replace(',', '.'));
    const num2 = parseFloat(numero2.replace(',', '.'));

    // Validate numeric input
    if (isNaN(num1) || isNaN(num2)) {
      setError('Por favor, ingresa solo valores numéricos válidos.');
      hideResult();
      setResultado(null);
      return;
    }

    const suma = num1 + num2;
    setResultado({ num1, num2, suma });
    animateResult();
  };

  const handleLimpiar = () => {
    setNumero1('');
    setNumero2('');
    setError('');
    hideResult();
    setTimeout(() => setResultado(null), 260);

    // Re-animate inputs
    input1Slide.setValue(-30);
    input2Slide.setValue(30);
    inputOpacity.setValue(0.5);
    Animated.parallel([
      Animated.timing(inputOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(input1Slide, {
        toValue: 0,
        tension: 80,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.spring(input2Slide, {
        toValue: 0,
        tension: 80,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleButtonPressIn = () => {
    Animated.spring(buttonScale, {
      toValue: 0.95,
      tension: 100,
      friction: 5,
      useNativeDriver: true,
    }).start();
  };

  const handleButtonPressOut = () => {
    Animated.spring(buttonScale, {
      toValue: 1,
      tension: 100,
      friction: 5,
      useNativeDriver: true,
    }).start();
  };

  const formatNumber = (num) => {
    if (Number.isInteger(num)) return num.toString();
    return parseFloat(num.toFixed(4)).toString();
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <Animated.View
            style={[
              styles.headerContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={styles.headerIcon}>🧮</Text>
            <Text style={styles.headerTitle}>Sumadora</Text>
            <Text style={styles.headerSubtitle}>
              Ingresa dos números para sumarlos
            </Text>
            <View style={styles.headerDivider} />
          </Animated.View>

          {/* Input 1 */}
          <Animated.View
            style={[
              styles.inputCard,
              {
                opacity: inputOpacity,
                transform: [{ translateX: input1Slide }],
              },
            ]}
          >
            <Text style={styles.inputLabel}>Primer Número</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>①</Text>
              <TextInput
                style={styles.textInput}
                value={numero1}
                onChangeText={setNumero1}
                placeholder="Ej: 25"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="numeric"
                selectionColor={COLORS.primaryLight}
              />
            </View>
          </Animated.View>

          {/* Operator symbol */}
          <Animated.View
            style={[styles.operatorContainer, { opacity: inputOpacity }]}
          >
            <View style={styles.operatorBadge}>
              <Text style={styles.operatorText}>+</Text>
            </View>
          </Animated.View>

          {/* Input 2 */}
          <Animated.View
            style={[
              styles.inputCard,
              {
                opacity: inputOpacity,
                transform: [{ translateX: input2Slide }],
              },
            ]}
          >
            <Text style={styles.inputLabel}>Segundo Número</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>②</Text>
              <TextInput
                style={styles.textInput}
                value={numero2}
                onChangeText={setNumero2}
                placeholder="Ej: 30"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="numeric"
                selectionColor={COLORS.primaryLight}
              />
            </View>
          </Animated.View>

          {/* Error message */}
          {error !== '' && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorIcon}>⚠️</Text>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {/* Buttons */}
          <View style={styles.buttonsRow}>
            <Animated.View
              style={[
                styles.sumarButtonWrapper,
                { transform: [{ scale: buttonScale }] },
              ]}
            >
              <TouchableOpacity
                style={styles.sumarButton}
                onPress={handleSumar}
                onPressIn={handleButtonPressIn}
                onPressOut={handleButtonPressOut}
                activeOpacity={0.8}
              >
                <Text style={styles.sumarButtonText}>Sumar</Text>
              </TouchableOpacity>
            </Animated.View>

            <TouchableOpacity
              style={styles.limpiarButton}
              onPress={handleLimpiar}
              activeOpacity={0.7}
            >
              <Text style={styles.limpiarButtonText}>Limpiar</Text>
            </TouchableOpacity>
          </View>

          {/* Result card */}
          {resultado !== null && (
            <Animated.View
              style={[
                styles.resultCard,
                {
                  opacity: resultOpacity,
                  transform: [{ scale: resultScale }],
                },
              ]}
            >
              <Animated.View
                style={[
                  styles.resultGlowBorder,
                  { opacity: resultGlow },
                ]}
              />
              <Text style={styles.resultLabel}>Resultado</Text>
              <View style={styles.resultExpressionRow}>
                <Text style={styles.resultExpression}>
                  {formatNumber(resultado.num1)} + {formatNumber(resultado.num2)}
                </Text>
              </View>
              <View style={styles.resultEqualsRow}>
                <View style={styles.resultEqualsDivider} />
                <Text style={styles.resultEquals}>=</Text>
                <View style={styles.resultEqualsDivider} />
              </View>
              <Text style={styles.resultValue}>
                {formatNumber(resultado.suma)}
              </Text>
            </Animated.View>
          )}

          <View style={styles.bottomSpacer} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: Platform.OS === 'ios' ? 60 : SPACING.xxl,
    paddingBottom: SPACING.xxl,
  },

  // Header
  headerContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  headerIcon: {
    fontSize: 48,
    marginBottom: SPACING.sm,
  },
  headerTitle: {
    fontSize: FONT_SIZES.xxxl,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: 1,
  },
  headerSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
  },
  headerDivider: {
    width: 60,
    height: 3,
    backgroundColor: COLORS.primaryLight,
    borderRadius: BORDER_RADIUS.full,
    marginTop: SPACING.md,
  },

  // Input cards
  inputCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.primaryGlow,
    ...SHADOWS.card,
  },
  inputLabel: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.secondary,
    marginBottom: SPACING.sm,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
  },
  inputIcon: {
    fontSize: 20,
    color: COLORS.primaryLight,
    marginRight: SPACING.sm,
  },
  textInput: {
    flex: 1,
    fontSize: FONT_SIZES.xl,
    fontWeight: '600',
    color: COLORS.textPrimary,
    paddingVertical: Platform.OS === 'ios' ? SPACING.md : SPACING.sm,
  },

  // Operator
  operatorContainer: {
    alignItems: 'center',
    marginVertical: SPACING.xs,
  },
  operatorBadge: {
    width: 36,
    height: 36,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.primaryLight,
  },
  operatorText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '800',
    color: COLORS.beigeLight,
  },

  // Error
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginTop: SPACING.sm,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  errorIcon: {
    fontSize: 18,
    marginRight: SPACING.sm,
  },
  errorText: {
    flex: 1,
    fontSize: FONT_SIZES.sm,
    color: COLORS.error,
    fontWeight: '500',
  },

  // Buttons
  buttonsRow: {
    flexDirection: 'row',
    marginTop: SPACING.lg,
    gap: SPACING.md,
  },
  sumarButtonWrapper: {
    flex: 2,
  },
  sumarButton: {
    backgroundColor: COLORS.primaryBright,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md + 2,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.glow,
  },
  sumarButtonText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: 1,
  },
  limpiarButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md + 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.beigeDark,
  },
  limpiarButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.secondary,
  },

  // Result card
  resultCard: {
    marginTop: SPACING.xl,
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.xl,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.primaryLight,
    overflow: 'hidden',
    ...SHADOWS.glow,
  },
  resultGlowBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: 2,
    borderColor: COLORS.primaryLight,
  },
  resultLabel: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: SPACING.md,
  },
  resultExpressionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resultExpression: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  resultEqualsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '80%',
    marginVertical: SPACING.md,
  },
  resultEqualsDivider: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.primaryGlow,
  },
  resultEquals: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.primaryLight,
    marginHorizontal: SPACING.md,
  },
  resultValue: {
    fontSize: 44,
    fontWeight: '800',
    color: COLORS.gold,
    letterSpacing: 1,
  },

  bottomSpacer: {
    height: SPACING.xxl,
  },
});
