import { Pressable, StyleSheet, Text, View } from "react-native";
import { ChatMessage } from "../../types/chat.types";

interface Props {
  replyTo: ChatMessage | null;
  onCancel: () => void;
}

export default function ReplyPreview({ replyTo, onCancel }: Props) {
  if (!replyTo) return null;

  return (
    <View style={styles.replyBar}>
      <View style={styles.replyContent}>
        <Text style={styles.sender}>Replying to {replyTo.sender}</Text>

        <Text numberOfLines={1} style={styles.replyText}>
          {replyTo.text}
        </Text>
      </View>

      <Pressable onPress={onCancel} style={styles.closeButton}>
        <Text style={styles.closeText}>✕</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  replyBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0F2F5",
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderLeftWidth: 4,
    borderLeftColor: "#00A884",
  },
  replyContent: {
    flex: 1,
  },
  sender: {
    fontSize: 12,
    fontWeight: "600",
    color: "#00A884",
    marginBottom: 3,
  },
  replyText: {
    fontSize: 13,
    color: "#555",
  },
  closeButton: {
    padding: 8,
  },
  closeText: {
    fontSize: 17,
    color: "#777",
  },
});
