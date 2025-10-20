import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import { auth } from '../firebase';
import { Ionicons } from '@expo/vector-icons';

export default function Home() {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.replace('/login');
  };

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.title}>🌿 HabitFlow</Text>
        <Text style={styles.subtitle}>Build Better Habits, One Step at a Time</Text>
      </View>

      {/* Male & Female Illustration */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/4140/4140048.png' }} // Male icon
          style={styles.avatar}
        />
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/4140/4140047.png' }} // Female icon
          style={styles.avatar}
        />
      </View>

      {/* Button Section */}
      <View style={styles.buttonGroup}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#4caf50' }]}
          onPress={() => router.push('habit/list')}
        >
          <Ionicons name="list-outline" size={22} color="#fff" />
          <Text style={styles.buttonText}>View Habits</Text>
        </TouchableOpacity>

        <TouchableOpacity
        style={[styles.button, { backgroundColor: '#9c27b0' }]}
        onPress={() => router.push('chatbot/index')}
>
        <Ionicons name="chatbubble-ellipses-outline" size={22} color="#fff" />
        <Text style={styles.buttonText}>Chat with Assistant</Text>
        </TouchableOpacity>


        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#2196f3' }]}
          onPress={() => router.push('habit/add')}
        >
          <Ionicons name="add-circle-outline" size={22} color="#fff" />
          <Text style={styles.buttonText}>Add Habit</Text>
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={20} color="#e63946" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    marginBottom: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  subtitle: {
    fontSize: 14,
    color: '#607d8b',
    marginTop: 6,
  },
  imageContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 30,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  buttonGroup: {
    width: '100%',
    gap: 16,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    gap: 8,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  logoutButton: {
    marginTop: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  logoutText: {
    color: '#e63946',
    fontSize: 16,
    fontWeight: '600',
  },
});
