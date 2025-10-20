import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { StyleSheet, Text, View, TouchableOpacity, Image, Animated } from 'react-native';
import { auth } from '../firebase';
import { Ionicons } from '@expo/vector-icons';
import { useRef } from 'react';

export default function Home() {
  const router = useRouter();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handleLogout = async () => {
    await signOut(auth);
    router.replace('/login');
  };

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.9,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 100,
      useNativeDriver: true,
    }).start(() => router.push('habit/chatbot'));
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>🌿 HabitFlow</Text>
        <Text style={styles.subtitle}>Build Better Habits, One Step at a Time</Text>
      </View>

      {/* Profile Avatars */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/4140/4140048.png' }}
          style={styles.avatar}
        />
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/4140/4140047.png' }}
          style={styles.avatar}
        />
      </View>

      {/* View Habits (left) and Add Habit (right) */}
      <View style={styles.rowButtons}>
        <TouchableOpacity
          style={[styles.smallButton, { backgroundColor: '#4caf50' }]}
          onPress={() => router.push('habit/list')}
        >
          <Ionicons name="list-outline" size={22} color="#fff" />
          <Text style={styles.buttonText}>View Habits</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.smallButton, { backgroundColor: '#2196f3' }]}
          onPress={() => router.push('habit/add')}
        >
          <Ionicons name="add-circle-outline" size={22} color="#fff" />
          <Text style={styles.buttonText}>Add Habit</Text>
        </TouchableOpacity>
      </View>

      {/* Floating Chatbot Icon 🤖 */}
      <Animated.View style={[styles.chatbotButton, { transform: [{ scale: scaleAnim }] }]}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
        >
          <Ionicons name="chatbubble-ellipses-outline" size={28} color="#fff" />
        </TouchableOpacity>
      </Animated.View>

      {/* Logout Icon - placed below chatbot */}
      <View style={styles.logoutIconContainer}>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutIconButton}>
          <Ionicons name="log-out-outline" size={26} color="#e63946" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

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
  rowButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    marginBottom: 20,
  },
  smallButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '45%',
    paddingVertical: 14,
    borderRadius: 14,
    gap: 6,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },

  chatbotButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: '#9c27b0',
    width: 55,
    height: 55,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },

  logoutIconContainer: {
    position: 'absolute',
    top: 115, // slightly below chatbot
    right: 28,
  },
  logoutIconButton: {
    padding: 6,
  },
});
