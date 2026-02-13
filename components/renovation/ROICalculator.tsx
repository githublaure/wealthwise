import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { LinearGradient } from 'expo-linear-gradient';

interface RenovationType {
  name: string;
  avgROI: number;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const RENOVATION_TYPES: RenovationType[] = [
  {
    name: 'Kitchen Remodel',
    avgROI: 75,
    description: 'Modern appliances & finishes',
    icon: 'restaurant',
  },
  {
    name: 'Bathroom Upgrade',
    avgROI: 70,
    description: 'New fixtures & tiles',
    icon: 'water',
  },
  {
    name: 'Curb Appeal',
    avgROI: 85,
    description: 'Landscaping & exterior',
    icon: 'leaf',
  },
  {
    name: 'Energy Efficient',
    avgROI: 60,
    description: 'Solar, insulation, windows',
    icon: 'flash',
  },
  {
    name: 'Basement Finish',
    avgROI: 65,
    description: 'Additional living space',
    icon: 'home',
  },
  {
    name: 'Smart Home',
    avgROI: 55,
    description: 'Automation & security',
    icon: 'phone-portrait',
  },
];

export default function ROICalculator() {
  const [selectedType, setSelectedType] = useState<RenovationType | null>(null);
  const [cost, setCost] = useState('');
  const [currentValue, setCurrentValue] = useState('');

  const calculateROI = () => {
    if (!selectedType || !cost || !currentValue) return null;

    const costNum = parseFloat(cost);
    const valueNum = parseFloat(currentValue);
    const valueIncrease = (costNum * selectedType.avgROI) / 100;
    const newValue = valueNum + valueIncrease;
    const roi = ((valueIncrease - costNum) / costNum) * 100;

    return {
      valueIncrease,
      newValue,
      roi,
    };
  };

  const result = calculateROI();

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={[Colors.softGold, Colors.goldAccent]}
        style={styles.header}
      >
        <Ionicons name="analytics" size={28} color={Colors.white} />
        <Text style={styles.headerTitle}>ROI Calculator</Text>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Select Renovation Type</Text>
        <View style={styles.typesGrid}>
          {RENOVATION_TYPES.map((type) => (
            <Pressable
              key={type.name}
              style={[
                styles.typeCard,
                selectedType?.name === type.name && styles.typeCardSelected,
              ]}
              onPress={() => setSelectedType(type)}
            >
              <Ionicons
                name={type.icon}
                size={24}
                color={
                  selectedType?.name === type.name
                    ? Colors.white
                    : Colors.eucalyptus
                }
              />
              <Text
                style={[
                  styles.typeName,
                  selectedType?.name === type.name && styles.typeNameSelected,
                ]}
              >
                {type.name}
              </Text>
              <Text
                style={[
                  styles.typeROI,
                  selectedType?.name === type.name && styles.typeROISelected,
                ]}
              >
                ~{type.avgROI}% ROI
              </Text>
            </Pressable>
          ))}
        </View>

        {selectedType && (
          <View style={styles.selectedInfo}>
            <Text style={styles.selectedDescription}>
              {selectedType.description}
            </Text>
          </View>
        )}

        <Text style={styles.sectionTitle}>Enter Details</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Current Property Value</Text>
          <View style={styles.inputWrapper}>
            <Text style={styles.inputPrefix}>$</Text>
            <TextInput
              style={styles.input}
              value={currentValue}
              onChangeText={setCurrentValue}
              placeholder="250,000"
              keyboardType="numeric"
              placeholderTextColor={Colors.warmGray}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Renovation Cost</Text>
          <View style={styles.inputWrapper}>
            <Text style={styles.inputPrefix}>$</Text>
            <TextInput
              style={styles.input}
              value={cost}
              onChangeText={setCost}
              placeholder="15,000"
              keyboardType="numeric"
              placeholderTextColor={Colors.warmGray}
            />
          </View>
        </View>

        {result && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>Projected Results</Text>

            <LinearGradient
              colors={[Colors.eucalyptus, Colors.sageGreen]}
              style={styles.resultCard}
            >
              <Text style={styles.resultLabel}>Value Added</Text>
              <Text style={styles.resultValue}>
                ${result.valueIncrease.toLocaleString('en-US', {
                  maximumFractionDigits: 0,
                })}
              </Text>
            </LinearGradient>

            <View style={styles.resultRow}>
              <View style={styles.resultCard}>
                <Text style={styles.resultLabel}>New Property Value</Text>
                <Text style={styles.resultValueSmall}>
                  ${result.newValue.toLocaleString('en-US', {
                    maximumFractionDigits: 0,
                  })}
                </Text>
              </View>

              <View
                style={[
                  styles.resultCard,
                  result.roi > 0
                    ? styles.resultCardPositive
                    : styles.resultCardNegative,
                ]}
              >
                <Text style={styles.resultLabel}>Return on Investment</Text>
                <Text style={styles.resultValueSmall}>
                  {result.roi > 0 ? '+' : ''}
                  {result.roi.toFixed(1)}%
                </Text>
              </View>
            </View>

            {/* Visual ROI Gauge */}
            <View style={styles.gaugeContainer}>
              <Text style={styles.gaugeTitle}>Value Impact</Text>
              <View style={styles.gauge}>
                <View
                  style={[
                    styles.gaugeFill,
                    {
                      width: `${Math.min(selectedType?.avgROI || 0, 100)}%`,
                    },
                  ]}
                />
              </View>
              <Text style={styles.gaugeLabel}>
                {selectedType?.avgROI}% average value recovery
              </Text>
            </View>
          </View>
        )}
      </View>
    </ScrollView>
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
  headerTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: Colors.white,
    fontFamily: 'System',
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 16,
    fontFamily: 'System',
  },
  typesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  typeCard: {
    width: '48%',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.softCream,
  },
  typeCardSelected: {
    backgroundColor: Colors.eucalyptus,
    borderColor: Colors.deepSage,
  },
  typeName: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.charcoal,
    marginTop: 8,
    textAlign: 'center',
  },
  typeNameSelected: {
    color: Colors.white,
  },
  typeROI: {
    fontSize: 12,
    color: Colors.eucalyptus,
    marginTop: 4,
  },
  typeROISelected: {
    color: Colors.lightCream,
  },
  selectedInfo: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
  },
  selectedDescription: {
    fontSize: 14,
    color: Colors.warmGray,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: Colors.sageGreen,
  },
  inputPrefix: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.eucalyptus,
    marginRight: 4,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: Colors.charcoal,
  },
  resultsContainer: {
    marginTop: 20,
  },
  resultsTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 16,
    fontFamily: 'System',
  },
  resultRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  resultCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  resultCardPositive: {
    backgroundColor: Colors.success,
  },
  resultCardNegative: {
    backgroundColor: Colors.error,
  },
  resultLabel: {
    fontSize: 12,
    color: Colors.white,
    marginBottom: 8,
    textAlign: 'center',
    opacity: 0.9,
  },
  resultValue: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.white,
  },
  resultValueSmall: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.white,
  },
  gaugeContainer: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
  },
  gaugeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 12,
    textAlign: 'center',
  },
  gauge: {
    height: 20,
    backgroundColor: Colors.softCream,
    borderRadius: 10,
    overflow: 'hidden',
  },
  gaugeFill: {
    height: '100%',
    backgroundColor: Colors.softGold,
  },
  gaugeLabel: {
    fontSize: 12,
    color: Colors.warmGray,
    marginTop: 8,
    textAlign: 'center',
  },
});
