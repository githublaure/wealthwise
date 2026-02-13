import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';

interface ComparisonItem {
  id: string;
  name: string;
  optionA: { name: string; price: number; unit: string };
  optionB: { name: string; price: number; unit: string };
}

const defaultItems: ComparisonItem[] = [
  {
    id: '1',
    name: 'Eggs',
    optionA: { name: 'Organic Free-Range', price: 7.99, unit: 'dozen' },
    optionB: { name: 'Conventional', price: 4.49, unit: 'dozen' },
  },
  {
    id: '2',
    name: 'Milk',
    optionA: { name: 'Brand A (1L)', price: 3.99, unit: 'liter' },
    optionB: { name: 'Brand B (2L)', price: 6.99, unit: '2 liters' },
  },
  {
    id: '3',
    name: 'Rice',
    optionA: { name: 'Individual (1kg)', price: 4.99, unit: 'kg' },
    optionB: { name: 'Bulk (5kg)', price: 19.99, unit: '5kg' },
  },
  {
    id: '4',
    name: 'Chicken Breast',
    optionA: { name: 'Pre-packaged', price: 12.99, unit: 'kg' },
    optionB: { name: 'Butcher Counter', price: 10.99, unit: 'kg' },
  },
];

export default function FoodCostComparator() {
  const [items] = useState<ComparisonItem[]>(defaultItems);
  const [selectedItems, setSelectedItems] = useState<{ [key: string]: 'A' | 'B' }>({});

  const calculateSavings = () => {
    return items.reduce((total, item) => {
      const selected = selectedItems[item.id];
      if (!selected) return total;

      const priceA = item.optionA.price;
      const priceB = item.optionB.price;

      if (selected === 'B' && priceB < priceA) {
        return total + (priceA - priceB);
      } else if (selected === 'A' && priceA < priceB) {
        return total + (priceB - priceA);
      }
      return total;
    }, 0);
  };

  const handleSelect = (itemId: string, option: 'A' | 'B') => {
    setSelectedItems((prev) => ({ ...prev, [itemId]: option }));
  };

  const renderComparisonCard = (item: ComparisonItem) => {
    const selected = selectedItems[item.id];
    const savings = Math.abs(item.optionA.price - item.optionB.price);
    const cheaperOption = item.optionA.price < item.optionB.price ? 'A' : 'B';

    return (
      <View key={item.id} style={styles.comparisonCard}>
        <Text style={styles.itemName}>{item.name}</Text>

        <View style={styles.optionsContainer}>
          <TouchableOpacity
            style={[
              styles.optionCard,
              selected === 'A' && styles.selectedOption,
              cheaperOption === 'A' && styles.betterOption,
            ]}
            onPress={() => handleSelect(item.id, 'A')}
          >
            {cheaperOption === 'A' && (
              <View style={styles.savingsBadge}>
                <Ionicons name="leaf" size={12} color={Colors.white} />
                <Text style={styles.savingsBadgeText}>Best Value</Text>
              </View>
            )}
            <Text style={styles.optionName}>{item.optionA.name}</Text>
            <Text style={styles.optionPrice}>${item.optionA.price.toFixed(2)}</Text>
            <Text style={styles.optionUnit}>per {item.optionA.unit}</Text>
          </TouchableOpacity>

          <Text style={styles.vsText}>vs</Text>

          <TouchableOpacity
            style={[
              styles.optionCard,
              selected === 'B' && styles.selectedOption,
              cheaperOption === 'B' && styles.betterOption,
            ]}
            onPress={() => handleSelect(item.id, 'B')}
          >
            {cheaperOption === 'B' && (
              <View style={styles.savingsBadge}>
                <Ionicons name="leaf" size={12} color={Colors.white} />
                <Text style={styles.savingsBadgeText}>Best Value</Text>
              </View>
            )}
            <Text style={styles.optionName}>{item.optionB.name}</Text>
            <Text style={styles.optionPrice}>${item.optionB.price.toFixed(2)}</Text>
            <Text style={styles.optionUnit}>per {item.optionB.unit}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.savingsInfo}>
          <Ionicons name="trending-down" size={16} color={Colors.deepSage} />
          <Text style={styles.savingsText}>Save ${savings.toFixed(2)} with {item[`option${cheaperOption}`].name}</Text>
        </View>
      </View>
    );
  };

  const totalSavings = calculateSavings();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons name="cart-outline" size={24} color={Colors.deepSage} />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.title}>Food Cost Comparator</Text>
          <Text style={styles.subtitle}>Smart shopping for better savings</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {items.map(renderComparisonCard)}

        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Ionicons name="wallet" size={28} color={Colors.softGold} />
            <Text style={styles.summaryTitle}>Your Smart Choices</Text>
          </View>
          <Text style={styles.summarySubtitle}>
            Estimated savings based on your selections
          </Text>
          <Text style={styles.savingsAmount}>${totalSavings.toFixed(2)}</Text>
          <Text style={styles.savingsPeriod}>per shopping trip</Text>

          {totalSavings > 0 && (
            <View style={styles.projectionContainer}>
              <View style={styles.projectionItem}>
                <Text style={styles.projectionValue}>${(totalSavings * 4).toFixed(0)}</Text>
                <Text style={styles.projectionLabel}>Monthly</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.projectionItem}>
                <Text style={styles.projectionValue}>${(totalSavings * 52).toFixed(0)}</Text>
                <Text style={styles.projectionLabel}>Yearly</Text>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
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
    backgroundColor: Colors.softCream,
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
  scrollView: {
    maxHeight: 500,
  },
  scrollContent: {
    paddingBottom: 10,
  },
  comparisonCard: {
    backgroundColor: Colors.lightCream,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  itemName: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 16,
    fontFamily: 'System',
  },
  optionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  optionCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 14,
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  selectedOption: {
    borderColor: Colors.sageGreen,
  },
  betterOption: {
    backgroundColor: Colors.softCream,
  },
  savingsBadge: {
    position: 'absolute',
    top: -8,
    right: 8,
    backgroundColor: Colors.deepSage,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  savingsBadgeText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '600',
  },
  optionName: {
    fontSize: 13,
    color: Colors.charcoal,
    fontWeight: '500',
    marginBottom: 6,
  },
  optionPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.deepSage,
    marginBottom: 2,
  },
  optionUnit: {
    fontSize: 11,
    color: Colors.warmGray,
  },
  vsText: {
    fontSize: 12,
    color: Colors.warmGray,
    fontWeight: '600',
    marginHorizontal: 8,
  },
  savingsInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.white,
    padding: 10,
    borderRadius: 8,
  },
  savingsText: {
    fontSize: 13,
    color: Colors.deepSage,
    fontWeight: '500',
  },
  summaryCard: {
    backgroundColor: Colors.lightCream,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.softGold,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.charcoal,
    fontFamily: 'System',
  },
  summarySubtitle: {
    fontSize: 13,
    color: Colors.warmGray,
    marginBottom: 16,
  },
  savingsAmount: {
    fontSize: 48,
    fontWeight: '700',
    color: Colors.softGold,
    fontFamily: 'System',
  },
  savingsPeriod: {
    fontSize: 14,
    color: Colors.warmGray,
    marginTop: 4,
    marginBottom: 20,
  },
  projectionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
  },
  projectionItem: {
    alignItems: 'center',
    flex: 1,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.sageGreen,
    opacity: 0.3,
  },
  projectionValue: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.deepSage,
    marginBottom: 4,
  },
  projectionLabel: {
    fontSize: 12,
    color: Colors.warmGray,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
