# CureMeChat – React Native Group Chat App

A lightweight, WhatsApp-inspired group chat application built using **React Native, Expo, and TypeScript**. The application provides a simple group messaging experience with interactive polls, quoted replies, route previews, and local message persistence.

This project is designed as an offline-capable chat application demo. It does not require user authentication, a backend server, or real-time network communication.

## Features

### 1. Group Chat

- WhatsApp-inspired group chat interface.
- Display incoming and outgoing messages.
- Sender names and avatar indicators.
- Send text messages instantly.
- Automatically scroll to the latest message.

### 2. Quoted Replies

- Reply to a specific message.
- Display the original message as a quoted preview.
- Maintain the relationship between the original message and its reply.
- Cancel reply mode before sending.

### 3. Interactive Polls

- Display polls inside the chat conversation.
- Vote for available poll options.
- Change your vote.
- Show vote counts and percentage-based result bars.
- Highlight the selected option.
- Display poll voting status.

### 4. Route Preview

- Display a route or hiking trail preview inside the conversation.
- Show route information and a map-style preview.
- Render route cards as part of the chat timeline.

### 5. Typing Indicator

- Display a typing indicator in the conversation.
- Simulate another group member typing.

### 6. Local Data Persistence

- Store chat messages using AsyncStorage.
- Persist poll votes and message replies.
- Restore saved messages when reopening the application.
- Core chat functionality works offline after installation.

### 7. Responsive UI

- Keyboard-aware chat layout.
- Safe area support.
- Scrollable message list.
- Reusable and modular components.

## Tech Stack

| Technology                     | Purpose                                  |
| ------------------------------ | ---------------------------------------- |
| React Native                   | Cross-platform mobile development        |
| Expo                           | Development and native app build tooling |
| TypeScript                     | Type safety                              |
| Expo Router                    | Application navigation                   |
| AsyncStorage                   | Local data persistence                   |
| React Hooks                    | State and lifecycle management           |
| React Native Safe Area Context | Safe area handling                       |
| Expo Vector Icons              | UI icons                                 |

## Project Structure

```text
CureMeChat/
├── app/
│   ├── _layout.tsx
│   └── index.tsx
├── src/
│   ├── components/
│   │   ├── chat/
│   │   │   ├── ChatHeader.tsx
│   │   │   ├── ChatInputFooter.tsx
│   │   │   ├── MessageBubble.tsx
│   │   │   ├── ReplyPreview.tsx
│   │   │   └── TypingIndicator.tsx
│   │   ├── poll/
│   │   │   └── PollCard.tsx
│   │   └── route/
│   │       └── RoutePreviewCard.tsx
│   ├── data/
│   │   └── initialMessages.ts
│   ├── services/
│   │   └── storageService.ts
│   ├── types/
│   │   └── chat.types.ts
│   └── utils/
│       └── pollUtils.ts
├── assets/
├── app.json
├── eas.json
├── package.json
└── README.md
```

## Screenshots

<img width="1080" height="2340" alt="Screenshot_2026-12-21-01-18-17-293_com nitin1 curemechat" src="https://github.com/user-attachments/assets/50db19b1-a9fb-41e5-b2a5-20b064a5a5a3" />


<img width="1080" height="2340" alt="Screenshot_2026-12-21-01-17-45-450_com nitin1 curemechat" src="https://github.com/user-attachments/assets/c0199d3e-5d4b-4e73-8b1c-345ecdff3bdc" />

<img width="1080" height="2340" alt="Screenshot_2026-12-21-01-17-52-338_com nitin1 curemechat" src="https://github.com/user-attachments/assets/b69d989f-cffa-4f95-a271-2015a7c86796" />



## Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js (version supported by your Expo SDK)
- npm
- Expo CLI through `npx`
- Android Studio or an Android device
- Expo Go (optional, for compatible development builds)

### 1. Clone the repository

```bash
git clone <URL>
cd CureMeChat
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Expo dependencies

```bash
npx expo install
```

If required, install AsyncStorage:

```bash
npx expo install @react-native-async-storage/async-storage
```

### 4. Start the application

```bash
npx expo start
```

Run on Android:

```bash
npx expo start --android
```

Run on iOS:

```bash
npx expo start --ios
```

## Build Android APK

The project uses Expo Application Services (EAS) to generate an installable Android APK.

### 1. Install EAS CLI

```bash
npm install -g eas-cli
```

### 2. Login to Expo

```bash
eas login
```

### 3. Configure EAS

```bash
eas build:configure
```

### 4. Configure `eas.json`

```json
{
  "cli": {
    "version": ">= 16.0.0"
  },
  "build": {
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    }
  }
}
```

### 5. Generate APK

```bash
eas build --platform android --profile preview
```

After the build completes, download the APK from the Expo build page and install it on an Android device.

## Application Limitations

- This is a standalone demo application.
- No user authentication or backend integration.
- No real-time messaging between multiple devices.
- Typing status is simulated locally.
- Route preview uses sample data rather than live navigation.
- Messages and poll data are stored locally on the device.

## Testing Checklist

- [ ] Application launches successfully on Android.
- [ ] Users can send text messages.
- [ ] Users can reply to existing messages.
- [ ] Quoted message context is displayed correctly.
- [ ] Users can vote and change poll votes.
- [ ] Poll results update correctly.
- [ ] Route preview is displayed correctly.
- [ ] Typing indicator is visible.
- [ ] Messages and poll selections persist after restarting the app.
- [ ] Core functionality works without an internet connection.

## Author

Developed as a React Native Developer Assignment using Expo and TypeScript.
