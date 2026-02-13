import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Gradients } from '@/constants/Colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FoodCostComparator from '@/components/savings/FoodCostComparator';
import BudgetMealPlanner from '@/components/savings/BudgetMealPlanner';
import AISavingsTips from '@/components/savings/AISavingsTips';
import SavingsProgressTracker from '@/components/savings/SavingsProgressTracker';

export default function SavingsScreen() {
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
            { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 100 },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.headerSection}>
            <Text style={styles.title}>Daily Savings</Text>
            <Text style={styles.subtitle}>Build wealth consistently, one day at a time</Text>
          </View>

          <SavingsProgressTracker />
          <FoodCostComparator />
          <BudgetMealPlanner />
          <AISavingsTips />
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
  },
  headerSection: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.charcoal,
    marginBottom: 8,
    fontFamily: 'System',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.warmGray,
    lineHeight: 22,
  },
});
