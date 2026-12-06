"use client"; // required if you plan to add interactivity

// import React from "react"; // optional in Next.js 13+

export default function ServicesPage() {
  const features = [
    {
      title: "Smart Recipe Search",
      desc: "Find recipes instantly by ingredients you already have at home. Save time and reduce food waste!",
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Personalized Recommendations",
      desc: "Get AI-powered recipe suggestions tailored to your dietary preferences and cooking style.",
      img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Nutrition Insights",
      desc: "Understand the calories and nutrients in every recipe you make — perfect for healthy eating goals.",
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const team = [
    { name: "Muhammad Hassam", role: "Developer" },
    { name: "Muhammad Talha", role: "Developer" },
    { name: "Muhammad Daud", role: "Developer" },
  ];

  const recipes = [
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
  ];

  return (
    <div className="services-container" style={{ padding: "50px 20px", backgroundColor: "#f8f9fa" }}>
      <h1 style={{ textAlign: "center", marginBottom: "40px", color: "#333" }}>
        Our <span style={{ color: "#e67e22" }}>Services</span>
      </h1>

      {/* Features Section */}
      <div className="features" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px" }}>
        {features.map((f, i) => (
          <div
            key={i}
            style={{
              width: "300px",
              background: "#fff",
              borderRadius: "10px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              overflow: "hidden",
              textAlign: "center",
            }}
          >
            <img src={f.img} alt={f.title} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
            <div style={{ padding: "20px" }}>
              <h3 style={{ color: "#e67e22" }}>{f.title}</h3>
              <p style={{ color: "#555" }}>{f.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Team Section */}
      <h2 style={{ textAlign: "center", margin: "60px 0 20px", color: "#333" }}>Meet Our Team</h2>
      <div className="team" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "30px" }}>
        {team.map((member, i) => (
          <div
            key={i}
            style={{
              width: "220px",
              background: "#fff",
              borderRadius: "15px",
              padding: "20px",
              textAlign: "center",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <div
              style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                backgroundColor: "#e67e22",
                color: "white",
                fontSize: "40px",
                fontWeight: "bold",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 10px",
              }}
            >
              {member.name.split(" ")[1][0]}
            </div>
            <h4 style={{ color: "#e67e22" }}>{member.name}</h4>
            <p style={{ color: "#555" }}>{member.role}</p>
          </div>
        ))}
      </div>

      {/* Recipe Showcase */}
      <h2 style={{ textAlign: "center", margin: "60px 0 20px", color: "#333" }}>Popular Recipes</h2>
      <div className="recipes" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px" }}>
        {recipes.map((url, i) => (
          <img
            key={i}
            src={`${url}?auto=format&fit=crop&w=800&q=80`}
            alt="recipe"
            style={{
              width: "300px",
              height: "200px",
              borderRadius: "10px",
              objectFit: "cover",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            }}
          />
        ))}
      </div>
    </div>
  );
}