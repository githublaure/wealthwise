import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Gradients } from '@/constants/Colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';

interface ToolCardProps {
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  route: string;
  gradient: readonly string[];
}

function ToolCard({ title, description, icon, route, gradient }: ToolCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.toolCard, pressed && styles.toolCardPressed]}
      onPress={() => router.push(route as any)}
    >
      <LinearGradient colors={gradient as any} style={styles.toolCardGradient}>
        <Ionicons name={icon} size={32} color={Colors.white} />
      </LinearGradient>
      <View style={styles.toolCardContent}>
        <Text style={styles.toolCardTitle}>{title}</Text>
        <Text style={styles.toolCardDescription}>{description}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={Colors.warmGray} />
    </Pressable>
  );
}

export default function PropertyDashboard() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <LinearGradient colors={Gradients.primaryBackground} style={styles.gradient}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Renovation & Wealth</Text>
            <Text style={styles.subtitle}>
              Smart property improvements that build equity
            </Text>
          </View>

          {/* Quick Stats */}
          <View style={styles.statsContainer}>
            <LinearGradient
              colors={[Colors.eucalyptus, Colors.sageGreen]}
              style={styles.statCard}
            >
              <Ionicons name="home" size={24} color={Colors.white} />
              <Text style={styles.statValue}>$247K</Text>
              <Text style={styles.statLabel}>Property Value</Text>
            </LinearGradient>

            <LinearGradient
              colors={[Colors.softGold, Colors.goldAccent]}
              style={styles.statCard}
            >
              <Ionicons name="trending-up" size={24} color={Colors.white} />
              <Text style={styles.statValue}>+12%</Text>
              <Text style={styles.statLabel}>Equity Growth</Text>
            </LinearGradient>
          </View>

          {/* Tools Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Planning Tools</Text>

            <ToolCard
              title="Budget Planner"
              description="Track renovation costs & stay on budget"
              icon="calculator"
              route="/(tabs)/property/budget-planner"
              gradient={Gradients.greenGrowth}
            />

            <ToolCard
              title="ROI Calculator"
              description="Calculate return on property improvements"
              icon="analytics"
              route="/(tabs)/property/roi-calculator"
              gradient={Gradients.accentGlow}
            />

            <ToolCard
              title="Quote Comparison"
              description="Compare contractor quotes side-by-side"
              icon="document-text"
              route="/(tabs)/property/quote-comparison"
              gradient={[Colors.deepSage, Colors.eucalyptus]}
            />
          </View>

          {/* DIY & AI Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Expert Guidance</Text>

            <ToolCard
              title="DIY Renovation Guide"
              description="High-impact, low-cost improvement tips"
              icon="construct"
              route="/(tabs)/property/diy-guide"
              gradient={[Colors.eucalyptus, Colors.sageGreen]}
            />

            <ToolCard
              title="AI Renovation Consultant"
              description="Get expert advice powered by AI"
              icon="sparkles"
              route="/(tabs)/property/ai-consultant"
              gradient={[Colors.softGold, Colors.goldAccent]}
            />
          </View>

          {/* Info Card */}
          <View style={styles.infoCard}>
            <Ionicons name="information-circle" size={24} color={Colors.eucalyptus} />
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Smart Renovation Tip</Text>
              <Text style={styles.infoText}>
                Focus on curb appeal and kitchen updates for the highest ROI. These
                improvements typically return 70-85% of your investment.
              </Text>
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
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 8,
    fontFamily: 'System',
  },
  subtitle: {
    fontSize: 16,
    color: Colors.warmGray,
    lineHeight: 22,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: Colors.charcoal,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.white,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.lightCream,
    marginTop: 4,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 16,
    fontFamily: 'System',
  },
  toolCard: {
    flexDirection: 'row',
    alignItems: 'center',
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
  toolCardPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  toolCardGradient: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  toolCardContent: {
    flex: 1,
  },
  toolCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 4,
  },
  toolCardDescription: {
    fontSize: 13,
    color: Colors.warmGray,
    lineHeight: 18,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: Colors.eucalyptus,
  },
  infoContent: {
    flex: 1,
    marginLeft: 12,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 6,
  },
  infoText: {
    fontSize: 13,
    color: Colors.warmGray,
    lineHeight: 18,
  },
});
