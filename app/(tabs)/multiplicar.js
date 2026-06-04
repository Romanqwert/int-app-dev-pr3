import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Animated,
  Keyboard,
  Alert,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  COLORS,
  SPACING,
  FONT_SIZES,
  BORDER_RADIUS,
  SHADOWS,
} from '@/constants/theme';

const TOTAL_ROWS = 13;

/**
 * Tabla de Multiplicar — Multiplication Table Screen
 * Generates a ×1 through ×13 table for any entered number.
 */
export default function MultiplicarScreen() {
  const [numero, setNumero] = useState('');
  const [tableData, setTableData] = useState([]);
  const [hasGenerated, setHasGenerated] = useState(false);

  // One Animated.Value per row for stagger effect
  const rowAnims = useRef(
    Array.from({ length: TOTAL_ROWS }, () => new Animated.Value(0))
  ).current;

  // Title fade-in on mount
  const titleAnim = useRef(new Animated.Value(0)).current;
  const inputAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.stagger(150, [
      Animated.spring(titleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.spring(inputAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const resetRowAnims = useCallback(() => {
    rowAnims.forEach((anim) => anim.setValue(0));
  }, [rowAnims]);

  const animateRows = useCallback(() => {
    const animations = rowAnims.map((anim) =>
      Animated.spring(anim, {
        toValue: 1,
        friction: 7,
        tension: 50,
        useNativeDriver: true,
      })
    );
    Animated.stagger(60, animations).start();
  }, [rowAnims]);

  const handleGenerar = useCallback(() => {
    Keyboard.dismiss();

    // --- Validations ---
    const trimmed = numero.trim();
    if (trimmed === '') {
      Alert.alert(
        'Campo vacío',
        'Por favor, ingrese un número para generar la tabla.',
        [{ text: 'Entendido' }]
      );
      return;
    }

    const parsed = Number(trimmed);
    if (isNaN(parsed)) {
      Alert.alert(
        'Entrada inválida',
        'El valor ingresado no es un número válido. Intente de nuevo.',
        [{ text: 'Entendido' }]
      );
      return;
    }

    // Build table data
    const data = [];
    for (let i = 1; i <= TOTAL_ROWS; i++) {
      data.push({
        id: String(i),
        multiplier: i,
        result: parsed * i,
        base: parsed,
      });
    }

    resetRowAnims();
    setTableData(data);
    setHasGenerated(true);

    // Trigger stagger after a tiny delay so the layout has settled
    setTimeout(() => animateRows(), 80);
  }, [numero, resetRowAnims, animateRows]);

  const handleLimpiar = useCallback(() => {
    resetRowAnims();
    setNumero('');
    setTableData([]);
    setHasGenerated(false);
  }, [resetRowAnims]);

  // ---------- Row renderer ----------
  const renderRow = useCallback(
    ({ item, index }) => {
      const anim = rowAnims[index];
      const isEven = index % 2 === 0;

      const translateY = anim.interpolate({
        inputRange: [0, 1],
        outputRange: [30, 0],
      });
      const scale = anim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.92, 1],
      });

      // Format numbers — show integers cleanly, decimals up to 4 places
      const formatNum = (n) =>
        Number.isInteger(n) ? n.toString() : parseFloat(n.toFixed(4)).toString();

      return (
        <Animated.View
          style={[
            styles.row,
            isEven ? styles.rowEven : styles.rowOdd,
            {
              opacity: anim,
              transform: [{ translateY }, { scale }],
            },
          ]}
        >
          <Text style={styles.rowIndex}>{item.multiplier}.</Text>
          <Text style={styles.rowText}>
            {formatNum(item.base)}{' '}
            <Text style={styles.multiplySign}>×</Text>{' '}
            {item.multiplier}{' '}
            <Text style={styles.equalsSign}>=</Text>{' '}
            <Text style={styles.resultValue}>{formatNum(item.result)}</Text>
          </Text>
        </Animated.View>
      );
    },
    [rowAnims]
  );

  // ---------- UI ----------
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* ── Title ── */}
      <Animated.View
        style={[
          styles.titleContainer,
          {
            opacity: titleAnim,
            transform: [
              {
                translateY: titleAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-20, 0],
                }),
              },
            ],
          },
        ]}
      >
        <Text style={styles.titleIcon}>✖️</Text>
        <Text style={styles.title}>Tabla de Multiplicar</Text>
        <Text style={styles.subtitle}>Genera tablas del 1 al 13</Text>
      </Animated.View>

      {/* ── Input section ── */}
      <Animated.View
        style={[
          styles.inputCard,
          {
            opacity: inputAnim,
            transform: [
              {
                translateY: inputAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                }),
              },
            ],
          },
        ]}
      >
        <Text style={styles.label}>Ingrese un número</Text>
        <TextInput
          style={styles.textInput}
          value={numero}
          onChangeText={setNumero}
          placeholder="Ej: 7"
          placeholderTextColor={COLORS.textMuted}
          keyboardType="numeric"
          returnKeyType="done"
          onSubmitEditing={handleGenerar}
          selectionColor={COLORS.primaryLight}
        />

        {/* Buttons row */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.generarButton}
            onPress={handleGenerar}
            activeOpacity={0.8}
          >
            <Text style={styles.generarButtonText}>Generar Tabla</Text>
          </TouchableOpacity>

          {hasGenerated && (
            <TouchableOpacity
              style={styles.limpiarButton}
              onPress={handleLimpiar}
              activeOpacity={0.8}
            >
              <Text style={styles.limpiarButtonText}>Limpiar</Text>
            </TouchableOpacity>
          )}
        </View>
      </Animated.View>

      {/* ── Table ── */}
      {hasGenerated && tableData.length > 0 && (
        <View style={styles.tableContainer}>
          <View style={styles.tableHeader}>
            <Text style={styles.tableHeaderText}>
              Tabla del {Number.isInteger(Number(numero)) ? numero : parseFloat(Number(numero).toFixed(4))}
            </Text>
          </View>

          <FlatList
            data={tableData}
            renderItem={renderRow}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.flatListContent}
          />
        </View>
      )}
    </View>
  );
}

