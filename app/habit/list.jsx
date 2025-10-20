import { useRouter, useFocusEffect } from 'expo-router';
import { collection, getDocs, query, where, doc, updateDoc } from 'firebase/firestore';
import { useEffect, useState, useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated,
} from 'react-native';
import { auth, db } from '../../firebase';
import { Ionicons } from '@expo/vector-icons';

export default function HabitList() {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const router = useRouter();

  // ✅ Fetch habits from Firestore
  const fetchHabits = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const user = auth.currentUser;
      if (!user) {
        setErrorMsg('Please log in to view your habits.');
        setHabits([]);
        setLoading(false);
        return;
      }

      const q = query(collection(db, 'habits'), where('userId', '==', user.uid));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        progress: 0, // default if missing
        ...doc.data(),
      }));

      setHabits(data);
    } catch (error) {
      console.error('Error fetching habits:', error);
      setErrorMsg('Failed to load habits.');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch again when screen refocuses
  useFocusEffect(
    useCallback(() => {
      fetchHabits();
    }, [])
  );

  // ✅ Update progress in Firestore
  const handleProgress = async (habitId, currentProgress) => {
    try {
      const newProgress = Math.min(currentProgress + 10, 100);
      const docRef = doc(db, 'habits', habitId);
      await updateDoc(docRef, { progress: newProgress });

      setHabits(prev =>
        prev.map(h => (h.id === habitId ? { ...h, progress: newProgress } : h))
      );
    } catch (error) {
      console.error('Error updating progress:', error);
    }
  };

  // ✅ Animated renderItem with progress %
  const renderItem = ({ item }) => {
    const progress = item.progress || 0;
    const animatedWidth = new Animated.Value(progress);

    Animated.timing(animatedWidth, {
      toValue: progress,
      duration: 500,
      useNativeDriver: false,
    }).start();

    const barWidth = animatedWidth.interpolate({
      inputRange: [0, 100],
      outputRange: ['0%', '100%'],
    });

    return (
      <View style={styles.card}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() =>
            router.push({ pathname: '/habit/edit', params: { id: item.id } })
          }
        >
          <View style={styles.cardContent}>
            <Ionicons name="leaf-outline" size={28} color="#4caf50" />
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.title}</Text>
              {item.category ? (
                <Text style={styles.category}>🏷️ {item.category}</Text>
              ) : null}
              {item.description ? (
                <Text style={styles.desc}>{item.description}</Text>
              ) : null}
              {item.date && item.time && item.day ? (
                <Text style={styles.meta}>
                  📅 {item.day}, {item.date} — 🕒 {item.time}
                </Text>
              ) : null}
            </View>
          </View>
        </TouchableOpacity>

        {/* ✅ Progress Section */}
        <View style={styles.progressContainer}>
          <Text style={styles.progressLabel}>Progress: {progress}%</Text>
          <View style={styles.progressBarContainer}>
            <Animated.View style={[styles.progressBar, { width: barWidth }]} />
          </View>
        </View>

        {/* ✅ Mark as Done Button */}
        <TouchableOpacity
          style={styles.progressBtn}
          onPress={() => handleProgress(item.id, progress)}
        >
          <Ionicons name="checkmark-circle-outline" size={20} color="#fff" />
          <Text style={styles.progressBtnText}>Mark as Done</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push('/home1')} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Habits</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator size="large" color="#4caf50" style={styles.loading} />
        ) : errorMsg ? (
          <Text style={styles.error}>{errorMsg}</Text>
        ) : habits.length === 0 ? (
          <Text style={styles.emptyText}>You have no habits yet. 🌱</Text>
        ) : (
          <FlatList
            data={habits}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 30 }}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#4caf50',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 4,
  },
  headerTitle: { color: '#fff', fontSize: 26, fontWeight: '700', marginLeft: 10 },
  backBtn: { backgroundColor: 'rgba(255,255,255,0.2)', padding: 8, borderRadius: 20 },
  content: { flex: 1, paddingHorizontal: 16, paddingTop: 20 },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 14,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    gap: 12,
  },
  title: { fontSize: 18, fontWeight: '700', color: '#1e2d55' },
  desc: { fontSize: 14, color: '#6b7a99', marginTop: 4 },
  category: { fontSize: 14, color: '#4caf50', marginTop: 2 },
  meta: { fontSize: 13, color: '#888', marginTop: 4 },

  progressContainer: {
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4caf50',
    marginBottom: 4,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4caf50',
    borderRadius: 4,
  },
  progressBtn: {
    backgroundColor: '#4caf50',
    paddingVertical: 8,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  progressBtnText: { color: '#fff', fontWeight: '600' },
  loading: { marginTop: 50 },
  error: { color: '#e63946', fontSize: 16, textAlign: 'center', marginTop: 30 },
  emptyText: { fontSize: 16, color: '#6b7a99', textAlign: 'center', marginTop: 50 },
});
