import React from "react";
import SiteLayout from "@/components/SiteLayout.jsx";

// TODO: set this to the real studio inbox
const CONTACT_EMAIL = "projectneverphorm@gmail.com";

const HomePage = () => {
  return (
    <SiteLayout description="Project Neverphorm is an independent game studio building games across every genre.">
      <section className="np-hero">
        <img
          className="np-logo"
          src="/pictures/neverphorm-logo.png"
          alt="Project Neverphorm"
        />
        <p className="np-tagline">
          An independent game studio building the ideas that sat in a notebook for too long.
        </p>
        <div className="np-actions">
          <a className="np-btn" href="#games">See what's in the works</a>
          <a className="np-btn np-btn-ghost" href="#contact">Get in touch</a>
        </div>
      </section>

      <section id="games">
        <p className="np-label">Games</p>
        <article className="np-game">
          <span className="np-status">In development</span>
          <h2>First title in development</h2>
          <p>We're heads down on our first project. Details will show up here once it's ready to share.</p>
        </article>
      </section>

      <section id="about">
        <div className="np-split">
          <div>
            <p className="np-label">About</p>
            <h2>Founded in 2025.</h2>
          </div>
          <div>
            <p className="np-lede" style={{ marginTop: 0 }}>
              Project Neverphorm is an independent game studio founded by Cody. The ideas, concepts,
              and worlds have been piling up for over a decade, and it was finally time to stop just
              playing games and start building them.
            </p>
            <p className="np-lede">
              Software and engines used to be expensive and out of reach. Now, with tools like Unity,
              Unreal, Blender, and ZBrush open to anyone, there's no reason left to keep those ideas
              stuck in a notebook.
            </p>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="np-split">
          <div>
            <p className="np-label">Join</p>
            <h2>Want to build games with us?</h2>
            <p className="np-lede">
              We're growing slowly and on purpose. Artists, designers, programmers, and more are
              welcome to reach out.
            </p>
          </div>
          <div>
            <p className="np-label">Contact</p>
            <h2>Get in touch</h2>
            <p className="np-lede">Business inquiries, feedback, or just a question. Every message gets read.</p>
            <a className="np-btn" style={{ marginTop: 28 }} href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default HomePage;