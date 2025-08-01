# ChessX Platform

A comprehensive chess platform built with modern web technologies, featuring real-time multiplayer gameplay, puzzles, lessons, and a complete rating system.

## 🚀 Features

- **User Authentication**: Sign up/login with GitHub and Google OAuth
- **Real-time Multiplayer**: Play live chess games with other players
- **Game Modes**: Multiple time controls (Bullet, Blitz, Rapid, Classical)
- **Chess Puzzles**: Solve tactical puzzles to improve your skills
- **Chess Lessons**: Interactive learning modules for players of all levels
- **Rating System**: ELO-based rating system that adjusts based on game results
- **Game History**: Track your past games and analyze your performance
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Theme Support**: Multiple board themes and customization options

## 🛠️ Tech Stack

### Frontend

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Context API** for state management

### Backend

- **Node.js** with Express
- **TypeScript** for type safety
- **Prisma** as ORM
- **PostgreSQL** database
- **Passport.js** for authentication
- **JWT** for session management

### Real-time Communication

- **WebSocket** servers for live game communication
- **Socket.io** for real-time events
- **Redis** for storing game moves and session data

### Mobile

- **React Native** with Expo
- Cross-platform mobile application

### DevOps & Tools

- **Turbo** monorepo management
- **ESLint** for code linting
- **Prettier** for code formatting
- **TypeScript** configuration sharing

## 📁 Project Structure

```
chessX/
├── apps/
│   ├── frontend/          # React web application
│   ├── backend/           # Express.js API server
│   ├── ws/               # WebSocket server for real-time games
│   └── native/           # React Native mobile app
├── packages/
│   ├── db/               # Prisma database configuration
│   ├── ui/               # Shared UI components
│   ├── store/            # Shared state management
│   ├── eslint-config/    # ESLint configuration
│   ├── typescript-config/ # TypeScript configuration
│   └── tailwind-config/  # Tailwind CSS configuration
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **PostgreSQL** database
- **Redis** server
- **Git**

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/itsdubeyswati/chessX.git
   cd chessX
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**

   Copy the example environment files and update them with your configuration:

   ```bash
   # Copy environment files
   cp apps/backend/.env.example apps/backend/.env
   cp apps/frontend/.env.example apps/frontend/.env
   cp apps/ws/.env.example apps/ws/.env
   ```

4. **Configure Environment Variables**

   **Backend (.env)**:

   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/chess_db"
   JWT_SECRET="your-jwt-secret-key"
   GITHUB_CLIENT_ID="your-github-oauth-client-id"
   GITHUB_CLIENT_SECRET="your-github-oauth-client-secret"
   GOOGLE_CLIENT_ID="your-google-oauth-client-id"
   GOOGLE_CLIENT_SECRET="your-google-oauth-client-secret"
   REDIS_URL="redis://localhost:6379"
   ```

   **Frontend (.env)**:

   ```env
   VITE_API_URL="http://localhost:3000"
   VITE_WS_URL="ws://localhost:8080"
   ```

   **WebSocket Server (.env)**:

   ```env
   REDIS_URL="redis://localhost:6379"
   PORT=8080
   ```

5. **Database Setup**

   ```bash
   # Generate Prisma client
   cd packages/db
   npx prisma generate

   # Run database migrations
   npx prisma migrate dev

   # Seed the database (optional)
   npx prisma db seed
   ```

6. **Start the Development Servers**

   Open multiple terminal windows and run:

   **Terminal 1 - WebSocket Server**:

   ```bash
   cd apps/ws
   npm run dev
   ```

   **Terminal 2 - Backend API**:

   ```bash
   cd apps/backend
   npm run dev
   ```

   **Terminal 3 - Frontend**:

   ```bash
   cd apps/frontend
   npm run dev
   ```

   **Terminal 4 - Mobile App (optional)**:

   ```bash
   cd apps/native
   npm run start
   ```

### 🌐 Accessing the Application

- **Web Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **WebSocket Server**: ws://localhost:8080
- **Mobile App**: Use Expo Go app to scan QR code

## 🎮 How to Play

1. **Sign Up/Login**: Create an account or login with GitHub/Google
2. **Choose Game Mode**: Select from various time controls
3. **Find Opponent**: Get matched with players of similar rating
4. **Play**: Make moves by clicking and dragging pieces
5. **Analyze**: Review your games and learn from mistakes

## 🧩 Puzzle System

- **Daily Puzzles**: Fresh tactical problems every day
- **Difficulty Levels**: Beginner to Master level puzzles
- **Progress Tracking**: Monitor your puzzle rating and improvement
- **Categories**: Tactics, endgames, openings, and more

## 📚 Learning System

- **Interactive Lessons**: Step-by-step chess instruction
- **Opening Theory**: Learn popular opening variations
- **Endgame Training**: Master essential endgame techniques
- **Strategy Guides**: Improve your positional understanding

## 🏆 Rating System

- **ELO-based**: Standard chess rating calculation
- **Separate Ratings**: Different ratings for different time controls
- **Leaderboards**: Compete with players worldwide
- **Achievement System**: Unlock badges and milestones

## 🤝 Contributing

We welcome contributions! Please feel free to submit issues and enhancement requests.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspiration from modern chess platforms
- The open-source chess community
- All contributors who help improve the platform

## 📞 Support

If you encounter any issues or have questions:

- 🐛 Issues: [GitHub Issues](https://github.com/itsdubeyswati/chessX/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/itsdubeyswati/chessX/discussions)
- 📧 Email: contact@chessx.com

---

**Happy Chess Playing! ♟️**

---

_Built with ❤️ by [Swati Dubey](https://github.com/itsdubeyswati)_
