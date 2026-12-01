/* ==========================================================
   ALL YOUR CONTENT LIVES HERE.
   To add something new, copy an existing { ... } block,
   paste it at the TOP of its list, and change the text.
   Put image files in the matching assets/ folder.
   ========================================================== */

window.PORTFOLIO = {

  /* ---------- HOME PAGE ---------- */
  profile: {
    headline: ["Mukhesh", "Kumar"],
    tagline: "I build machine learning systems and render 3D worlds.",
    bio: "First-year computer science student in Chennai. I work in Python and Java, built a cybersecurity platform on a fine-tuned LLaMA model, and have been rendering in Blender for over four years."
  },

  socials: [
    { label: "GitHub",    url: "https://github.com/Mukhesh-5473" },
    { label: "LinkedIn",  url: "https://www.linkedin.com/in/mukhesh-kumar-036a1b384/" },
    { label: "Instagram", url: "https://www.instagram.com/srmj54732/" },
    { label: "Email",     url: "mailto:mukiastro5473@gmail.com" }
  ],

  /* ---------- BLENDER ----------
     image : thumbnail shown in the grid (required)
     video : optional .mp4 that plays when the tile is opened
     Keep images under ~500 KB each (export JPG, around 1600px wide). */
  blender: [
    {
      title: "Render 01",
      image: "assets/blender/render-01.jpg",
      description: "Replace this with what the scene is and how you made it.",
      tags: ["Blender", "Cycles"]
    },
    {
      title: "Render 02",
      image: "assets/blender/render-02.jpg",
      description: "Replace this with what the scene is and how you made it.",
      tags: ["Blender", "Lighting"]
    },
    {
      title: "Animation 01",
      image: "assets/blender/animation-01.jpg",
      video: "assets/blender/animation-01.mp4",
      description: "Replace this with what the animation shows.",
      tags: ["Blender", "Simulation"]
    }
  ],

  /* ---------- CODE ----------
     github / live are optional. Leave them out and the link is hidden. */
  code: [
    {
      title: "MATEX.AI",
      year: "2026",
      description: "Cybersecurity web platform powered by a fine-tuned LLaMA model, with a Flask backend and a React frontend.",
      tags: ["Python", "Flask", "React", "LLaMA"],
      github: "",
      live: ""
    },
    {
      title: "Argo float data pipeline",
      year: "2026",
      description: "Scientific data pipeline that processes oceanographic Argo float NetCDF files.",
      tags: ["Python", "NetCDF"],
      github: ""
    },
    {
      title: "Calorie tracker CLI",
      year: "2025",
      description: "Command-line calorie tracker written in Python.",
      tags: ["Python", "CLI"],
      github: ""
    }
  ],

  /* ---------- CERTIFICATES ----------
     image : optional photo or scan of the certificate
     link  : optional link to verify it or open the PDF
     Example (copy it outside this comment, between the [ ] below):
     {
       title: "Java Programming (Parts 1-3)",
       issuer: "MOOC.fi, University of Helsinki",
       date: "2026",
       image: "assets/certificates/java-mooc.jpg",
       link: "https://..."
     } */
  certificates: [
  ]
};
