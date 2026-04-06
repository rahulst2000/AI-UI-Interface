# Project Requirements

## Overview

This project is a frontend-only AI chat interface built for the CampusPe Chat UI assignment. The goal is to create a polished, responsive chat experience inspired by products like ChatGPT or Claude using only client-side technologies.

## Required Technologies

- HTML5
- CSS3
- JavaScript
- jQuery
- Bootstrap 5
- Font Awesome
- Google Fonts

## Core Functional Requirements

### Layout and Structure

- Use semantic HTML5 structure with `header`, `main`, `section`, and related tags.
- Create a main app container that includes a sidebar and chat panel.
- Include a dark sidebar with:
  - fixed width of `260px`
  - `New Chat` button
  - scrollable chat history section
  - user profile section at the bottom
- Create a responsive main chat area with:
  - top header
  - welcome screen
  - messages container
  - typing indicator
  - composer/input area

### Welcome Screen

- Display a centered introduction area before the first message is sent.
- Add a prominent logo or icon.
- Include exactly 4 suggestion cards.
- Each suggestion card must contain:
  - an icon
  - a title
  - a short description
- Suggestion cards should be clickable.
- Hide the welcome screen after the first sent message.

### Message System

- Implement an `addMessage(text, sender)` function.
- Support two message types:
  - user messages
  - assistant messages
- Add a timestamp to each message.
- Visually distinguish user and assistant messages.
- Include avatars for both message types.
- Auto-scroll to the bottom when a new message is added.

### Input and Composer

- Add an auto-resizing `textarea`.
- Add an attach button with a paperclip icon.
- Add a send button with a paper plane icon.
- Disable the send button when the input is empty.
- Enable the send button when text is present.
- Pressing `Enter` should send the message.
- Pressing `Shift + Enter` should create a new line.
- Prevent empty messages from being sent.
- Clear the textarea after sending.
- Include helper/footer text below the composer.

### Mock AI Behaviour

- Create an array of sample assistant responses.
- Implement a `sendMessage()` flow that:
  - sends the user message
  - shows the typing indicator
  - waits `1-2` seconds
  - hides the typing indicator
  - displays a mock AI response

### Mobile and Responsive Behaviour

- Add a hamburger menu button that is hidden on desktop and visible on mobile.
- Sidebar should slide in from the left on small screens.
- Add a fullscreen overlay for mobile sidebar mode.
- Suggestion cards should stack vertically on small screens.
- Message bubble width should adjust on mobile.
- Layout should remain usable from `320px` to `1920px`.

## Design Requirements

- Clean, modern visual direction inspired by AI chat products.
- Professional typography using Google Fonts.
- Smooth transitions and subtle animations.
- Distinct styling for user vs assistant messages.
- Accessible contrast suitable for WCAG AA-style readability.
- Hover states for cards, buttons, and sidebar items.
- Typing indicator with animated bouncing dots.
- Message entry animations.

## Code Quality Requirements

- Use readable, well-organized code.
- Keep HTML, CSS, and JavaScript in separate files.
- Use CSS custom properties for theme values.
- Avoid inline styles.
- Use meaningful variable and function names.
- Comment only where helpful for non-obvious logic.
- Avoid console errors.

## Expected Project Structure

```text
AI-UI-interface/
|-- index.html
|-- css/
|   `-- style.css
|-- js/
|   `-- chat.js
|-- screenshots/
|-- README.md
`-- PROJECT_REQUIREMENTS.md
```

## Deliverables

- Complete working chat UI
- Responsive layout across device sizes
- Requirements PDF included in the project
- README with run instructions
- Screenshots folder for desktop, tablet, and mobile captures

## Current Implementation Status

- Assignment UI implemented
- Required folder structure created
- README added
- Screenshots directory added
- Requirements markdown added
- Requirements PDF to be generated from this document
