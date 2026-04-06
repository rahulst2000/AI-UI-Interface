# AI UI Interface

A frontend-only AI chat interface built for the CampusPe GenAI Internship assignment using HTML, CSS, JavaScript, jQuery, and Bootstrap 5.

## Project Summary

This project is organized as a clean submission-ready frontend app. It includes a responsive chat layout, a dark sidebar, a welcome screen with prompt suggestions, message bubbles for user and assistant replies, and mock AI behavior with a typing indicator.

## Features

- Responsive chat UI for desktop, tablet, and mobile
- Dark sidebar with New Chat button, history section, and user profile
- Welcome screen with 4 clickable suggestion cards
- User and assistant messages with timestamps and avatars
- Auto-resizing textarea and empty-input send button protection
- `Enter` to send and `Shift + Enter` for multiline input
- Mock AI replies with animated typing indicator
- Mobile sidebar overlay with slide-in navigation

## Tech Stack

- HTML5
- CSS3
- JavaScript
- jQuery
- Bootstrap 5
- Font Awesome
- Google Fonts

## Project Structure

```text
AI-UI-interface/
|-- index.html
|-- css/
|   `-- style.css
|-- js/
|   `-- chat.js
|-- scripts/
|   `-- generate_requirements_pdf.py
|-- screenshots/
|   `-- .gitkeep
|-- PROJECT_REQUIREMENTS.md
|-- PROJECT_REQUIREMENTS.pdf
`-- README.md
```

## How to Run

1. Open `index.html` in a modern browser.
2. Click a suggestion card or type your own message.
3. Press `Enter` to send or `Shift + Enter` to insert a new line.

## Included Documents

- `PROJECT_REQUIREMENTS.md` for the editable requirements source
- `PROJECT_REQUIREMENTS.pdf` for the submission-ready requirements document

## Notes

- The assistant is simulated with mock responses in JavaScript.
- External CDNs are used for Bootstrap 5, jQuery, Font Awesome, and Google Fonts.
- The `screenshots/` folder is ready for desktop, tablet, and mobile captures before submission.
