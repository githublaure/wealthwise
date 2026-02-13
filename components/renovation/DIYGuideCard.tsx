import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { DIYTip } from '@/types/renovation';

interface DIYGuideCardProps {
  tip: DIYTip;
  onPress?: () => void;
}

export default function DIYGuideCard({ tip, onPress }: DIYGuideCardProps) {
  const getDifficultyColor = () => {
    switch (tip.difficulty) {
      case 'Easy':
        return Colors.success;
      case 'Medium':
        return Colors.warning;
      case 'Hard':
        return Colors.error;
    }
  };

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
      onPress={onPress}
    >
      <View style={styles.header}>
        <Text style={styles.title}>{tip.title}</Text>
        <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor() }]}>
          <Text style={styles.difficultyText}>{tip.difficulty}</Text>
        </View>
      </View>

      <Text style={styles.description} numberOfLines={2}>
        {tip.description}
      </Text>

      <View style={styles.footer}>
        <View style={styles.metric}>
          <Ionicons name="cash-outline" size={16} color={Colors.eucalyptus} />
          <Text style={styles.metricText}>${tip.estimatedCost}</Text>
        </View>
        <View style={styles.metric}>
          <Ionicons name="trending-up" size={16} color={Colors.softGold} />
          <Text style={styles.metricText}>+{tip.valueImpact}% value</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: Colors.charcoal,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.charcoal,
    flex: 1,
    marginRight: 8,
    fontFamily: 'System',
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  difficultyText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    color: Colors.warmGray,
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metric: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metricText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.charcoal,
  },
});
