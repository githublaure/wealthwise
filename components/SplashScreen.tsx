import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Gradients } from '@/constants/Colors';

interface SplashScreenProps {
  onFinish: () => void;
}

export default function SplashScreen({ onFinish }: SplashScreenProps) {
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const logoRotateAnim = useRef(new Animated.Value(0)).current;
  const taglineAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Sequence of animations
    Animated.sequence([
      // Phase 1: Background fade in
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      // Phase 2: Logo entrance with scale and subtle rotation
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.timing(logoRotateAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]),
      // Phase 3: Tagline fade in
      Animated.timing(taglineAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      // Phase 4: Hold for a moment
      Animated.delay(800),
      // Phase 5: Fade out everything
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1.1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      onFinish();
    });
  }, [fadeAnim, scaleAnim, logoRotateAnim, taglineAnim, glowAnim, onFinish]);

  const rotate = logoRotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0.6, 0],
  });

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={Gradients.primaryBackground}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          {/* Animated glow effect behind logo */}
          <Animated.View
            style={[
              styles.glowContainer,
              {
                opacity: glowOpacity,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <LinearGradient
              colors={[Colors.softGold, Colors.eucalyptus, Colors.sageGreen]}
              style={styles.glow}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
          </Animated.View>

          {/* Logo Icon */}
          <Animated.View
            style={[
              styles.logoContainer,
              {
                transform: [
                  { scale: scaleAnim },
                  { rotate },
                ],
              },
            ]}
          >
            {/* Three pillars icon - representing daily savings, renovation, and investment */}
            <View style={styles.logo}>
              <View style={styles.pillarContainer}>
                <View style={[styles.pillar, styles.pillar1]} />
                <View style={[styles.pillar, styles.pillar2]} />
                <View style={[styles.pillar, styles.pillar3]} />
              </View>
              {/* Golden arc representing growth */}
              <View style={styles.arcContainer}>
                <View style={styles.arc} />
              </View>
            </View>
          </Animated.View>

          {/* Brand Name */}
          <Animated.View
            style={[
              styles.brandContainer,
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <Text style={styles.brandName}>Wealthwise</Text>
            <View style={styles.goldUnderline} />
          </Animated.View>

          {/* Tagline */}
          <Animated.View
            style={[
              styles.taglineContainer,
              {
                opacity: taglineAnim,
              },
            ]}
          >
            <Text style={styles.tagline}>Your Journey to Financial Independence</Text>
          </Animated.View>
        </Animated.View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowContainer: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
  },
  glow: {
    width: '100%',
    height: '100%',
    borderRadius: 100,
    opacity: 0.3,
  },
  logoContainer: {
    marginBottom: 30,
  },
  logo: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  pillarContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 8,
    zIndex: 1,
  },
  pillar: {
    width: 20,
    borderRadius: 10,
  },
  pillar1: {
    height: 45,
    backgroundColor: Colors.eucalyptus,
  },
  pillar2: {
    height: 60,
    backgroundColor: Colors.sageGreen,
  },
  pillar3: {
    height: 50,
    backgroundColor: Colors.deepSage,
  },
  arcContainer: {
    position: 'absolute',
    top: 0,
    width: 120,
    height: 60,
    overflow: 'hidden',
  },
  arc: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: Colors.softGold,
    borderBottomColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    transform: [{ rotate: '0deg' }],
    marginLeft: 10,
  },
  brandContainer: {
    alignItems: 'center',
    marginBottom: 15,
  },
  brandName: {
    fontSize: 42,
    fontWeight: '300',
    color: Colors.charcoal,
    letterSpacing: 2,
    fontFamily: 'serif',
  },
  goldUnderline: {
    width: 60,
    height: 2,
    backgroundColor: Colors.softGold,
    marginTop: 8,
    borderRadius: 1,
  },
  taglineContainer: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  tagline: {
    fontSize: 14,
    color: Colors.warmGray,
    letterSpacing: 1,
    textAlign: 'center',
    fontWeight: '400',
  },
});
