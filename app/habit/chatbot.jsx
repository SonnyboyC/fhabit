import React, { useState, useCallback, useEffect } from 'react';
import { GiftedChat } from 'react-native-gifted-chat';
import { View, StyleSheet, ActivityIndicator, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const router = useRouter();

  const starterPrompts = [
    "How can I help you today?",
    "Need some motivation?",
    "Are you feeling lazy right now?",
    "Want a tip to stay consistent?",
    "How can I boost your focus today?",
  ];

  useEffect(() => {
    const randomPrompt = starterPrompts[Math.floor(Math.random() * starterPrompts.length)];

    setMessages([
      {
        _id: 1,
        text: `👋 Hi there! I'm your HabitFlow Assistant — your guide to staying consistent.\n\n${randomPrompt}`,
        createdAt: new Date(),
        user: {
          _id: 2,
          name: 'HabitFlow Assistant',
          avatar: 'https://cdn-icons-png.flaticon.com/512/4712/4712107.png',
        },
      },
    ]);
  }, []);

  const getBotReply = (userText) => {
    const text = userText.toLowerCase();

    if (text.includes("motivate me")) {
      return "💪 Remember why you started! Even small steps matter — show up for yourself today. You’ve got this!";
    } 
    else if (text.includes("assist me")) {
      return "🤝 Sure! Let’s break your goal into smaller, doable steps. What habit do you want to work on today?";
    } 
    else if (text.includes("im tired sho")) {
      return "🤝 Keep going sho!";
    }
    else if (text.includes("by the way kaila kang samantha sho?")) {
      return "🤝 Oo sho katong pinakamaldita nimo nga uyab!";
    }
    else if (text.includes("lazy") || text.includes("help me")) {
      return "🌞 It’s okay to feel lazy sometimes! Just start with one small action — once you begin, momentum will follow. Keep going!";
    } 
    else if (text.includes("focus")) {
      return "🎯 Try the 5-minute rule: focus on your task for just 5 minutes — it’s often enough to get into the flow. You can do it!";
    } 
    else if (text.includes("goal")) {
      return "🏆 Remember your goals — each small effort brings you closer to them. Stay consistent, you’re doing amazing!";
    } 
    else {
      return "😊 I’m here to keep you on track! Try asking for motivation, focus tips, or goal reminders. Let’s make progress together!";
    }
  };

  const handleSend = useCallback((newMessages = []) => {
    const userMessage = newMessages[0];
    setMessages((prev) => GiftedChat.append(prev, userMessage));

    setIsTyping(true);
    setTimeout(() => {
      const botReply = getBotReply(userMessage.text);
      const botMessage = {
        _id: Math.random().toString(36).substring(7),
        text: botReply,
        createdAt: new Date(),
        user: {
          _id: 2,
          name: 'HabitFlow Coach',
          avatar: 'https://cdn-icons-png.flaticon.com/512/4712/4712107.png',
        },
      };

      setMessages((prev) => GiftedChat.append(prev, botMessage));
      setIsTyping(false);
    }, 1000);
  }, []);

  const renderBubble = (props) => {
    const { currentMessage } = props;
    const isUser = currentMessage.user._id === 1;
    return (
      <View
        style={[
          styles.bubble,
          isUser ? styles.bubbleRight : styles.bubbleLeft,
        ]}
      >
        <Text style={isUser ? styles.textRight : styles.textLeft}>
          {currentMessage.text}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons
          name="arrow-back"
          size={24}
          color="#fff"
          onPress={() => router.push('/home')}
        />
        <Text style={styles.headerText}>HabitFlow Assistant</Text>
      </View>

      {/* Chat Interface */}
      <GiftedChat
        messages={messages}
        onSend={handleSend}
        user={{ _id: 1 }}
        isTyping={isTyping}
        renderBubble={renderBubble}
      />

      {/* Typing Indicator */}
      {isTyping && (
        <View style={styles.typingContainer}>
          <ActivityIndicator size="small" color="#4caf50" />
          <Text style={styles.typingText}>HabitFlow is thinking...</Text>
        </View>
      )}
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
    paddingBottom: 12,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 5,
  },
  headerText: {
    color: '#fff',
    fontSize: 18,
    marginLeft: 10,
    fontWeight: '600',
  },
  bubble: {
    marginVertical: 4,
    marginHorizontal: 10,
    padding: 10,
    borderRadius: 16,
    maxWidth: '80%',
  },
  bubbleRight: {
    backgroundColor: '#4caf50',
    alignSelf: 'flex-end',
  },
  bubbleLeft: {
    backgroundColor: '#e8e8e8',
    alignSelf: 'flex-start',
  },
  textRight: { color: '#fff' },
  textLeft: { color: '#333' },
  typingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    paddingBottom: 5,
  },
  typingText: {
    color: '#555',
    marginLeft: 8,
    fontSize: 13,
    fontStyle: 'italic',
  },
});
