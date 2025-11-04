import BrandsCarousel from "./BrandsCarousel";
import ProjectGallery from "./ProjectGallery";
import Hero from "./Hero";
import AboutPreview from "./AboutPreview";

function Home() {
  return (
    <div className="home">
      <Hero />
      <BrandsCarousel />
      <ProjectGallery />
      <AboutPreview/>

      <section className="leadership-section">
        <h2>Our Leaderships</h2>
        <div className="leaders">
          <div className="leader-card">
            <img src="/images/Founders/PramodMishra.png" alt="Director" />
            <h3>Pramod Kumar</h3>
            <p className="title">Director</p>
            <p>"At Apco Lighting, we innovate with passion and deliver lighting that transforms environments."</p>
          </div>
          
          <div className="leader-card">
            <img src="/images/Founders/AshwinMishra.png" alt="CEO" />
            <h3>Ashwin Mishra</h3>
            <p className="title">CEO</p>
            <p>"We lead with vision—merging design and technology to brighten every space we touch."</p>
          </div>

          <div className="leader-card">
            <img src="/images/Founders/SatyamMishra.png" alt="BDO" />
            <h3>Satyam Mishra</h3>
            <p className="title">Business Development Officer</p>
            <p>"We believe in building relationships as strong as our lighting. Illuminating futures, not just spaces."</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
