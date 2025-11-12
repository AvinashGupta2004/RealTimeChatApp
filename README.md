💬 Real-Time Chat Application

A real-time chat web application built using React, TailwindCSS, Express, and Socket.IO — enabling seamless communication between users through instant message delivery and live updates.

Developed by Aman Kumar Sonwani and Avinash Gupta 👨‍💻

🚀 Features

✅ Real-Time Messaging:
Messages are instantly delivered to all connected users using Socket.IO’s event-based communication.

✅ Modern UI:
Crafted with TailwindCSS for a clean, responsive, and modern chat interface.

✅ Multi-Client Support:
Multiple users can connect simultaneously and chat in real-time without refresh.

✅ Message Status:
Messages appear immediately to the sender and other participants using live socket updates.

✅ Scalable Architecture:
Designed with Express.js as the backend for smooth integration and scalability.

✅ Typing & Online Indicators (Optional):
Real-time presence updates can be added easily using Socket.IO’s connection events.

🧩 Tech Stack
Layer	Technology
Frontend	React, TailwindCSS
Backend	Express.js
Real-Time Communication	Socket.IO
Runtime	Node.js
🧠 How It Works

The user connects to the Socket.IO server via the client-side socket instance.

When a message is sent, it’s broadcast to all active clients connected to the same room or chat channel.

The frontend React components listen for incoming socket events and update the chat UI dynamically — no page reloads!

📁 Project Structure
real-time-chat-app/
├── backend/
│   ├── server.js              # Express + Socket.IO server setup
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/        # MessageCard, ChatWindow, InputArea, etc.
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── package.json
│   └── index.css              # TailwindCSS v4 base styles
└── README.md

⚙️ Setup & Installation
🖥️ Prerequisites

Node.js (v16+ recommended)

npm or yarn

🔧 Installation Steps

Clone the repository

git clone https://github.com/your-username/real-time-chat-app.git
cd real-time-chat-app


Install dependencies

cd backend
npm install
cd ../frontend
npm install


Run the servers

Backend (Express + Socket.IO):

cd backend
npm start


By default, it runs on http://localhost:5000

Frontend (React + TailwindCSS):

cd frontend
npm run dev


Usually runs on http://localhost:5173

Connect & Chat!
Open the frontend in multiple browser tabs to experience real-time communication between users.

🌐 CORS Configuration

The backend’s CORS policy is configured to allow:

origin: [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5175",
  "http://localhost:5176"
]


to ensure multiple clients on local development can connect seamlessly.

📸 Screenshots (Optional)

Add screenshots or GIFs of your UI here for better presentation.
Example:

📷 Chat Interface

👨‍💻 Contributors
Name	Role
Aman Kumar Sonwani	Backend Development, Socket.IO Integration
Avinash Gupta	Frontend Development, UI Design with TailwindCSS
📜 License

This project is licensed under the MIT License — feel free to use and modify it as per your needs.

💡 Future Enhancements

🔒 User Authentication (JWT + Login system)

💾 Chat Persistence (MongoDB integration)

📱 Mobile-Responsive Improvements

🧑‍🤝‍🧑 Group Chats & Channels

🕒 Message timestamps & delivery status

🖋️ Summary

A powerful, lightweight, and scalable real-time chat app built from scratch using Socket.IO for instant messaging and React + TailwindCSS for a sleek and responsive user interface.

Built with ❤️ by Aman Kumar Sonwani & Avinash Gupta.
