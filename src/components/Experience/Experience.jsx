import "./Experience.css";
import img1 from "../../assets/hero.png";
import img2 from "../../assets/hero.png";
import img3 from "../../assets/hero.png";

export default function Experience() {
  return (
    <section className="experience">
      <div className="experience-wrapper">
        {/* LEFT COLUMN */}
        <div className="exp-left">
          <div className="exp-card">
            <img src={img1} alt="Healthy food" />
            <div className="expo-info exp-info-1">
              <h4>Healthy and Tasty food</h4>
              <p>
                Our kitchens is well equipped <br /> for your midnight snack
                cravings.
              </p>
            </div>
          </div>

          <div className="exp-card">
            <img src={img2} alt="Entertainment zone" />
            <div className="expo-info exp-info-2">
              <h4>Entertainment Zone</h4>
              <p>
                Dedicated Entertainment Zones <br />
                for the player in you.
              </p>
            </div>
          </div>
        </div>
        <div></div>
        {/* RIGHT COLUMN */}
        <div className="exp-right">
          <div className="exp-card">
            <img src={img3} alt="Community events" />
            <div className="expo-info exp-info-3">
              <h4>Community Events</h4>
              <p>
                We party every weekend
                <br /> at our flagship Community Spaces.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