// ===================== STYLES =====================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.lg,
    paddingTop: Platform.OS === 'ios' ? 60 : SPACING.xxl + SPACING.md,
  },

  // ── Title ──
  titleContainer: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  titleIcon: {
    fontSize: 32,
    marginBottom: SPACING.xs,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
  },

  // ── Input card ──
  inputCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.primaryGlow,
    ...SHADOWS.card,
  },
  label: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.secondary,
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  textInput: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    fontSize: FONT_SIZES.lg,
    color: COLORS.textPrimary,
    borderWidth: 1,
    borderColor: COLORS.cardAlt,
    marginBottom: SPACING.md,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 1,
  },

  // ── Buttons ──
  buttonRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  generarButton: {
    flex: 1,
    backgroundColor: COLORS.primaryBright,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.button,
  },
  generarButtonText: {
    color: '#FFFFFF',
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  limpiarButton: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.error,
    alignItems: 'center',
    justifyContent: 'center',
  },
  limpiarButtonText: {
    color: COLORS.error,
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
  },

  // ── Table ──
  tableContainer: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.cardAlt,
    marginBottom: SPACING.md,
  },
  tableHeader: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.primaryGlow,
  },
  tableHeaderText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.gold,
    textAlign: 'center',
    letterSpacing: 0.8,
  },
  flatListContent: {
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
  },

  // ── Rows ──
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    marginVertical: 3,
    borderRadius: BORDER_RADIUS.sm,
  },
  rowEven: {
    backgroundColor: COLORS.card,
  },
  rowOdd: {
    backgroundColor: COLORS.cardAlt,
  },
  rowIndex: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.primaryLight,
    width: 28,
    textAlign: 'center',
  },
  rowText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '500',
    color: COLORS.textPrimary,
    flex: 1,
    letterSpacing: 0.4,
  },
  multiplySign: {
    color: COLORS.secondary,
    fontWeight: '700',
  },
  equalsSign: {
    color: COLORS.textMuted,
    fontWeight: '400',
  },
  resultValue: {
    color: COLORS.gold,
    fontWeight: '800',
    fontSize: FONT_SIZES.md,
  },
});
