import React, { useState, useCallback, useEffect } from 'react';
import { GiftedChat, Bubble } from 'react-native-gifted-chat';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: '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', // 🔒 Replace with your real key
  dangerouslyAllowBrowser: true,
});

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const router = useRouter();

  useEffect(() => {
    setMessages([
      {
        _id: 1,
        text: "Hi there! 👋 I'm your HabitFlow Assistant. Ask me anything — like ‘give me advice’ or ‘how can I stay consistent?’",
        createdAt: new Date(),
        user: { _id: 2, name: 'HabitFlow Assistant', avatar: 'https://cdn-icons-png.flaticon.com/512/4712/4712107.png' },
      },
    ]);
  }, []);

  const handleSend = useCallback(async (newMessages = []) => {
    const userMessage = newMessages[0];
    setMessages(prev => GiftedChat.append(prev, userMessage));

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'You are a friendly habit coach. Give motivational and practical advice.' },
          { role: 'user', content: userMessage.text },
        ],
      });

      const botReply = response.choices[0].message.content.trim();

      const botMessage = {
        _id: Math.random().toString(36).substring(7),
        text: botReply,
        createdAt: new Date(),
        user: { _id: 2, name: 'HabitFlow Assistant', avatar: 'https://cdn-icons-png.flaticon.com/512/4712/4712107.png' },
      };

      setMessages(prev => GiftedChat.append(prev, botMessage));
    } catch (error) {
      const errorMsg = {
        _id: Math.random().toString(36).substring(7),
        text: "⚠️ Sorry, I couldn’t connect to the advice server.",
        createdAt: new Date(),
        user: { _id: 2, name: 'HabitFlow Assistant' },
      };
      setMessages(prev => GiftedChat.append(prev, errorMsg));
    }
  }, []);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons
          name="arrow-back"
          size={22}
          color="#fff"
          onPress={() => router.push('/home1')}
        />
        <View style={{ marginLeft: 10 }}>
          <Ionicons name="chatbubble-ellipses-outline" size={24} color="#fff" />
        </View>
      </View>

      {/* Chat UI */}
      <GiftedChat
        messages={messages}
        onSend={handleSend}
        user={{ _id: 1 }}
        renderBubble={(props) => (
          <Bubble
            {...props}
            wrapperStyle={{
              right: { backgroundColor: '#4caf50' },
              left: { backgroundColor: '#f1f0f0' },
            }}
            textStyle={{
              right: { color: '#fff' },
              left: { color: '#333' },
            }}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    backgroundColor: '#4caf50',
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 10,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 4,
  },
});
