import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRecipes } from '../context/RecipeContext';

const EditRecipeScreen = ({ navigation, route }) => {
  const { recipe } = route.params;
  const { updateRecipe } = useRecipes();
  
  const [recipeName, setRecipeName] = useState(recipe.name);
  const [imageUrl, setImageUrl] = useState(recipe.image);
  const [category, setCategory] = useState(recipe.category);
  const [prepTime, setPrepTime] = useState(recipe.prepTime);
  const [servings, setServings] = useState(recipe.servings.toString());
  const [calories, setCalories] = useState(recipe.calories.toString());
  const [difficulty, setDifficulty] = useState(recipe.difficulty);
  const [ingredients, setIngredients] = useState([...recipe.ingredients]);
  const [steps, setSteps] = useState([...recipe.steps]);

  const categories = ['Italian', 'Mexican', 'Indian', 'Thai', 'Japanese', 'Greek', 'Dessert', 'Salad', 'Other'];
  const difficulties = ['Easy', 'Medium', 'Hard'];

  const addIngredientField = () => {
    setIngredients([...ingredients, '']);
  };

  const removeIngredientField = (index) => {
    const newIngredients = ingredients.filter((_, i) => i !== index);
    setIngredients(newIngredients.length > 0 ? newIngredients : ['']);
  };

  const updateIngredient = (text, index) => {
    const newIngredients = [...ingredients];
    newIngredients[index] = text;
    setIngredients(newIngredients);
  };

  const addStepField = () => {
    setSteps([...steps, '']);
  };

  const removeStepField = (index) => {
    const newSteps = steps.filter((_, i) => i !== index);
    setSteps(newSteps.length > 0 ? newSteps : ['']);
  };

  const updateStep = (text, index) => {
    const newSteps = [...steps];
    newSteps[index] = text;
    setSteps(newSteps);
  };

  const validateForm = () => {
    if (!recipeName.trim()) {
      Alert.alert('Error', 'Please enter a recipe name');
      return false;
    }
    if (!imageUrl.trim()) {
      Alert.alert('Error', 'Please enter an image URL');
      return false;
    }
    if (!category) {
      Alert.alert('Error', 'Please select a category');
      return false;
    }
    if (!prepTime.trim()) {
      Alert.alert('Error', 'Please enter preparation time');
      return false;
    }
    if (!servings.trim()) {
      Alert.alert('Error', 'Please enter number of servings');
      return false;
    }
    if (!calories.trim()) {
      Alert.alert('Error', 'Please enter calories');
      return false;
    }
    
    const validIngredients = ingredients.filter(ing => ing.trim() !== '');
    if (validIngredients.length === 0) {
      Alert.alert('Error', 'Please add at least one ingredient');
      return false;
    }

    const validSteps = steps.filter(step => step.trim() !== '');
    if (validSteps.length === 0) {
      Alert.alert('Error', 'Please add at least one step');
      return false;
    }

    return true;
  };

  const handleUpdate = () => {
    if (!validateForm()) return;

    const validIngredients = ingredients.filter(ing => ing.trim() !== '');
    const validSteps = steps.filter(step => step.trim() !== '');

    const updatedRecipe = {
      name: recipeName.trim(),
      image: imageUrl.trim(),
      category: category,
      prepTime: prepTime.trim(),
      servings: parseInt(servings),
      calories: parseInt(calories),
      difficulty: difficulty,
      ingredients: validIngredients,
      steps: validSteps,
    };

    updateRecipe(recipe.id, updatedRecipe);
    
    Alert.alert(
      'Success!',
      'Your recipe has been updated successfully!',
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.formContainer}>
          {/* Recipe Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Recipe Name *</Text>
            <TextInput
              style={styles.input}
              value={recipeName}
              onChangeText={setRecipeName}
              placeholder="Enter recipe name"
              placeholderTextColor="#adb5bd"
            />
          </View>

          {/* Image URL */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Image URL *</Text>
            <TextInput
              style={styles.input}
              value={imageUrl}
              onChangeText={setImageUrl}
              placeholder="https://example.com/image.jpg"
              placeholderTextColor="#adb5bd"
              keyboardType="url"
              autoCapitalize="none"
            />
          </View>

          {/* Category */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Category *</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.optionsContainer}>
                {categories.map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.optionButton,
                      category === cat && styles.optionButtonActive,
                    ]}
                    onPress={() => setCategory(cat)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        category === cat && styles.optionTextActive,
                      ]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>

          {/* Prep Time, Servings, Calories */}
          <View style={styles.rowContainer}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
              <Text style={styles.label}>Prep Time *</Text>
              <TextInput
                style={styles.input}
                value={prepTime}
                onChangeText={setPrepTime}
                placeholder="30 mins"
                placeholderTextColor="#adb5bd"
              />
            </View>
            <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
              <Text style={styles.label}>Servings *</Text>
              <TextInput
                style={styles.input}
                value={servings}
                onChangeText={setServings}
                placeholder="4"
                placeholderTextColor="#adb5bd"
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.rowContainer}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
              <Text style={styles.label}>Calories *</Text>
              <TextInput
                style={styles.input}
                value={calories}
                onChangeText={setCalories}
                placeholder="250"
                placeholderTextColor="#adb5bd"
                keyboardType="numeric"
              />
            </View>
            <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
              <Text style={styles.label}>Difficulty *</Text>
              <View style={styles.difficultyContainer}>
                {difficulties.map((diff) => (
                  <TouchableOpacity
                    key={diff}
                    style={[
                      styles.difficultyButton,
                      difficulty === diff && styles.difficultyButtonActive,
                    ]}
                    onPress={() => setDifficulty(diff)}
                  >
                    <Text
                      style={[
                        styles.difficultyText,
                        difficulty === diff && styles.difficultyTextActive,
                      ]}
                    >
                      {diff}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>

          {/* Ingredients */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Ingredients *</Text>
            {ingredients.map((ingredient, index) => (
              <View key={index} style={styles.listItemContainer}>
                <TextInput
                  style={[styles.input, styles.listInput]}
                  value={ingredient}
                  onChangeText={(text) => updateIngredient(text, index)}
                  placeholder={`Ingredient ${index + 1}`}
                  placeholderTextColor="#adb5bd"
                  multiline
                />
                {ingredients.length > 1 && (
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => removeIngredientField(index)}
                  >
                    <Text style={styles.removeButtonText}>✕</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
            <TouchableOpacity style={styles.addButton} onPress={addIngredientField}>
              <Text style={styles.addButtonText}>+ Add Ingredient</Text>
            </TouchableOpacity>
          </View>

          {/* Steps */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Cooking Steps *</Text>
            {steps.map((step, index) => (
              <View key={index} style={styles.listItemContainer}>
                <View style={styles.stepNumberBadge}>
                  <Text style={styles.stepNumberBadgeText}>{index + 1}</Text>
                </View>
                <TextInput
                  style={[styles.input, styles.listInput, styles.stepInput]}
                  value={step}
                  onChangeText={(text) => updateStep(text, index)}
                  placeholder={`Step ${index + 1}`}
                  placeholderTextColor="#adb5bd"
                  multiline
                />
                {steps.length > 1 && (
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => removeStepField(index)}
                  >
                    <Text style={styles.removeButtonText}>✕</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
            <TouchableOpacity style={styles.addButton} onPress={addStepField}>
              <Text style={styles.addButtonText}>+ Add Step</Text>
            </TouchableOpacity>
          </View>

          {/* Update Button */}
          <TouchableOpacity style={styles.updateButton} onPress={handleUpdate}>
            <Text style={styles.updateButtonText}>💾 Update Recipe</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  formContainer: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#212529',
  },
  rowContainer: {
    flexDirection: 'row',
  },
  optionsContainer: {
    flexDirection: 'row',
    marginTop: 4,
  },
  optionButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#f1f3f5',
    marginRight: 8,
  },
  optionButtonActive: {
    backgroundColor: '#FF6B6B',
  },
  optionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#495057',
  },
  optionTextActive: {
    color: '#fff',
  },
  difficultyContainer: {
    flexDirection: 'row',
    marginTop: 8,
  },
  difficultyButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    backgroundColor: '#f1f3f5',
    marginHorizontal: 2,
    alignItems: 'center',
  },
  difficultyButtonActive: {
    backgroundColor: '#FF6B6B',
  },
  difficultyText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#495057',
  },
  difficultyTextActive: {
    color: '#fff',
  },
  listItemContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  listInput: {
    flex: 1,
    minHeight: 44,
  },
  stepInput: {
    marginLeft: 8,
  },
  stepNumberBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FF6B6B',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6,
  },
  stepNumberBadgeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  removeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#ff6b6b',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    marginTop: 6,
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#e7f5ff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 4,
  },
  addButtonText: {
    color: '#1971c2',
    fontSize: 14,
    fontWeight: '600',
  },
  updateButton: {
    backgroundColor: '#FF6B6B',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  updateButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default EditRecipeScreen;
