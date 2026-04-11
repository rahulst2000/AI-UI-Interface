$(function () {
  const $sidebar = $("#sidebar");
  const $overlay = $("#overlay");
  const $menuBtn = $("#menuBtn");
  const $newChatBtn = $("#newChatBtn");
  const $chatForm = $("#chatForm");
  const $messageInput = $("#messageInput");
  const $sendBtn = $("#sendBtn");
  const $messages = $("#messages");
  const $typing = $("#typing");
  const $welcome = $("#welcome");
  const $chatHistoryList = $("#chatHistoryList");

  const fallbackReplies = [
    "I understood your message. I can help you make it clearer.",
    "Good question. Share a little more detail and I will refine it.",
    "I can help with this. We can break it into small simple steps.",
    "Nice input. I can provide a cleaner and shorter version.",
    "I got it. I can suggest an easy next step for this."
  ];

  const codeReplies = [
    "For coding questions, start with the basic concept and one simple example.",
    "For this coding topic, try step by step logic first, then write code.",
    "I can explain this code idea in beginner-friendly points if you want."
  ];

  const writingReplies = [
    "For writing, keep the sentence short and clear, then polish tone.",
    "For drafting, start with purpose, then details, then a polite closing.",
    "I can rewrite your text in a more professional style."
  ];

  const planReplies = [
    "A simple plan: define goal, split into steps, finish one step at a time.",
    "Start with the highest-priority task, then move to the next small task.",
    "I can make a short checklist plan for this."
  ];

  const travelReplies = [
    "For travel, choose place, budget, and number of days first.",
    "A good travel plan includes route, food, and timing in one list.",
    "I can create a basic itinerary with morning, afternoon, and evening slots."
  ];

  let replyIndex = 0;
  let pendingReply = null;
  let currentChatId = null;

  // Chat History Management
  function getChatHistory() {
    const history = localStorage.getItem("chatHistory");
    return history ? JSON.parse(history) : [];
  }

  function saveChatHistory(chatHistory) {
    localStorage.setItem("chatHistory", JSON.stringify(chatHistory));
  }

  function saveChatMessage(message, sender) {
    if (!currentChatId) {
      currentChatId = Date.now().toString();
    }
    const history = getChatHistory();
    const chatIndex = history.findIndex(chat => chat.id === currentChatId);
    
    if (chatIndex === -1) {
      history.push({
        id: currentChatId,
        title: message.substring(0, 30) + (message.length > 30 ? "..." : ""),
        timestamp: new Date().toLocaleString(),
        messages: [{ text: message, sender: sender, time: now() }]
      });
    } else {
      history[chatIndex].messages.push({ text: message, sender: sender, time: now() });
    }
    saveChatHistory(history);
    updateChatHistoryUI();
  }

  function updateChatHistoryUI() {
    const history = getChatHistory();
    $chatHistoryList.empty();
    
    history.reverse().forEach((chat, index) => {
      const $btn = $(`<button class="history-item" type="button" data-chat-id="${chat.id}">${chat.title}</button>`);
      $btn.on("click", function() {
        loadChatSession(chat.id);
      });
      $chatHistoryList.append($btn);
    });
  }

  function loadChatSession(chatId) {
    const history = getChatHistory();
    const chat = history.find(c => c.id === chatId);
    
    if (chat) {
      currentChatId = chatId;
      $messages.empty();
      $welcome.hide();
      hideTyping();
      updateSendState();
      
      chat.messages.forEach(msg => {
        addMessage(msg.text, msg.sender);
      });
      
      closeSidebar();
    }
  }

  function startNewChat() {
    currentChatId = null;
    $messages.empty();
    hideTyping();
    $welcome.show();
    $messageInput.val("");
    autoResize();
    updateSendState();
    closeSidebar();
  }

  function now() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  function escapeText(value) {
    return $("<div>").text(value).html();
  }

  function autoResize() {
    const el = $messageInput.get(0);
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  }

  function updateSendState() {
    $sendBtn.prop("disabled", $messageInput.val().trim().length === 0);
  }

  function scrollBottom() {
    const area = $(".chat-area").get(0);
    area.scrollTop = area.scrollHeight;
  }

  function closeSidebar() {
    $sidebar.removeClass("open");
    $overlay.removeClass("show");
  }

  function addMessage(text, sender) {
    const label = sender === "user" ? "You" : "Assistant";
    const safeText = escapeText(text);
    const markup = `
      <article class="message ${sender}">
        ${safeText}
        <span class="meta">${label} - ${now()}</span>
      </article>
    `;
    $messages.append(markup);
    saveChatMessage(text, sender);
    scrollBottom();
  }

  function showTyping() {
    $typing.addClass("visible").attr("aria-hidden", "false");
    scrollBottom();
  }

  function hideTyping() {
    $typing.removeClass("visible").attr("aria-hidden", "true");
  }

  function pickFrom(list) {
    const text = list[replyIndex % list.length];
    replyIndex += 1;
    return text;
  }

  function nextReply(question) {
    const text = question.toLowerCase();

    if (text.includes("code") || text.includes("javascript") || text.includes("bug")) {
      return pickFrom(codeReplies);
    }

    if (text.includes("email") || text.includes("write") || text.includes("draft")) {
      return pickFrom(writingReplies);
    }

    if (text.includes("plan") || text.includes("roadmap") || text.includes("steps")) {
      return pickFrom(planReplies);
    }

    if (text.includes("trip") || text.includes("travel") || text.includes("itinerary")) {
      return pickFrom(travelReplies);
    }

    return pickFrom(fallbackReplies);
  }

  function sendMessage(raw) {
    const text = raw.trim();
    if (!text) {
      return;
    }

    $welcome.hide();
    addMessage(text, "user");
    $messageInput.val("");
    autoResize();
    updateSendState();
    showTyping();

    const waitMs = 1000 + Math.floor(Math.random() * 900);
    pendingReply = window.setTimeout(function () {
      hideTyping();
      addMessage(nextReply(text), "bot");
      pendingReply = null;
    }, waitMs);
  }

  $messageInput.on("input", function () {
    autoResize();
    updateSendState();
  });

  $messageInput.on("keydown", function (event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage($messageInput.val());
    }
  });

  $chatForm.on("submit", function (event) {
    event.preventDefault();
    sendMessage($messageInput.val());
  });

  $menuBtn.on("click", function () {
    $sidebar.toggleClass("open");
    $overlay.toggleClass("show", $sidebar.hasClass("open"));
  });

  $overlay.on("click", closeSidebar);

  $(".suggestion-card").on("click", function () {
    $messageInput.val($(this).data("prompt"));
    autoResize();
    updateSendState();
    $messageInput.trigger("focus");
  });

  $newChatBtn.on("click", function () {
    if (pendingReply) {
      window.clearTimeout(pendingReply);
      pendingReply = null;
    }
    startNewChat();
  });

  updateSendState();
  autoResize();
  // Load and display chat history on page load
  updateChatHistoryUI();
});
