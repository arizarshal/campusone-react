import "./Hero.css";
import heroImage from "../../assets/hero.png";
import icon from "../../assets/icon.png";

export default function Hero() {
  const city = ["Gurugram", "Bangalore", "Mumbai", "Pune", "Delhi", "Noida"];

  return (
    <section className="hero">
      <div className="container">
        <div className="row">
          <div className="col-6">
            <div className="hero-left text-start">
              <h1>
                Find The Best <br />
                <span>
                  Hostel Living For <br />
                  Coaching Classes
                </span>{" "}
                In India
              </h1>

              <div className="city-grid">
                {city.map((city) => (
                  <div key={city} className="city-card">
                    <div className="icon">
                      <img src={icon} className="img-fluid" />
                    </div>
                    <p>{city}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-6">
            <div className="hero-right h-100">
              <img src={heroImage} className="img-fluid" alt="Coliving" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
