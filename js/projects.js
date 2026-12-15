/* Your projects: add, edit or remove entries here.

   type:    "app" | "logo" | "wire" | "web"
            Projects are grouped on the page in the order of TYPES below.
   layout:  "icons"   square images, up to 4 per row
            "phones"  tall mobile screens, up to 4 per row (3 per row if there are more than 4)
            "wide"    one wide image per row (wide logos)
            "screens" two landscape images per row (websites)
   tools:   list of tools, shown as small tags
   images:  files in the images/ folder; "alt" is optional (description for screen readers) */

const TYPES = {
  app:  "App-Design",
  logo: "Logo-Design",
  wire: "Wireframes",
  web:  "Web-Design"
};

const projects = [
  {
    type: "app",
    title: "Mockups App",
    text: "Mockups für das App Konzept re: us",
    tools: ["Figma"],
    link: "#",
    layout: "phones",
    images: [
      { src: "images/mockup-1.svg", alt: "App-Mockup, Screen 1" },
      { src: "images/mockup-2.svg", alt: "App-Mockup, Screen 2" },
      { src: "images/mockup-3.svg", alt: "App-Mockup, Screen 3" },
      { src: "images/mockup-4.svg", alt: "App-Mockup, Screen 4" }
    ]
  },
  {
    type: "logo",
    title: "Logo design App",
    text: "Logo designs für das App Konzept re: us",
    tools: ["Figma"],
    link: "#",
    layout: "icons",
    images: [
      { src: "images/Icon 1 Lightmode.svg", alt: "App-Icon 1, abgerundetes Quadrat, Lightmode" },
      { src: "images/Icon 1 Darkmode.svg",  alt: "App-Icon 1, abgerundetes Quadrat, Darkmode" },
      { src: "images/Icon 2 Lightmode.svg", alt: "App-Icon 2, Kreis, Lightmode" },
      { src: "images/Icon 2 Darkmode.svg",  alt: "App-Icon 2, Kreis, Darkmode" }
    ]
  },
  {
    type: "logo",
    title: "Logo design Hakira Browser/Server",
    text: "Logo design für einen selbst gehosteten Browser",
    tools: ["Figma"],
    link: "#",
    layout: "wide",
    images: [
      { src: "images/Try1.svg" },
      { src: "images/Try2.svg" },
      { src: "images/Try3.svg" }
    ]
  },
  {
    type: "wire",
    title: "Wireframes App",
    text: "Wireframes für das App Konzept re: us",
    tools: ["Figma"],
    link: "#",
    layout: "phones",
    images: [
      { src: "images/Wireframes1.png" },
      { src: "images/Wireframes2.png" },
      { src: "images/Wireframes3.png" },
      { src: "images/Wireframes4.png" },
      { src: "images/Wireframes5.png" },
      { src: "images/Wireframes6.png" }
    ]
  }

  /* Web design: the images Web1-3.png are already in images/.
     Remove the comment marks, add a comma after the project above and set title and text.
  ,{
    type: "web",
    title: "Titel des Web-Projekts",
    text: "Kurzbeschreibung des Projekts",
    tools: ["Figma"],
    link: "#",
    layout: "screens",
    images: [
      { src: "images/Web1.png" },
      { src: "images/Web2.png" },
      { src: "images/Web3.png" }
    ]
  }
  */
];
