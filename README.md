# 🎮 Interactive Portfolio - Gather.town Style

An immersive, game-like portfolio experience built with Next.js. Navigate through different zones to explore projects, resume, and contact information in an interactive map environment.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-16.1.4-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Features

### 🗺️ Interactive Map Navigation
- **WASD/Arrow Key Movement**: Navigate your character across the portfolio map
- **Zone-based Interactions**: Three distinct zones to explore
  - 🖥️ **Desk Zone**: View resume, career timeline, and skills
  - 🎨 **Showroom Zone**: Browse project gallery with details
  - 💬 **Relax Zone**: Send messages via contact form
- **Real-time Position Tracking**: See your coordinates and current zone
- **Smooth Animations**: RequestAnimationFrame for fluid movement

### 📱 Responsive Design
- **Desktop**: Full interactive map experience
- **Mobile**: Automatic switch to optimized list view (< 768px)
- **Adaptive UI**: Touch-friendly controls on mobile devices

### 🎨 Retro-Futuristic Design
- **CRT Overlay Effect**: Authentic terminal aesthetics
- **Scanline Animation**: Dynamic visual effects
- **Glassmorphism**: Modern glass-effect UI components
- **Neon Cyan Accents**: Cyberpunk-inspired color palette

### 🚀 Performance & SEO
- **Incremental Static Regeneration (ISR)**: 1-hour revalidation
- **OpenGraph & Twitter Cards**: Rich social media previews
- **Sitemap & robots.txt**: Search engine optimization
- **Lazy Loading**: Optimized resource loading

### 📧 Contact Integration
- **EmailJS Integration**: Working contact form
- **Form Validation**: Client-side validation
- **Status Feedback**: Success/error messages

## 🛠️ Tech Stack

### Core
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Zustand** - Lightweight state management

### UI/UX
- **Space Grotesk** - Google Font
- **React Icons** - Icon library
- **Custom CSS Animations** - CRT effects, scanlines

### Integration
- **EmailJS** - Email service for contact form
- **Notion API** - Optional CMS integration (ready)

### Development
- **pnpm** - Fast package manager
- **ESLint** - Code linting
- **PostCSS** - CSS processing

## 🚦 Getting Started

### Prerequisites
- **Node.js** 18.17 or later
- **pnpm** (recommended) or npm

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/thyeonn12o7/webPortfolio.git
cd webPortfolio
```

2. **Install dependencies**
```bash
pnpm install
# or
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials:
```env
# Optional: Notion API (for real data)
NOTION_API_KEY=secret_your_notion_api_key_here
NOTION_PAGE_ID_PROFILE=your_profile_page_id_here
NOTION_DATABASE_ID_PROJECTS=your_projects_database_id_here
NOTION_DATABASE_ID_CAREER=your_career_database_id_here
NOTION_DATABASE_ID_SKILLS=your_skills_database_id_here

# Optional: EmailJS (for contact form)
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id_here
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id_here
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key_here
```

4. **Run development server**
```bash
pnpm dev
# or
npm run dev
```

5. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage

### Desktop Controls
- **Movement**: `W` `A` `S` `D` or Arrow Keys
- **Interact**: `E` key when near a zone
- **Close Modal**: `ESC` key or click outside

### Mobile
- Automatically switches to scrollable list view
- Tap on sections to navigate
- Sticky "Contact" button for easy access

## 📁 Project Structure

```
webPortfolio/
├── src/
│   ├── app/
│   │   ├── api/              # API routes
│   │   │   ├── profile/      # Profile endpoint
│   │   │   ├── projects/     # Projects endpoint
│   │   │   ├── career/       # Career endpoint
│   │   │   ├── skills/       # Skills endpoint
│   │   │   └── test/         # Test all endpoints
│   │   ├── map/              # Interactive map page
│   │   ├── layout.tsx        # Root layout + metadata
│   │   ├── page.tsx          # Intro screen
│   │   └── sitemap.ts        # SEO sitemap
│   │
│   ├── components/
│   │   ├── ui/               # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── Modal.tsx
│   │   ├── map/              # Map-related components
│   │   │   ├── Character.tsx
│   │   │   └── MapContainer.tsx
│   │   ├── modals/           # Modal components
│   │   │   ├── ProjectModal.tsx
│   │   │   ├── ResumeModal.tsx
│   │   │   └── ContactModal.tsx
│   │   └── mobile/           # Mobile view
│   │       └── MobileListView.tsx
│   │
│   ├── lib/
│   │   ├── mockData.ts       # Mock data (default)
│   │   ├── email.ts          # EmailJS integration
│   │   └── zones.ts          # Zone definitions
│   │
│   ├── store/
│   │   └── mapStore.ts       # Zustand global state
│   │
│   ├── hooks/
│   │   └── useMediaQuery.ts  # Media query hook
│   │
│   ├── types/
│   │   └── index.ts          # TypeScript definitions
│   │
│   └── styles/
│       └── globals.css       # Global styles + CRT effects
│
├── public/
│   └── robots.txt            # SEO robots file
│
├── docs/                     # Documentation
├── design/                   # Design references
└── [config files]
```

