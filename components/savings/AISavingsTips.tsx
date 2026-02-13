import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Alert,
} from 'react-native';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { useTextGeneration } from '@fastshot/ai';

interface SavedTip {
  id: string;
  tip: string;
  category: string;
  timestamp: Date;
}

const tipCategories = [
  { id: 'electricity', name: 'Electricity', icon: 'flash' },
  { id: 'subscriptions', name: 'Subscriptions', icon: 'card' },
  { id: 'groceries', name: 'Groceries', icon: 'cart' },
  { id: 'lifestyle', name: 'Lifestyle', icon: 'home' },
  { id: 'general', name: 'General', icon: 'bulb' },
];

export default function AISavingsTips() {
  const { generateText, data, isLoading, error, reset } = useTextGeneration();
  const [currentTip, setCurrentTip] = useState<string>('');
  const [savedTips, setSavedTips] = useState<SavedTip[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('general');

  useEffect(() => {
    if (data) {
      setCurrentTip(data);
    }
  }, [data]);

  const generateTip = async (category: string) => {
    setSelectedCategory(category);
    reset();
    setCurrentTip('');

    const prompts = {
      electricity: 'Provide one specific, actionable tip for reducing electricity costs at home. Focus on practical advice for busy mothers. Keep it under 50 words and make it sound natural and friendly.',
      subscriptions: 'Provide one specific, actionable tip for managing or reducing subscription costs (streaming, apps, memberships). Focus on practical advice for busy mothers. Keep it under 50 words and make it sound natural and friendly.',
      groceries: 'Provide one specific, actionable tip for saving money on groceries. Focus on practical advice for busy mothers. Keep it under 50 words and make it sound natural and friendly.',
      lifestyle: 'Provide one specific, actionable money-saving life hack for everyday household expenses. Focus on practical advice for busy mothers. Keep it under 50 words and make it sound natural and friendly.',
      general: 'Provide one specific, actionable money-saving tip for busy mothers managing household expenses. Keep it under 50 words and make it sound natural and friendly.',
    };

    try {
      await generateText(prompts[category as keyof typeof prompts] || prompts.general);
    } catch (err) {
      Alert.alert('Error', 'Failed to generate tip. Please try again.');
      console.error('AI Generation Error:', err);
    }
  };

  const saveTip = () => {
    if (!currentTip) return;

    const newTip: SavedTip = {
      id: Date.now().toString(),
      tip: currentTip,
      category: selectedCategory,
      timestamp: new Date(),
    };

    setSavedTips((prev) => [newTip, ...prev].slice(0, 5)); // Keep last 5 tips
    Alert.alert('Saved!', 'Tip saved to your collection');
  };

  const getCategoryIcon = (categoryId: string) => {
    const category = tipCategories.find((c) => c.id === categoryId);
    return category?.icon || 'bulb';
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons name="sparkles" size={24} color={Colors.softGold} />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.title}>AI Savings Tips</Text>
          <Text style={styles.subtitle}>Powered by intelligent insights</Text>
        </View>
      </View>

      <View style={styles.categoriesContainer}>
        <Text style={styles.categoriesLabel}>Choose a category</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categories}
        >
          {tipCategories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                selectedCategory === category.id && styles.categoryButtonActive,
              ]}
              onPress={() => generateTip(category.id)}
              disabled={isLoading}
            >
              <Ionicons
                name={category.icon as any}
                size={20}
                color={selectedCategory === category.id ? Colors.white : Colors.deepSage}
              />
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category.id && styles.categoryTextActive,
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.tipCard}>
        {!currentTip && !isLoading && (
          <View style={styles.emptyState}>
            <Ionicons name="bulb-outline" size={48} color={Colors.sageGreen} />
            <Text style={styles.emptyStateText}>
              Select a category above to get your personalized savings tip
            </Text>
          </View>
        )}

        {isLoading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.softGold} />
            <Text style={styles.loadingText}>Generating your savings tip...</Text>
          </View>
        )}

        {currentTip && !isLoading && (
          <>
            <View style={styles.tipHeader}>
              <View style={styles.tipIconContainer}>
                <Ionicons
                  name={getCategoryIcon(selectedCategory) as any}
                  size={24}
                  color={Colors.softGold}
                />
              </View>
              <Text style={styles.tipCategoryName}>
                {tipCategories.find((c) => c.id === selectedCategory)?.name} Tip
              </Text>
            </View>

            <Text style={styles.tipText}>{currentTip}</Text>

            <View style={styles.tipActions}>
              <TouchableOpacity style={styles.actionButton} onPress={saveTip}>
                <Ionicons name="bookmark" size={20} color={Colors.deepSage} />
                <Text style={styles.actionButtonText}>Save Tip</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionButton, styles.primaryActionButton]}
                onPress={() => generateTip(selectedCategory)}
              >
                <Ionicons name="refresh" size={20} color={Colors.white} />
                <Text style={[styles.actionButtonText, styles.primaryActionButtonText]}>
                  New Tip
                </Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        {error && (
          <View style={styles.errorContainer}>
            <Ionicons name="alert-circle" size={32} color={Colors.error} />
            <Text style={styles.errorText}>
              Could not generate tip. Please check your connection and try again.
            </Text>
            <TouchableOpacity
              style={styles.retryButton}
              onPress={() => generateTip(selectedCategory)}
            >
              <Text style={styles.retryButtonText}>Retry</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {savedTips.length > 0 && (
        <View style={styles.savedSection}>
          <View style={styles.savedHeader}>
            <Ionicons name="bookmark" size={20} color={Colors.deepSage} />
            <Text style={styles.savedTitle}>Saved Tips</Text>
          </View>
          <ScrollView
            style={styles.savedScrollView}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.savedContent}
          >
            {savedTips.map((tip) => (
              <View key={tip.id} style={styles.savedTipCard}>
                <View style={styles.savedTipHeader}>
                  <Ionicons
                    name={getCategoryIcon(tip.category) as any}
                    size={16}
                    color={Colors.softGold}
                  />
                  <Text style={styles.savedTipCategory}>
                    {tipCategories.find((c) => c.id === tip.category)?.name}
                  </Text>
                </View>
                <Text style={styles.savedTipText}>{tip.tip}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      )}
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
    marginBottom: 16,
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
  categoriesContainer: {
    marginBottom: 16,
  },
  categoriesLabel: {
    fontSize: 13,
    color: Colors.warmGray,
    marginBottom: 10,
    fontWeight: '500',
  },
  categories: {
    gap: 8,
    paddingVertical: 4,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.lightCream,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  categoryButtonActive: {
    backgroundColor: Colors.deepSage,
    borderColor: Colors.deepSage,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.deepSage,
  },
  categoryTextActive: {
    color: Colors.white,
  },
  tipCard: {
    backgroundColor: Colors.lightCream,
    borderRadius: 16,
    padding: 20,
    minHeight: 200,
    marginBottom: 16,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 20,
  },
  emptyStateText: {
    fontSize: 15,
    color: Colors.warmGray,
    textAlign: 'center',
    lineHeight: 22,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    paddingVertical: 20,
  },
  loadingText: {
    fontSize: 15,
    color: Colors.warmGray,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  tipIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipCategoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.charcoal,
  },
  tipText: {
    fontSize: 16,
    color: Colors.charcoal,
    lineHeight: 24,
    marginBottom: 20,
  },
  tipActions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.white,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.deepSage,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.deepSage,
  },
  primaryActionButton: {
    backgroundColor: Colors.deepSage,
    borderColor: Colors.deepSage,
  },
  primaryActionButtonText: {
    color: Colors.white,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 20,
  },
  errorText: {
    fontSize: 14,
    color: Colors.error,
    textAlign: 'center',
    lineHeight: 20,
  },
  retryButton: {
    backgroundColor: Colors.deepSage,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 8,
  },
  retryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
  },
  savedSection: {
    backgroundColor: Colors.lightCream,
    borderRadius: 16,
    padding: 16,
  },
  savedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  savedTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.charcoal,
  },
  savedScrollView: {
    maxHeight: 200,
  },
  savedContent: {
    gap: 10,
  },
  savedTipCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
  },
  savedTipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  savedTipCategory: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.softGold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  savedTipText: {
    fontSize: 14,
    color: Colors.charcoal,
    lineHeight: 20,
  },
});
