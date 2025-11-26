# LegacyLens 🔍

LegacyLens is an AI-powered technical debt auditor and code visualization tool. It helps developers understand complex legacy codebases by visualizing dependency graphs and providing AI-driven refactoring insights.

## 🚀 Features

- **Interactive Dependency Graph**: Visualizes how files in your project are connected using React Flow and Dagre.
- **GitHub Repository Analysis**: Analyze any public GitHub repository by simply entering the URL.
- **AI-Powered Insights**: Get automated summaries, complexity scores, and refactoring suggestions for any file (powered by OpenAI).
- **Real-time Statistics**: Live dashboard showing files, dependencies, and complexity metrics.
- **Toast Notifications**: Professional notification system for all operations.
- **Premium UI**: A modern, dark-mode aesthetic with glassmorphism effects and smooth animations.

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Visualization**: React Flow, Dagre
- **Analysis**: Babel Parser (AST), Octokit (GitHub API)
- **AI**: OpenAI API (Mocked for demo)
- **Animations**: Framer Motion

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

3.  **Set up environment variables** (optional but recommended):
    
    Create a `.env.local` file in the root directory:
    
    ```env
    # Optional: For AI-powered insights (get from https://platform.openai.com)
    OPENAI_API_KEY=sk-your-api-key-here
    
    # Optional: For analyzing GitHub repositories without rate limits
    # Get your token at: https://github.com/settings/tokens
    # Required scopes: public_repo (or repo for private repos)
    GITHUB_TOKEN=ghp_your-github-token-here
    ```

4.  **Run the development server**:
    ```bash
    npm run dev
    ```

5.  **Open your browser**:
    Navigate to [http://localhost:3000](http://localhost:3000).

## 🔑 Environment Variables

### OPENAI_API_KEY (Optional)
- **Purpose**: Enable real AI-powered code analysis
- **Get it**: https://platform.openai.com/api-keys
- **Fallback**: Mock data is used if not set

### GITHUB_TOKEN (Optional but Recommended)
- **Purpose**: Analyze GitHub repositories without hitting rate limits
- **Get it**: https://github.com/settings/tokens
- **Required Scopes**: 
  - `public_repo` (for public repositories)
  - `repo` (for private repositories)
- **Rate Limits**:
  - Without token: 60 requests/hour
  - With token: 5,000 requests/hour
- **Fallback**: Local analysis only if not set

## 📖 Usage

### Analyze Local Project
The app automatically analyzes its own source code on startup.

### Analyze GitHub Repository
1. Enter a GitHub URL in the format: `github.com/owner/repo` or `https://github.com/owner/repo`
2. Click "Analyze"
3. Wait for the graph to render
4. Click any node to see file details
5. Click "Generate Analysis" for AI insights

### Examples
- `github.com/vercel/next.js`
- `github.com/facebook/react`
- `github.com/microsoft/vscode`

## 🎨 Features Showcase

- **Animated Statistics Dashboard**: Real-time metrics with smooth animations
- **Toast Notifications**: Success/error feedback for all operations
- **Enhanced Loading States**: Multi-layer pulsing animations
- **Interactive Graph**: Click nodes to see details, hover for effects
- **Responsive Design**: Works on desktop, tablet, and mobile

## 📝 Notes

- The app is production-ready and builds successfully
- All TypeScript errors have been resolved
- The UI is fully responsive and animated
- Real data integration is complete and functional
- Mock data is used only as a fallback for AI when no API key is present
- GitHub analysis requires a token to avoid rate limits

## 🚨 Troubleshooting

### GitHub API Rate Limit Error
If you see: `API rate limit exceeded for...`

**Solution**: Add a `GITHUB_TOKEN` to your `.env.local` file:
1. Go to https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Select scopes: `public_repo`
4. Copy the token
5. Add to `.env.local`: `GITHUB_TOKEN=your-token-here`
6. Restart the dev server

### AI Insights Not Working
If AI insights show mock data:

**Solution**: Add an `OPENAI_API_KEY` to your `.env.local` file:
1. Go to https://platform.openai.com/api-keys
2. Create a new API key
3. Add to `.env.local`: `OPENAI_API_KEY=sk-your-key-here`
4. Restart the dev server

## 📄 License

MIT

---

**Status**: ✅ Production-Ready | Built with ❤️ using Next.js & TypeScript
