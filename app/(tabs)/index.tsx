import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Gradients } from '@/constants/Colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function DashboardScreen() {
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
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.greeting}>Good Morning</Text>
            <Text style={styles.userName}>Welcome to Wealthwise</Text>
          </View>

          {/* Summary Cards */}
          <View style={styles.summaryContainer}>
            <View style={[styles.card, styles.primaryCard]}>
              <Text style={styles.cardLabel}>Total Balance</Text>
              <Text style={styles.cardAmount}>$0.00</Text>
              <Text style={styles.cardSubtext}>Ready to start your journey</Text>
            </View>

            <View style={styles.row}>
              <View style={[styles.card, styles.smallCard]}>
                <Text style={styles.smallCardLabel}>Daily Savings</Text>
                <Text style={styles.smallCardAmount}>$0.00</Text>
              </View>
              <View style={[styles.card, styles.smallCard]}>
                <Text style={styles.smallCardLabel}>This Month</Text>
                <Text style={styles.smallCardAmount}>$0.00</Text>
              </View>
            </View>
          </View>

          {/* Three Pillars */}
          <View style={styles.pillarsContainer}>
            <Text style={styles.sectionTitle}>Your Financial Pillars</Text>

            <View style={styles.pillarCard}>
              <View style={[styles.pillarIcon, { backgroundColor: Colors.eucalyptus }]}>
                <Text style={styles.pillarEmoji}>💰</Text>
              </View>
              <View style={styles.pillarContent}>
                <Text style={styles.pillarTitle}>Daily Savings</Text>
                <Text style={styles.pillarDescription}>
                  Build wealth consistently, one day at a time
                </Text>
              </View>
            </View>

            <View style={styles.pillarCard}>
              <View style={[styles.pillarIcon, { backgroundColor: Colors.sageGreen }]}>
                <Text style={styles.pillarEmoji}>🏡</Text>
              </View>
              <View style={styles.pillarContent}>
                <Text style={styles.pillarTitle}>Property Renovation</Text>
                <Text style={styles.pillarDescription}>
                  Increase your property value through smart improvements
                </Text>
              </View>
            </View>

            <View style={styles.pillarCard}>
              <View style={[styles.pillarIcon, { backgroundColor: Colors.deepSage }]}>
                <Text style={styles.pillarEmoji}>📈</Text>
              </View>
              <View style={styles.pillarContent}>
                <Text style={styles.pillarTitle}>Investment Growth</Text>
                <Text style={styles.pillarDescription}>
                  Grow your wealth through strategic investments
                </Text>
              </View>
            </View>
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
  header: {
    marginBottom: 30,
  },
  greeting: {
    fontSize: 16,
    color: Colors.warmGray,
    marginBottom: 5,
  },
  userName: {
    fontSize: 28,
    fontWeight: '600',
    color: Colors.charcoal,
    letterSpacing: 0.5,
  },
  summaryContainer: {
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
  primaryCard: {
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: Colors.softGold,
  },
  cardLabel: {
    fontSize: 14,
    color: Colors.warmGray,
    marginBottom: 8,
  },
  cardAmount: {
    fontSize: 36,
    fontWeight: '700',
    color: Colors.charcoal,
    marginBottom: 5,
  },
  cardSubtext: {
    fontSize: 13,
    color: Colors.eucalyptus,
    fontStyle: 'italic',
  },
  row: {
    flexDirection: 'row',
    gap: 15,
  },
  smallCard: {
    flex: 1,
  },
  smallCardLabel: {
    fontSize: 12,
    color: Colors.warmGray,
    marginBottom: 8,
  },
  smallCardAmount: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.charcoal,
  },
  pillarsContainer: {
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 20,
    letterSpacing: 0.5,
  },
  pillarCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 15,
    shadowColor: Colors.charcoal,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  pillarIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  pillarEmoji: {
    fontSize: 24,
  },
  pillarContent: {
    flex: 1,
    justifyContent: 'center',
  },
  pillarTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 4,
  },
  pillarDescription: {
    fontSize: 13,
    color: Colors.warmGray,
    lineHeight: 18,
  },
});
