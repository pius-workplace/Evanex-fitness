import { motion, useReducedMotion } from "framer-motion";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import variantSrcSet from "../data/imageVariants.json";
import { whatsappUrl } from "../data/site";

export { FaFacebookF, FaInstagram, FaWhatsapp };

const ease = [0.22, 1, 0.36, 1];

export function Reveal({ as = "div", children, delay = 0, className = "", ...rest }) {
  const reduce = useReducedMotion();
  const Component = motion[as] || motion.div;
  return (
    <Component
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: false, amount: 0.15, margin: "0px 0px -60px 0px" }}
      variants={{
        hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 24 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: reduce ? 0 : 0.6, delay, ease },
        },
      }}
      {...rest}
    >
      {children}
    </Component>
  );
}

export function SectionHeading({ eyebrow, title, accent, text, light = false, delay = 0 }) {
  return (
    <Reveal className="section-heading" delay={delay}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className={light ? "on-dark" : ""}>
        {title}
        {accent && <em>{accent}</em>}
      </h2>
      {text && <p className={light ? "on-dark" : ""}>{text}</p>}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, accent, text }) {
  return (
    <header className="page-hero">
      <div className="page-wrap">
        <Reveal>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1>
            {title}
            {accent && <em>{accent}</em>}
          </h1>
          {text && <p>{text}</p>}
        </Reveal>
      </div>
    </header>
  );
}

export function ResponsiveImage({
  src,
  alt,
  sizes = "100vw",
  loading = "lazy",
  priority = false,
  className = "",
  objectPosition,
  ...rest
}) {
  const remote = /^https?:\/\//.test(src);
  const srcSet = remote ? undefined : variantSrcSet[src];
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      loading={priority ? "eager" : loading}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      style={objectPosition ? { objectPosition } : undefined}
      {...rest}
    />
  );
}

export function WhatsAppLink({
  children,
  message,
  className = "",
  label,
  iconFirst = true,
  ...rest
}) {
  const icon = <FaWhatsapp className="wa-icon" aria-hidden="true" />;
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noreferrer"
      className={className}
      aria-label={label}
      {...rest}
    >
      {iconFirst && icon}
      <span>{children}</span>
      {!iconFirst && icon}
    </a>
  );
}

export function CtaSection({ title, text, buttonLabel = "Enquire on WhatsApp", message }) {
  return (
    <section className="section cta-section">
      <div className="page-wrap cta-inner">
        <Reveal>
          <span className="eyebrow">Take the next step</span>
          <h2>{title}</h2>
          <p>{text}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <WhatsAppLink className="btn btn-red" message={message}>
            {buttonLabel}
          </WhatsAppLink>
        </Reveal>
      </div>
    </section>
  );
}
