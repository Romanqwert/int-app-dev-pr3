import {
  BORDER_RADIUS,
  COLORS,
  FONT_SIZES,
  SHADOWS,
  SPACING,
} from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import YoutubeIframe from 'react-native-youtube-iframe';
import { useUser } from '../../context/UserContext';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { user } = useUser();

  // ── Animated values ──
  const headerOpacity = useRef(new Animated.Value(0)).current;
  const headerTranslateY = useRef(new Animated.Value(-30)).current;
  const avatarScale = useRef(new Animated.Value(0)).current;
  const avatarRotate = useRef(new Animated.Value(0)).current;
  const cardOpacity = useRef(new Animated.Value(0)).current;
  const cardTranslateY = useRef(new Animated.Value(40)).current;
  const welcomeOpacity = useRef(new Animated.Value(0)).current;
  const welcomeTranslateX = useRef(new Animated.Value(-25)).current;
  const row0 = useRef(new Animated.Value(0)).current;
  const row1 = useRef(new Animated.Value(0)).current;
  const row2 = useRef(new Animated.Value(0)).current;
  const rowSlide0 = useRef(new Animated.Value(30)).current;
  const rowSlide1 = useRef(new Animated.Value(30)).current;
  const rowSlide2 = useRef(new Animated.Value(30)).current;
  const glowPulse = useRef(new Animated.Value(0.4)).current;
  const footerOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Staggered entrance sequence
    Animated.sequence([
      // 1 — Header slides down and fades in
      Animated.parallel([
        Animated.timing(headerOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(headerTranslateY, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
      // 2 — Avatar springs into view with a gentle rotation
      Animated.parallel([
        Animated.spring(avatarScale, {
          toValue: 1,
          friction: 5,
          tension: 80,
          useNativeDriver: true,
        }),
        Animated.timing(avatarRotate, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      // 3 — Welcome text
      Animated.parallel([
        Animated.timing(welcomeOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(welcomeTranslateX, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
      // 4 — Card rises up
      Animated.parallel([
        Animated.timing(cardOpacity, {
          toValue: 1,
          duration: 450,
          useNativeDriver: true,
        }),
        Animated.spring(cardTranslateY, {
          toValue: 0,
          friction: 7,
          tension: 60,
          useNativeDriver: true,
        }),
      ]),
      // 5 — Data rows stagger in
      Animated.stagger(120, [
        Animated.parallel([
          Animated.timing(row0, { toValue: 1, duration: 350, useNativeDriver: true }),
          Animated.timing(rowSlide0, { toValue: 0, duration: 350, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(row1, { toValue: 1, duration: 350, useNativeDriver: true }),
          Animated.timing(rowSlide1, { toValue: 0, duration: 350, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(row2, { toValue: 1, duration: 350, useNativeDriver: true }),
          Animated.timing(rowSlide2, { toValue: 0, duration: 350, useNativeDriver: true }),
        ]),
      ]),
      // 6 — Footer
      Animated.timing(footerOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();

    // Looping glow pulse on the avatar ring
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowPulse, {
          toValue: 1,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(glowPulse, {
          toValue: 0.4,
          duration: 1800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const spin = avatarRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  // Data rows config
  const rowAnimations = [
    { opacity: row0, translateY: rowSlide0 },
    { opacity: row1, translateY: rowSlide1 },
    { opacity: row2, translateY: rowSlide2 },
  ];

  const personalData = [
    { icon: 'person', label: 'Nombre', value: user?.firstName || 'Usuario' },
    { icon: 'id-card', label: 'Apellido', value: user?.lastName || 'Ejemplo' },
    { icon: 'mail', label: 'Correo', value: user?.email || 'correo@ejemplo.com' },
  ];

  const getInitials = () => {
    const first = user?.firstName?.[0] || 'U';
    const last = user?.lastName?.[0] || 'E';
    return `${first}${last}`.toUpperCase();
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ─── Header Banner ─── */}
        <Animated.View
          style={[
            styles.headerBanner,
            {
              opacity: headerOpacity,
              transform: [{ translateY: headerTranslateY }],
            },
          ]}
        >
          {/* Layered background for gradient-like effect */}
          <View style={styles.headerGradientBase} />
          <View style={styles.headerGradientOverlay} />
          <View style={styles.headerGradientShine} />

          {/* Decorative circles */}
          <View style={styles.decorCircle1} />
          <View style={styles.decorCircle2} />
          <View style={styles.decorCircle3} />

          {/* Header text */}
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerInstitution}>ITLA</Text>
            <Text style={styles.headerSubtitle}>Instituto Tecnológico de Las Américas</Text>
          </View>
        </Animated.View>

        {/* ─── Avatar ─── */}
        <View style={styles.avatarSection}>
          <Animated.View
            style={[
              styles.avatarGlowRing,
              {
                opacity: glowPulse,
                transform: [{ scale: avatarScale }],
              },
            ]}
          />
          <Animated.View
            style={[
              styles.avatarOuterRing,
              {
                transform: [{ scale: avatarScale }, { rotate: spin }],
              },
            ]}
          >
            <View style={styles.avatarInnerRing}>
              <View style={styles.avatarCircle}>
                {user?.profileImage ? (
                  <Image source={{ uri: user.profileImage }} style={styles.avatarImage} />
                ) : (
                  <Text style={styles.avatarInitials}>{getInitials()}</Text>
                )}
              </View>
            </View>
          </Animated.View>
        </View>

        {/* ─── Welcome Message ─── */}
        <Animated.View
          style={[
            styles.welcomeContainer,
            {
              opacity: welcomeOpacity,
              transform: [{ translateX: welcomeTranslateX }],
            },
          ]}
        >
          <Text style={styles.welcomeText}>¡Bienvenido, {user.firstName}!</Text>
          <View style={styles.welcomeDivider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerStar}>✦</Text>
            <View style={styles.dividerLine} />
          </View>
        </Animated.View>

        {/* ─── Personal Data Card ─── */}
        <Animated.View
          style={[
            styles.dataCard,
            {
              opacity: cardOpacity,
              transform: [{ translateY: cardTranslateY }],
            },
          ]}
        >
          {/* Card header strip */}
          <View style={styles.cardHeaderStrip}>
            <Ionicons name="clipboard" size={20} color={COLORS.gold} style={styles.cardHeaderIcon} />
            <Text style={styles.cardHeaderTitle}>Datos Personales</Text>
          </View>

          {/* Data rows */}
          {personalData.map((item, index) => (
            <Animated.View
              key={item.label}
              style={[
                styles.dataRow,
                index < personalData.length - 1 && styles.dataRowBorder,
                {
                  opacity: rowAnimations[index].opacity,
                  transform: [{ translateY: rowAnimations[index].translateY }],
                },
              ]}
            >
              <View style={styles.rowIconContainer}>
                <Ionicons name={item.icon} size={20} color={COLORS.primaryLight} />
              </View>
              <View style={styles.rowContent}>
                <Text style={styles.rowLabel}>{item.label}</Text>
                <Text
                  style={[
                    styles.rowValue,
                    item.label === 'Correo' && styles.rowValueEmail,
                  ]}
                  numberOfLines={1}
                >
                  {item.value}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.textMuted} style={styles.rowChevron} />
            </Animated.View>
          ))}
        </Animated.View>

        {/* ─── Video Destacado Card ─── */}
        <Animated.View
          style={[
            styles.dataCard,
            {
              opacity: footerOpacity,
              marginTop: SPACING.md,
            },
          ]}
        >
          <View style={styles.cardHeaderStrip}>
            <Ionicons name="logo-youtube" size={20} color={COLORS.gold} style={styles.cardHeaderIcon} />
            <Text style={styles.cardHeaderTitle}>Video Experiencia Personal </Text>
          </View>
          <View style={styles.videoContainer}>
            <YoutubeIframe
              height={200}
              width={width - SPACING.lg * 2 - 2}
              play={false}
              videoId={"tS2_S37WjK0"}
            />
          </View>
        </Animated.View>

        {/* ─── Footer ─── */}
        <Animated.View style={[styles.footer, { opacity: footerOpacity }]}>
          <View style={styles.footerDecor} />
          <Text style={styles.footerText}>Josué Román — 20240193 </Text>
          <Text style={styles.footerYear}>© 2026</Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

// ═══════════════════════════════════════════════════════════
//  STYLES
// ═══════════════════════════════════════════════════════════
const AVATAR_SIZE = 110;

const styles = StyleSheet.create({
  /* ── Layout ── */
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.xxl + SPACING.xl,
  },

  /* ── Header Banner ── */
  headerBanner: {
    height: 210,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'flex-end',
  },
  headerGradientBase: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.primary,
  },
  headerGradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.primaryBright,
    opacity: 0.45,
    borderBottomLeftRadius: 60,
  },
  headerGradientShine: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: COLORS.primaryLight,
    opacity: 0.15,
  },
  decorCircle1: {
    position: 'absolute',
    top: 20,
    left: -30,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primaryGlow,
  },
  decorCircle2: {
    position: 'absolute',
    bottom: 10,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(212,165,116,0.12)',
  },
  decorCircle3: {
    position: 'absolute',
    top: 50,
    right: -20,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(59,130,246,0.12)',
  },
  headerTextContainer: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxl + SPACING.md,
  },
  headerInstitution: {
    fontSize: FONT_SIZES.xxxl + 4,
    fontWeight: '900',
    color: COLORS.textPrimary,
    letterSpacing: 6,
  },
  headerSubtitle: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.gold,
    letterSpacing: 1.5,
    marginTop: SPACING.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
  },

  /* ── Avatar ── */
  avatarSection: {
    alignItems: 'center',
    marginTop: -(AVATAR_SIZE / 2),
    zIndex: 10,
  },
  avatarGlowRing: {
    position: 'absolute',
    width: AVATAR_SIZE + 28,
    height: AVATAR_SIZE + 28,
    borderRadius: (AVATAR_SIZE + 28) / 2,
    backgroundColor: COLORS.primaryGlow,
  },
  avatarOuterRing: {
    width: AVATAR_SIZE + 12,
    height: AVATAR_SIZE + 12,
    borderRadius: (AVATAR_SIZE + 12) / 2,
    borderWidth: 2.5,
    borderColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  avatarInnerRing: {
    width: AVATAR_SIZE + 4,
    height: AVATAR_SIZE + 4,
    borderRadius: (AVATAR_SIZE + 4) / 2,
    borderWidth: 2,
    borderColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
  },
  avatarCircle: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    ...SHADOWS.glow,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarInitials: {
    fontSize: FONT_SIZES.xxxl + 6,
    fontWeight: '800',
    color: COLORS.beigeLight,
    letterSpacing: 3,
  },

  /* ── Welcome ── */
  welcomeContainer: {
    alignItems: 'center',
    marginTop: SPACING.lg,
    paddingHorizontal: SPACING.lg,
  },
  welcomeText: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: 1,
  },
  welcomeSubtext: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
    letterSpacing: 0.5,
  },
  welcomeDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.md,
    width: width * 0.5,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.beigeDark,
    opacity: 0.35,
  },
  dividerStar: {
    marginHorizontal: SPACING.sm,
    fontSize: FONT_SIZES.sm,
    color: COLORS.gold,
  },

  /* ── Data Card ── */
  dataCard: {
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    ...SHADOWS.card,
    borderWidth: 1,
    borderColor: 'rgba(59,130,246,0.12)',
  },
  cardHeaderStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(212,165,116,0.12)',
  },
  cardHeaderIcon: {
    marginRight: SPACING.sm,
  },
  cardHeaderTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },

  /* ── Data Rows ── */
  dataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md + 2,
    paddingHorizontal: SPACING.lg,
  },
  dataRowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(122,139,160,0.2)',
  },
  rowIconContainer: {
    width: 42,
    height: 42,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.cardAlt,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
    borderWidth: 1,
    borderColor: 'rgba(59,130,246,0.1)',
  },
  rowContent: {
    flex: 1,
  },
  rowLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  rowValue: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  rowValueEmail: {
    color: COLORS.primaryLight,
    fontSize: FONT_SIZES.sm,
  },
  rowChevron: {
    opacity: 0.5,
    marginLeft: SPACING.sm,
  },

  /* ── Info Badge ── */
  infoBadge: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    backgroundColor: 'rgba(59,130,246,0.08)',
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderColor: 'rgba(59,130,246,0.15)',
  },
  infoBadgeIcon: {
    marginRight: SPACING.sm,
    marginTop: 1,
  },
  infoBadgeText: {
    flex: 1,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    lineHeight: FONT_SIZES.xs * 1.6,
  },

  /* ── Footer ── */
  footer: {
    alignItems: 'center',
    marginTop: SPACING.xl,
    paddingBottom: SPACING.md,
  },
  footerDecor: {
    width: 40,
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.beigeDark,
    opacity: 0.3,
    marginBottom: SPACING.md,
  },
  footerText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    letterSpacing: 2,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  footerYear: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.beigeDark,
    marginTop: SPACING.xs,
    opacity: 0.6,
  },

  /* ── Video Container ── */
  videoContainer: {
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderBottomLeftRadius: BORDER_RADIUS.lg - 1,
    borderBottomRightRadius: BORDER_RADIUS.lg - 1,
  },
});
