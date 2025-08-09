export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-16">
      {/* Hero Section */}
      <section className="relative h-[400px] bg-cover bg-center" style={{ backgroundImage: `url('public/images/image_5.jpg')` }}>
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-5xl font-bold">About Us</h1>
        </div>
      </section>

      {/* Feature / Mission Section */}
      <section className="grid md:grid-cols-2 gap-8 items-center">
        <img
          src="public/images/image_4.jpg"
          alt="Our Mission"
          className="rounded-lg shadow-lg"
        />
        <div>
          <h2 className="text-2xl font-semibold mb-3">Our Mission</h2>
          <p className="text-gray-600">
            At KetoDelight, our mission is to make healthy eating delicious, accessible, and sustainable for everyone. We believe that choosing a healthier lifestyle doesn’t mean sacrificing taste or joy. That’s why every recipe we share is thoughtfully crafted to balance:

Flavor – Rich, indulgent taste that satisfies your cravings.

Health – Low-carb, keto-friendly ingredients that support your goals.

Simplicity – Easy-to-follow instructions for beginners and pros alike.

Our journey started with a simple idea: to help people enjoy guilt-free desserts and meals while embracing a wholesome lifestyle. Whether you're just starting keto or have been on the path for a while, we’re here to inspire and support you every step of the way.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-8">Meet the Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div key={member.name} className="text-center">
              <img
                src={member.photo}
                alt={member.name}
                className="w-32 h-32 mx-auto rounded-full object-cover mb-4 shadow-md"
              />
              <h3 className="text-xl font-semibold">{member.name}</h3>
              <p className="text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// Example static data for team members
const teamMembers = [
  {
    name: "Alex Johnson",
    role: "Founder & Chef",
    photo: "public/images/image_1.webp",
  },
  {
    name: "Jamie Lee",
    role: "Nutrition Expert",
    photo: "public/images/image_2.jpg",
  },
  {
    name: "Taylor Kim",
    role: "Front‑end Developer",
    photo: "public/images/image_3.avif",
  },
];
