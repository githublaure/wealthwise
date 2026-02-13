import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Slider from '@react-native-community/slider';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

interface GrowthSimulatorProps {
  initialDailySavings?: number;
}

export default function GrowthSimulator({ initialDailySavings = 10 }: GrowthSimulatorProps) {
  const [dailySavings, setDailySavings] = useState(initialDailySavings);
  const [selectedPeriod, setSelectedPeriod] = useState<5 | 10 | 20>(10);

  // Simple growth calculation (5% annual growth rate)
  const calculateGrowth = (daily: number, years: number): number => {
    const annualRate = 0.05;
    const monthlyContribution = daily * 30;
    const months = years * 12;

    let futureValue = 0;
    for (let month = 0; month < months; month++) {
      futureValue = (futureValue + monthlyContribution) * (1 + annualRate / 12);
    }

    return Math.round(futureValue);
  };

  const growth5 = calculateGrowth(dailySavings, 5);
  const growth10 = calculateGrowth(dailySavings, 10);
  const growth20 = calculateGrowth(dailySavings, 20);

  const getCurrentGrowth = () => {
    switch (selectedPeriod) {
      case 5:
        return growth5;
      case 10:
        return growth10;
      case 20:
        return growth20;
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>The Power of Time</Text>
        <Text style={styles.subtitle}>
          Watch your daily commitment grow into your Future Freedom Fund
        </Text>
      </View>

      {/* Daily Savings Input */}
      <View style={styles.inputCard}>
        <Text style={styles.inputLabel}>Your Daily Savings</Text>
        <Text style={styles.inputAmount}>{formatCurrency(dailySavings)}</Text>
        <Slider
          style={styles.slider}
          minimumValue={1}
          maximumValue={100}
          step={1}
          value={dailySavings}
          onValueChange={setDailySavings}
          minimumTrackTintColor={Colors.softGold}
          maximumTrackTintColor={Colors.sageGreen}
          thumbTintColor={Colors.softGold}
        />
        <View style={styles.sliderLabels}>
          <Text style={styles.sliderLabel}>$1</Text>
          <Text style={styles.sliderLabel}>$100</Text>
        </View>
      </View>

      {/* Time Period Selector */}
      <View style={styles.periodSelector}>
        {[5, 10, 20].map((period) => (
          <TouchableOpacity
            key={period}
            style={[
              styles.periodButton,
              selectedPeriod === period && styles.periodButtonActive,
            ]}
            onPress={() => setSelectedPeriod(period as 5 | 10 | 20)}
          >
            <Text
              style={[
                styles.periodButtonText,
                selectedPeriod === period && styles.periodButtonTextActive,
              ]}
            >
              {period} Years
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Growth Visualization */}
      <LinearGradient
        colors={[Colors.softGold + '20', Colors.goldAccent + '10']}
        style={styles.growthCard}
      >
        <View style={styles.growthHeader}>
          <Ionicons name="trending-up" size={32} color={Colors.softGold} />
          <Text style={styles.growthLabel}>Your Future Freedom Fund</Text>
        </View>

        <Text style={styles.growthAmount}>{formatCurrency(getCurrentGrowth())}</Text>

        <View style={styles.breakdownContainer}>
          <View style={styles.breakdownItem}>
            <Text style={styles.breakdownLabel}>Total Saved</Text>
            <Text style={styles.breakdownValue}>
              {formatCurrency(dailySavings * 365 * selectedPeriod)}
            </Text>
          </View>
          <View style={styles.breakdownDivider} />
          <View style={styles.breakdownItem}>
            <Text style={styles.breakdownLabel}>Growth Added</Text>
            <Text style={[styles.breakdownValue, { color: Colors.eucalyptus }]}>
              {formatCurrency(getCurrentGrowth() - dailySavings * 365 * selectedPeriod)}
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* Visual Growth Bars */}
      <View style={styles.barsContainer}>
        <View style={styles.barItem}>
          <View style={styles.barWrapper}>
            <View
              style={[
                styles.bar,
                {
                  height: `${(growth5 / growth20) * 100}%`,
                  backgroundColor: selectedPeriod === 5 ? Colors.softGold : Colors.sageGreen,
                },
              ]}
            />
          </View>
          <Text style={styles.barLabel}>5 Years</Text>
          <Text style={styles.barValue}>{formatCurrency(growth5)}</Text>
        </View>

        <View style={styles.barItem}>
          <View style={styles.barWrapper}>
            <View
              style={[
                styles.bar,
                {
                  height: `${(growth10 / growth20) * 100}%`,
                  backgroundColor: selectedPeriod === 10 ? Colors.softGold : Colors.sageGreen,
                },
              ]}
            />
          </View>
          <Text style={styles.barLabel}>10 Years</Text>
          <Text style={styles.barValue}>{formatCurrency(growth10)}</Text>
        </View>

        <View style={styles.barItem}>
          <View style={styles.barWrapper}>
            <View
              style={[
                styles.bar,
                {
                  height: '100%',
                  backgroundColor: selectedPeriod === 20 ? Colors.softGold : Colors.sageGreen,
                },
              ]}
            />
          </View>
          <Text style={styles.barLabel}>20 Years</Text>
          <Text style={styles.barValue}>{formatCurrency(growth20)}</Text>
        </View>
      </View>

      <View style={styles.insightCard}>
        <Ionicons name="bulb" size={20} color={Colors.softGold} />
        <Text style={styles.insightText}>
          Time is your greatest ally. Starting today, even small amounts can grow into significant
          wealth that supports your dreams and independence.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.charcoal,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.warmGray,
    lineHeight: 22,
  },
  inputCard: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    shadowColor: Colors.charcoal,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  inputLabel: {
    fontSize: 14,
    color: Colors.warmGray,
    marginBottom: 8,
    textAlign: 'center',
  },
  inputAmount: {
    fontSize: 48,
    fontWeight: '700',
    color: Colors.softGold,
    textAlign: 'center',
    marginBottom: 16,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  sliderLabel: {
    fontSize: 12,
    color: Colors.warmGray,
  },
  periodSelector: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: Colors.white,
    borderWidth: 2,
    borderColor: Colors.sageGreen,
    alignItems: 'center',
  },
  periodButtonActive: {
    backgroundColor: Colors.eucalyptus,
    borderColor: Colors.eucalyptus,
  },
  periodButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.eucalyptus,
  },
  periodButtonTextActive: {
    color: Colors.white,
  },
  growthCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: Colors.softGold,
  },
  growthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  growthLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.charcoal,
  },
  growthAmount: {
    fontSize: 42,
    fontWeight: '700',
    color: Colors.softGold,
    marginBottom: 20,
  },
  breakdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  breakdownItem: {
    flex: 1,
  },
  breakdownDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.sageGreen,
    marginHorizontal: 16,
  },
  breakdownLabel: {
    fontSize: 12,
    color: Colors.warmGray,
    marginBottom: 6,
  },
  breakdownValue: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.charcoal,
  },
  barsContainer: {
    flexDirection: 'row',
    gap: 16,
    height: 200,
    marginBottom: 20,
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 20,
    shadowColor: Colors.charcoal,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  barItem: {
    flex: 1,
    alignItems: 'center',
  },
  barWrapper: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-end',
    marginBottom: 12,
  },
  bar: {
    width: '100%',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    minHeight: 20,
  },
  barLabel: {
    fontSize: 12,
    color: Colors.warmGray,
    marginBottom: 4,
    textAlign: 'center',
  },
  barValue: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.charcoal,
    textAlign: 'center',
  },
  insightCard: {
    flexDirection: 'row',
    backgroundColor: Colors.lightCream,
    borderRadius: 16,
    padding: 16,
    gap: 12,
    borderLeftWidth: 4,
    borderLeftColor: Colors.softGold,
  },
  insightText: {
    flex: 1,
    fontSize: 14,
    color: Colors.charcoal,
    lineHeight: 20,
  },
});
