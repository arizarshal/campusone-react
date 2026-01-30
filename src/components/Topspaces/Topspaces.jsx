import "./Topspaces.css";

export default function TopSpaces() {
  const topSpaces = [
    {
      title: "Cozy Studio",
      location: "Gurugram",
      price: "$800/month",
      image: "file.svg",
      rating: 4.5,
    },
    {
      title: "Modern Apartment",
      location: "Bangalore",
      price: "$1200/month",
      image: "file.svg",
      rating: 4.7,
    },
    {
      title: "Luxury Suite",
      location: "Mumbai",
      price: "$2000/month",
      image: "file.svg",
      rating: 4.9,
    },
    {
      title: "Chic Loft",
      location: "Hyderabad",
      price: "$1500/month",
      image: "file.svg",
      rating: 4.6,
    },
    {
      title: "Spacious Flat",
      location: "Pune",
      price: "$1100/month",
      image: "file.svg",
      rating: 4.4,
    },
  ];

  return (
    <section className="topspaces">
      <h2>Top Coliving Spaces</h2>
      <div className="topspaces-grid">
        {topSpaces.map((space) => (
          <div key={space.title} className="topspace-card">
            <img src={space.image} alt={space.title} />
            <h3>{space.title}</h3>
            <p>{space.location}</p>
            <p>{space.price}</p>
            <p>Rating: {space.rating} ⭐</p>
          </div>
        ))}
      </div>
    </section>
  );
}
