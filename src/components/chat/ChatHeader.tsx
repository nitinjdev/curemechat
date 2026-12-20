import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

export default function ChatHeader() {
  return (
    <View style={styles.container}>
      <Ionicons name="chevron-back" size={25} color="#258F83" />

      <View style={styles.avatar}>
        <Text>🥾</Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.title}>Saturday hike 🥾</Text>
        <Text style={styles.subtitle}>6 members</Text>
      </View>

      <Ionicons name="call-outline" size={22} color="#258F83" />
      <Ionicons name="information-circle-outline" size={23} color="#258F83" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    gap: 10,
    backgroundColor: "#FFFFFF",
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#E8F2E8",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontWeight: "700",
    fontSize: 15,
    color: "#202A32",
  },
  subtitle: {
    fontSize: 11,
    color: "#89949B",
  },
});
