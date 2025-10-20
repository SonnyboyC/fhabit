import { useLocalSearchParams, useRouter } from 'expo-router';
import { deleteDoc, doc, getDoc, updateDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View, Alert } from 'react-native';
import { db } from '../../firebase';

export default function EditHabit() {
  const { id } = useLocalSearchParams();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const router = useRouter();

  useEffect(() => {
    const loadHabit = async () => {
      try {
        const ref = doc(db, 'habits', id);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          const data = snap.data();
          setTitle(data.title || '');
          setDescription(data.description || '');
          setCategory(data.category || '');
        } else {
          Alert.alert('Habit not found');
          router.back();
        }
      } catch (error) {
        console.error('Error loading habit:', error);
        Alert.alert('Error loading habit');
      }
    };
    loadHabit();
  }, []);

  const handleUpdate = async () => {
    try {
      const ref = doc(db, 'habits', id);
      await updateDoc(ref, {
        title,
        description,
        category,
      });
      Alert.alert('Success', 'Habit updated successfully');
      router.push('/habit/list');
    } catch (error) {
      console.error('Error updating habit:', error);
      Alert.alert('Error updating habit');
    }
  };

  const handleDelete = async () => {
    try {
      const ref = doc(db, 'habits', id);
      await deleteDoc(ref);
      Alert.alert('Deleted', 'Habit deleted successfully');
      router.push('/habit/list');
    } catch (error) {
      console.error('Error deleting habit:', error);
      Alert.alert('Error deleting habit');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Edit Habit</Text>

      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Category"
        value={category}
        onChangeText={setCategory}
        style={styles.input}
      />

      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        style={styles.input}
      />

      <Button title="Update" onPress={handleUpdate} />
      <View style={{ height: 10 }} />
      <Button title="Delete" color="red" onPress={handleDelete} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
    textAlign: 'center',
  },
  input: {
    width: '100%',
    maxWidth: 400,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginBottom: 12,
    borderRadius: 6,
    backgroundColor: '#fff',
  },
});
