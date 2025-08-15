# Quick Setup Instructions

## 🚀 Get Started in 3 Steps

### 1. Get Your GitHub Token
1. Go to https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Select scopes: `read:user` and `repo`
4. Copy the generated token

### 2. Set Up Environment
```bash
# Copy the environment template
cp .env.local.example .env.local

# Edit .env.local and add your token
NEXT_PUBLIC_GITHUB_TOKEN=your_github_token_here
```

### 3. Run the Application
```bash
# Install dependencies (if not already done)
npm install

# Start development server
npm run dev
```

Open http://localhost:3000 in your browser!

## 🎯 What You'll See

- **Your GitHub Profile**: Avatar, name, and repository count
- **Repository Cards**: Each showing:
  - Repository name (clickable link to GitHub)
  - Description
  - Stars and forks count
  - Primary programming language with color
  - Last updated date
  - License information
  - Private/Public status
- **Search Bar**: Filter repositories by name or description
- **Responsive Design**: Works on desktop, tablet, and mobile

## 🔧 Troubleshooting

### Authentication Error?
- Make sure your token is correctly added to `.env.local`
- Restart the development server after adding the token
- Check that your token has the correct scopes

### Build Issues?
- Make sure all dependencies are installed: `npm install`
- Try clearing the cache: `rm -rf .next && npm run build`

### No Repositories Showing?
- Check if your GitHub account has public repositories
- Verify your token has the `repo` scope for private repositories

## 📱 Features Included

✅ GraphQL integration with Apollo Client  
✅ TypeScript for type safety  
✅ Tailwind CSS for styling  
✅ Responsive design  
✅ Search functionality  
✅ Error handling  
✅ Loading states  
✅ Modern Next.js 13+ App Router  

## 🌟 Perfect for Your Resume!

This project demonstrates:
- **GraphQL API Integration**
- **Modern React/Next.js Development**
- **TypeScript Implementation**
- **Responsive UI Design**
- **State Management**
- **Error Handling**
- **Authentication**
