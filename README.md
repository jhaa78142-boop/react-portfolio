# 🚀 Ayush Jha - Professional Portfolio

A modern, animated portfolio website showcasing my expertise in Data Science, Machine Learning, and AI. Built with React, Vite, and Tailwind CSS featuring advanced animations and interactive elements.

## ✨ Features

### 🎨 Design & Animations
- **Advanced Cursor Effects**: Glowing cursor trail that follows mouse movement
- **Floating Background Elements**: Animated orbs and particles
- **Smooth Transitions**: Page section animations with staggered reveals
- **Interactive Hover States**: Scale, glow, and transform effects
- **Gradient Effects**: Dynamic color gradients throughout
- **Glassmorphism**: Frosted glass card designs

### 📱 Sections
1. **Hero Section**
   - Professional photo with animated glow border
   - Animated name reveal
   - Social media links (LinkedIn, Instagram, GitHub)
   - Quick action buttons

2. **About Section**
   - Personal introduction
   - Current role & experience at AITS
   - Skills overview

3. **Skills Section**
   - 12 core technical skills with progress bars
   - Categorized by domain (ML/AI, Data, Frontend, Backend, CV)
   - Interactive skill cards with hover effects
   - 3 expertise cards highlighting core competencies

4. **Projects Section**
   - 5 major projects with detailed descriptions
   - Technology tags
   - Key highlights for each project
   - GitHub and live demo links
   - Icons representing project types

5. **Certifications Section**
   - 3 professional certifications
   - Verification links
   - Credential IDs
   - Interactive certificate cards

6. **Contact Section**
   - Email, phone, LinkedIn, Instagram
   - Quick contact cards
   - Direct action button

### 🎯 Real Projects Included

1. **Student Management System**
   - Full-stack CRUD application
   - Role-based access control
   - Attendance & fees management
   - Dashboard with analytics

2. **Student Result Management**
   - Automated grade calculation
   - SGPA/CGPA computation
   - PDF mark sheet generation
   - Teacher/admin portals

3. **AI Object Detector**
   - YOLOv8 implementation
   - Real-time detection
   - Video frame analysis
   - Confidence scoring

4. **Public Detection System**
   - Computer vision for crowd monitoring
   - People counting
   - Density estimation
   - Alert system

5. **Data Science Analytics**
   - End-to-end ML pipeline
   - Feature engineering
   - Model evaluation
   - SHAP explainability

### 🏆 Certifications

1. **Data Analyst** - One Roadmap (July 2025)
2. **Generative AI for All** - Wingspan (August 2025)
3. **Prompt Engineering** - Wingspan (August 2025)

## 🛠️ Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: CSS Keyframes + Tailwind
- **Deployment**: Vercel/Netlify Ready

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Steps

1. **Extract the project**
```bash
unzip ayush-portfolio-v2.zip
cd ayush-portfolio-v2
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open in browser**
Visit `http://localhost:5173`

## 📁 Project Structure

```
ayush-portfolio-v2/
├── public/
│   ├── images/
│   │   └── ayush-photo.jpeg    # Your profile photo
│   └── certificates/            # PDF certificates (optional)
├── src/
│   ├── App.jsx                 # Main portfolio component
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles
├── index.html                  # HTML template
├── package.json                # Dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind config
├── postcss.config.js           # PostCSS config
└── README.md                   # This file
```

## 🎨 Customization Guide

### Update Personal Information

Open `src/App.jsx` and modify:

**Contact Information:**
```javascript
// Line ~665 - Email
href="mailto:YOUR_EMAIL@gmail.com"

// Line ~675 - Phone
href="tel:+91YOUR_PHONE"

// Line ~685 - LinkedIn
href="https://linkedin.com/in/YOUR_PROFILE"

// Line ~695 - Instagram
href="https://instagram.com/YOUR_HANDLE"
```

### Update Projects

Find the `projects` array (around line 50) and edit:
```javascript
{
  title: 'Your Project Name',
  description: 'Your project description...',
  tags: ['Tech1', 'Tech2', 'Tech3'],
  icon: YourIcon, // Choose from lucide-react
  color: 'from-color-500 to-color-600',
  highlights: ['Feature 1', 'Feature 2'],
  github: 'YOUR_GITHUB_LINK',
  live: 'YOUR_LIVE_DEMO_LINK'
}
```

### Update Skills

Modify the `skills` array (around line 40):
```javascript
{ 
  name: 'Skill Name', 
  level: 85, 
  icon: '🎯', 
  category: 'Category' 
}
```

### Update Certificates

Edit the `certificates` array (around line 110):
```javascript
{
  title: 'Certificate Name',
  issuer: 'Issuing Organization',
  date: 'Month Year',
  credentialId: 'YOUR_CREDENTIAL_ID',
  verifyLink: 'VERIFICATION_URL',
  color: 'from-color-500 to-color-600'
}
```

### Change Your Photo

1. Replace `/public/images/ayush-photo.jpeg` with your photo
2. Name it `ayush-photo.jpeg` OR
3. Update the image path in `App.jsx` (line ~140)

### Modify Color Scheme

Search and replace colors in `App.jsx`:
- `cyan-` → your primary color
- `blue-` → your secondary color
- `purple-` → your accent color

Example:
```css
from-cyan-500 → from-green-500
to-blue-600 → to-teal-600
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy automatically!

### Netlify

1. Build the project:
```bash
npm run build
```

2. Upload `dist` folder to [netlify.com](https://netlify.com)

### GitHub Pages

```bash
npm run build
# Upload contents of dist/ folder to gh-pages branch
```

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 📱 Responsive Design

- ✅ Desktop (1920px+)
- ✅ Laptop (1280px - 1920px)
- ✅ Tablet (768px - 1280px)
- ✅ Mobile (320px - 768px)

## 🎯 Performance

- Lighthouse Score: 95+
- Fast page loads with Vite
- Optimized animations
- Lazy loading images
- Minimal bundle size

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📧 Contact

- **Email**: ayushjha.creates@gmail.com
- **Phone**: +91 749-836-1919
- **LinkedIn**: [Ayush Jha](https://linkedin.com/in/ayush-jha-291672327)
- **Instagram**: [@ayushjha.creates](https://instagram.com/ayushjha.creates)

## 📄 License

This project is open source and available for personal use.

## 🙏 Acknowledgments

- Lucide React for beautiful icons
- Tailwind CSS for styling utilities
- Vite for blazing fast build tool
- React for the awesome library

---

**Made with ❤️ by Ayush Jha**

*Data Scientist | ML Engineer | Computer Vision Expert*
