import { useEffect, useRef } from "react";
import "./Partners.css";

export default function Partners() {
  const partners = [
    { name: "Flock", logo: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Flock_logo.png" },
    { name: "YourSpace", logo: "https://yourspace.in/assets/images/logo.svg" },
    { name: "HelloWorld", logo: "https://helloworld.co.in/static/media/logo.7c6f6e9a.svg" },
    { name: "Isthara", logo: "https://isthara.com/wp-content/uploads/2021/11/logo.svg" },
    { name: "Colive", logo: "https://www.colive.in/assets/images/colive-logo.svg" },
    { name: "Zolo", logo: "https://www.zolostays.com/assets/images/logo.svg" },
  ];

  // duplicate list for infinite effect
  const allPartners = [...partners, ...partners];

  const scrollRef = useRef(null);

  useEffect(() => {
    const container = scrollRef.current;
    let scrollSpeed = 0.5; // slower = smoother

    const interval = setInterval(() => {
      if (!container) return;

      container.scrollLeft += scrollSpeed;

      // reset scroll to start for infinite loop
      if (container.scrollLeft >= container.scrollWidth / 2) {
        container.scrollLeft = 0;
      }
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="partners">
      <h2>
        <span className="circle" />
        Our Coliving Partners
      </h2>

      <div className="underline" />

      <div className="logos auto" ref={scrollRef}>
        {allPartners.map((item, index) => (
          <div className="logo-card" key={index}>
            <img src={item.logo} alt={item.name} />
          </div>
        ))}
      </div>
    </section>
  );
}
