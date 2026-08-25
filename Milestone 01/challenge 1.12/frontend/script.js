// Conversation history
const messages = [];

const chatDisplay = document.getElementById('chatDisplay');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');

function renderMessage(role, content) {
    const messageDiv = document.createElement('div');

    messageDiv.classList.add('message', role);
    messageDiv.textContent = content;

    chatDisplay.appendChild(messageDiv);
    chatDisplay.scrollTop = chatDisplay.scrollHeight;
}

async function sendMessage() {
    const text = messageInput.value.trim();

    if (!text) return;

    // Add user message to conversation history
    messages.push({
        role: "user",
        content: text
    });

    // Display user message
    renderMessage("user", text);

    // Clear input
    messageInput.value = "";

    // Disable button while waiting
    sendBtn.disabled = true;
    sendBtn.textContent = "Thinking...";

    try {
        const response = await fetch('https://project-engineering-mh7d.onrender.com/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                messages: messages
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        // Add AI response to conversation history
        messages.push({
            role: "assistant",
            content: data.reply
        });

        // Display AI response
        renderMessage("assistant", data.reply);

    } catch (error) {
        console.error("Chat error:", error);

        renderMessage(
            "assistant",
            `Error: ${error.message}`
        );

    } finally {
        sendBtn.disabled = false;
        sendBtn.textContent = "Send";
        messageInput.focus();
    }
}

sendBtn.addEventListener('click', sendMessage);

messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});
