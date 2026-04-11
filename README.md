# AI Assistant Chat UI

A modern, responsive chat interface with persistent chat history tracking. This frontend-only application provides an intuitive AI assistant experience with automatic conversation saving.

## Features

✨ **Core Features:**
- 💬 Interactive chat interface with real-time message display
- 🤖 AI-powered responses with intelligent categorization
- 💾 **Persistent Chat History** - All conversations automatically saved to browser localStorage
- 📱 Fully responsive design for mobile and desktop
- 🎨 Clean, modern UI built with Bootstrap 5
- ⌨️ Keyboard shortcuts (Enter to send, Shift+Enter for new line)
- 📎 Attachment button (UI ready for file uploads)

## Chat Features

### Message Categories
The assistant intelligently responds based on message type:
- **Code Help** - JavaScript and coding questions
- **Quick Summary** - Summarization requests
- **Email Draft** - Writing and professional communication
- **Plan Builder** - Planning and roadmap requests
- **Travel** - Trip planning and itineraries

### Chat History Tracking
- Each conversation is automatically saved with:
  - Unique chat ID (timestamp-based)
  - Chat title (first 30 characters of first message)
  - Timestamp of creation
  - All messages with timestamps
- Access previous chats from the sidebar
- Start new conversations without losing history
- Data persists across browser sessions

## Getting Started

### Quick Start
1. Double-click `start_localhost.bat` to open the application
2. Or navigate to: `file:///C:/Users/Rahul/OneDrive/Desktop/Projects/Campuspe_GenAI_Internship/AI-UI-interface/index.html`

### Manual Run
```bash
# Open the HTML file in your browser
start index.html
```

## Project Structure

```
AI-UI-interface/
├── index.html              # Main application HTML
├── start_localhost.bat     # Quick launch script
├── README.md              # This file
├── PROJECT_REQUIREMENTS.md # Project specifications
├── css/
│   └── style.css          # Application styling
├── js/
│   └── chat.js            # Chat logic & history management
└── screenshots/           # Application screenshots
    ├── Screenshot 2026-04-11 113108.png
    ├── Screenshot 2026-04-11 113145.png
    ├── Screenshot 2026-04-11 113224.png
    ├── Screenshot 2026-04-11 113608.png
    ├── Screenshot 2026-04-11 113935.png
    └── Screenshot 2026-04-11 113957.png
```

## Technology Stack

- **Frontend Framework:** HTML5, CSS3, JavaScript (ES6+)
- **UI Library:** Bootstrap 5.3.3
- **JavaScript Framework:** jQuery
- **Icons:** Font Awesome 6.5.2
- **Storage:** Browser localStorage (no database required)
- **Fonts:** Manrope (Google Fonts)

## Usage

### Sending Messages
1. Type your message in the input field
2. Press **Enter** to send
3. Use **Shift+Enter** for multi-line messages
4. Click suggestion cards to auto-fill prompts

### Managing Chat History
1. Click any chat in the sidebar to restore it
2. Click "New Chat" to start a fresh conversation
3. All chats are automatically saved
4. Chat history persists across browser refreshes

### Chat Suggestions
Quick-start prompts available:
- **Code Help** - "Explain JavaScript promises in simple words"
- **Quick Summary** - "Summarize this topic into 5 key points"
- **Email Draft** - "Write a polite professional email draft"
- **Plan Builder** - "Give me a simple plan for this task"

## Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## LocalStorage Data Structure

Chat history is stored as JSON in browser localStorage under key `chatHistory`:

```json
[
  {
    "id": "1712847068000",
    "title": "Explain JavaScript promises...",
    "timestamp": "4/11/2026, 12:31:08 PM",
    "messages": [
      {
        "text": "Message content",
        "sender": "user",
        "time": "12:31 PM"
      }
    ]
  }
]
```

## Development

### Modifying Responses
Edit the reply arrays in `js/chat.js`:
- `fallbackReplies` - Default responses
- `codeReplies` - Code-related answers
- `writingReplies` - Writing assistance
- `planReplies` - Planning advice
- `travelReplies` - Travel information

### Customizing Suggestions
Update suggestion cards in `index.html` with custom prompts and icons.

## Screenshots

### Welcome Screen
![Welcome](screenshots/Screenshot%202026-04-11%20113108.png)

### Chat Interface
![Chat](screenshots/Screenshot%202026-04-11%20113145.png)

### Conversation
![Conversation](screenshots/Screenshot%202026-04-11%20113224.png)

### Chat History
![History](screenshots/Screenshot%202026-04-11%20113608.png)

### Multiple Conversations
![Multiple Chats](screenshots/Screenshot%202026-04-11%20113935.png)

### Mobile Responsive
![Mobile](screenshots/Screenshot%202026-04-11%20113957.png)

## Future Enhancements

- 📤 File upload support
- 🌐 Backend API integration
- 🔐 User authentication
- ☁️ Cloud-based chat sync
- 🎨 Theme customization
- 🌍 Multi-language support
- 📊 Chat analytics
- 🔍 Chat search functionality

## License

Open source - Feel free to use and modify

## Author

Created as part of Campuspe GenAI Internship Program
