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
import { BudgetItem, RenovationProject } from '@/types/renovation';
import { LinearGradient } from 'expo-linear-gradient';

const CATEGORIES = ['Materials', 'Labor', 'Permits', 'Other'] as const;
type Category = (typeof CATEGORIES)[number];

export default function BudgetPlanner() {
  const [projects, setProjects] = useState<RenovationProject[]>([
    {
      id: '1',
      name: 'Kitchen Refresh',
      budgetItems: [
        {
          id: '1',
          name: 'Cabinet Paint',
          category: 'Materials',
          estimatedCost: 250,
          actualCost: 220,
        },
        {
          id: '2',
          name: 'New Countertop',
          category: 'Materials',
          estimatedCost: 1500,
          actualCost: 0,
        },
        {
          id: '3',
          name: 'Installation Labor',
          category: 'Labor',
          estimatedCost: 800,
          actualCost: 0,
        },
      ],
      totalEstimated: 2550,
      totalActual: 220,
      status: 'In Progress',
    },
  ]);

  const [selectedProject, setSelectedProject] = useState<string | null>(
    projects[0]?.id || null
  );
  const [showNewProject, setShowNewProject] = useState(false);
  const [showNewItem, setShowNewItem] = useState(false);

  const [newProjectName, setNewProjectName] = useState('');
  const [newItem, setNewItem] = useState<{
    name: string;
    category: Category;
    estimatedCost: string;
    actualCost: string;
  }>({
    name: '',
    category: 'Materials',
    estimatedCost: '',
    actualCost: '',
  });

  const currentProject = projects.find((p) => p.id === selectedProject);

  const addProject = () => {
    if (!newProjectName.trim()) {
      Alert.alert('Missing Name', 'Please enter a project name');
      return;
    }

    const project: RenovationProject = {
      id: Date.now().toString(),
      name: newProjectName,
      budgetItems: [],
      totalEstimated: 0,
      totalActual: 0,
      status: 'Planning',
    };

    setProjects([...projects, project]);
    setSelectedProject(project.id);
    setNewProjectName('');
    setShowNewProject(false);
  };

  const addBudgetItem = () => {
    if (!currentProject || !newItem.name || !newItem.estimatedCost) {
      Alert.alert('Missing Fields', 'Please enter item name and estimated cost');
      return;
    }

    const item: BudgetItem = {
      id: Date.now().toString(),
      name: newItem.name,
      category: newItem.category,
      estimatedCost: parseFloat(newItem.estimatedCost),
      actualCost: newItem.actualCost ? parseFloat(newItem.actualCost) : 0,
    };

    const updatedProject = {
      ...currentProject,
      budgetItems: [...currentProject.budgetItems, item],
    };

    updateProjectTotals(updatedProject);
    setNewItem({ name: '', category: 'Materials', estimatedCost: '', actualCost: '' });
    setShowNewItem(false);
  };

  const updateProjectTotals = (project: RenovationProject) => {
    const totalEstimated = project.budgetItems.reduce(
      (sum, item) => sum + item.estimatedCost,
      0
    );
    const totalActual = project.budgetItems.reduce(
      (sum, item) => sum + item.actualCost,
      0
    );

    const updated = {
      ...project,
      totalEstimated,
      totalActual,
    };

    setProjects(projects.map((p) => (p.id === project.id ? updated : p)));
  };

  const updateItemActualCost = (itemId: string, actualCost: string) => {
    if (!currentProject) return;

    const cost = actualCost ? parseFloat(actualCost) : 0;
    const updatedProject = {
      ...currentProject,
      budgetItems: currentProject.budgetItems.map((item) =>
        item.id === itemId ? { ...item, actualCost: cost } : item
      ),
    };

    updateProjectTotals(updatedProject);
  };

  const deleteItem = (itemId: string) => {
    if (!currentProject) return;

    const updatedProject = {
      ...currentProject,
      budgetItems: currentProject.budgetItems.filter((item) => item.id !== itemId),
    };

    updateProjectTotals(updatedProject);
  };

  const getBudgetProgress = () => {
    if (!currentProject || currentProject.totalEstimated === 0) return 0;
    return (currentProject.totalActual / currentProject.totalEstimated) * 100;
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Materials':
        return 'hammer';
      case 'Labor':
        return 'people';
      case 'Permits':
        return 'document-text';
      default:
        return 'ellipsis-horizontal';
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.eucalyptus, Colors.sageGreen]}
        style={styles.header}
      >
        <Ionicons name="calculator" size={24} color={Colors.white} />
        <Text style={styles.headerTitle}>Budget Planner</Text>
      </LinearGradient>

      {/* Project Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.projectTabs}>
        {projects.map((project) => (
          <Pressable
            key={project.id}
            style={[
              styles.projectTab,
              selectedProject === project.id && styles.projectTabActive,
            ]}
            onPress={() => setSelectedProject(project.id)}
          >
            <Text
              style={[
                styles.projectTabText,
                selectedProject === project.id && styles.projectTabTextActive,
              ]}
            >
              {project.name}
            </Text>
          </Pressable>
        ))}
        <Pressable
          style={styles.addProjectTab}
          onPress={() => setShowNewProject(!showNewProject)}
        >
          <Ionicons name="add-circle" size={24} color={Colors.eucalyptus} />
        </Pressable>
      </ScrollView>

      <ScrollView style={styles.content}>
        {showNewProject && (
          <View style={styles.newProjectForm}>
            <TextInput
              style={styles.input}
              value={newProjectName}
              onChangeText={setNewProjectName}
              placeholder="Project Name (e.g., Kitchen Refresh)"
              placeholderTextColor={Colors.warmGray}
            />
            <View style={styles.formButtons}>
              <Pressable style={styles.cancelButton} onPress={() => setShowNewProject(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </Pressable>
              <Pressable style={styles.submitButton} onPress={addProject}>
                <Text style={styles.submitButtonText}>Create Project</Text>
              </Pressable>
            </View>
          </View>
        )}

        {currentProject && (
          <>
            {/* Budget Overview */}
            <View style={styles.overviewCard}>
              <Text style={styles.overviewTitle}>Budget Overview</Text>
              <View style={styles.overviewRow}>
                <View style={styles.overviewItem}>
                  <Text style={styles.overviewLabel}>Estimated</Text>
                  <Text style={styles.overviewValue}>
                    ${currentProject.totalEstimated.toLocaleString('en-US')}
                  </Text>
                </View>
                <View style={styles.overviewItem}>
                  <Text style={styles.overviewLabel}>Actual</Text>
                  <Text style={[styles.overviewValue, styles.actualValue]}>
                    ${currentProject.totalActual.toLocaleString('en-US')}
                  </Text>
                </View>
              </View>

              {/* Progress Bar */}
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${Math.min(getBudgetProgress(), 100)}%`,
                        backgroundColor:
                          getBudgetProgress() > 100 ? Colors.error : Colors.eucalyptus,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.progressText}>
                  {getBudgetProgress().toFixed(1)}% of budget used
                </Text>
              </View>
            </View>

            {/* Budget Items */}
            <View style={styles.itemsHeader}>
              <Text style={styles.sectionTitle}>Budget Items</Text>
              <Pressable
                style={styles.addItemButton}
                onPress={() => setShowNewItem(!showNewItem)}
              >
                <Ionicons
                  name={showNewItem ? 'close' : 'add'}
                  size={20}
                  color={Colors.white}
                />
              </Pressable>
            </View>

            {showNewItem && (
              <View style={styles.newItemForm}>
                <TextInput
                  style={styles.input}
                  value={newItem.name}
                  onChangeText={(text) => setNewItem({ ...newItem, name: text })}
                  placeholder="Item Name"
                  placeholderTextColor={Colors.warmGray}
                />

                <View style={styles.categorySelector}>
                  {CATEGORIES.map((category) => (
                    <Pressable
                      key={category}
                      style={[
                        styles.categoryButton,
                        newItem.category === category && styles.categoryButtonActive,
                      ]}
                      onPress={() => setNewItem({ ...newItem, category })}
                    >
                      <Text
                        style={[
                          styles.categoryButtonText,
                          newItem.category === category && styles.categoryButtonTextActive,
                        ]}
                      >
                        {category}
                      </Text>
                    </Pressable>
                  ))}
                </View>

                <View style={styles.costInputs}>
                  <View style={styles.costInputWrapper}>
                    <Text style={styles.costLabel}>Estimated</Text>
                    <TextInput
                      style={styles.costInput}
                      value={newItem.estimatedCost}
                      onChangeText={(text) =>
                        setNewItem({ ...newItem, estimatedCost: text })
                      }
                      placeholder="$0"
                      keyboardType="numeric"
                      placeholderTextColor={Colors.warmGray}
                    />
                  </View>
                  <View style={styles.costInputWrapper}>
                    <Text style={styles.costLabel}>Actual</Text>
                    <TextInput
                      style={styles.costInput}
                      value={newItem.actualCost}
                      onChangeText={(text) => setNewItem({ ...newItem, actualCost: text })}
                      placeholder="$0"
                      keyboardType="numeric"
                      placeholderTextColor={Colors.warmGray}
                    />
                  </View>
                </View>

                <Pressable style={styles.submitButton} onPress={addBudgetItem}>
                  <Text style={styles.submitButtonText}>Add Item</Text>
                </Pressable>
              </View>
            )}

            {currentProject.budgetItems.length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons name="list-outline" size={48} color={Colors.warmGray} />
                <Text style={styles.emptyText}>No budget items yet</Text>
              </View>
            ) : (
              currentProject.budgetItems.map((item) => (
                <View key={item.id} style={styles.itemCard}>
                  <View style={styles.itemHeader}>
                    <View style={styles.itemTitleRow}>
                      <Ionicons
                        name={getCategoryIcon(item.category)}
                        size={18}
                        color={Colors.eucalyptus}
                      />
                      <Text style={styles.itemName}>{item.name}</Text>
                    </View>
                    <Pressable onPress={() => deleteItem(item.id)} hitSlop={8}>
                      <Ionicons name="trash" size={18} color={Colors.error} />
                    </Pressable>
                  </View>

                  <Text style={styles.itemCategory}>{item.category}</Text>

                  <View style={styles.itemCosts}>
                    <View style={styles.costColumn}>
                      <Text style={styles.costLabel}>Estimated</Text>
                      <Text style={styles.costValue}>
                        ${item.estimatedCost.toLocaleString('en-US')}
                      </Text>
                    </View>
                    <View style={styles.costColumn}>
                      <Text style={styles.costLabel}>Actual</Text>
                      <TextInput
                        style={styles.actualCostInput}
                        value={item.actualCost > 0 ? item.actualCost.toString() : ''}
                        onChangeText={(text) => updateItemActualCost(item.id, text)}
                        placeholder="$0"
                        keyboardType="numeric"
                        placeholderTextColor={Colors.warmGray}
                      />
                    </View>
                  </View>

                  {item.actualCost > item.estimatedCost && (
                    <View style={styles.overBudgetBadge}>
                      <Ionicons name="warning" size={14} color={Colors.error} />
                      <Text style={styles.overBudgetText}>
                        ${(item.actualCost - item.estimatedCost).toLocaleString('en-US')} over
                      </Text>
                    </View>
                  )}
                </View>
              ))
            )}
          </>
        )}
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
  headerTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: Colors.white,
    fontFamily: 'System',
  },
  projectTabs: {
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.sageGreen,
  },
  projectTab: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  projectTabActive: {
    borderBottomColor: Colors.eucalyptus,
  },
  projectTabText: {
    fontSize: 14,
    color: Colors.warmGray,
  },
  projectTabTextActive: {
    color: Colors.eucalyptus,
    fontWeight: '600',
  },
  addProjectTab: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  newProjectForm: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  input: {
    backgroundColor: Colors.softCream,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 14,
    color: Colors.charcoal,
    borderWidth: 1,
    borderColor: Colors.sageGreen,
  },
  formButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: Colors.warmGray,
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
  },
  submitButton: {
    flex: 1,
    backgroundColor: Colors.eucalyptus,
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  submitButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
  },
  overviewCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: Colors.charcoal,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  overviewTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 16,
    fontFamily: 'System',
  },
  overviewRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  overviewItem: {
    alignItems: 'center',
  },
  overviewLabel: {
    fontSize: 13,
    color: Colors.warmGray,
    marginBottom: 4,
  },
  overviewValue: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.charcoal,
  },
  actualValue: {
    color: Colors.eucalyptus,
  },
  progressContainer: {
    marginTop: 8,
  },
  progressBar: {
    height: 12,
    backgroundColor: Colors.softCream,
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
  },
  progressText: {
    fontSize: 12,
    color: Colors.warmGray,
    marginTop: 8,
    textAlign: 'center',
  },
  itemsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.charcoal,
    fontFamily: 'System',
  },
  addItemButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.eucalyptus,
    justifyContent: 'center',
    alignItems: 'center',
  },
  newItemForm: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  categorySelector: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  categoryButton: {
    flex: 1,
    backgroundColor: Colors.softCream,
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.sageGreen,
  },
  categoryButtonActive: {
    backgroundColor: Colors.eucalyptus,
    borderColor: Colors.deepSage,
  },
  categoryButtonText: {
    fontSize: 12,
    color: Colors.charcoal,
  },
  categoryButtonTextActive: {
    color: Colors.white,
    fontWeight: '600',
  },
  costInputs: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  costInputWrapper: {
    flex: 1,
  },
  costLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.charcoal,
    marginBottom: 4,
  },
  costInput: {
    backgroundColor: Colors.softCream,
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    color: Colors.charcoal,
    borderWidth: 1,
    borderColor: Colors.sageGreen,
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
  itemCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.charcoal,
    flex: 1,
  },
  itemCategory: {
    fontSize: 12,
    color: Colors.warmGray,
    marginBottom: 12,
  },
  itemCosts: {
    flexDirection: 'row',
    gap: 16,
  },
  costColumn: {
    flex: 1,
  },
  costValue: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.charcoal,
    marginTop: 4,
  },
  actualCostInput: {
    backgroundColor: Colors.softCream,
    borderRadius: 8,
    padding: 8,
    fontSize: 14,
    color: Colors.eucalyptus,
    fontWeight: '600',
    marginTop: 4,
  },
  overBudgetBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
    padding: 8,
    backgroundColor: '#FFF0F0',
    borderRadius: 8,
  },
  overBudgetText: {
    fontSize: 12,
    color: Colors.error,
    fontWeight: '600',
  },
});
