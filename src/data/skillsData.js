/**
 * Skills data – every technology with a CDN icon URL.
 * Icons sourced from https://cdn.simpleicons.org (SVG, coloured).
 */

export const skillCategories = [
  {
    id: "languages",
    title: "Programming Languages",
    gradient: "linear-gradient(135deg, rgba(43,199,182,.12) 0%, rgba(43,199,182,.22) 100%)",
    techs: [
      { name: "C", icon: "https://cdn.simpleicons.org/c/00599C" },
      { name: "C++", icon: "https://cdn.simpleicons.org/cplusplus/00599C" },
      { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB" },
      { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E" },
      { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript/3178C6" },
      { name: "HTML5", icon: "https://cdn.simpleicons.org/html5/E34F26" },
      { name: "CSS3", icon: "https://cdn.simpleicons.org/css3/1572B6" },
      { name: "Markdown", icon: "https://cdn.simpleicons.org/markdown/000000" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    gradient: "linear-gradient(135deg, rgba(97,218,251,.10) 0%, rgba(100,108,255,.18) 100%)",
    techs: [
      { name: "React", icon: "https://cdn.simpleicons.org/react/61DAFB" },
      { name: "React Native", icon: "https://cdn.simpleicons.org/react/61DAFB" },
      { name: "React Router", icon: "https://cdn.simpleicons.org/reactrouter/CA4245" },
      { name: "Vue.js", icon: "https://cdn.simpleicons.org/vuedotjs/4FC08D" },
      { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
      { name: "Bootstrap", icon: "https://cdn.simpleicons.org/bootstrap/7952B3" },
      { name: "Vite", icon: "https://cdn.simpleicons.org/vite/646CFF" },
      { name: "Expo", icon: "https://cdn.simpleicons.org/expo/000020" },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    gradient: "linear-gradient(135deg, rgba(109,165,95,.10) 0%, rgba(64,77,89,.16) 100%)",
    techs: [
      { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/5FA04E" },
      { name: "Express.js", icon: "https://cdn.simpleicons.org/express/000000" },
      { name: "FastAPI", icon: "https://cdn.simpleicons.org/fastapi/009688" },
      { name: "Django", icon: "https://cdn.simpleicons.org/django/092E20" },
      { name: "NPM", icon: "https://cdn.simpleicons.org/npm/CB3837" },
      { name: "Nodemon", icon: "https://cdn.simpleicons.org/nodemon/76D04B" },
    ],
  },
  {
    id: "aiml",
    title: "AI & ML",
    gradient: "linear-gradient(135deg, rgba(180,130,255,.10) 0%, rgba(200,160,255,.20) 100%)",
    techs: [
      { name: "TensorFlow", icon: "https://cdn.simpleicons.org/tensorflow/FF6F00" },
      { name: "PyTorch", icon: "https://cdn.simpleicons.org/pytorch/EE4C2C" },
      { name: "Keras", icon: "https://cdn.simpleicons.org/keras/D00000" },
      { name: "OpenCV", icon: "https://cdn.simpleicons.org/opencv/5C3EE8" },
      { name: "scikit-learn", icon: "https://cdn.simpleicons.org/scikitlearn/F7931E" },
      { name: "NumPy", icon: "https://cdn.simpleicons.org/numpy/013243" },
      { name: "Pandas", icon: "https://cdn.simpleicons.org/pandas/150458" },
      { name: "SciPy", icon: "https://cdn.simpleicons.org/scipy/8CAAE6" },
      { name: "Matplotlib", icon: "https://cdn.simpleicons.org/python/3776AB" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    gradient: "linear-gradient(135deg, rgba(78,169,75,.10) 0%, rgba(68,121,161,.18) 100%)",
    techs: [
      { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb/47A248" },
      { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1" },
      { name: "SQL Server", icon: "https://cdn.simpleicons.org/microsoftsqlserver/CC2927" },
      { name: "Firebase", icon: "https://cdn.simpleicons.org/firebase/DD2C00" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    gradient: "linear-gradient(135deg, rgba(255,153,0,.08) 0%, rgba(13,183,237,.16) 100%)",
    techs: [
      { name: "AWS", icon: "https://cdn.simpleicons.org/amazonwebservices/232F3E" },
      { name: "Google Cloud", icon: "https://cdn.simpleicons.org/googlecloud/4285F4" },
      { name: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED" },
      { name: "Vercel", icon: "https://cdn.simpleicons.org/vercel/000000" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Design",
    gradient: "linear-gradient(135deg, rgba(240,80,51,.08) 0%, rgba(0,196,204,.14) 100%)",
    techs: [
      { name: "Git", icon: "https://cdn.simpleicons.org/git/F05032" },
      { name: "GitHub", icon: "https://cdn.simpleicons.org/github/181717" },
      { name: "Postman", icon: "https://cdn.simpleicons.org/postman/FF6C37" },
      { name: "Chart.js", icon: "https://cdn.simpleicons.org/chartdotjs/FF6384" },
      { name: "Figma", icon: "https://cdn.simpleicons.org/figma/F24E1E" },
      { name: "Canva", icon: "https://cdn.simpleicons.org/canva/00C4CC" },
      { name: "Dribbble", icon: "https://cdn.simpleicons.org/dribbble/EA4C89" },
      { name: "Power BI", icon: "https://cdn.simpleicons.org/powerbi/F2C811" },
      { name: "Notion", icon: "https://cdn.simpleicons.org/notion/000000" },
    ],
  },
];

/** Flat array of every unique tech (for the marquee). */
export const allTechs = skillCategories.flatMap((cat) => cat.techs);
