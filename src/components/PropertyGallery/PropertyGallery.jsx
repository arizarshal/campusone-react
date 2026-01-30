
import "./PropertyGallery.css";
import img1 from "../../assets/hero.png";
import img2 from "../../assets/hero.png";
import img3 from "../../assets/hero.png";
import img4 from "../../assets/hero.png";

export default function PropertyGallery() {
  return (
    <section className="property">
      {/* HEADER */}
      <div className="property-header">
        <div>
          <h2>Your Space Ansal Sector 55</h2>
          <p>Sector 55, Gurugram</p>
        </div>

        <div className="price">
          ₹11,000<span>/month</span>
        </div>
      </div>

      {/* GALLERY */}
      <div className="gallery">
        <div className="gallery-big">
          <img src={img1} alt="Room" />
        </div>

        <div className="gallery-mid">
          <img src={img2} alt="Living area" />
        </div>

        <div className="gallery-small">
          <img src={img3} alt="Bedroom" />
          <img src={img4} alt="Bedroom" />
        </div>
      </div>
    </section>
  );
}
