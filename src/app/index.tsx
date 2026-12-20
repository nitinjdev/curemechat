import { getChatData, saveChatData } from "@/services/storageService";
import { useEffect, useRef, useState } from "react";
import { FlatList, Keyboard, KeyboardAvoidingView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { initialMessages } from "../../src/data/initialMessages";
import { ChatMessage } from "../../src/types/chat.types";
import { votePollHelper } from "../../src/utils/pollUtils";
import ChatHeader from "../components/chat/ChatHeader";
import ChatInputFooter from "../components/chat/ChatInputFooter";
import MessageBubble from "../components/chat/MessageBubble";
import ReplyPreview from "../components/chat/ReplyPreview";
import TypingIndicator from "../components/chat/TypingIndicator";
import PollCard from "../components/poll/PollCard";
import RoutePreviewCard from "../components/route/RoutePreviewCard";
import styles from "./styles";

export default function ChatScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [replyTo, setReplyTo] = useState<ChatMessage | null>(null);
  const [loaded, setLoaded] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const scrollToMessage = (messageId: string) => {
    const index = messages.findIndex((item) => item.id === messageId);
    if (index === -1) return;
    flatListRef.current?.scrollToIndex({
      index,
      animated: true,
      viewPosition: 0.5,
    });
  };

  // Restore messages
  useEffect(() => {
    const loadMessages = async () => {
      try {
        const saved = await getChatData();
        if (saved) {
          setMessages(saved);
        }

        setLoaded(true);
      } catch (error) {
        console.log("Storage error", error);
      }
    };

    loadMessages();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    //save messages to storage
    saveChatData(messages);
  }, [messages, loaded]);

  // Send message
  const sendMessage = () => {
    if (!input.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: "You",
      text: input.trim(),
      avatarColor: "#5677D1",
      isMine: true,
      createdAt: Date.now(),
      type: "text",
      replyTo: replyTo?.id,
    };

    setMessages((prev) => [...prev, newMessage]);
    setInput("");
    setReplyTo(null);
    setIsTyping(false);
    Keyboard.dismiss();
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 500);
  };

  const votePoll = (messageId: string, optionId: string) => {
    setMessages((prev) => votePollHelper(prev, messageId, optionId));
  };

  const renderMessage = ({ item }: { item: ChatMessage }) => {
    // Poll card
    if (item.type === "poll" && item.poll) {
      return (
        <PollCard
          poll={item.poll}
          sender={item.sender}
          avatarColor={item.avatarColor}
          isMine={item.isMine}
          messageId={item.id}
          onVote={votePoll}
        />
      );
    }

    // Route preview
    if (item.type === "route") {
      return (
        <RoutePreviewCard
          sender={item.sender}
          avatarColor={item.avatarColor}
          isMine={item.isMine}
          text={item.text}
        />
      );
    }

    // Normal message
    return (
      <MessageBubble
        item={item}
        messages={messages}
        onReply={setReplyTo}
        onScrollToMessage={scrollToMessage}
      />
    );
  };

  const onCancelPreviewReply = () => {
    setReplyTo(null);
  };

  const onSendMsg = () => {
    if (input.trim()) {
      sendMessage();
    }
  };

  const onChangeText = (text: string) => {
    setInput(text);
    setIsTyping(text.trim().length > 0);
  };

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "left", "right", "bottom"]}
    >
      <ChatHeader />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior="padding"
        keyboardVerticalOffset={0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={styles.chatList}
          keyboardShouldPersistTaps="handled"
        />

        <TypingIndicator isTyping={isTyping} sender="Jonah" />

        <ReplyPreview replyTo={replyTo} onCancel={onCancelPreviewReply} />

        <ChatInputFooter
          input={input}
          onChangeText={onChangeText}
          onSend={onSendMsg}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
