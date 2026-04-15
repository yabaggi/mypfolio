const fs = require('fs');
const path = require('path');

// --- CONFIGURATION: Edit your details here ---
const userData = {
  name: 'Jane Smith',
  heroBio: 'A passionate Full Stack Developer building scalable web applications and solving complex digital problems.',
  aboutBio: `
          <p class="about__content-details-para">
            Hey! I'm <strong>Jane Smith</strong> and I'm a <strong>Full Stack Developer</strong> based in 
            New York. I specialize in building robust backend systems and intuitive frontend interfaces.
          </p>
          <p class="about__content-details-para">
            I'm currently focused on <strong>Node.js, React, and Cloud Architecture</strong>. 
            I love learning new technologies and contributing to open-source projects.
          </p>
  `,
  projects: [
    {
      title: 'E-commerce Platform',
      desc: 'A full-featured online store with secure payments, real-time inventory, and an admin dashboard.'
    },
    {
      title: 'Weather App',
      desc: 'A sleek weather tracking application using OpenWeather API with interactive forecasts.'
    },
    {
      title: 'Task Manager',
      desc: 'A collaborative productivity tool featuring drag-and-drop task management and real-time updates.'
    }
  ]
};

// --- LOGIC: Do not edit below this line unless you know what you are doing ---

const filePath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(filePath, 'utf8');

console.log('Updating index.html...');

// 1. Replace Name (Global replacement)
html = html.replace(/John Doe/g, userData.name);

// 2. Replace Hero Bio
html = html.replace(
  /(<div class="home-hero__info">\s*<p class="text-primary">)([\s\S]*?)(<\/p>\s*<\/div>)/,
  `$1\n            ${userData.heroBio}\n          $3`
);

// 3. Replace About Me Bio
html = html.replace(
  /(<div class="about__content-details">)([\s\S]*?)(<\/div>)/,
  `$1${userData.aboutBio}            $3`
);

// 4. Replace Project Titles and Descriptions
userData.projects.forEach((project, index) => {
  const projectNum = index + 1;
  
  // Replace the Title first (matching "Project X")
  const titleRegex = new RegExp(`(<h3 class="projects__row-content-title">)Project ${projectNum}(</h3>)`);
  html = html.replace(titleRegex, `$1${project.title}$2`);

  // Replace the Description that follows the newly updated title
  const descRegex = new RegExp(`(<h3 class="projects__row-content-title">${project.title}</h3>\\s*<p class="projects__row-content-desc">)([\\s\\S]*?)(</p>)`);
  html = html.replace(descRegex, `$1\n                ${project.desc}\n              $3`);
});

fs.writeFileSync(filePath, html);
console.log('Successfully updated name, bios, and projects in index.html!');
