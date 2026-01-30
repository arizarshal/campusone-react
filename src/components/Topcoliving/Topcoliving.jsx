import "./Topcoliving.css";
import gurugram from "../../assets/hero.png";
import bangalore from "../../assets/hero.png";
import noida from "../../assets/hero.png";
import delhi from "../../assets/hero.png";
import pune from "../../assets/hero.png";
import mumbai from "../../assets/hero.png";
import hyderabad from "../../assets/hero.png";

export default function TopColiving() {
  const cities = [
    { city: "Gurugram", image: gurugram, featured: true },
    { city: "Bangalore", image: bangalore },
    { city: "Noida", image: noida },
    { city: "Delhi", image: delhi },
    { city: "Pune", image: pune },
    { city: "Mumbai", image: mumbai },
    { city: "Hyderabad", image: hyderabad },
  ];

  return (
    <section className="topcoliving">
      <h2>Top Coaching Cities in India</h2>
      <div className="underline" />

      <div className="city-grid-living">
        {cities.map((item) => (
          <div
            key={item.city}
            className={`city-card-living ${item.featured ? "featured" : ""}`}
          >
            <img src={item.image} alt={item.city} />
            <div className="overlay">
              <span>📍 {item.city}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
