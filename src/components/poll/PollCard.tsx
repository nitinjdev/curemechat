import { Pressable, StyleSheet, Text, View } from "react-native";
import { Poll } from "../../types/chat.types";
import SenderAvatar from "../chat/SenderAvatar";

interface Props {
  poll: Poll;
  sender: string;
  avatarColor: string;
  isMine: boolean;
  messageId: string;
  onVote: (messageId: string, optionId: string) => void;
}

export default function PollCard({
  poll,
  sender,
  avatarColor,
  isMine,
  messageId,
  onVote,
}: Props) {
  const totalVotes = poll.options.reduce(
    (sum, option) => sum + option.votes.length,
    0
  );

  const myOption = poll.options.find((option) => option.id === poll.myVote);

  const dotColors = ["#E58A39", "#6C7FD8", "#A45BB7", "#3B9B68"];

  return (
    <View style={styles.pollRow}>
      {!isMine && <SenderAvatar name={sender} color={avatarColor} />}

      <View style={styles.pollCard}>
        <View style={styles.pollTitleRow}>
          <Text style={styles.pollIcon}>▥</Text>
          <Text style={styles.pollTitle}>Poll · {sender}</Text>
        </View>

        <Text style={styles.pollQuestion}>{poll.question}</Text>

        {poll.options.map((option, index) => {
          const selected = poll.myVote === option.id;

          const percentage = totalVotes
            ? (option.votes.length / totalVotes) * 100
            : 0;

          return (
            <Pressable
              key={option.id}
              disabled={poll.isClosed}
              onPress={() => onVote(messageId, option.id)}
              style={[styles.pollOption, selected && styles.pollSelected]}
            >
              <View
                style={[
                  styles.pollProgress,
                  { width: `${percentage}%` },
                  selected && styles.pollProgressSelected,
                ]}
              />

              <Text style={styles.pollOptionText}>{option.text}</Text>

              <View style={styles.pollRight}>
                {option.votes.slice(0, 4).map((voter, i) => (
                  <View
                    key={`${voter}-${i}`}
                    style={[
                      styles.voterDot,
                      {
                        backgroundColor: dotColors[i % 4],
                      },
                    ]}
                  />
                ))}

                <Text style={styles.pollVotes}>
                  {option.votes.length} votes
                </Text>
              </View>
            </Pressable>
          );
        })}

        {myOption && (
          <Text style={styles.myVoteText}>You voted for {myOption.text}</Text>
        )}

        <Text style={styles.pollInfo}>
          {totalVotes} of {totalVotes} voted
          {poll.isClosed ? " · Poll closed" : ""}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pollRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginVertical: 6,
    gap: 8,
  },
  pollCard: {
    flex: 1,
    maxWidth: "85%",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E5E5",
  },
  pollTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  pollIcon: {
    fontSize: 18,
    marginRight: 6,
  },
  pollTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#555",
  },
  pollQuestion: {
    fontSize: 15,
    fontWeight: "600",
    color: "#222",
    marginBottom: 12,
  },
  pollOption: {
    overflow: "hidden",
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 42,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 8,
  },
  pollSelected: {
    borderColor: "#25A56A",
  },
  pollProgress: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "#EAF5EF",
  },
  pollProgressSelected: {
    backgroundColor: "#D5F0DF",
  },
  pollOptionText: {
    fontSize: 13,
    color: "#222",
    flex: 1,
    zIndex: 1,
  },
  pollRight: {
    flexDirection: "row",
    alignItems: "center",
    zIndex: 1,
    gap: 3,
  },
  voterDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  pollVotes: {
    fontSize: 10,
    color: "#666",
    marginLeft: 3,
  },
  myVoteText: {
    fontSize: 11,
    color: "#258653",
    marginTop: 4,
  },
  pollInfo: {
    fontSize: 11,
    color: "#888",
    marginTop: 6,
  },
});
