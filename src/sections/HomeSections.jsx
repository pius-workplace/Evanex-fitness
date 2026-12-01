import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Activity,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Dumbbell,
  Flame,
  HeartPulse,
  MapPin,
  Phone,
  Play,
  Target,
  Users,
  X,
} from "lucide-react";
import {
  FaWhatsapp,
  ResponsiveImage,
  Reveal,
  SectionHeading,
  WhatsAppLink,
} from "../components/ui";
import variantSrcSet from "../data/imageVariants.json";
import {
  faqs,
  galleryCategories,
  galleryPhotos,
  galleryVideos,
  heroSlides,
  services,
  site,
  telUrl,
  whatsappUrl,
} from "../data/site";

const SLIDE_DURATION = 6500;

export function Hero() {
  const [index, setIndex] = useState(0);
  const [interacting, setInteracting] = useState(false);
  const [hidden, setHidden] = useState(false);
  const reduce = useReducedMotion();
  const paused = interacting || hidden || reduce;
  const slide = heroSlides[index];

  useEffect(() => {
    if (paused || heroSlides.length < 2) return undefined;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % heroSlides.length),
      SLIDE_DURATION,
    );
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const next = heroSlides[(index + 1) % heroSlides.length];
    const image = new Image();
    image.src = next.image;
  }, [index]);

  return (
    <section
      id="home"
      className="hero"
      aria-label="Welcome to Evanex Fitness Centre"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setInteracting(false);
      }}
    >
      <div className="hero-slides" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.picture
            key={slide.id}
            className="hero-slide is-active"
            style={{
              "--hero-position": slide.position,
              "--hero-position-mobile": slide.mobilePosition,
            }}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 1.1, ease: "easeInOut" }}
          >
            <source
              media="(max-width: 640px)"
              srcSet={variantSrcSet[slide.mobileImage] || slide.mobileImage}
            />
            <ResponsiveImage
              src={slide.image}
              alt=""
              sizes="100vw"
              priority={index === 0}
              className="hero-slide-image"
            />
          </motion.picture>
        </AnimatePresence>
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="hero-content page-wrap">
        <motion.div
          className="hero-copy"
          initial={reduce ? false : "hidden"}
          animate="show"
          variants={{
            show: { transition: { staggerChildren: reduce ? 0 : 0.12 } },
          }}
        >
          <motion.span className="hero-brand" variants={fadeUp(reduce)}>
            Evanex Fitness Centre
          </motion.span>
          <div className="hero-headline">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slide.id}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: reduce ? 0 : 0.5 }}
              >
                <h1>{slide.headline}</h1>
                <p>{slide.subline}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <motion.div className="hero-actions" variants={fadeUp(reduce)}>
            <WhatsAppLink
              className="btn btn-red"
              label="Chat with Evanex on WhatsApp"
            >
              Start your journey
            </WhatsAppLink>
            <Link className="text-link" to="/membership">
              Explore membership
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function fadeUp(reduce) {
  return {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };
}

