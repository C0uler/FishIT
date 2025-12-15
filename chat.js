// FishIt - Chat Functions

function renderChatList() {
    const container = document.getElementById('chat-contacts');
    container.innerHTML = '';

    state.chats.forEach(chat => {
        const el = document.createElement('div');
        el.className = `p-4 border-b border-gray-50 hover:bg-orange-50 cursor-pointer transition flex gap-3 ${state.activeChatOwner === chat.owner ? 'bg-orange-50' : ''}`;
        el.onclick = () => openChat(chat.owner);
        el.innerHTML = `
            <div class="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-500 flex-shrink-0">
                ${chat.owner.charAt(0)}
            </div>
            <div class="flex-1 overflow-hidden">
                <div class="flex justify-between items-baseline mb-1">
                    <h4 class="font-bold text-gray-900 truncate">${chat.owner}</h4>
                    <span class="text-xs text-gray-400">${chat.timestamp}</span>
                </div>
                <p class="text-sm text-gray-500 truncate">${chat.lastMessage}</p>
            </div>
        `;
        container.appendChild(el);
    });
    
    if (state.activeChatOwner) {
        renderConversation(state.activeChatOwner);
    }
}

function openChat(ownerName) {
    state.activeChatOwner = ownerName;
    
    let chat = state.chats.find(c => c.owner === ownerName);
    if (!chat) {
        chat = {
            owner: ownerName,
            lastMessage: "Halo, saya tertarik dengan barangmu.",
            timestamp: "Baru saja",
            messages: []
        };
        state.chats.unshift(chat);
    }

    navigateTo('chat');
    
    const chatRoom = document.getElementById('chat-room');
    const chatList = document.getElementById('chat-list-sidebar');
    
    if (window.innerWidth < 768) {
        chatList.classList.add('hidden');
        chatRoom.classList.remove('hidden');
        chatRoom.classList.add('flex');
    }

    renderConversation(ownerName);
}

function renderConversation(ownerName) {
    const chat = state.chats.find(c => c.owner === ownerName);
    if (!chat) return;

    document.getElementById('chat-header-name').innerText = ownerName;
    document.getElementById('chat-header-avatar').innerText = ownerName.charAt(0);
    
    const msgContainer = document.getElementById('chat-messages');
    msgContainer.innerHTML = '';
    
    if (chat.messages.length === 0) {
        msgContainer.innerHTML = `<div class="text-center text-gray-400 text-sm my-4">Mulai percakapan dengan ${ownerName}</div>`;
    } else {
        chat.messages.forEach(msg => {
            const bubble = document.createElement('div');
            bubble.className = `chat-bubble ${msg.isMe ? 'chat-me' : 'chat-them'}`;
            bubble.innerText = msg.text;
            msgContainer.appendChild(bubble);
        });
    }
    
    msgContainer.scrollTop = msgContainer.scrollHeight;
}

function sendMessage(e) {
    e.preventDefault();
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text || !state.activeChatOwner) return;

    let chat = state.chats.find(c => c.owner === state.activeChatOwner);
    
    chat.messages.push({ text: text, isMe: true });
    chat.lastMessage = text;
    chat.timestamp = "Baru saja";
    
    state.chats = state.chats.filter(c => c !== chat);
    state.chats.unshift(chat);

    input.value = '';
    renderConversation(state.activeChatOwner);
    renderChatList();
    
    setTimeout(() => {
        chat.messages.push({ text: "Oke, ditunggu ya kak.", isMe: false });
        chat.lastMessage = "Oke, ditunggu ya kak.";
        renderConversation(state.activeChatOwner);
        renderChatList();
    }, 1500);
}

function closeChatRoom() {
    document.getElementById('chat-room').classList.add('hidden');
    document.getElementById('chat-room').classList.remove('flex');
    document.getElementById('chat-list-sidebar').classList.remove('hidden');
}

function openChatFromDetail() {
    const owner = document.getElementById('detail-owner').innerText;
    openChat(owner);
}
