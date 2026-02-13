import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Gradients } from '@/constants/Colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function PropertyScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={Gradients.primaryBackground}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: insets.top + 20 },
          ]}
        >
          <Text style={styles.title}>Property Renovation</Text>
          <Text style={styles.subtitle}>
            Increase your property value through smart improvements
          </Text>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Your Property Portfolio</Text>
            <Text style={styles.cardDescription}>
              Track renovations and improvements that increase your property&apos;s value and equity.
            </Text>
          </View>
        </ScrollView>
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
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.warmGray,
    marginBottom: 30,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: Colors.charcoal,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 10,
  },
  cardDescription: {
    fontSize: 14,
    color: Colors.warmGray,
    lineHeight: 20,
  },
});
