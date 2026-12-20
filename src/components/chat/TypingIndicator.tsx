import { StyleSheet, Text } from "react-native";

interface Props {
  isTyping: boolean;
  sender?: string;
}

export default function TypingIndicator({ isTyping, sender = "Jonah" }: Props) {
  if (!isTyping) return null;

  return <Text style={styles.typing}>••• {sender} is typing...</Text>;
}

const styles = StyleSheet.create({
  typing: {
    fontSize: 12,
    color: "#00A884",
    paddingHorizontal: 16,
    paddingVertical: 5,
    fontStyle: "italic",
  },
});
