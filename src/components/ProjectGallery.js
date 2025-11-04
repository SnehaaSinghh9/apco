import React from "react";
import "./ProjectGallery.css";

// Array of image paths
const images = [
  "/images/projects/proj1.jpg",
  "/images/projects/proj2.jpg",
  "/images/projects/proj3.jpg",
  "/images/projects/proj4.jpg",
  "/images/projects/proj5.jpg",
  "/images/projects/proj6.jpg",
  // "/images/projects/proj7.jpg",
  "/images/projects/proj8.jpg",
  "/images/projects/proj9.jpg",
  "/images/projects/proj10.jpg",
  "/images/projects/proj11.jpg",
  "/images/projects/proj12.jpg",
  "/images/projects/proj13.jpg",
  "/images/projects/proj14.jpg",
  "/images/projects/proj15.jpg",
  "/images/projects/proj16.jpg",
  "/images/projects/proj17.jpg",
  "/images/projects/proj18.jpg",
  "/images/projects/proj19.jpg",
  "/images/projects/proj20.jpg",
  "/images/projects/proj21.jpg",
  "/images/projects/proj22.jpg",
  "/images/projects/proj23.jpg",
  "/images/projects/proj24.jpg",
  "/images/projects/proj25.jpg",
  "/images/projects/proj26.jpg",
  "/images/projects/proj27.jpg",
  "/images/projects/proj28.jpg",
  "/images/projects/proj29.jpg",
  "/images/projects/proj30.jpg",
  "/images/projects/proj31.jpg",
  "/images/projects/proj32.jpg",
  "/images/projects/proj33.jpg",
  "/images/projects/proj34.jpg",
  "/images/projects/proj35.jpg",
  "/images/projects/proj36.jpg",
  "/images/projects/proj37.jpg"
  // Add more image paths
];

const ProjectGallery = () => {
  return (
    <div className="project-gallery-container">
      <h2 className="gallery-title">Our Work</h2>
      <div className="gallery-grid">
        {images.map((src, idx) => (
          <div key={idx} className="gallery-item">
            <img src={src} alt={`project-${idx + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectGallery;
