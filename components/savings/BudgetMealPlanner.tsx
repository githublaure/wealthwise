import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
} from 'react-native';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';

interface MealPlan {
  id: string;
  name: string;
  type: 'breakfast' | 'lunch' | 'dinner';
  costPerPerson: number;
  servings: number;
  ingredients: string[];
  season: string;
  prepTime: number;
  description: string;
}

const mealPlans: MealPlan[] = [
  {
    id: '1',
    name: 'Seasonal Vegetable Stir-Fry',
    type: 'dinner',
    costPerPerson: 3.5,
    servings: 4,
    ingredients: ['Seasonal vegetables', 'Rice', 'Soy sauce', 'Garlic', 'Ginger'],
    season: 'All year',
    prepTime: 25,
    description: 'Quick, nutritious dinner using affordable seasonal produce',
  },
  {
    id: '2',
    name: 'Hearty Lentil Soup',
    type: 'lunch',
    costPerPerson: 2.0,
    servings: 6,
    ingredients: ['Lentils', 'Carrots', 'Onions', 'Celery', 'Vegetable broth'],
    season: 'Fall/Winter',
    prepTime: 40,
    description: 'Budget-friendly protein-rich soup that freezes well',
  },
  {
    id: '3',
    name: 'Overnight Oats',
    type: 'breakfast',
    costPerPerson: 1.5,
    servings: 1,
    ingredients: ['Oats', 'Milk', 'Banana', 'Honey', 'Cinnamon'],
    season: 'All year',
    prepTime: 5,
    description: 'Prepare the night before for an effortless morning',
  },
  {
    id: '4',
    name: 'Sheet Pan Chicken & Veggies',
    type: 'dinner',
    costPerPerson: 4.25,
    servings: 4,
    ingredients: ['Chicken thighs', 'Potatoes', 'Broccoli', 'Olive oil', 'Herbs'],
    season: 'All year',
    prepTime: 35,
    description: 'One-pan meal with minimal cleanup',
  },
  {
    id: '5',
    name: 'Pasta Primavera',
    type: 'lunch',
    costPerPerson: 2.75,
    servings: 4,
    ingredients: ['Pasta', 'Seasonal vegetables', 'Parmesan', 'Garlic', 'Olive oil'],
    season: 'Spring/Summer',
    prepTime: 20,
    description: 'Light and fresh pasta with garden vegetables',
  },
];

