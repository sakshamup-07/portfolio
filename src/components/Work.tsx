import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  const projects = [
    {
      name: "IntelliSync",
      category: "AI-Powered RAG Document Intelligence",
      details:
        "React, Vite, Zustand, Axios, Tailwind CSS, Framer Motion, Three.js, Node.js, Express.js, MongoDB Atlas, Multer, Pinecone, Google Gemini API, Hugging Face Transformers, all-MiniLM-L6-v2. PDF uploads, semantic embeddings, vector storage, RAG, and context-aware Q&A.",
      image: "/images/intellisync.png",
      link: "https://github.com/sakshamup-07/Intellisync",
    },
    {
      name: "VisionMatch AI",
      category: "Visual Eyewear Similarity Search",
      details:
        "Python, Streamlit, OpenAI CLIP, ViT-B/32, Pinecone, cosine similarity. Image similarity search, 512-dimensional embeddings, vector indexing, and metadata filtering.",
      image: "/images/visionmatchai.png",
      link: "https://github.com/sakshamup-07/Eyewear-visual-similarity",
    },
    {
      name: "Distributed Key-Value Store Using Raft",
      category: "Distributed Systems · In Progress",
      details:
        "C++, Java, Spring Boot, gRPC, Protocol Buffers, RocksDB, Docker. Exploring consensus, replication, and fault tolerance.",
      image: "/images/raftkv.png",
      link: undefined,
    },
  ];

  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.details}</p>
              </div>
              <WorkImage
                image={project.image}
                alt={`${project.name} project preview`}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
