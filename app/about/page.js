import Link from "next/link";

const AboutUs = () => {
  const team = [
    {
      name: "Sarah Khan",
      role: "Founder & Recipe Curator",
      desc:
        "Sarah loves exploring cuisines around the world. She started RecipeFinder to make cooking simple, smart, and joyful for everyone.",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Ali Raza",
      role: "Lead Developer",
      desc:
        "Ali built the core of our RecipeFinder app using MERN stack. He ensures smooth backend logic and seamless user experience.",
      img: "https://randomuser.me/api/portraits/men/46.jpg",
    },
    {
      name: "Maria Ahmed",
      role: "Nutrition Expert",
      desc:
        "Maria focuses on nutrition insights. She ensures every recipe comes with healthy and balanced nutrition values.",
      img: "https://randomuser.me/api/portraits/women/68.jpg",
    },
  ];

  return (
    <div className="about-container" style={{ backgroundColor: "#fafafa", color: "#333" }}>
      {/* Hero Section */}
      <section className="hero">
        <h1 style={{ fontSize: "48px", fontWeight: "bold" }}>
          About RecipeFinder 🍲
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
          RecipeFinder began as a small project during a university hackathon.
          We noticed how difficult it was for people to decide what to cook with limited ingredients at home.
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
          How RecipeFinder Works
        </h2>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "30px" }}>
          {[
            {
              img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0",
              title: "1️⃣ Enter Ingredients",
              desc: "Tell us what ingredients you have.",
            },
            {
              img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
              title: "2️⃣ Explore Recipes",
              desc: "We show creative recipes instantly.",
            },
            {
              img: "https://images.unsplash.com/photo-1601050690597-96b52d39b6d2",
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
              <img
                src={member.img}
                alt={member.name}
                style={{ width: "120px", height: "120px", borderRadius: "50%" }}
              />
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
        <p>Join thousands of users who discover new recipes every day.</p>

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
