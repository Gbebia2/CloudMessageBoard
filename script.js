const db = firebase.firestore();
const auth = firebase.auth();

let userDisplayName = "Anonymous User";
let isMessagesLoaded = false;

// 1. REAL-TIME LISTENER FUNCTION (onSnapshot)
let currentUserId = null;

function getMessages() {
    const messagesRef = db.collection('messages').orderBy('timestamp', 'asc');
    const messagesDiv = document.getElementById('messages');

    currentUserId = auth.currentUser ? auth.currentUser.uid : null;

    messagesRef.onSnapshot(snapshot => {
        messagesDiv.innerHTML = '';

        snapshot.forEach(doc => {
            const message = doc.data();
            const messageId = doc.id;

            const messageContainer = document.createElement('div');
            messageContainer.className = 'message-container';

            const p = document.createElement('p');
            p.textContent = `${message.user}: ${message.text}`;
            p.id = `msg-text-${messageId}`;

            messageContainer.appendChild(p);

            if (message.userId === currentUserId) {

                // Add an Edit Button
                const editBtn = document.createElement('button');
                editBtn.textContent = 'Edit';
                editBtn.onclick = () => startEdit(messageId, message.text);
                messageContainer.appendChild(editBtn);

                // Add a Delete Button
                const deleteBtn = document.createElement('button');
                deleteBtn.textContent = 'Delete';
                deleteBtn.onclick = () => deleteMessage(messageId);
                messageContainer.appendChild(deleteBtn);
            }

            messagesDiv.appendChild(messageContainer);
        });

        if (messagesDiv.innerHTML === '') {
            messagesDiv.innerHTML = '<p>Start the conversation!</p>';
        }
    }, error => {
        console.error("Error listening to messages: ", error);
    });
}


// 2. SIGN IN AND START READING
function signInAndStartApp() {
    auth.signInAnonymously()
        .then(() => {
            userDisplayName = `User-${Math.floor(Math.random() * 1000)}`;
            console.log("Signed in successfully as:", userDisplayName);
            getMessages();
        })
        .catch((error) => {
            console.error("Authentication failed:", error.message);
        });
}


// 3. SEND MESSAGE FUNCTION (INSERT / CREATE)
function sendMessage(event) {
    event.preventDefault();

    const messageInput = document.getElementById('messageInput');
    const messageText = messageInput.value.trim();

    if (messageText) {
        db.collection('messages').add({
            text: messageText,
            user: userDisplayName,
            userId: currentUserId,
            timestamp: firebase.firestore.FieldValue.serverTimestamp()
        })
        .then(() => {
            console.log("Message successfully written!");
            // Clear the input field after sending
            messageInput.value = '';
        })
        .catch((error) => {
            console.error("Error writing document: ", error);
        });
    }
}


// 4. ATTACH HANDLER TO FORM
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('messageForm');
    if (form) {
        form.addEventListener('submit', sendMessage);
    }
});


// 5. UPDATE FUNCTIONS

// Function to replace text with an editable input field
function startEdit(messageId, currentText) {
    const textElement = document.getElementById(`msg-text-${messageId}`);

    // Create an input field pre-filled with the current text
    const input = document.createElement('input');
    input.type = 'text';
    input.value = currentText;
    input.id = `edit-input-${messageId}`;

    // Create a Save button
    const saveBtn = document.createElement('button');
    saveBtn.textContent = 'Save';
    saveBtn.onclick = () => saveEdit(messageId);

    // Replace the message text with the input and save button
    textElement.textContent = '';
    textElement.appendChild(input);
    textElement.appendChild(saveBtn);
}

// Function to save the new text to Firestore
function saveEdit(messageId) {
    const inputElement = document.getElementById(`edit-input-${messageId}`);
    const newText = inputElement.value.trim();

    if (newText) {
        db.collection('messages').doc(messageId).update({
            text: newText,
            timestamp: firebase.firestore.FieldValue.serverTimestamp()
        })
        .then(() => {
            console.log("Document successfully updated!");
        })
        .catch((error) => {
            console.error("Error updating document: ", error);
        });
    }
}


// 6. DELETE FUNCTION (DELETE)
function deleteMessage(messageId) {
    if (confirm("Are you sure you want to delete this message?")) {
        db.collection('messages').doc(messageId).delete()
            .then(() => {
                console.log("Document successfully deleted!");
            })
            .catch((error) => {
                console.error("Error removing document: ", error);
            });
    }
}

// Start the app when the script loads
signInAndStartApp();