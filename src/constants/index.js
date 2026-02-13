import {
  aftereffect,
  premierpro,
  photoshop,
  video1,
  video2,
  video3,
  profile,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "After Effects",
    icon: aftereffect,
  },
  {
    title: "Premier Pro",
    icon: premierpro,
  },
  {
    title: "Photoshop",
    icon: photoshop,
  }
];

const technologies = [];

const experiences = [
  {
    title: "After Effects Developer",
    company_name: "After Effects",
    icon: aftereffect,
    iconBg: "#383E56",
    date: "March 2020 - April 2021",
    points: [
      "Designing and producing high-impact motion graphics and visual effects using Adobe After Effects to elevate digital and corporate content.",
      "Collaborating with cross-functional teams including creative directors, video editors, and marketing stakeholders to translate concepts into dynamic visual experiences.",
      "Developing animated titles, explainer videos, kinetic typography, and branded motion assets aligned with corporate identity guidelines.",
      "Integrating visual effects, compositing, tracking, and advanced transitions to enhance storytelling and viewer engagement.",
    ],
  },
  {
    title: "Premier Pro Editor",
    company_name: "Premier Pro",
    icon: premierpro,
    iconBg: "#E6DEDD",
    date: "Jan 2021 - Feb 2022",
    points: [
      "Editing and assembling raw footage using Adobe Premiere Pro to create high-quality video content for digital and corporate platforms.",
      "Collaborating with cross-functional stakeholders including marketing teams, content strategists, and creative directors to deliver compelling visual narratives.",
      "Implementing motion graphics, transitions, sound design, and color correction to ensure a polished, professional final product",
      "Optimizing video formats for multiple distribution channels including social media, web, and internal communications.",
    ],
  },
  {
    title: "Photoshop Designer",
    company_name: "Photoshop",
    icon: photoshop,
    iconBg: "#383E56",
    date: "Jan 2022 - Jan 2023",
    points: [
      "Creating high-impact visual assets using Adobe Photoshop and other related creative tools to support digital and print initiatives.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Drift consistently delivers high-quality creative work with strong attention to detail. His ability to translate concepts into visually compelling outputs is impressive. He meets deadlines without compromising on quality.",
    name: "Karan",
    image: profile,
  },
  {
    testimonial:
      "Working with Drift was seamless and efficient. He understands requirements quickly and executes with precision. His professionalism and commitment to excellence truly stand out.",
    name: "Ariv",
    image: profile,
  },
  {
    testimonial:
      "Drift brings creativity and technical expertise together effortlessly. His work ethic, communication skills, and ability to incorporate feedback make him a valuable asset to any project.",
    name: "Aryan",
    image: profile,
  },
];

const projects = [
  {
    name: "Project 1",
    description: "Detailed description of project 1 involving video editing and motion graphics.",
    tags: [
      {
        name: "AfterEffects",
        color: "blue-text-gradient",
      },
      {
        name: "VideoEditing",
        color: "green-text-gradient",
      },
    ],
    video: video1,
    source_code_link: "https://github.com/",
  },
  {
    name: "Project 2",
    description: "A secondary project showcasing advanced Premiere Pro assembly and color grading.",
    tags: [
      {
        name: "PremierePro",
        color: "blue-text-gradient",
      },
      {
        name: "PostProduction",
        color: "pink-text-gradient",
      },
    ],
    video: video2,
    source_code_link: "https://github.com/",
  },
  {
    name: "Project 3",
    description: "Project 3 focused on creative visual narratives and motion asset deployment.",
    tags: [
      {
        name: "MotionGraphics",
        color: "green-text-gradient",
      },
      {
        name: "Storyboarding",
        color: "pink-text-gradient",
      },
    ],
    video: video3,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };
