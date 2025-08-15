# GitHub Repository Explorer

A modern, responsive web application built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **GraphQL** that allows you to explore GitHub repositories using GitHub's GraphQL API.

![GitHub Repository Explorer](https://img.shields.io/badge/Next.js-13+-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![GraphQL](https://img.shields.io/badge/GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white)

## ✨ Features

- 🔍 **Real-time Search**: Filter repositories by name or description
- 📊 **Repository Details**: View stars, forks, primary language, and last updated date
- 🎨 **Modern UI**: Beautiful, responsive design with Tailwind CSS
- ⚡ **GraphQL Integration**: Efficient data fetching with Apollo Client
- 🔐 **GitHub Authentication**: Secure token-based authentication
- 📱 **Mobile Responsive**: Works perfectly on all device sizes
- 🌙 **Dark Theme**: Elegant dark theme design

## 🛠️ Tech Stack

- **Frontend**: Next.js 13+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **GraphQL**: Apollo Client
- **API**: GitHub GraphQL API v4

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- GitHub Personal Access Token

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/github-explorer.git
   cd github-explorer
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```

4. **Get a GitHub Personal Access Token**
   - Go to [GitHub Settings > Developer settings > Personal access tokens](https://github.com/settings/tokens)
   - Click "Generate new token (classic)"
   - Select the following scopes:
     - `read:user` (to read user profile information)
     - `repo` (to read repository information)
   - Copy the generated token

5. **Add your token to `.env.local`**
   ```env
   NEXT_PUBLIC_GITHUB_TOKEN=your_github_token_here
   ```

6. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

7. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
github-explorer/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles with Tailwind
│   │   ├── layout.tsx           # Root layout component
│   │   └── page.tsx             # Home page component
│   └── components/
│       ├── ApolloWrapper.tsx    # Apollo Client provider
│       ├── RepoList.tsx         # Main repository list component
│       ├── RepoCard.tsx         # Individual repository card
│       ├── SearchBar.tsx        # Search input component
│       ├── LoadingSpinner.tsx   # Loading state component
│       └── ErrorMessage.tsx     # Error handling component
├── .env.local.example           # Environment variables template
├── tailwind.config.js           # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Project dependencies and scripts
```

## 🔧 GraphQL Query

The application uses the following GraphQL query to fetch repository data:

```graphql
query GetRepositories($first: Int!) {
  viewer {
    name
    login
    avatarUrl
    repositories(first: $first, orderBy: {field: UPDATED_AT, direction: DESC}) {
      totalCount
      nodes {
        id
        name
        description
        stargazerCount
        forkCount
        updatedAt
        createdAt
        primaryLanguage {
          name
          color
        }
        url
        isPrivate
        licenseInfo {
          name
        }
      }
    }
  }
}
```

## 🎨 Key Components

### RepoList
- Fetches repositories using GraphQL
- Implements search functionality
- Displays user profile information
- Handles loading and error states

### RepoCard
- Displays repository information in a card format
- Shows stars, forks, primary language
- Includes links to GitHub repository
- Responsive design with hover effects

### SearchBar
- Real-time search functionality
- Filters repositories by name and description
- Clean, accessible input design

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add your `NEXT_PUBLIC_GITHUB_TOKEN` environment variable in Vercel dashboard
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Contact

Your Name - [@yourusername](https://twitter.com/yourusername) - email@example.com

Project Link: [https://github.com/yourusername/github-explorer](https://github.com/yourusername/github-explorer)

---

⭐ If you found this project helpful, please give it a star on GitHub!
