# 💜 LavenderTask – Personal Task Management Application
LavenderTask is a modern, responsive task management web application designed to help users organize, manage and track their daily activities efficiently.
## ✨ Features
- **User Authentication:** Sign up and log in using email and password.
- **Email Verification:** Verify user accounts through email.
- **Dashboard:** View total, pending and completed tasks.
- **Create Tasks:** Add tasks with titles, descriptions, due dates and priorities.
- **Read Tasks:** View and manage saved tasks.
- **Update Tasks:** Edit existing task details.
- **Delete Tasks:** Remove unwanted tasks.
- **Task Completion:** Mark tasks as completed or pending.
- **Priority Management:** Categorize tasks as Low, Medium or High.
- **Secure Data:** Users can access only their own tasks.
## 🛠️ Technologies Used
- React
- TypeScript
- Supabase Authentication
- Supabase PostgreSQL Database
- HTML
- CSS
- Vite
## 🎨 Design
LavenderTask features a clean and modern interface with a lavender and purple colour theme, responsive layouts, rounded cards and a simple dashboard.
## ⚙️ Installation and Setup
### 1. Clone the repository
git clone https://github.com/annapureddythripada-cmyk/portfolio.git
### 2. Open the project folder
cd portfolio
### 3. Install dependencies
npm install
### 4. Configure environment variables
Create a `.env` file in the project root and add:
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
Replace the placeholders with your own Supabase Project URL and publishable key.
### 5. Start the application
npm run dev
Open the local URL displayed in your terminal.
## 🗄️ Database
LavenderTask uses Supabase PostgreSQL to store task information.
The `tasks` table includes:
- id
- user_id
- title
- description
- due_date
- priority
- completed
- created_at

Row Level Security (RLS) policies protect user-specific task data.

## 🔐 Security

- Supabase authentication manages user accounts.
- Row Level Security restricts task access to the authenticated owner.
- Environment variables are used for Supabase configuration.
- Secret keys must never be committed to GitHub.

## 👩‍💻 Developer

**Annapureddy Thripada**

B.Tech – Artificial Intelligence and Machine Learning

REVA University

---

*Organize your tasks. Manage your time. Stay productive with LavenderTask.* 💜