export function AboutSection({ withHeading = true }) {
  return (
    <section id="about" className="section about-section">
      <div className="page-wrap about-grid">
        <Reveal className="about-visual">
          <div className="about-main-frame">
            <ResponsiveImage
              src="/images/gym-interior.webp"
              alt="Inside Evanex Fitness Centre"
              sizes="(max-width: 800px) 100vw, 45vw"
              className="about-main"
              objectPosition="center 50%"
            />
          </div>
          <div className="about-inset">
            <ResponsiveImage
              src="/images/community.webp"
              alt="Evanex members together after a workout"
              sizes="(max-width: 800px) 45vw, 20vw"
            />
          </div>
        </Reveal>
        <div className="about-copy">
          {withHeading && (
            <SectionHeading
              eyebrow="Welcome to Evanex"
              title="More than a "
              accent="workout."
              text="A place to move, grow and feel your best."
            />
          )}
          <Reveal>
            <p className="body-copy">
              At Evanex Fitness Centre, fitness is about more than the weights
              you lift or the miles you cover. It is about building healthy
              habits, finding your rhythm and making time for your wellbeing.
            </p>
            <p className="body-copy">
              Whether you enjoy the energy of a group class or prefer a more
              individual approach, there is room for you to take your next step.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="values-row">
            <div>
              <HeartPulse size={24} aria-hidden="true" />
              <b>Mind</b>
              <span>Find your focus</span>
            </div>
            <div>
              <Dumbbell size={24} aria-hidden="true" />
              <b>Body</b>
              <span>Build your strength</span>
            </div>
            <div>
              <Flame size={24} aria-hidden="true" />
              <b>Heart</b>
              <span>Bring your energy</span>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <Link className="under-link" to="/services">
              Discover what we do
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection({ withHeading = true }) {
  return (
    <section id="services" className="section services-section">
      <div className="page-wrap">
        {withHeading && (
          <div className="section-head-row">
            <SectionHeading
              eyebrow="Find your flow"
              title="Train your "
              accent="way."
              text="Different goals. Different energy. One place to keep moving forward."
            />
          </div>
        )}
        <div className="service-grid">
          {services.map((service, i) => (
            <Reveal
              key={service.id}
              as="article"
              className="service-card"
              delay={Math.min(i * 0.07, 0.28)}
            >
              <ResponsiveImage
                src={service.image}
                alt={service.imageAlt || `Evanex session: ${service.title}`}
                sizes="(max-width: 640px) 100vw, (max-width: 1050px) 50vw, 33vw"
                className="service-image"
              />
              <div className="service-overlay" aria-hidden="true" />
              <div className="service-content">
                <span className="service-tag">{service.tag}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <a
                  className="service-action"
                  href={whatsappUrl(
                    `Hello Evanex, I would like to enquire about ${service.title}.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Enquire about ${service.title} on WhatsApp`}
                >
                  <FaWhatsapp aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const facilityItems = [
  {
    icon: Dumbbell,
    title: "Strength equipment",
    desc: "A range of free weights and resistance equipment for strength-focused sessions.",
  },
  {
    icon: Activity,
    title: "Cardio zone",
    desc: "Cardio equipment to support your endurance and conditioning goals.",
  },
  {
    icon: Users,
    title: "Group workout space",
    desc: "Room to move together, follow the session and enjoy the group energy.",
  },
  {
    icon: Target,
    title: "Functional training",
    desc: "Open floor space and training tools for varied, full-body workouts.",
  },
];

export function FacilitiesSection({ withHeading = true }) {
  return (
    <section id="facilities" className="section facilities-section">
      <div className="page-wrap">
        {withHeading && (
          <div className="section-head-row">
            <SectionHeading
              eyebrow="Step inside"
              title="Space to "
              accent="get strong."
              text="Get familiar with the training environment at Evanex."
            />
            <Link className="under-link" to="/gallery">
              View the gallery
            </Link>
          </div>
        )}
        <Reveal className="facility-feature">
          <ResponsiveImage
            src="/images/hero-gym.webp"
            alt="Strength and cardio equipment on the Evanex gym floor"
            sizes="100vw"
            className="facility-image"
          />
          <div className="facility-caption">
            <span>Your space to show up</span>
            <h3>Ready when you are.</h3>
          </div>
        </Reveal>
        <div className="facility-list">
          {facilityItems.map(({ icon: Icon, title, desc }, i) => (
            <Reveal className="facility-item" key={title} delay={i * 0.06}>
              <span className="facility-icon">
                <Icon size={25} aria-hidden="true" />
              </span>
              <h4>{title}</h4>
              <p>{desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrainingSection() {
  return (
    <section className="training-section">
      <div className="training-image">
        <ResponsiveImage
          src="/images/personal-training.webp"
          alt="A member working out at Evanex"
          sizes="(max-width: 800px) 100vw, 50vw"
          objectPosition="center 30%"
        />
      </div>
      <div className="training-content">
        <Reveal>
          <span className="eyebrow">Personal &amp; group training</span>
          <h2>
            Your goals.
            <br />
            <em>Your pace.</em>
            <br />
            Your plan.
          </h2>
          <p>
            Start where you are. Build consistency. Get support as you work
            towards the goals that matter to you.
          </p>
          <div className="training-points">
            <span>
              <Check size={17} aria-hidden="true" /> Individualised workouts
            </span>
            <span>
              <Check size={17} aria-hidden="true" /> Group fitness sessions
            </span>
            <span>
              <Check size={17} aria-hidden="true" /> A welcoming training
              community
            </span>
          </div>
          <WhatsAppLink
            className="btn btn-red"
            label="Ask about training on WhatsApp"
          >
            Ask about training
          </WhatsAppLink>
        </Reveal>
      </div>
    </section>
  );
}

const classItems = [
  { title: "Aerobics & Step", sub: "Cardio · Group fitness" },
  { title: "Zumba, KataBox & Tae Bo", sub: "Music · Movement · Energy" },
  { title: "Body Toning & Tabata", sub: "Strength · Conditioning" },
  { title: "Yoga & Circuits", sub: "Mobility · Full body" },
];

export function TimetableSection({ withHeading = true }) {
  return (
    <section id="timetable" className="section timetable-section">
      <div className="page-wrap timetable-grid">
        <div>
          {withHeading && (
            <SectionHeading
              eyebrow="Plan your week"
              title="Make time to "
              accent="move."
              text="From high-energy group sessions to individual workouts, find a routine that works for you."
            />
          )}
          <Reveal className="timetable-note">
            <Clock3 size={22} aria-hidden="true" />
            <div>
              <b>Class times can change</b>
              <span>
                Message the team for the latest weekly timetable before you
                visit.
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <WhatsAppLink
              className="btn btn-outline"
              label="Get the current timetable on WhatsApp"
              message="Hello Evanex, please send me the current weekly class timetable."
            >
              Get the current timetable
            </WhatsAppLink>
          </Reveal>
        </div>
        <div className="class-stack">
          {classItems.map((item, i) => (
            <Reveal className="class-row" key={item.title} delay={i * 0.06}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MembershipSection({ withHeading = true }) {
  return (
    <section id="membership" className="section membership-section">
      <div className="membership-bg" aria-hidden="true" />
      <div className="page-wrap membership-inner">
        {withHeading && (
          <SectionHeading
            eyebrow="Make it official"
            title="Your next chapter "
            accent="starts here."
            text="Find a membership option that fits your routine. Ask the team for current rates and package details."
            light
          />
        )}
        <div className="membership-cards">
          <Reveal as="article" className="membership-card">
            <span className="membership-label">Solo</span>
            <Dumbbell size={28} aria-hidden="true" />
            <h3>Individual</h3>
            <p>
              Your own space to focus, build consistency and work towards your
              personal fitness goals.
            </p>
            <WhatsAppLink
              className="membership-link"
              label="Enquire about individual membership on WhatsApp"
              message="Hello Evanex, I would like to enquire about individual membership."
            >
              Enquire about individual
            </WhatsAppLink>
          </Reveal>
          <Reveal as="article" className="membership-card featured" delay={0.1}>
            <span className="membership-label">Together</span>
            <Users size={28} aria-hidden="true" />
            <h3>Couples</h3>
            <p>
              Make fitness part of your routine together and keep each other
              motivated along the way.
            </p>
            <WhatsAppLink
              className="membership-link"
              label="Enquire about couples membership on WhatsApp"
              message="Hello Evanex, I would like to enquire about couples membership."
            >
              Enquire about couples
            </WhatsAppLink>
          </Reveal>
        </div>
        {withHeading && (
          <Reveal className="offer-strip" delay={0.15}>
            <div>
              <span className="eyebrow">Current promotions</span>
              <h3>Good things are worth asking about.</h3>
              <p>
                Ask us about the latest offers and any available membership
                promotions.
              </p>
            </div>
            <WhatsAppLink
              className="btn btn-yellow"
              label="Ask about offers on WhatsApp"
              message="Hello Evanex, I would like to ask about current offers."
            >
              Ask about offers
            </WhatsAppLink>
          </Reveal>
        )}
      </div>
    </section>
  );
}

const offerTopics = [
  {
    title: "Individual memberships",
    text: "Ask the team about current individual rates, packages and what is included.",
  },
  {
    title: "Couples memberships",
    text: "Find out how you and a training partner can join together.",
  },
  {
    title: "Current promotions",
    text: "Offers change over time. Message us to confirm what is available right now.",
  },
];

export function OffersSection({ withHeading = true }) {
  return (
    <section className="section offers-section">
      <div className="page-wrap">
        {withHeading && (
          <SectionHeading
            eyebrow="Current promotions"
            title="Good things are "
            accent="worth asking about."
            text="We share confirmed offers directly with visitors so the details are always current."
          />
        )}
        <div className="offer-grid">
          {offerTopics.map((offer, i) => (
            <Reveal
              as="article"
              className="offer-card"
              key={offer.title}
              delay={i * 0.08}
            >
              <h3>{offer.title}</h3>
              <p>{offer.text}</p>
              <WhatsAppLink
                className="under-link"
                label={`Enquire about ${offer.title} on WhatsApp`}
                message={`Hello Evanex, I would like to enquire about ${offer.title.toLowerCase()}.`}
              >
                Enquire
              </WhatsAppLink>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CommunitySection() {
  return (
    <section className="section community-section">
      <div className="page-wrap community-grid">
        <div>
          <SectionHeading
            eyebrow="The Evanex community"
            title="Better, "
            accent="together."
            text="A little encouragement can make a big difference. Find your people, celebrate the small wins and keep showing up."
          />
          <Reveal>
            <p className="body-copy">
              Every fitness journey is personal. The energy we create together
              makes the experience even better.
            </p>
            <WhatsAppLink
              className="under-link"
              label="Come train with Evanex on WhatsApp"
            >
              Come train with us
            </WhatsAppLink>
          </Reveal>
        </div>
        <Reveal className="community-photo">
          <ResponsiveImage
            src="/images/community.webp"
            alt="Evanex community members together after a workout"
            sizes="(max-width: 800px) 100vw, 55vw"
          />
        </Reveal>
      </div>
    </section>
  );
}

function VideoTile({ video, onOpen }) {
  return (
    <button
      type="button"
      className="gallery-tile video-tile"
      onClick={onOpen}
      aria-label={`View video: ${video.title}`}
    >
      {video.poster ? (
        <ResponsiveImage
          src={video.poster}
          alt=""
          sizes="(max-width: 640px) 50vw, 25vw"
          className="gallery-image"
        />
      ) : (
        <span className="video-poster-fallback" aria-hidden="true">
          <Play size={28} />
        </span>
      )}
      <span className="video-play" aria-hidden="true">
        <Play size={20} fill="currentColor" />
      </span>
      <span className="gallery-caption">
        <b>{video.title}</b>
        <small>{video.platform || "Facebook"}</small>
      </span>
    </button>
  );
}

function Lightbox({ items, index, onClose, onStep }) {
  const [playVideo, setPlayVideo] = useState(false);
  const item = items[index];
  const isVideo = item.type === "video";

  useEffect(() => {
    setPlayVideo(false);
  }, [index]);

  return (
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={isVideo ? item.title : item.alt}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button
        type="button"
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close gallery item"
      >
        <X size={22} aria-hidden="true" />
      </button>
      {items.length > 1 && (
        <>
          <button
            type="button"
            className="lightbox-nav previous"
            onClick={(event) => {
              event.stopPropagation();
              onStep(-1);
            }}
            aria-label="Previous gallery item"
          >
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="lightbox-nav next"
            onClick={(event) => {
              event.stopPropagation();
              onStep(1);
            }}
            aria-label="Next gallery item"
          >
            <ChevronRight size={24} aria-hidden="true" />
          </button>
        </>
      )}
      <motion.div
        className="lightbox-panel"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        onClick={(event) => event.stopPropagation()}
      >
        {isVideo ? (
          <>
            {playVideo ? (
              <div className="video-embed">
                <iframe
                  title={item.title}
                  src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(item.url)}&show_text=0&width=560`}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            ) : (
              <div className="video-poster">
                {item.poster ? (
                  <ResponsiveImage src={item.poster} alt="" sizes="100vw" />
                ) : (
                  <div className="video-poster-fallback">
                    <Play size={44} aria-hidden="true" />
                  </div>
                )}
                <button
                  type="button"
                  className="btn btn-red"
                  onClick={() => setPlayVideo(true)}
                >
                  <Play size={18} aria-hidden="true" /> Play video
                </button>
              </div>
            )}
            <div className="lightbox-details">
              <p>{item.title}</p>
              {item.postUrl && (
                <a href={item.postUrl} target="_blank" rel="noreferrer">
                  Watch on Facebook
                </a>
              )}
            </div>
          </>
        ) : (
          <>
            <ResponsiveImage
              src={item.src}
              alt={item.alt}
              sizes="100vw"
              className="lightbox-image"
            />
            <p className="lightbox-details">{item.alt}</p>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

export function GallerySection({ withHeading = true }) {
  const [filter, setFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null);
  const reduce = useReducedMotion();

  const items = [
    ...galleryPhotos.map((photo) => ({ ...photo, type: "photo" })),
    ...galleryVideos.map((video) => ({ ...video, type: "video" })),
  ].filter((item) => {
    if (filter === "All") return true;
    if (filter === "Photos") return item.type === "photo";
    if (filter === "Videos") return item.type === "video";
    return item.categories?.includes(filter);
  });

  useEffect(() => {
    setActiveIndex(null);
  }, [filter]);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight")
        setActiveIndex((i) => (i + 1) % items.length);
      if (event.key === "ArrowLeft")
        setActiveIndex((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length]);

  return (
    <section id="gallery" className="section gallery-section">
      <div className="page-wrap">
        {withHeading && (
          <SectionHeading
            eyebrow="A look inside"
            title="The Evanex "
            accent="experience."
            text="A glimpse of the space, the sessions and the people who bring the energy."
          />
        )}
        <div
          className="gallery-filters"
          role="group"
          aria-label="Filter gallery"
        >
          {galleryCategories.map((category) => (
            <button
              type="button"
              key={category}
              className={filter === category ? "active" : ""}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={filter}
            className="gallery-grid"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0 : 0.3 }}
          >
            {items.length ? (
              items.map((item, i) =>
                item.type === "video" ? (
                  <VideoTile
                    key={item.id}
                    video={item}
                    onOpen={() => setActiveIndex(i)}
                  />
                ) : (
                  <button
                    type="button"
                    key={item.id}
                    className="gallery-tile"
                    onClick={() => setActiveIndex(i)}
                    aria-label={`View image: ${item.label}`}
                  >
                    <ResponsiveImage
                      src={item.src}
                      alt={item.alt}
                      sizes="(max-width: 640px) 50vw, (max-width: 1050px) 33vw, 25vw"
                      className="gallery-image"
                    />
                    <span className="gallery-caption">
                      <b>{item.label}</b>
                    </span>
                  </button>
                ),
              )
            ) : (
              <div className="gallery-empty">
                <h3>
                  {filter === "Videos"
                    ? "Videos are on their way."
                    : filter === "Instructors"
                      ? "Instructor portraits coming soon."
                      : "More moments coming soon."}
                </h3>
                <p>
                  {filter === "Videos"
                    ? "Approved Facebook videos and Reels will appear here once their links are added."
                    : filter === "Instructors"
                      ? "Approved trainer portraits will appear here. The team page is ready for those profiles."
                      : "Send us a photo from this category and we will add it to the gallery."}
                </p>
                {filter === "Instructors" ? (
                  <Link className="under-link" to="/team">
                    Meet the team page
                  </Link>
                ) : filter === "Videos" ? (
                  <WhatsAppLink
                    className="under-link"
                    label="Send a video link to Evanex on WhatsApp"
                    message="Hello Evanex, I have a Facebook video or Reel link you could add to the gallery."
                  >
                    Send us a video link
                  </WhatsAppLink>
                ) : (
                  <WhatsAppLink
                    className="under-link"
                    label="Send a photo to Evanex on WhatsApp"
                    message="Hello Evanex, I have a photo you could add to the gallery."
                  >
                    Send us a photo
                  </WhatsAppLink>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {activeIndex !== null && items[activeIndex] && (
          <Lightbox
            items={items}
            index={activeIndex}
            onClose={() => setActiveIndex(null)}
            onStep={(step) =>
              setActiveIndex((i) => (i + step + items.length) % items.length)
            }
          />
        )}
      </AnimatePresence>
    </section>
  );
}

export function FAQSection({ withHeading = true }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="section faq-section">
      <div className="page-wrap faq-grid">
        <div>
          {withHeading && (
            <SectionHeading
              eyebrow="Good to know"
              title="Got "
              accent="questions?"
              text="A few quick answers to help you get started."
            />
          )}
          <Reveal>
            <WhatsAppLink
              className="under-link"
              label="Ask Evanex a question on WhatsApp"
            >
              Ask us on WhatsApp
            </WhatsAppLink>
          </Reveal>
        </div>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <Reveal
              className={`faq-item ${open === i ? "active" : ""}`}
              key={faq.q}
              delay={Math.min(i * 0.04, 0.2)}
            >
              <button
                type="button"
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
              >
                <b>{faq.q}</b>
                <ChevronDown size={20} aria-hidden="true" />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p>{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection({ withHeading = true }) {
  return (
    <section id="contact" className="contact-section">
      <div className="page-wrap contact-top">
        <div>
          {withHeading ? (
            <Reveal>
              <span className="eyebrow">Take the first step</span>
              <h2>
                Let&apos;s get <em>moving.</em>
              </h2>
              <p>
                Ready to find your fitness rhythm? Talk to the Evanex team and
                plan your visit.
              </p>
            </Reveal>
          ) : (
            <Reveal>
              <h2>Plan your visit.</h2>
              <p>Talk to the Evanex team before you come in.</p>
            </Reveal>
          )}
        </div>
        <Reveal delay={0.1}>
          <WhatsAppLink
            className="contact-whatsapp"
            label="Chat with Evanex on WhatsApp"
          >
            Chat with us on WhatsApp
          </WhatsAppLink>
        </Reveal>
      </div>
      <div className="contact-bottom">
        <div className="page-wrap contact-info">
          <Reveal>
            <MapPin size={22} aria-hidden="true" />
            <span>
              <b>Find us</b>
              {site.location}
            </span>
            <a href={site.mapUrl} target="_blank" rel="noreferrer">
              Get directions
            </a>
          </Reveal>
          <Reveal delay={0.06}>
            <Phone size={22} aria-hidden="true" />
            <span>
              <b>Call the team</b>
              {site.phoneDisplay}
            </span>
            <a href={telUrl}>Call now</a>
          </Reveal>
          <Reveal delay={0.12}>
            <Clock3 size={22} aria-hidden="true" />
            <span>
              <b>Visit us</b>Confirm today&apos;s opening hours
            </span>
            <WhatsAppLink
              className="contact-inline"
              label="Check opening hours on WhatsApp"
              message="Hello Evanex, what are your opening hours today?"
            >
              Check hours
            </WhatsAppLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
