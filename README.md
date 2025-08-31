# PostCraft AI - LinkedIn Content Generator

A professional LinkedIn post generator that creates engaging content with strategic hashtags. Built with React, TypeScript, and Tailwind CSS.

## Features

- Generate 3 unique LinkedIn post variations
- Multiple tone options (Professional, Casual, Inspirational, Educational)
- Strategic hashtag generation
- LinkedIn-authentic UI design
- Copy-to-clipboard functionality
- Real-time character counting
- Responsive design

## Local Development Setup

### Prerequisites

Make sure you have the following installed on your machine:
- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

### Installation Steps

1. **Clone or download the project**
   ```bash
   # If you have the project files, navigate to the project directory
   cd postcraftai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - The application will automatically open at `http://localhost:5173`
   - If it doesn't open automatically, manually navigate to that URL

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

### Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # LinkedIn-style header
│   ├── PostGenerator.tsx # Main generator component
│   ├── TopicInput.tsx  # Input form component
│   ├── PostOptions.tsx # Generated posts display
│   └── PostCard.tsx    # Individual post card
├── utils/
│   └── postGenerator.ts # Post generation logic
├── types/
│   └── post.ts         # TypeScript type definitions
├── App.tsx             # Main app component
├── main.tsx           # App entry point
└── index.css          # Global styles
```

### Building for Production

1. **Create production build**
   ```bash
   npm run build
   ```

2. **The built files will be in the `dist/` folder**

3. **Deploy the `dist/` folder to any static hosting service:**
   - Netlify
   - Vercel
   - GitHub Pages
   - AWS S3
   - Any web server

### Customization

- **Styling**: Modify Tailwind classes in components or extend `tailwind.config.js`
- **Post Templates**: Edit `src/utils/postGenerator.ts` to customize post generation logic
- **Hashtags**: Update hashtag categories in the same file
- **Tones**: Add new tone options in `src/types/post.ts` and corresponding logic

### Troubleshooting

**Port already in use:**
```bash
# Kill process on port 5173
npx kill-port 5173
# Or use a different port
npm run dev -- --port 3000
```

**Dependencies issues:**
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Build errors:**
```bash
# Check for TypeScript errors
npx tsc --noEmit
# Run linter
npm run lint
```

## Technology Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool and dev server
- **Lucide React** - Icons

## License

This project is open source and available under the MIT License.