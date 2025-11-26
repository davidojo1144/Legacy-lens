# LegacyLens 🔍

LegacyLens is an AI-powered technical debt auditor and code visualization tool. It helps developers understand complex legacy codebases by visualizing dependency graphs and providing AI-driven refactoring insights.

## 🚀 Features

- **Interactive Dependency Graph**: Visualizes how files in your project are connected using React Flow and Dagre.
- **GitHub Repository Analysis**: Analyze any public GitHub repository by simply entering the URL.
- **AI-Powered Insights**: Get automated summaries, complexity scores, and refactoring suggestions for any file (powered by OpenAI).
- **Premium UI**: A modern, dark-mode aesthetic with glassmorphism effects.

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Visualization**: React Flow, Dagre
- **Analysis**: Babel Parser (AST), Octokit (GitHub API)
- **AI**: OpenAI API (Mocked for demo)

## 🏃‍♂️ Getting Started

1.  **Clone the repository**:

    ```bash
    git clone https://github.com/yourusername/legacy-lens.git
    cd legacy-lens
    ```

2.  **Install dependencies**:

    ```bash
    npm install
    ```

3.  **Run the development server**:

    ```bash
    npm run dev
    ```

4.  **Open your browser**:
    Navigate to [http://localhost:3000](http://localhost:3000).

## 🔑 Environment Variables

To enable real AI insights, create a `.env.local` file and add your OpenAI API key:

```env
OPENAI_API_KEY=sk-your-api-key-here
```

(Note: The app runs in demo mode with mock data if no key is provided.)

## 📸 Screenshots

_(Add screenshots of the graph viewer here)_

## 📄 License

MIT
