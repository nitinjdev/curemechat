import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

interface Props {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
}

export default function MessageComposer({
  value,
  onChangeText,
  onSend,
}: Props) {
  return (
    <View style={styles.container}>
      <Ionicons name="add-circle" size={25} color="#319E8B" />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Message"
        style={styles.input}
        multiline
        maxLength={1000}
      />

      <Pressable onPress={onSend}>
        <Ionicons name="send" size={22} color="#319E8B" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    gap: 10,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderColor: "#EEEEEE",
  },
  input: {
    flex: 1,
    backgroundColor: "#F4F5F5",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 9,
    maxHeight: 90,
  },
});
