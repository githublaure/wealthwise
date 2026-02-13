import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Quote } from '@/types/renovation';

export default function QuoteComparison() {
  const [quotes, setQuotes] = useState<Quote[]>([
    {
      id: '1',
      supplier: 'ABC Contractors',
      price: 12500,
      features: ['Licensed & Insured', '2-year warranty', 'Free consultation'],
      rating: 4.8,
    },
    {
      id: '2',
      supplier: 'Pro Renovations',
      price: 11800,
      features: ['10+ years experience', 'Same-day quotes', 'Flexible payment'],
      rating: 4.6,
    },
  ]);

  const [newQuote, setNewQuote] = useState({
    supplier: '',
    price: '',
    features: '',
    rating: '',
  });

  const [showAddForm, setShowAddForm] = useState(false);

  const addQuote = () => {
    if (!newQuote.supplier || !newQuote.price) {
      Alert.alert('Missing Fields', 'Please enter supplier name and price');
      return;
    }

    const quote: Quote = {
      id: Date.now().toString(),
      supplier: newQuote.supplier,
      price: parseFloat(newQuote.price),
      features: newQuote.features
        .split(',')
        .map((f) => f.trim())
        .filter((f) => f),
      rating: newQuote.rating ? parseFloat(newQuote.rating) : 0,
    };

    setQuotes([...quotes, quote]);
    setNewQuote({ supplier: '', price: '', features: '', rating: '' });
    setShowAddForm(false);
  };

  const removeQuote = (id: string) => {
    setQuotes(quotes.filter((q) => q.id !== id));
  };

  const getBestValue = () => {
    if (quotes.length === 0) return null;
    return quotes.reduce((best, quote) => {
      const score = (quote.rating / quote.price) * 10000;
      const bestScore = (best.rating / best.price) * 10000;
      return score > bestScore ? quote : best;
    });
  };

  const bestValue = getBestValue();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="document-text" size={24} color={Colors.eucalyptus} />
        <Text style={styles.headerTitle}>Quote Comparison</Text>
      </View>

      <View style={styles.content}>
        <Pressable
          style={styles.addButton}
          onPress={() => setShowAddForm(!showAddForm)}
        >
          <Ionicons
            name={showAddForm ? 'close' : 'add-circle'}
            size={24}
            color={Colors.white}
          />
          <Text style={styles.addButtonText}>
            {showAddForm ? 'Cancel' : 'Add New Quote'}
          </Text>
        </Pressable>

        {showAddForm && (
          <View style={styles.addForm}>
            <TextInput
              style={styles.formInput}
              value={newQuote.supplier}
              onChangeText={(text) =>
                setNewQuote({ ...newQuote, supplier: text })
              }
              placeholder="Supplier Name"
              placeholderTextColor={Colors.warmGray}
            />
            <TextInput
              style={styles.formInput}
              value={newQuote.price}
              onChangeText={(text) => setNewQuote({ ...newQuote, price: text })}
              placeholder="Price ($)"
              keyboardType="numeric"
              placeholderTextColor={Colors.warmGray}
            />
            <TextInput
              style={styles.formInput}
              value={newQuote.features}
              onChangeText={(text) =>
                setNewQuote({ ...newQuote, features: text })
              }
              placeholder="Features (comma-separated)"
              placeholderTextColor={Colors.warmGray}
            />
            <TextInput
              style={styles.formInput}
              value={newQuote.rating}
              onChangeText={(text) =>
                setNewQuote({ ...newQuote, rating: text })
              }
              placeholder="Rating (0-5)"
              keyboardType="numeric"
              placeholderTextColor={Colors.warmGray}
            />
            <Pressable style={styles.submitButton} onPress={addQuote}>
              <Text style={styles.submitButtonText}>Add Quote</Text>
            </Pressable>
          </View>
        )}

        {quotes.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="document-outline" size={48} color={Colors.warmGray} />
            <Text style={styles.emptyText}>No quotes added yet</Text>
          </View>
        ) : (
          <View style={styles.quotesContainer}>
            <Text style={styles.sectionTitle}>
              Comparing {quotes.length} Quotes
            </Text>
            {quotes.map((quote) => (
              <View
                key={quote.id}
                style={[
                  styles.quoteCard,
                  bestValue?.id === quote.id && styles.quoteCardBest,
                ]}
              >
                {bestValue?.id === quote.id && (
                  <View style={styles.bestBadge}>
                    <Ionicons name="trophy" size={14} color={Colors.white} />
                    <Text style={styles.bestBadgeText}>Best Value</Text>
                  </View>
                )}

                <View style={styles.quoteHeader}>
                  <Text style={styles.supplierName}>{quote.supplier}</Text>
                  <Pressable
                    onPress={() => removeQuote(quote.id)}
                    hitSlop={8}
                  >
                    <Ionicons name="close-circle" size={20} color={Colors.error} />
                  </Pressable>
                </View>

                <View style={styles.priceRow}>
                  <Text style={styles.priceLabel}>Price:</Text>
                  <Text style={styles.priceValue}>
                    ${quote.price.toLocaleString('en-US')}
                  </Text>
                </View>

                {quote.rating > 0 && (
                  <View style={styles.ratingRow}>
                    <Ionicons name="star" size={16} color={Colors.softGold} />
                    <Text style={styles.ratingText}>
                      {quote.rating.toFixed(1)} rating
                    </Text>
                  </View>
                )}

                {quote.features.length > 0 && (
                  <View style={styles.featuresContainer}>
                    <Text style={styles.featuresTitle}>Features:</Text>
                    {quote.features.map((feature, index) => (
                      <View key={index} style={styles.featureRow}>
                        <Ionicons
                          name="checkmark-circle"
                          size={16}
                          color={Colors.success}
                        />
                        <Text style={styles.featureText}>{feature}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {quotes.length > 1 && (
          <View style={styles.comparisonSummary}>
            <Text style={styles.summaryTitle}>Price Range</Text>
            <Text style={styles.summaryText}>
              ${Math.min(...quotes.map((q) => q.price)).toLocaleString('en-US')} -{' '}
              ${Math.max(...quotes.map((q) => q.price)).toLocaleString('en-US')}
            </Text>
            <Text style={styles.summarySubtext}>
              Average: $
              {(
                quotes.reduce((sum, q) => sum + q.price, 0) / quotes.length
              ).toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </Text>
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
    backgroundColor: Colors.white,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.sageGreen,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: Colors.charcoal,
    fontFamily: 'System',
  },
  content: {
    padding: 20,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.eucalyptus,
    borderRadius: 12,
    padding: 16,
    gap: 8,
    marginBottom: 20,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
  },
  addForm: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  formInput: {
    backgroundColor: Colors.softCream,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 14,
    color: Colors.charcoal,
    borderWidth: 1,
    borderColor: Colors.sageGreen,
  },
  submitButton: {
    backgroundColor: Colors.eucalyptus,
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  submitButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.warmGray,
    marginTop: 12,
  },
  quotesContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 16,
  },
  quoteCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: Colors.softCream,
  },
  quoteCardBest: {
    borderColor: Colors.softGold,
    backgroundColor: Colors.lightCream,
  },
  bestBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: Colors.softGold,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
    marginBottom: 12,
  },
  bestBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.white,
  },
  quoteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  supplierName: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.charcoal,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  priceLabel: {
    fontSize: 14,
    color: Colors.warmGray,
  },
  priceValue: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.eucalyptus,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 12,
  },
  ratingText: {
    fontSize: 13,
    color: Colors.warmGray,
  },
  featuresContainer: {
    marginTop: 8,
  },
  featuresTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 8,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  featureText: {
    fontSize: 13,
    color: Colors.warmGray,
    flex: 1,
  },
  comparisonSummary: {
    backgroundColor: Colors.eucalyptus,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: 8,
  },
  summaryText: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 4,
  },
  summarySubtext: {
    fontSize: 13,
    color: Colors.lightCream,
  },
});
