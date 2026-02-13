import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { LinearGradient } from 'expo-linear-gradient';
import DIYGuideCard from '@/components/renovation/DIYGuideCard';
import { DIYTip } from '@/types/renovation';

const DIY_TIPS: DIYTip[] = [
  {
    id: '1',
    title: 'Cabinet Painting',
    description:
      'Transform your kitchen with fresh cabinet paint. Choose neutral colors for broad appeal and increased value.',
    difficulty: 'Easy',
    estimatedCost: 200,
    valueImpact: 5,
  },
  {
    id: '2',
    title: 'Smart Lighting Installation',
    description:
      'Upgrade to smart LED bulbs and dimmer switches. Increases energy efficiency and modern appeal.',
    difficulty: 'Easy',
    estimatedCost: 150,
    valueImpact: 3,
  },
  {
    id: '3',
    title: 'Hardware Refresh',
    description:
      'Replace outdated cabinet handles, door knobs, and faucets with modern finishes like brushed nickel or matte black.',
    difficulty: 'Easy',
    estimatedCost: 180,
    valueImpact: 4,
  },
  {
    id: '4',
    title: 'Landscaping & Curb Appeal',
    description:
      'Add mulch, trim bushes, plant flowers, and maintain the lawn. First impressions significantly impact property value.',
    difficulty: 'Easy',
    estimatedCost: 250,
    valueImpact: 8,
  },
  {
    id: '5',
    title: 'Fresh Paint',
    description:
      'A fresh coat of neutral paint throughout the home. One of the highest ROI improvements you can make.',
    difficulty: 'Medium',
    estimatedCost: 500,
    valueImpact: 7,
  },
  {
    id: '6',
    title: 'Bathroom Caulking & Grout',
    description:
      'Re-caulk tubs, sinks, and refresh grout. Makes bathrooms look clean and well-maintained.',
    difficulty: 'Easy',
    estimatedCost: 80,
    valueImpact: 3,
  },
  {
    id: '7',
    title: 'Energy-Efficient Upgrades',
    description:
      'Install programmable thermostat, weatherstripping, and improve insulation. Reduces bills and increases appeal.',
    difficulty: 'Medium',
    estimatedCost: 350,
    valueImpact: 6,
  },
  {
    id: '8',
    title: 'Modern Light Fixtures',
    description:
      'Replace outdated light fixtures with contemporary designs. Instant modernization for any room.',
    difficulty: 'Easy',
    estimatedCost: 200,
    valueImpact: 4,
  },
  {
    id: '9',
    title: 'Garage Door Replacement',
    description:
      'New garage door significantly boosts curb appeal. One of the best ROI home improvements.',
    difficulty: 'Hard',
    estimatedCost: 1500,
    valueImpact: 10,
  },
  {
    id: '10',
    title: 'Kitchen Backsplash',
    description:
      'Install a modern tile backsplash. Protects walls and adds a stylish focal point to your kitchen.',
    difficulty: 'Medium',
    estimatedCost: 400,
    valueImpact: 6,
  },
  {
    id: '11',
    title: 'Window Treatments',
    description:
      'Add modern blinds or curtains. Improves energy efficiency and adds style to every room.',
    difficulty: 'Easy',
    estimatedCost: 300,
    valueImpact: 3,
  },
  {
    id: '12',
    title: 'Deck Staining & Sealing',
    description:
      'Refresh outdoor decking with stain and sealant. Protects wood and enhances outdoor living spaces.',
    difficulty: 'Medium',
    estimatedCost: 250,
    valueImpact: 5,
  },
];

export default function DIYGuideScreen() {
  const [filterDifficulty, setFilterDifficulty] = useState<
    'All' | 'Easy' | 'Medium' | 'Hard'
  >('All');

  const filteredTips =
    filterDifficulty === 'All'
      ? DIY_TIPS
      : DIY_TIPS.filter((tip) => tip.difficulty === filterDifficulty);

  const totalPotentialValue = filteredTips.reduce(
    (sum, tip) => sum + tip.valueImpact,
    0
  );
  const totalEstimatedCost = filteredTips.reduce(
    (sum, tip) => sum + tip.estimatedCost,
    0
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.eucalyptus, Colors.sageGreen]}
        style={styles.header}
      >
        <Ionicons name="construct" size={28} color={Colors.white} />
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>DIY Renovation Guide</Text>
          <Text style={styles.headerSubtitle}>
            High-impact improvements on a budget
          </Text>
        </View>
      </LinearGradient>

      {/* Summary Stats */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryValue}>{filteredTips.length}</Text>
          <Text style={styles.summaryLabel}>Projects</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryValue}>
            ${totalEstimatedCost.toLocaleString()}
          </Text>
          <Text style={styles.summaryLabel}>Total Cost</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryValue}>+{totalPotentialValue}%</Text>
          <Text style={styles.summaryLabel}>Value Added</Text>
        </View>
      </View>

      {/* Difficulty Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {(['All', 'Easy', 'Medium', 'Hard'] as const).map((difficulty) => (
          <Pressable
            key={difficulty}
            style={[
              styles.filterButton,
              filterDifficulty === difficulty && styles.filterButtonActive,
            ]}
            onPress={() => setFilterDifficulty(difficulty)}
          >
            <Text
              style={[
                styles.filterButtonText,
                filterDifficulty === difficulty && styles.filterButtonTextActive,
              ]}
            >
              {difficulty}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* DIY Tips List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {filteredTips.map((tip) => (
          <DIYGuideCard key={tip.id} tip={tip} />
        ))}

        {/* Bottom Info */}
        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={20} color={Colors.eucalyptus} />
          <Text style={styles.infoText}>
            DIY projects can save 40-60% compared to hiring contractors. Start with
            easy projects to build confidence!
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.softCream,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 12,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: Colors.white,
    fontFamily: 'System',
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.lightCream,
    marginTop: 4,
  },
  summaryContainer: {
    flexDirection: 'row',
    padding: 20,
    paddingBottom: 12,
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.eucalyptus,
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 11,
    color: Colors.warmGray,
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  filterContent: {
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.sageGreen,
  },
  filterButtonActive: {
    backgroundColor: Colors.eucalyptus,
    borderColor: Colors.deepSage,
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.charcoal,
  },
  filterButtonTextActive: {
    color: Colors.white,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 8,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
    gap: 12,
    borderLeftWidth: 3,
    borderLeftColor: Colors.eucalyptus,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: Colors.warmGray,
    lineHeight: 18,
  },
});
