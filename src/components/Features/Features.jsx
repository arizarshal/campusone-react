import "./Features.css";

export default function Features() {
  const features = [
    {
      title: "Fully Furnished",
      desc:
        "Live in a fully furnished space and unlock the benefits such as community, comfort and cost-saving.",
      icon: "🪑",
    },
    {
      title: "High Speed WiFi",
      desc:
        "Live in a fully furnished space and unlock the benefits such as community, comfort and cost-saving.",
      icon: "📶",
    },
    {
      title: "Flexible Lease",
      desc:
        "Live in a fully furnished space and unlock the benefits such as community, comfort and cost-saving.",
      icon: "📄",
    },
    {
      title: "Regular Cleaning",
      desc:
        "Live in a fully furnished space and unlock the benefits such as community, comfort and cost-saving.",
      icon: "🧹",
    },
    {
      title: "Kitchen",
      desc:
        "Live in a fully furnished space and unlock the benefits such as community, comfort and cost-saving.",
      icon: "🍳",
    },
    {
      title: "Community",
      desc:
        "Live in a fully furnished space and unlock the benefits such as community, comfort and cost-saving.",
      icon: "🤝",
    },
  ];

  return (
    <section className="features">
      <h2 className="features-title">Live . Learn . Belong</h2>
      <div className="features-underline"></div>

      <div className="features-grid">
        {features.map((item) => (
          <div key={item.title} className="feature-card">
            <div className="feature-icon">{item.icon}</div>

            <div className="feature-content">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
