# Chatting Mini App 💬

A lightweight, real-time chatting application built using **Node.js**, **Express**, and **Socket.io**. This app enables multiple clients to connect, send messages, and receive real-time broadcasts instantly. It also includes the ability to dynamically connect and disconnect from the chat server.

## 🚀 Features

- **Real-Time Communication**: Messages are sent and broadcasted to all connected clients instantly.
- **Dynamic Connection Management**: A toggle button allows users to manually connect or disconnect their socket connection on the fly.
- **Terminal Logging**: The backend server logs connection IDs, disconnections, and received messages for debugging.
- **Clean Structure**: Single-page static frontend (`public/index.html`) communicating with a minimal Express/Socket.io backend.

---

## 🛠️ Tech Stack

- **Backend**: 
  - [Node.js](https://nodejs.org/) - Runtime environment
  - [Express](https://expressjs.com/) - Minimalist web framework (v5.x)
  - [Socket.io](https://socket.io/) - Real-time bidirectional event-based communication
  - [Nodemon](https://nodemon.io/) - Development utility to auto-restart the server on file changes
- **Frontend**:
  - HTML5 & JavaScript (Vanilla client-side integration)

---

## 📂 Project Structure

```text
├── public/
│   └── index.html          # Frontend UI with Socket.io client script
├── index.js                # Express & Socket.io server configuration
├── package.json            # Project dependencies and script configurations
├── package-lock.json       # Lockfile for dependency tree locking
└── README.md               # Project documentation
```

---

## ⚙️ Installation & Setup

Follow these steps to run the application locally on your machine:

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Install Dependencies
Make sure you have Node.js installed, then run:
```bash
npm install
```

### 3. Run the Server
Start the development server with auto-reload using `nodemon`:
```bash
npm start
```
The server will start running at: [http://localhost:3000](http://localhost:3000)

---

## 💻 How to Use

1. Open your browser and navigate to `http://localhost:3000`.
2. Open another browser window or tab at the same URL to simulate multiple users.
3. Type a message in the input box and click **Send**. The message will instantly appear on all open tabs.
4. Click **Disconnect** to close the socket connection for a specific tab. Click **Connect** to reconnect it.
