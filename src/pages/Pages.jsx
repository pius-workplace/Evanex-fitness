import { Link } from "react-router-dom";
import { Play, Quote } from "lucide-react";
import {
  CtaSection,
  PageHero,
  ResponsiveImage,
  Reveal,
  WhatsAppLink,
} from "../components/ui";
import {
  AboutSection,
  CommunitySection,
  ContactSection,
  FacilitiesSection,
  FAQSection,
  GallerySection,
  Hero,
  MembershipSection,
  OffersSection,
  ServicesSection,
  TimetableSection,
  TrainingSection,
} from "../sections/HomeSections";
import { testimonials, trainers, whatsappUrl } from "../data/site";

export function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <FacilitiesSection />
      <TrainingSection />
      <TimetableSection />
      <MembershipSection />
      <CommunitySection />
      <GallerySection />
      <FAQSection />
      <ContactSection />
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Welcome to Evanex"
        title="Training with "
        accent="purpose."
        text="A fitness centre built around movement, consistency and feeling better in mind, body and heart."
      />
      <AboutSection withHeading={false} />
      <TrainingSection />
      <CommunitySection />
      <CtaSection
        title="Come see the space for yourself."
        text="Plan a visit or ask the team which session might suit you."
      />
    </>
  );
}

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Find your flow"
        title="Train your "
        accent="way."
        text="From high-energy group classes to individual sessions, find a route that fits your goals."
      />
      <ServicesSection withHeading={false} />
      <TrainingSection />
      <CtaSection
        title="Not sure where to begin?"
        text="Tell the team what you enjoy and ask about the sessions currently running."
        buttonLabel="Ask about classes"
        message="Hello Evanex, which classes would you recommend for me?"
      />
    </>
  );
}

export function FacilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Step inside"
        title="Space to "
        accent="get strong."
        text="A clear look at the training areas you will find at Evanex Fitness Centre."
      />
      <FacilitiesSection withHeading={false} />
      <CommunitySection />
      <CtaSection
        title="Ready to train in the space?"
        text="Ask about membership and plan your first visit."
      />
    </>
  );
}

