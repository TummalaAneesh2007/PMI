# Animated Static Website Project

## 🎯 Recommended Tech Stack

### Core Framework
- **Vite** - Fast build tool
- **React** - Component-based UI
- **TypeScript** - Type-safe development

### Animation Libraries
- **Framer Motion** - React animations
- **GSAP** - Professional animations
- **AOS** - Scroll animations
- **Lottie** - After Effects animations

### Styling
- **Tailwind CSS** - Utility-first styling
- **CSS Modules** - Scoped styling

## 🚀 Installation

### 1. Create Project
```bash
npm create vite@latest animated-website -- --template react-ts
cd animated-website
```

### 2. Install Dependencies
```bash
npm install
npm install framer-motion gsap react-spring aos lottie-react
npm install tailwindcss postcss autoprefixer react-icons react-router-dom
```

### 3. Configure Tailwind
```bash
npx tailwindcss init -p
```

Update `tailwind.config.js`:
```javascript
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'bounce-in': 'bounceIn 0.8s ease-out',
      }
    }
  },
  plugins: []
}
```

## 🎨 Animation Examples

### Framer Motion
```jsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  whileHover={{ scale: 1.05 }}
  className="card"
>
  Content
</motion.div>
```

### GSAP Scroll
```jsx
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.fromTo(element,
  { opacity: 0, x: -100 },
  {
    opacity: 1, x: 0,
    scrollTrigger: { trigger: element }
  }
);
```

### AOS
```jsx
import AOS from 'aos';
import 'aos/dist/aos.css';

useEffect(() => AOS.init(), []);

<div data-aos="fade-up">Content</div>
```

## 📁 Structure
```
src/
├── components/
│   ├── animated/
│   ├── layout/
│   └── ui/
├── pages/
├── hooks/
└── utils/
```

## 🎯 Animation Types
- Page transitions
- Scroll animations
- Hover effects
- Micro-interactions
- Background animations

## 🚀 Commands
```bash
npm run dev      # Development
npm run build    # Production
npm run preview  # Preview build
```

## ⚡ Performance Tips
- Use `transform` and `opacity` for 60fps
- Implement `will-change` sparingly
- Lazy load animations
- Debounce scroll events
- Use `requestAnimationFrame`

## 🎨 Best Practices
- Keep animations subtle
- Respect `prefers-reduced-motion`
- Test on mobile devices
- Optimize images and assets
- Use CSS animations for simple effects
