$(function () {
  const $messagesList = $("#messagesList");
  const $typingIndicator = $("#typingIndicator");
  const $welcomeScreen = $("#welcomeScreen");
  const $messageInput = $("#messageInput");
  const $sendButton = $("#sendButton");
  const $chatForm = $("#chatForm");
  const $chatSidebar = $("#chatSidebar");
  const $sidebarOverlay = $("#sidebarOverlay");
  const $menuToggle = $("#menuToggle");
  const $newChatBtn = $("#newChatBtn");

  const aiResponses = [
    "Here is a polished first draft. I can also rewrite it to sound more playful, premium, or more concise.",
    "That is a strong starting point. Try leading with the problem, then make the solution feel inevitable.",
    "Absolutely. I would structure it in three parts: context, key insight, and a practical next step.",
    "Here is a simple explanation: think of it as events moving through nested elements unless you stop that flow.",
    "Nice prompt. I would make the opening line sharper and add one memorable detail to improve the overall impact.",
    "You can turn that into a stronger response by using shorter sentences, a clearer hierarchy, and one bold takeaway."
  ];

  function getCurrentTime() {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function escapeHtml(text) {
    return $("<div>").text(text).html();
  }

  function autoResizeTextarea() {
    const element = $messageInput.get(0);
    element.style.height = "auto";
    element.style.height = `${Math.min(element.scrollHeight, 180)}px`;
  }

  function updateSendButton() {
    const hasText = $messageInput.val().trim().length > 0;
    $sendButton.prop("disabled", !hasText);
  }

  function scrollToBottom(smooth = true) {
    const container = $(".messages-wrap").get(0);
    if (!container) {
      return;
    }

    container.scrollTo({
      top: container.scrollHeight,
      behavior: smooth ? "smooth" : "auto"
    });
  }

  function hideWelcomeScreen() {
    $welcomeScreen.addClass("is-hidden");
  }

  function createMessageMarkup(text, sender) {
    const isUser = sender === "user";
    const author = isUser ? "You" : "Creative Assistant";
    const avatar = isUser ? "YU" : "AI";
    const avatarClass = isUser ? "user-avatar" : "assistant-avatar";

    return `
      <article class="message-row ${sender}">
        <div class="avatar ${avatarClass}">${avatar}</div>
        <div class="message-stack">
          <div class="message-meta">
            <span class="message-author">${author}</span>
            <span class="message-time">${getCurrentTime()}</span>
          </div>
          <div class="message-card">
            <div class="message-body">${escapeHtml(text)}</div>
          </div>
        </div>
      </article>
    `;
  }

  function addMessage(text, sender) {
    $messagesList.append(createMessageMarkup(text, sender));
    scrollToBottom();
  }

  function showTypingIndicator() {
    $typingIndicator.addClass("is-visible").attr("aria-hidden", "false");
    scrollToBottom();
  }

  function hideTypingIndicator() {
    $typingIndicator.removeClass("is-visible").attr("aria-hidden", "true");
  }

  function closeSidebar() {
    $chatSidebar.removeClass("is-open");
    $sidebarOverlay.removeClass("is-visible");
    $menuToggle.attr("aria-expanded", "false");
  }

  function openSidebar() {
    $chatSidebar.addClass("is-open");
    $sidebarOverlay.addClass("is-visible");
    $menuToggle.attr("aria-expanded", "true");
  }

  function sendMessage(messageText) {
    const trimmedMessage = messageText.trim();

    if (!trimmedMessage) {
      return;
    }

    hideWelcomeScreen();
    addMessage(trimmedMessage, "user");
    $messageInput.val("");
    autoResizeTextarea();
    updateSendButton();
    showTypingIndicator();

    const delay = 1000 + Math.floor(Math.random() * 1000);
    const reply = aiResponses[Math.floor(Math.random() * aiResponses.length)];

    window.setTimeout(function () {
      hideTypingIndicator();
      addMessage(reply, "assistant");
    }, delay);
  }

  $messageInput.on("input", function () {
    updateSendButton();
    autoResizeTextarea();
  });

  $messageInput.on("keydown", function (event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (!$sendButton.prop("disabled")) {
        sendMessage($messageInput.val());
      }
    }
  });

  $chatForm.on("submit", function (event) {
    event.preventDefault();
    sendMessage($messageInput.val());
  });

  $(".suggestion-card").on("click", function () {
    const prompt = $(this).data("prompt");
    $messageInput.val(prompt);
    autoResizeTextarea();
    updateSendButton();
    $messageInput.trigger("focus");
  });

  $menuToggle.on("click", function () {
    if ($chatSidebar.hasClass("is-open")) {
      closeSidebar();
      return;
    }

    openSidebar();
  });

  $sidebarOverlay.on("click", closeSidebar);

  $(".history-item, #newChatBtn").on("click", function () {
    closeSidebar();
  });

  $(".history-item").on("click", function () {
    $(".history-item").removeClass("is-active");
    $(this).addClass("is-active");
  });

  $newChatBtn.on("click", function () {
    $messagesList.empty();
    hideTypingIndicator();
    $welcomeScreen.removeClass("is-hidden");
    $messageInput.val("");
    autoResizeTextarea();
    updateSendButton();
    scrollToBottom(false);
  });

  $(window).on("resize", function () {
    if (window.innerWidth >= 992) {
      closeSidebar();
    }
  });

  updateSendButton();
  autoResizeTextarea();
});
