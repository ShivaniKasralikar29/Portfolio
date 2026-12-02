# Shivani Kasralikar – Personal Portfolio Website

## Project Overview

This is my personal portfolio website developed using React. It showcases my profile, technical skills, projects, education, and contact information.

The website is designed with a modern, responsive interface to present my technical knowledge and development work professionally.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- React.js
- Bootstrap 5
- React Icons
- Vite

## Features

- Responsive navigation bar
- Home section with personal introduction
- About Me section
- Technical Skills section
- Projects showcase
- Resume section
- Contact section
- Responsive design for desktop, tablet, and mobile devices
- Smooth scrolling and interactive UI elements

## Project Structure

```text
Portfolio/
├── public/
│   ├── images/
│   └── resume/
├── src/
│   ├── components/
│   ├── sections/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Installation and Development Process

### Step 1: Create the React Project

```bash
npm create vite@latest Portfolio -- --template react
```

### Step 2: Navigate to the Project

```bash
cd Portfolio
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Install Bootstrap and React Icons

```bash
npm install bootstrap react-icons
```

### Step 5: Run the Development Server

```bash
npm run dev
```

The website runs locally in the browser using the development server URL provided by Vite.

## Challenges Faced and Solutions

### 1. Import Path Errors

**Challenge:** Vite displayed errors when component and CSS file paths did not match the actual folder structure.

**Solution:** Checked the folder structure and corrected relative import paths.

### 2. Missing Component Files

**Challenge:** Vite could not find some section components because their file names did not match the import statements.

**Solution:** Created the missing files and corrected file names, including Projects.jsx and Skills.jsx.

### 3. CSS Styling Issues

**Challenge:** Maintaining consistent styling across different portfolio sections.

**Solution:** Organized CSS files inside the styles folder and applied a consistent dark navy and purple theme.

### 4. Responsive Design

**Challenge:** Making the portfolio suitable for different screen sizes.

**Solution:** Used Bootstrap grid classes and CSS media queries to improve responsiveness.

## Production Build

To create an optimized production build, run:

```bash
npm run build
```

To test the production build locally:

```bash
npm run preview
```

The optimized website files are generated inside the `dist` folder.

## Deployment Process

The website can be deployed using Netlify.

1. Push the project code to GitHub.
2. Log in to Netlify.
3. Select Add new project and import the GitHub repository.
4. Set the build command to `npm run build`.
5. Set the publish directory to `dist`.
6. Deploy the website.
7. Open the generated live website URL and test it.

## Project Links

- **GitHub Repository:** [Add your GitHub repository URL]
- **Live Website:** [Add your deployed website URL]

## Screenshots

Add screenshots of the following sections in a folder named `screenshots`:

- Home Section
- About Section
- Skills Section
- Projects Section
- Resume Section
- Contact Section

## Conclusion

Developing this portfolio helped me improve my practical knowledge of React, JavaScript, HTML, CSS, and Bootstrap. It also helped me understand component-based development, project organization, debugging, responsive design, GitHub, and website deployment.

---

**Developed by:** Shivani Kasralikar  
**Role:** Aspiring Full-Stack Developer