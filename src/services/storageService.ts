
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ChatMessage } from "../types/chat.types";

const STORAGE_KEY = "group-chat-messages";

// Save chat messages
export const saveChatData = async (
  messages: ChatMessage[]
): Promise<void> => {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(messages)
    );
  } catch (error) {
    console.error("Failed to save chat data:", error);
  }
};

// Get chat messages
export const getChatData = async (): Promise<ChatMessage[] | null> => {
  try {
    const savedData = await AsyncStorage.getItem(STORAGE_KEY);

    if (!savedData) return null;

    return JSON.parse(savedData) as ChatMessage[];
  } catch (error) {
    console.error("Failed to load chat data:", error);
    return null;
  }
};

// Clear chat messages
export const clearChatData = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Failed to clear chat data:", error);
  }
};
