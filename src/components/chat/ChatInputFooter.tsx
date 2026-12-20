import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

interface Props {
  input: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
}

export default function ChatInputFooter({
  input,
  onChangeText,
  onSend,
}: Props) {
  const hasMessage = input.trim().length > 0;

  return (
    <View style={styles.composer}>
      {/* Plus button */}
      <Pressable style={styles.plusButton}>
        <Ionicons name="add" size={27} color="#00A884" />
      </Pressable>

      {/* Message input */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Message"
          placeholderTextColor="#9CA3AF"
          value={input}
          onChangeText={onChangeText}
          multiline
        />

        <Pressable style={styles.micButton} onPress={onSend}>
          <Ionicons
            name={hasMessage ? "send" : "mic-outline"}
            size={23}
            color="#86939A"
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  composer: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 8,
    paddingVertical: 8,
    backgroundColor: "#F0F2F5",
    gap: 8,
  },
  plusButton: {
    width: 38,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  inputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingHorizontal: 12,
    minHeight: 44,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#111827",
    maxHeight: 100,
    paddingVertical: 9,
  },
  micButton: {
    width: 35,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
});
