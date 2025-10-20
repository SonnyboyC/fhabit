import { useRouter } from 'expo-router';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
} from 'react-native';
import { auth, db } from '../../firebase';
import { Ionicons } from '@expo/vector-icons';

export default function AddHabit() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [showCategories, setShowCategories] = useState(false);
  const router = useRouter();

  const categories = [
    'Health',
    'Work',
    'Study',
    'Fitness',
    'Personal Growth',
    'Finance',
    'Relationships',
    'Mindfulness',
    'Diet',
    'Hobby',
  ];

  const handleAdd = async () => {
    if (!title.trim()) return Alert.alert('Validation', 'Please enter a habit title.');
    if (!category.trim()) return Alert.alert('Validation', 'Please select a category.');

    try {
      // Get current date/time/day
      const now = new Date();
      const formattedDate = now.toLocaleDateString();
      const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const formattedDay = now.toLocaleDateString('en-US', { weekday: 'long' });

      await addDoc(collection(db, 'habits'), {
        userId: auth.currentUser?.uid,
        title,
        description,
        category,
        date: formattedDate,
        time: formattedTime,
        day: formattedDay,
        createdAt: serverTimestamp(),
      });

      Alert.alert('Success', 'Habit added successfully!');
      router.push('/habit/list');
    } catch (error) {
      Alert.alert('Error', 'Error adding habit: ' + error.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push('/habit/list')} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add New Habit</Text>
      </View>

      {/* Form Section */}
      <View style={styles.form}>
        <TextInput
          placeholder="Habit Title"
          value={title}
          onChangeText={setTitle}
          style={styles.input}
          placeholderTextColor="#999"
        />

        {/* ✅ Scrollable Category Selector */}
        <TouchableOpacity
          style={styles.input}
          onPress={() => setShowCategories(!showCategories)}
          activeOpacity={0.8}
        >
          <Text style={{ color: category ? '#333' : '#999', fontSize: 16 }}>
            {category || 'Select Category'}
          </Text>
        </TouchableOpacity>

        {showCategories && (
          <ScrollView style={styles.dropdown}>
            {categories.map((cat, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.option,
                  category === cat && { backgroundColor: '#4caf50' },
                ]}
                onPress={() => {
                  setCategory(cat);
                  setShowCategories(false);
                }}
              >
                <Text
                  style={[
                    styles.optionText,
                    category === cat && { color: '#fff', fontWeight: '600' },
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        <TextInput
          placeholder="Description (optional)"
          value={description}
          onChangeText={setDescription}
          style={[styles.input, styles.textArea]}
          placeholderTextColor="#999"
          multiline
        />

        <TouchableOpacity style={styles.addButton} onPress={handleAdd} activeOpacity={0.8}>
          <Ionicons name="add-circle-outline" size={22} color="#fff" />
          <Text style={styles.addButtonText}>Add Habit</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: '#4caf50',
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 18,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 4,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginLeft: 10,
  },
  backButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 8,
    borderRadius: 20,
  },
  form: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },
  input: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    padding: 14,
    marginBottom: 16,
    fontSize: 16,
    color: '#333',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  dropdown: {
    backgroundColor: '#fff',
    width: '100%',
    maxWidth: 380,
    maxHeight: 180, // ✅ Scrollable height
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 16,
  },
  option: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
  optionText: {
    fontSize: 15,
    color: '#333',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2196f3',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  addButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
    marginLeft: 8,
  },
});
