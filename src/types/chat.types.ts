export interface PollOption {
  id: string;
  text: string;
  votes: string[];
}

export interface Poll {
  question: string;
  options: PollOption[];
  myVote: string | null;
  isClosed: boolean;
}

export interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  avatarColor: string;
  isMine: boolean;
  createdAt: number;
  type: "text" | "poll" | "route";
  replyTo?: string;
  poll?: Poll;
}