## 🔧 Configuration

### Customizing Mock Data
Edit `src/lib/mockData.ts` to customize:
- Profile information
- Project showcase
- Career timeline
- Technical skills

### Notion Integration (Optional)
1. Follow the setup guide in `/docs/1_PRD.md`
2. Create Notion databases for Profile, Projects, Career, Skills
3. Add integration and get IDs
4. Update `.env.local` with Notion credentials
5. Replace mock data imports with Notion API calls

### EmailJS Setup (Optional)
1. Create account at [EmailJS](https://www.emailjs.com)
2. Connect email service (Gmail, etc.)
3. Create email template with variables:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{message}}`
4. Get Service ID, Template ID, and Public Key
5. Add to `.env.local`

### Theme Customization
Edit `tailwind.config.ts` to customize colors:
```typescript
colors: {
  'primary-cyan': '#00b9d1',      // Main accent color
  'background-dark': '#1b2628',   // Dark background
  'terminal-dark': '#0a1214',     // Darker surface
  // ... add more colors
}
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
```bash
git push origin main
```

2. **Import to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Framework preset: **Next.js** (auto-detected)

3. **Add Environment Variables**
   - Add all variables from `.env.local`
   - Required for Notion and EmailJS integrations

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes for build
   - Get your live URL!

5. **Update Metadata**
   - Edit `src/app/layout.tsx`
   - Update `metadataBase` with your Vercel URL
   - Commit and push to redeploy

### Other Platforms
Compatible with any Next.js hosting:
- **Netlify**: Use `next export` for static export
- **AWS Amplify**: Connect GitHub and deploy
- **Railway**: Add Next.js project from GitHub
- **Self-hosted**: Use `pnpm build` and `pnpm start`

## 📊 Build & Production

```bash
# Build for production
pnpm build

# Start production server
pnpm start

# Lint code
pnpm lint
```

## 🎨 Design System

### Color Palette
- **Primary Cyan**: `#00b9d1` - Interactive elements, highlights
- **Secondary Magenta**: `#e335d9` - Accents, hover states
- **Background Darker**: `#0a1214` - Main background
- **Background Dark**: `#1b2628` - Cards, surfaces
- **Terminal Dark**: `#0d1517` - Input fields
- **Text Dim**: `#98a2b3` - Secondary text

### Typography
- **Display Font**: Space Grotesk
- **Weights**: 400, 600, 700, 900

### Components
All components support variants and sizes:
- **Button**: primary, secondary, destructive / sm, md, lg
- **Card**: default, glass
- **Badge**: expert, advanced, intermediate, basic, default

## 📝 Documentation

Detailed documentation available in `/docs`:
- **PRD**: Product Requirements Document
- **TRD**: Technical Requirements Document
- **User Flow**: Navigation and interaction flows
- **Database Design**: Notion database schemas
- **Design System**: Complete design specifications
- **Tasks**: Development milestones and checklist
- **Coding Convention**: Code style guide

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from Gather.town
- CRT effect techniques from CSS-Tricks community
- Next.js team for amazing framework
- Vercel for hosting platform

## 📧 Contact

For questions or feedback:
- **Email**: alex.rivera@example.com (update with your email)
- **GitHub**: [@thyeonn12o7](https://github.com/thyeonn12o7)

---

**Built with ❤️ using Next.js and TypeScript**

🤖 *Generated with [Claude Code](https://claude.com/claude-code)*
