# Femi Francis - Portfolio Website

A modern, responsive portfolio website built with React.js, Vite, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Dark theme with bold red/orange gradient accents
- **Interactive UI**: Animated backgrounds, smooth transitions, and hover effects
- **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Section Navigation**: Easy navigation between About, Projects, Experience, Skills, and Education
- **Performance Optimized**: Built with Vite for lightning-fast development and production builds

## 🛠️ Tech Stack

- **React.js** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Space Grotesk** - Modern typography

## 📦 Installation

1. **Extract the zip file**

2. **Navigate to the project directory**
   ```bash
   cd portfolio-femi-francis
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - The app will be running at `http://localhost:5173`

## 🏗️ Build for Production

To create a production build:

```bash
npm run build
```

The optimized files will be in the `dist` folder, ready to deploy.

## 📤 Deployment

You can deploy this portfolio to various platforms:

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
3. Run: `npm run deploy`

## 🎨 Customization

### Update Personal Information
Edit `src/App.jsx` and update:
- Contact information (email, phone, location)
- Social media links (GitHub, LinkedIn)
- Projects details
- Work experience
- Skills and certifications
- Education details

### Change Colors
The main accent color is red. To change it:
1. Open `src/App.jsx`
2. Search and replace color classes:
   - `red-500` with your preferred color (e.g., `blue-500`, `purple-500`)
   - `red-600` with the darker shade
   - `orange-500` with complementary color

### Modify Sections
All content sections are in the `src/App.jsx` file. You can:
- Add/remove sections
- Reorder content
- Modify layouts
- Add new features

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available for personal use.

## 👤 Author

**Femi Francis**
- Email: femifranciskmr@gmail.com
- GitHub: [@Femifranciskmr](https://github.com/Femifranciskmr)
- LinkedIn: [femi-francis-012005254](https://www.linkedin.com/in/femi-francis-012005254/)

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

---

Built with ❤️ using React and Tailwind CSS
