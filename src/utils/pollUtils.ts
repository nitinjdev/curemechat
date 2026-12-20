
import { ChatMessage } from "../types/chat.types";

export const votePollHelper = (
  messages: ChatMessage[],
  messageId: string,
  optionId: string
): ChatMessage[] => {
  return messages.map((message) => {
    if (message.id !== messageId || !message.poll) {
      return message;
    }

    if (message.poll.isClosed) return message;

    const options = message.poll.options.map((option) => {
      let votes = option.votes.filter((voter) => voter !== "You");

      if (option.id === optionId) {
        votes = [...votes, "You"];
      }

      return { ...option, votes };
    });

    return {
      ...message,
      poll: {
        ...message.poll,
        options,
        myVote: optionId,
      },
    };
  });
};
