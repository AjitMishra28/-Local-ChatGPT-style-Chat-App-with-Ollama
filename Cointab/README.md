# Local ChatGPT App

## 🧠 Tech Stack
- Next.js + Tailwind (Frontend)
- Node.js + Express (Backend)
- PostgreSQL via Prisma (Database)
- Ollama with gemma:1b (LLM)

## ⚙️ Setup

### 1. Clone the repo

```bash
git clone <your-repo>
cd LocalChatGPTApp
```

### 2. Setup PostgreSQL & Prisma

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
```

### 3. Setup Frontend

```bash
cd ../frontend
npm install
npm run dev
```

### 4. Setup Ollama

```bash
ollama pull gemma:1b
ollama run gemma:1b
```

### 5. Start Backend

```bash
cd backend
node index.js
```

## ✅ Features
- New chat, chat history, message streaming
- Stop generation
- Bonus: typing, rename, retry, etc.

## 📝 Notes
- Backend on port `3001`
- Frontend on port `3000`
- Ollama API assumed at `http://localhost:11434`