export default function BudgetMealPlanner() {
  const [selectedMeals, setSelectedMeals] = useState<string[]>([]);
  const [selectedMeal, setSelectedMeal] = useState<MealPlan | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const toggleMeal = (mealId: string) => {
    setSelectedMeals((prev) =>
      prev.includes(mealId) ? prev.filter((id) => id !== mealId) : [...prev, mealId]
    );
  };

  const openMealDetails = (meal: MealPlan) => {
    setSelectedMeal(meal);
    setModalVisible(true);
  };

  const calculateWeeklyCost = () => {
    const selected = mealPlans.filter((meal) => selectedMeals.includes(meal.id));
    return selected.reduce((total, meal) => total + meal.costPerPerson * meal.servings, 0);
  };

  const getMealTypeIcon = (type: string) => {
    switch (type) {
      case 'breakfast':
        return 'sunny';
      case 'lunch':
        return 'fast-food';
      case 'dinner':
        return 'restaurant';
      default:
        return 'restaurant';
    }
  };

  const renderMealCard = (meal: MealPlan) => {
    const isSelected = selectedMeals.includes(meal.id);

    return (
      <TouchableOpacity
        key={meal.id}
        style={[styles.mealCard, isSelected && styles.selectedMeal]}
        onPress={() => toggleMeal(meal.id)}
        activeOpacity={0.7}
      >
        <View style={styles.mealHeader}>
          <View style={styles.mealTypeContainer}>
            <Ionicons
              name={getMealTypeIcon(meal.type) as any}
              size={20}
              color={Colors.deepSage}
            />
            <Text style={styles.mealType}>{meal.type}</Text>
          </View>
          {isSelected && (
            <View style={styles.checkmark}>
              <Ionicons name="checkmark-circle" size={24} color={Colors.softGold} />
            </View>
          )}
        </View>

        <Text style={styles.mealName}>{meal.name}</Text>
        <Text style={styles.mealDescription} numberOfLines={2}>
          {meal.description}
        </Text>

        <View style={styles.mealDetails}>
          <View style={styles.detailItem}>
            <Ionicons name="time-outline" size={16} color={Colors.warmGray} />
            <Text style={styles.detailText}>{meal.prepTime} min</Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="people-outline" size={16} color={Colors.warmGray} />
            <Text style={styles.detailText}>{meal.servings} servings</Text>
          </View>
        </View>

        <View style={styles.costContainer}>
          <Text style={styles.costLabel}>Cost Per Person</Text>
          <Text style={styles.costAmount}>${meal.costPerPerson.toFixed(2)}</Text>
        </View>

        <TouchableOpacity
          style={styles.viewDetailsButton}
          onPress={(e) => {
            e.stopPropagation();
            openMealDetails(meal);
          }}
        >
          <Text style={styles.viewDetailsText}>View Recipe</Text>
          <Ionicons name="chevron-forward" size={16} color={Colors.deepSage} />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  const weeklyCost = calculateWeeklyCost();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons name="calendar-outline" size={24} color={Colors.deepSage} />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.title}>Budget Meal Planner</Text>
          <Text style={styles.subtitle}>Delicious meals that save money</Text>
        </View>
      </View>

      <View style={styles.summaryBar}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Selected Meals</Text>
          <Text style={styles.summaryValue}>{selectedMeals.length}</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Total Cost</Text>
          <Text style={styles.summaryValue}>${weeklyCost.toFixed(2)}</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {mealPlans.map(renderMealCard)}
      </ScrollView>

      {/* Meal Details Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedMeal && (
              <>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>{selectedMeal.name}</Text>
                  <TouchableOpacity
                    onPress={() => setModalVisible(false)}
                    style={styles.closeButton}
                  >
                    <Ionicons name="close" size={28} color={Colors.charcoal} />
                  </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false}>
                  <View style={styles.modalSection}>
                    <Text style={styles.modalSectionTitle}>Description</Text>
                    <Text style={styles.modalText}>{selectedMeal.description}</Text>
                  </View>

                  <View style={styles.modalInfoGrid}>
                    <View style={styles.modalInfoItem}>
                      <Ionicons name="time" size={20} color={Colors.deepSage} />
                      <Text style={styles.modalInfoLabel}>Prep Time</Text>
                      <Text style={styles.modalInfoValue}>{selectedMeal.prepTime} min</Text>
                    </View>
                    <View style={styles.modalInfoItem}>
                      <Ionicons name="people" size={20} color={Colors.deepSage} />
                      <Text style={styles.modalInfoLabel}>Servings</Text>
                      <Text style={styles.modalInfoValue}>{selectedMeal.servings}</Text>
                    </View>
                    <View style={styles.modalInfoItem}>
                      <Ionicons name="leaf" size={20} color={Colors.deepSage} />
                      <Text style={styles.modalInfoLabel}>Season</Text>
                      <Text style={styles.modalInfoValue}>{selectedMeal.season}</Text>
                    </View>
                  </View>

                  <View style={styles.modalSection}>
                    <Text style={styles.modalSectionTitle}>Ingredients</Text>
                    {selectedMeal.ingredients.map((ingredient, index) => (
                      <View key={index} style={styles.ingredientItem}>
                        <View style={styles.bullet} />
                        <Text style={styles.ingredientText}>{ingredient}</Text>
                      </View>
                    ))}
                  </View>

                  <View style={styles.modalCostCard}>
                    <Text style={styles.modalCostLabel}>Cost Per Person</Text>
                    <Text style={styles.modalCostAmount}>
                      ${selectedMeal.costPerPerson.toFixed(2)}
                    </Text>
                    <Text style={styles.modalTotalCost}>
                      Total: ${(selectedMeal.costPerPerson * selectedMeal.servings).toFixed(2)}
                    </Text>
                  </View>
                </ScrollView>
              </>
            )}
          </View>
        </View>
      </Modal>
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
  summaryBar: {
    flexDirection: 'row',
    backgroundColor: Colors.lightCream,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryDivider: {
    width: 1,
    backgroundColor: Colors.sageGreen,
    opacity: 0.3,
  },
  summaryLabel: {
    fontSize: 12,
    color: Colors.warmGray,
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.deepSage,
  },
  scrollView: {
    maxHeight: 500,
  },
  scrollContent: {
    paddingBottom: 10,
  },
  mealCard: {
    backgroundColor: Colors.lightCream,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedMeal: {
    borderColor: Colors.softGold,
    backgroundColor: Colors.white,
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  mealTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.white,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  mealType: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.deepSage,
    textTransform: 'capitalize',
  },
  checkmark: {
    width: 24,
    height: 24,
  },
  mealName: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 6,
    fontFamily: 'System',
  },
  mealDescription: {
    fontSize: 14,
    color: Colors.warmGray,
    lineHeight: 20,
    marginBottom: 12,
  },
  mealDetails: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailText: {
    fontSize: 13,
    color: Colors.warmGray,
  },
  costContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
  costLabel: {
    fontSize: 13,
    color: Colors.warmGray,
    fontWeight: '500',
  },
  costAmount: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.softGold,
  },
  viewDetailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 8,
  },
  viewDetailsText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.deepSage,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.charcoal,
    flex: 1,
    fontFamily: 'System',
  },
  closeButton: {
    padding: 4,
  },
  modalSection: {
    marginBottom: 24,
  },
  modalSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 12,
    fontFamily: 'System',
  },
  modalText: {
    fontSize: 15,
    color: Colors.warmGray,
    lineHeight: 22,
  },
  modalInfoGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  modalInfoItem: {
    flex: 1,
    backgroundColor: Colors.lightCream,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  modalInfoLabel: {
    fontSize: 11,
    color: Colors.warmGray,
    marginTop: 6,
    marginBottom: 4,
  },
  modalInfoValue: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.charcoal,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.deepSage,
    marginRight: 10,
  },
  ingredientText: {
    fontSize: 15,
    color: Colors.charcoal,
  },
  modalCostCard: {
    backgroundColor: Colors.lightCream,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.softGold,
  },
  modalCostLabel: {
    fontSize: 13,
    color: Colors.warmGray,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  modalCostAmount: {
    fontSize: 40,
    fontWeight: '700',
    color: Colors.softGold,
    fontFamily: 'System',
  },
  modalTotalCost: {
    fontSize: 14,
    color: Colors.warmGray,
    marginTop: 6,
  },
});
