import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle } from 'react-native-svg';

interface SavingsData {
  foodSavings: number;
  mealPlanSavings: number;
  tipsSavings: number;
}

interface ProgressGaugeProps {
  progress: number;
  size: number;
  strokeWidth: number;
  color: string;
  label: string;
  amount: number;
}

function ProgressGauge({ progress, size, strokeWidth, color, label, amount }: ProgressGaugeProps) {
  const [animatedValue] = useState(new Animated.Value(0));
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: strokeDashoffset,
      duration: 1500,
      useNativeDriver: true,
    }).start();
  }, [strokeDashoffset, animatedValue]);

  return (
    <View style={styles.gaugeContainer}>
      <Svg width={size} height={size} style={styles.gaugeSvg}>
        {/* Background Circle */}
        <Circle
          stroke={Colors.lightCream}
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        {/* Progress Circle */}
        <Circle
          stroke={color}
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={styles.gaugeContent}>
        <Text style={styles.gaugeAmount}>${amount.toFixed(0)}</Text>
        <Text style={styles.gaugeLabel}>{label}</Text>
      </View>
    </View>
  );
}

export default function SavingsProgressTracker() {
  const [savingsData] = useState<SavingsData>({
    foodSavings: 47.5,
    mealPlanSavings: 125.0,
    tipsSavings: 68.0,
  });

  const totalSavings = savingsData.foodSavings + savingsData.mealPlanSavings + savingsData.tipsSavings;
  const monthlyGoal = 300;
  const goalProgress = Math.min((totalSavings / monthlyGoal) * 100, 100);

  const achievements = [
    {
      id: '1',
      icon: 'trophy',
      title: 'Smart Shopper',
      description: 'Saved on 10+ comparisons',
      unlocked: true,
    },
    {
      id: '2',
      icon: 'restaurant',
      title: 'Meal Master',
      description: 'Planned 5+ budget meals',
      unlocked: true,
    },
    {
      id: '3',
      icon: 'star',
      title: 'Savings Streak',
      description: '7 days of daily actions',
      unlocked: false,
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons name="trending-up" size={24} color={Colors.softGold} />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.title}>Savings Progress</Text>
          <Text style={styles.subtitle}>Your journey to financial freedom</Text>
        </View>
      </View>

      <View style={styles.totalCard}>
        <View style={styles.totalHeader}>
          <Ionicons name="wallet" size={32} color={Colors.softGold} />
          <View style={styles.totalHeaderText}>
            <Text style={styles.totalLabel}>Total Saved This Month</Text>
            <Text style={styles.totalAmount}>${totalSavings.toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.goalProgress}>
          <View style={styles.goalHeader}>
            <Text style={styles.goalLabel}>Monthly Goal Progress</Text>
            <Text style={styles.goalPercentage}>{goalProgress.toFixed(0)}%</Text>
          </View>
          <View style={styles.progressBarContainer}>
            <View style={[styles.progressBar, { width: `${goalProgress}%` }]} />
          </View>
          <Text style={styles.goalText}>
            ${(monthlyGoal - totalSavings).toFixed(2)} to reach ${monthlyGoal} goal
          </Text>
        </View>
      </View>

      <View style={styles.breakdownSection}>
        <Text style={styles.sectionTitle}>Savings Breakdown</Text>
        <View style={styles.gaugesContainer}>
          <ProgressGauge
            progress={(savingsData.foodSavings / totalSavings) * 100}
            size={110}
            strokeWidth={10}
            color={Colors.eucalyptus}
            label="Food"
            amount={savingsData.foodSavings}
          />
          <ProgressGauge
            progress={(savingsData.mealPlanSavings / totalSavings) * 100}
            size={110}
            strokeWidth={10}
            color={Colors.softGold}
            label="Meals"
            amount={savingsData.mealPlanSavings}
          />
          <ProgressGauge
            progress={(savingsData.tipsSavings / totalSavings) * 100}
            size={110}
            strokeWidth={10}
            color={Colors.deepSage}
            label="Tips"
            amount={savingsData.tipsSavings}
          />
        </View>
      </View>

      <View style={styles.achievementsSection}>
        <View style={styles.achievementsHeader}>
          <Ionicons name="ribbon" size={20} color={Colors.softGold} />
          <Text style={styles.sectionTitle}>Achievements</Text>
        </View>
        <View style={styles.achievementsList}>
          {achievements.map((achievement) => (
            <View
              key={achievement.id}
              style={[
                styles.achievementCard,
                !achievement.unlocked && styles.achievementLocked,
              ]}
            >
              <View
                style={[
                  styles.achievementIcon,
                  !achievement.unlocked && styles.achievementIconLocked,
                ]}
              >
                <Ionicons
                  name={achievement.icon as any}
                  size={24}
                  color={achievement.unlocked ? Colors.softGold : Colors.warmGray}
                />
              </View>
              <View style={styles.achievementContent}>
                <Text
                  style={[
                    styles.achievementTitle,
                    !achievement.unlocked && styles.achievementTitleLocked,
                  ]}
                >
                  {achievement.title}
                </Text>
                <Text style={styles.achievementDescription}>{achievement.description}</Text>
              </View>
              {achievement.unlocked && (
                <Ionicons name="checkmark-circle" size={24} color={Colors.success} />
              )}
            </View>
          ))}
        </View>
      </View>

      <View style={styles.projectionsCard}>
        <Text style={styles.projectionsTitle}>At this rate, you will save</Text>
        <View style={styles.projectionsGrid}>
          <View style={styles.projectionItem}>
            <Text style={styles.projectionValue}>${(totalSavings * 3).toFixed(0)}</Text>
            <Text style={styles.projectionPeriod}>In 3 months</Text>
          </View>
          <View style={styles.projectionDivider} />
          <View style={styles.projectionItem}>
            <Text style={styles.projectionValue}>${(totalSavings * 12).toFixed(0)}</Text>
            <Text style={styles.projectionPeriod}>In 1 year</Text>
          </View>
        </View>
        <View style={styles.motivationContainer}>
          <Ionicons name="rocket" size={20} color={Colors.softGold} />
          <Text style={styles.motivationText}>
            Keep up the great work! Small daily actions lead to big results.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 20,
    shadowColor: Colors.charcoal,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    marginBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.lightCream,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.charcoal,
    fontFamily: 'System',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.warmGray,
  },
  totalCard: {
    backgroundColor: Colors.lightCream,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: Colors.softGold,
  },
  totalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 20,
  },
  totalHeaderText: {
    flex: 1,
  },
  totalLabel: {
    fontSize: 14,
    color: Colors.warmGray,
    marginBottom: 6,
  },
  totalAmount: {
    fontSize: 36,
    fontWeight: '700',
    color: Colors.softGold,
    fontFamily: 'System',
  },
  goalProgress: {
    gap: 10,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  goalLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.charcoal,
  },
  goalPercentage: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.deepSage,
  },
  progressBarContainer: {
    height: 12,
    backgroundColor: Colors.white,
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: Colors.deepSage,
    borderRadius: 6,
  },
  goalText: {
    fontSize: 13,
    color: Colors.warmGray,
  },
  breakdownSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 16,
    fontFamily: 'System',
  },
  gaugesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: Colors.lightCream,
    borderRadius: 16,
    padding: 20,
  },
  gaugeContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  gaugeSvg: {
    transform: [{ rotate: '0deg' }],
  },
  gaugeContent: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -40 }, { translateY: -25 }],
    alignItems: 'center',
    width: 80,
  },
  gaugeAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.charcoal,
    marginBottom: 2,
  },
  gaugeLabel: {
    fontSize: 12,
    color: Colors.warmGray,
    fontWeight: '500',
  },
  achievementsSection: {
    marginBottom: 20,
  },
  achievementsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  achievementsList: {
    gap: 10,
  },
  achievementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.lightCream,
    borderRadius: 12,
    padding: 14,
    gap: 12,
  },
  achievementLocked: {
    opacity: 0.5,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  achievementIconLocked: {
    backgroundColor: Colors.lightCream,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 4,
  },
  achievementTitleLocked: {
    color: Colors.warmGray,
  },
  achievementDescription: {
    fontSize: 13,
    color: Colors.warmGray,
  },
  projectionsCard: {
    backgroundColor: Colors.lightCream,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  projectionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 16,
  },
  projectionsGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  projectionItem: {
    alignItems: 'center',
    flex: 1,
  },
  projectionDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.sageGreen,
    opacity: 0.3,
  },
  projectionValue: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.deepSage,
    marginBottom: 4,
  },
  projectionPeriod: {
    fontSize: 13,
    color: Colors.warmGray,
  },
  motivationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.white,
    padding: 14,
    borderRadius: 10,
  },
  motivationText: {
    flex: 1,
    fontSize: 14,
    color: Colors.charcoal,
    lineHeight: 20,
  },
});