export function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="The people behind your progress"
        title="Guided by "
        accent="real people."
        text="The Evanex team is here to support you. Verified team members and biographies will appear here as profiles are confirmed."
      />

      <section className="section team-section">
        <div className="page-wrap">
          <Reveal className="editorial-intro">
            <p>
              Good coaching starts with knowing the people in your corner. The
              portraits below show how the team section will look. Names, roles and
              biographies will be added once Evanex verifies them.
            </p>
          </Reveal>
          <Reveal className="trainer-notice trainer-notice--compact">
            <span className="eyebrow">Team profiles</span>
            <h2>Verified team members and biographies will appear here.</h2>
            <p>
              These portraits are a layout preview. No names, roles or biographies
              are published until they are confirmed by Evanex.
            </p>
          </Reveal>
          <div className="team-grid">
            {trainers.map((trainer, i) => (
              <Reveal
                as="article"
                className="trainer-card"
                key={trainer.id}
                delay={Math.min(i * 0.07, 0.28)}
              >
                <div className="trainer-portrait">
                  <ResponsiveImage
                    src={trainer.image}
                    alt={`${trainer.name} portrait`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1050px) 50vw, 25vw"
                  />
                </div>
                <div className="trainer-body">
                  <h2>{trainer.name}</h2>
                  <p className="trainer-role">{trainer.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section team-help-section">
        <div className="page-wrap">
          <Reveal>
            <span className="eyebrow">How the team can help</span>
            <h2>Ask about your next step.</h2>
          </Reveal>
          <div className="help-grid">
            {[
              "Which class suits your goals",
              "Individual training options",
              "Current membership details",
            ].map((item) => (
              <Reveal className="help-item" key={item}>
                <p>{item}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Meet the team at Evanex."
        text="Send a message and we will help you find the right session and trainer support."
        buttonLabel="Talk to the team"
      />
    </>
  );
}

export function MembershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Make it official"
        title="Your next chapter "
        accent="starts here."
        text="Compare exact KSh rates for individual, couples, short-term and corporate packages, then confirm details with the team."
      />
      <MembershipSection withHeading={false} compactPreview={false} />
      <OffersSection withHeading={false} />
      <FAQSection withHeading={false} />
      <CtaSection
        title="Ready to join Evanex?"
        text="Confirm package availability, terms and your first visit with the team."
        buttonLabel="Enquire about membership"
        message="Hello Evanex, I would like to enquire about joining the gym."
      />
    </>
  );
}

export function OffersPage() {
  return (
    <>
      <PageHero
        eyebrow="Current promotions"
        title="Good things are "
        accent="worth asking about."
        text="Offers change, so we share confirmed details directly. Ask the team what is available now."
      />
      <OffersSection withHeading={false} />
      <CtaSection
        title="Ask about current offers."
        text="The team will confirm availability and terms before you sign up."
        buttonLabel="Ask about offers"
        message="Hello Evanex, I would like to ask about current offers."
      />
    </>
  );
}

export function TimetablePage() {
  return (
    <>
      <PageHero
        eyebrow="Plan your week"
        title="Make time to "
        accent="move."
        text="See confirmed opening hours and the weekly session structure, then confirm exact times with the team."
      />
      <TimetableSection withHeading={false} />
      <FAQSection withHeading={false} />
      <CtaSection
        title="Get this week's timetable."
        text="Class times can change. Message us for the latest schedule."
        buttonLabel="Request the timetable"
        message="Hello Evanex, please send me the current weekly class timetable."
      />
    </>
  );
}

export function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="A look inside"
        title="The Evanex "
        accent="experience."
        text="Photos and approved videos from the space, sessions and community."
      />
      <GallerySection withHeading={false} />
      <CtaSection
        title="Be part of the next moment."
        text="Come train with us and see the Evanex community in person."
        buttonLabel="Plan a visit"
      />
    </>
  );
}

export function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Real experiences"
        title="Stories from the "
        accent="community."
        text="Verified member experiences will be published here once approved. This preview shows the planned layout."
      />

      {testimonials.length > 0 ? (
        <section className="section testimonials-section">
          <div className="page-wrap">
            {testimonials[0] && (
              <Reveal as="figure" className="featured-testimonial">
                <Quote size={38} aria-hidden="true" />
                <blockquote>{testimonials[0].quote}</blockquote>
                <figcaption>
                  <b>{testimonials[0].name}</b>
                  {testimonials[0].detail && <span>{testimonials[0].detail}</span>}
                  {testimonials[0].videoUrl && (
                    <a className="under-link" href={testimonials[0].videoUrl} target="_blank" rel="noreferrer">
                      <Play size={15} aria-hidden="true" /> Watch testimonial
                    </a>
                  )}
                </figcaption>
              </Reveal>
            )}
            <div className="testimonial-grid">
              {testimonials.slice(1).map((item, i) => (
                <Reveal as="figure" className="testimonial-card" key={item.id} delay={i * 0.08}>
                  {item.photo && (
                    <ResponsiveImage
                      src={item.photo}
                      alt={`Photo of ${item.name}`}
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="testimonial-photo"
                    />
                  )}
                  <Quote size={26} aria-hidden="true" />
                  <blockquote>{item.quote}</blockquote>
                  <figcaption>
                    <b>{item.name}</b>
                    {item.detail && <span>{item.detail}</span>}
                    {item.videoUrl && (
                      <a className="under-link" href={item.videoUrl} target="_blank" rel="noreferrer">
                        <Play size={15} aria-hidden="true" /> Watch testimonial
                      </a>
                    )}
                  </figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="section testimonials-section">
          <div className="page-wrap">
            <Reveal className="testimonial-notice">
              <span className="eyebrow">Verified member stories</span>
              <h2>Testimonials will appear here.</h2>
              <p>
                Verified member testimonials, names and details will appear here
                once approved. The cards below show the planned layout.
              </p>
            </Reveal>
            <div className="testimonial-grid">
              {[1, 2, 3].map((item) => (
                <Reveal
                  as="figure"
                  className="testimonial-card testimonial-preview-card"
                  key={item}
                  delay={item * 0.06}
                >
                  <Quote size={26} aria-hidden="true" />
                  <blockquote>Verified member testimonial will appear here.</blockquote>
                  <figcaption>
                    <b>Member name</b>
                    <span>Verified member · Evanex Fitness Centre</span>
                  </figcaption>
                </Reveal>
              ))}
            </div>
            <div className="empty-actions testimonial-preview-actions">
              <WhatsAppLink
                className="btn btn-red"
                label="Share your Evanex experience on WhatsApp"
                message="Hello Evanex, I would like to share my experience with the community."
              >
                Share your experience
              </WhatsAppLink>
              <Link className="text-link" to="/gallery">See the gallery</Link>
            </div>
          </div>
        </section>
      )}

      <CtaSection
        title="Experience the Evanex community."
        text="Visit, train and decide for yourself what the community feels like."
        buttonLabel="Plan your visit"
      />
    </>
  );
}

export function FAQPage() {
  return (
    <>
      <PageHero
        eyebrow="Good to know"
        title="Got "
        accent="questions?"
        text="Quick answers about visiting and training at Evanex Fitness Centre."
      />
      <FAQSection withHeading={false} />
      <ContactSection withHeading={false} />
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Take the first step"
        title="Let's get "
        accent="moving."
        text="Talk to the Evanex team and plan your visit."
      />
      <ContactSection withHeading={false} />
      <section className="section contact-help-section">
        <div className="page-wrap">
          <Reveal>
            <span className="eyebrow">Before you visit</span>
            <h2>A quick message saves a trip.</h2>
            <p>
              Confirm opening hours, class times and membership details with the team
              before heading over.
            </p>
            <a
              className="under-link"
              href={whatsappUrl("Hello Evanex, I am planning a visit and have a question.")}
              target="_blank"
              rel="noreferrer"
            >
              Message the team
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <PageHero
        eyebrow="Page not found"
        title="This route took a "
        accent="wrong turn."
        text="The page you were looking for is not here. Head back to the homepage and keep exploring."
      />
      <section className="section">
        <div className="page-wrap">
          <Link className="btn btn-red" to="/">Back to home</Link>
        </div>
      </section>
    </>
  );
}
