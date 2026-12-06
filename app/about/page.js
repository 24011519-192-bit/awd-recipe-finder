import Link from "next/link";

const AboutUs = () => {
  const team = [
    {
      name: "Muhammad Hassam",
      role: "Developer",
      desc:
        "Hassam worked on the CookNest frontend, from the recipe search to the pages and the overall design.",
    },
    {
      name: "Muhammad Talha",
      role: "Developer",
      desc:
        "Talha helped build and test CookNest, making sure every page works smoothly for users.",
    },
    {
      name: "Muhammad Daud",
      role: "Developer",
      desc:
        "Daud helped shape CookNest, working on features and making the app easy to use.",
    },
  ];

  return (
    <div className="about-container" style={{ backgroundColor: "#fafafa", color: "#333" }}>
      {/* Hero Section */}
      <section className="hero">
        <h1 style={{ fontSize: "48px", fontWeight: "bold" }}>
          About CookNest 🍲
        </h1>
        <p style={{ maxWidth: "700px", margin: "20px auto", fontSize: "20px" }}>
          Discover, Cook, and Enjoy. Our goal is to help you find the perfect recipe for every occasion —
          whether it’s a quick breakfast or a fancy dinner night.
        </p>
      </section>

      {/* Story Section */}
      <section style={{ padding: "60px 20px", textAlign: "center" }}>
        <h2 style={{ color: "#e67e22" }}>Our Story</h2>
        <p style={{ maxWidth: "800px", margin: "20px auto", fontSize: "18px", lineHeight: "1.8" }}>
          CookNest started as a university project for our Advanced Web Technologies course.
          We wanted to build something useful: an app that helps people quickly find
          what to cook, using recipes from around the world.
          <br /><br />
          Our vision is simple: <strong>make cooking stress-free and fun for everyone</strong>.
        </p>
      </section>

      {/* How It Works */}
      <section
        style={{
          backgroundColor: "#fff",
          padding: "60px 20px",
          textAlign: "center",
          borderTop: "1px solid #eee",
          borderBottom: "1px solid #eee",
        }}
      >
        <h2 style={{ color: "#e67e22", marginBottom: "30px" }}>
          How CookNest Works
        </h2>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "30px" }}>
          {[
            {
              img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0",
              title: "1️⃣ Search a Recipe",
              desc: "Type a dish or ingredient you like.",
            },
            {
              img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
              title: "2️⃣ Explore Recipes",
              desc: "We show tasty recipes instantly.",
            },
            {
              img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
              title: "3️⃣ Cook & Enjoy!",
              desc: "Follow easy step-by-step instructions.",
            },
          ].map((s, i) => (
            <div key={i} style={{ width: "280px", background: "#fff", borderRadius: "10px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>
              <img src={s.img} alt={s.title} style={{ width: "100%", height: "180px", objectFit: "cover" }} />
              <div style={{ padding: "15px" }}>
                <h3 style={{ color: "#e67e22" }}>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section style={{ padding: "60px 20px", backgroundColor: "#fff", textAlign: "center" }}>
        <h2 style={{ color: "#e67e22" }}>Meet Our Team</h2>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "30px" }}>
          {team.map((member, i) => (
            <div key={i} style={{ width: "260px", padding: "20px", borderRadius: "15px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>
              <div
                style={{
                  width: "120px",
                  height: "120px",
                  borderRadius: "50%",
                  backgroundColor: "#e67e22",
                  color: "white",
                  fontSize: "48px",
                  fontWeight: "bold",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto",
                }}
              >
                {member.name.split(" ")[1][0]}
              </div>
              <h3 style={{ color: "#e67e22" }}>{member.name}</h3>
              <p><strong>{member.role}</strong></p>
              <p>{member.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section
        style={{
          backgroundColor: "#e67e22",
          color: "white",
          textAlign: "center",
          padding: "60px 20px",
        }}
      >
        <h2>Ready to Start Your Cooking Journey?</h2>
        <p>Join CookNest and discover new recipes every day.</p>

        <Link
          href="/register"
          style={{
            display: "inline-block",
            marginTop: "20px",
            padding: "12px 24px",
            backgroundColor: "white",
            color: "#e67e22",
            borderRadius: "6px",
            fontWeight: "bold",
            textDecoration: "none",
          }}
        >
          Join Now
        </Link>
      </section>
    </div>
  );
};

export default AboutUs;