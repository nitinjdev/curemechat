import { StyleSheet, Text, View } from "react-native";

interface Props {
  name: string;
  color?: string;
}

export default function SenderAvatar({ name, color = "#C47D43" }: Props) {
  return (
    <View style={[styles.avatar, { backgroundColor: color }]}>
      <Text style={styles.initial}>{name?.charAt(0).toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  initial: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
});
