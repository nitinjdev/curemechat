import { StyleSheet, Text, View } from "react-native";
import SenderAvatar from "../chat/SenderAvatar";

interface Props {
  sender: string;
  avatarColor: string;
  isMine: boolean;
  text: string;
}

export default function RoutePreviewCard({
  sender,
  avatarColor,
  isMine,
  text,
}: Props) {
  return (
    <View style={styles.routeRow}>
      {!isMine && <SenderAvatar name={sender} color={avatarColor} />}

      <View style={styles.routeCard}>
        <Text style={styles.sender}>{sender}</Text>
        <Text style={styles.routeTitle}>{text}</Text>

        <View style={styles.mapPreview}>
          <View style={styles.mapRoad} />
          <Text style={styles.mapStart}>●</Text>
          <Text style={styles.mapEnd}>▲</Text>
          <Text style={styles.mapLabel}>Ridge Loop</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  routeRow: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-end",
    marginVertical: 5,
    gap: 8,
  },
  routeCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 10,
    width: "80%",
    borderWidth: 1,
    borderColor: "#E5E5E5",
  },
  sender: {
    fontSize: 12,
    fontWeight: "600",
    color: "#E58A39",
    marginBottom: 4,
  },
  routeTitle: {
    fontSize: 14,
    color: "#222",
    fontWeight: "500",
    marginBottom: 10,
  },
  mapPreview: {
    height: 130,
    backgroundColor: "#E8EFE5",
    borderRadius: 8,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  mapRoad: {
    position: "absolute",
    width: "120%",
    height: 3,
    backgroundColor: "#FFFFFF",
    transform: [{ rotate: "-20deg" }],
  },
  mapStart: {
    position: "absolute",
    left: "25%",
    top: "25%",
    color: "#299B65",
    fontSize: 20,
  },
  mapEnd: {
    position: "absolute",
    right: "25%",
    bottom: "25%",
    color: "#E35D50",
    fontSize: 20,
  },
  mapLabel: {
    color: "#65715F",
    fontSize: 11,
    fontWeight: "600",
  },
});
