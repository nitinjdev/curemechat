import { ChatMessage } from "../types/chat.types";

export const initialMessages: ChatMessage[] = [
  {
    id: "1",
    sender: "Mireille",
    text: "Trailhead parking fills by 8.",
    avatarColor: "#C47D43",
    isMine: false,
    createdAt: Date.now(),
    type: "text",
  },
  {
    id: "2",
    sender: "Jonah",
    text: "Then early, I can drive 3 people",
    avatarColor: "#6475CE",
    isMine: false,
    createdAt: Date.now(),
    type: "text",
    replyTo: "1",
  },
  {
    id: "poll-1",
    sender: "Mireille",
    text: "",
    avatarColor: "#C47D43",
    isMine: false,
    createdAt: Date.now(),
    type: "poll",
    poll: {
      question: "Start time Saturday?",
      options: [
        { id: "1", text: "7:30 AM", votes: ["Jonah", "Bea", "Mireille", "Sol"] },
        { id: "2", text: "9:00 AM", votes: ["Alex", "Sam"] },
      ],
      myVote: null,
      isClosed: false,
    },
  },
  {
    id: "3",
    sender: "Bea",
    text: "Ridge Loop · 7.2 mi",
    avatarColor: "#C35D83",
    isMine: false,
    createdAt: Date.now(),
    type: "route",
  },
  {
    id: "4",
    sender: "Sol",
    text: "Bringing extra water",
    avatarColor: "#399B69",
    isMine: false,
    createdAt: Date.now(),
    type: "text",
  },
];