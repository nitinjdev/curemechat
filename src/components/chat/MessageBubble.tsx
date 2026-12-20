import { Pressable, StyleSheet, Text, View } from "react-native";
import { ChatMessage } from "../../types/chat.types";
import SenderAvatar from "./SenderAvatar";

interface Props {
  item: ChatMessage;
  messages: ChatMessage[];
  onReply: (message: ChatMessage) => void;
  onScrollToMessage: (messageId: string) => void;
}

export default function MessageBubble({
  item,
  messages,
  onReply,
  onScrollToMessage,
}: Props) {
  const repliedMessage = item.replyTo
    ? messages.find((m) => m.id === item.replyTo)
    : null;

  return (
    <View style={styles.row}>
      {!item.isMine && (
        <SenderAvatar name={item.sender} color={item.avatarColor} />
      )}

      <Pressable
        onLongPress={() => onReply(item)}
        style={[
          styles.message,
          item.isMine ? styles.myMessage : styles.otherMessage,
        ]}
      >
        {!item.isMine && <Text style={styles.sender}>{item.sender}</Text>}

        {repliedMessage && (
          <Pressable
            style={styles.quotedMessage}
            onPress={() => onScrollToMessage(repliedMessage.id)}
          >
            <Text style={styles.smallText}>
              Replied to {repliedMessage.sender}
            </Text>

            <Text numberOfLines={2}>{repliedMessage.text}</Text>
          </Pressable>
        )}

        <Text>{item.text}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-end",
    marginVertical: 5,
    gap: 8,
  },
  message: {
    maxWidth: "80%",
    padding: 10,
    borderRadius: 12,
  },
  myMessage: {
    backgroundColor: "#DCF8C6",
    marginLeft: "auto",
  },
  otherMessage: {
    backgroundColor: "#FFFFFF",
  },
  sender: {
    fontSize: 12,
    fontWeight: "600",
    color: "#E58A39",
    marginBottom: 4,
  },
  quotedMessage: {
    backgroundColor: "#00000010",
    borderLeftWidth: 3,
    borderLeftColor: "#25A56A",
    padding: 7,
    marginBottom: 7,
    borderRadius: 5,
  },
  smallText: {
    fontSize: 11,
    color: "#258653",
    fontWeight: "600",
    marginBottom: 3,
  },
});
