/*
export default function ContactPage() {

    return (
    <>
        <h1>Contact Page</h1>
    </>
    );
}
*/

import "./Contact.css";

const teamMembers = [
  {
    name: "Dominic Allen",
    role: "Backend & API Developer",
    email: "allen262@csusm.edu",
  },
  {
    name: "Thomas Haugstud",
    role: "Database Developer",
    email: "haugs001@csusm.edu",
  },
  {
    name: "Alex Zamora Posadas",
    role: "Recipe & Interaction Developer",
    email: "zamor142@csusm.edu",
  },
  {
    name: "Carlie Gonzales",
    role: "Frontend & UI Designer",
    email: "gonza1785@csusm.edu",
  },
  {
    name: "Jose Bianchi",
    role: "Hardware & Embedded Systems Developer",
    email: "jpallares@csusm.edu",
  },
];

export default function ContactPage() {
  return (
    <section className="contact-page">
      <header className="contact-header">
        <h1>Contact Our Team</h1>
        <p>
          Meet the developers behind Smart Baking Assistant.
          Have a question? Feel free to reach out!
        </p>
      </header>

      <div className="contact-list">
        {teamMembers.map((member) => (
          <article className="contact-member" key={member.email}>
            <div className="contact-avatar">
              {member.name
                .split(" ")
                .map((word) => word[0])
                .slice(0, 2)
                .join("")}
            </div>

            <div className="contact-details">
              <h2>{member.name}</h2>
              <p className="contact-role">{member.role}</p>
              <p className="contact-email">{member.email}</p>
            </div>

            <a
              className="contact-button"
              href={`mailto:${member.email}`}
              aria-label={`Email ${member.name}`}
            >
              Email
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
