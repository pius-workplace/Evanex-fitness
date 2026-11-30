// Single source of truth for business details and editable content.
// Anything marked "awaiting approval" is an intentional placeholder, not a published fact.

export const site = {
  name: "Evanex Fitness Centre",
  tagline: "Mind, Soul & Heart Wellness",
  location: "Naivas Utawala Mall, Utawala, Nairobi, Kenya",
  phoneDisplay: "+254 115 350 449",
  phoneDigits: "254115350449", // Provisional listing number — confirm before publishing.
  email: "", // Add the approved email address when supplied.
  instagram: "", // Add the official Instagram URL when supplied.
  facebook: "", // Add the official Facebook page URL when supplied.
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Naivas+Utawala+Mall+Nairobi+Kenya",
};

const defaultMessage =
  "Hello Evanex Fitness Centre, I would like to enquire about membership and training.";

export const whatsappUrl = (message = defaultMessage) =>
  `https://wa.me/${site.phoneDigits}?text=${encodeURIComponent(message)}`;

export const telUrl = `tel:+${site.phoneDigits}`;

export const heroSlides = [
  {
    id: "stronger",
    headline: "BUILD A STRONGER YOU.",
    subline: "Move with purpose. Train with energy. Feel good from the inside out.",
    image: "/images/hero-gym.webp",
    mobileImage: "/images/training-floor.webp",
    position: "center 46%",
    mobilePosition: "center 50%",
  },
  {
    id: "rhythm",
    headline: "MORE THAN A WORKOUT.",
    subline: "Move with purpose. Find your rhythm.",
    image: "/images/group-class.webp",
    mobileImage: "/images/group-class.webp",
    position: "center 42%",
    mobilePosition: "62% center",
  },
  {
    id: "journey",
    headline: "YOUR FITNESS. YOUR JOURNEY.",
    subline: "Take the first step today.",
    image: "/images/gym-interior.webp",
    mobileImage: "/images/equipment-floor.webp",
    position: "center 50%",
    mobilePosition: "center 55%",
  },
];

export const services = [
  {
    id: "aerobics-step",
    title: "Aerobics & Step",
    text: "Move to the rhythm, build stamina and make every session count.",
    image: "/images/group-class.webp",
    tag: "Cardio",
  },
  {
    id: "katabox-taebo-zumba",
    title: "KataBox, Tae Bo & Zumba",
    text: "High-energy sessions that bring music, movement and motivation together.",
    image: "/images/stretch-class.webp",
    tag: "Group fitness",
  },
  {
    id: "toning-tabata",
    title: "Body Toning & Tabata",
    text: "Focused workouts designed to challenge your strength and conditioning.",
    image: "/images/weights.webp",
    tag: "Strength",
  },
  {
    id: "yoga-circuits",
    title: "Yoga & Circuits",
    text: "Build balance, flexibility and full-body fitness at your own pace.",
    // Supporting stock image only. Replace with an Evanex-owned image when available.
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Supporting yoga and mobility image; not an Evanex member or facility",
    tag: "Mind + body",
  },
  {
    id: "individual-workouts",
    title: "Individualised Workouts",
    text: "A more personal approach shaped around your goals and fitness level.",
    image: "/images/personal-training.webp",
    tag: "Personal training",
  },
];

export const galleryCategories = [
  "All",
  "Photos",
  "Videos",
  "Group Workouts",
  "Aerobics",
  "Fitness Activities",
  "Instructors",
  "Facilities",
];

export const galleryPhotos = [
  {
    id: "gym-floor",
    src: "/images/hero-gym.webp",
    alt: "Evanex gym floor with strength and cardio equipment",
    label: "The gym floor",
    categories: ["Facilities", "Fitness Activities"],
  },
  {
    id: "group-energy",
    src: "/images/group-class.webp",
    alt: "Members taking part in a group fitness class at Evanex",
    label: "Group energy",
    categories: ["Group Workouts", "Aerobics"],
  },
  {
    id: "strength-zone",
    src: "/images/weights.webp",
    alt: "Dumbbells and kettlebells at Evanex",
    label: "Strength zone",
    categories: ["Fitness Activities"],
  },
  {
    id: "mobility",
    src: "/images/stretch-class.webp",
    alt: "Members stretching during a guided floor session",
    label: "Mobility & recovery",
    categories: ["Group Workouts", "Fitness Activities"],
  },
  {
    id: "cardio-zone",
    src: "/images/spin-bikes.webp",
    alt: "Indoor cycling equipment at the gym",
    label: "Cardio zone",
    categories: ["Fitness Activities", "Facilities"],
  },
  {
    id: "community",
    src: "/images/community.webp",
    alt: "Evanex members together after a workout",
    label: "Our community",
    categories: ["Group Workouts"],
  },
  {
    id: "training-space",
    src: "/images/gym-interior.webp",
    alt: "The interior training space at Evanex Fitness Centre",
    label: "Training space",
    categories: ["Facilities"],
  },
  {
    id: "equipment",
    src: "/images/equipment-floor.webp",
    alt: "Equipment arranged on the Evanex training floor",
    label: "Equipment floor",
    categories: ["Facilities"],
  },
  {
    id: "treadmills",
    src: "/images/treadmills.webp",
    alt: "Cardio machines in the Evanex gym",
    label: "Cardio equipment",
    categories: ["Facilities"],
  },
  {
    id: "cable-machine",
    src: "/images/cable-machine.webp",
    alt: "Resistance machine on the Evanex gym floor",
    label: "Resistance training",
    categories: ["Facilities", "Fitness Activities"],
  },
  {
    id: "personal-training",
    src: "/images/personal-training.webp",
    alt: "A member working out during an individual training session",
    label: "Individual training",
    categories: ["Fitness Activities"],
  },
  {
    id: "training-floor",
    src: "/images/training-floor.webp",
    alt: "Wide view of the Evanex training floor",
    label: "Training floor",
    categories: ["Facilities"],
  },
  {
    id: "yoga-concept",
    src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=85",
    alt: "Supporting yoga and mobility image; not an Evanex member or facility",
    label: "Yoga concept (supporting image)",
    categories: ["Fitness Activities"],
    supporting: true,
  },
];

// Add approved Facebook video or Reel URLs here.
// Each item should include a poster image you have permission to use, e.g.:
// {
//   id: "group-session",
//   title: "Group session highlights",
//   platform: "Facebook",
//   url: "https://www.facebook.com/PAGE/videos/VIDEO_ID/",
//   postUrl: "https://www.facebook.com/PAGE/posts/POST_ID/",
//   poster: "/images/group-class.webp",
//   categories: ["Videos", "Group Workouts"],
// }
// Embeds are only created after a visitor chooses to play a video.
export const galleryVideos = [];

// Do not add names, roles or quotes until Evanex has approved them.
export const trainers = [
  {
    id: "trainer-1",
    name: "Profile awaiting approval",
    role: "Specialty to be confirmed",
    bio: "An approved trainer profile will appear here once the team supplies a name, role, biography and portrait.",
    image: null,
  },
  {
    id: "trainer-2",
    name: "Profile awaiting approval",
    role: "Specialty to be confirmed",
    bio: "An approved trainer profile will appear here once the team supplies a name, role, biography and portrait.",
    image: null,
  },
  {
    id: "trainer-3",
    name: "Profile awaiting approval",
    role: "Specialty to be confirmed",
    bio: "An approved trainer profile will appear here once the team supplies a name, role, biography and portrait.",
    image: null,
  },
  {
    id: "trainer-4",
    name: "Profile awaiting approval",
    role: "Specialty to be confirmed",
    bio: "An approved trainer profile will appear here once the team supplies a name, role, biography and portrait.",
    image: null,
  },
];

// Add only approved member quotes. Never publish invented reviews or ratings.
export const testimonials = [
  // {
  //   id: "member-1",
  //   quote: "Approved quote from an Evanex member.",
  //   name: "Approved first name",
  //   detail: "Optional approved detail, e.g. member since year",
  //   photo: "/images/approved-member-photo.webp",
  //   videoUrl: "https://www.facebook.com/PAGE/videos/VIDEO_ID/", // optional, approved only
  // },
];

export const faqs = [
  {
    q: "Where is Evanex Fitness Centre located?",
    a: "You can find Evanex Fitness Centre at Naivas Utawala Mall, Utawala, Nairobi. Use the directions link in the contact section to plan your visit.",
  },
  {
    q: "What kinds of workouts do you offer?",
    a: "The centre offers aerobics, step, KataBox, Tae Bo, body toning, Tabata, yoga, Zumba, circuits and individualised workouts.",
  },
  {
    q: "Can I get a workout plan tailored to my goals?",
    a: "Individualised workouts are among the listed services. Contact the team to discuss your goals and the coaching options currently available.",
  },
  {
    q: "How much does membership cost?",
    a: "Membership prices and package details can change. Contact Evanex directly for current individual, couples and group options.",
  },
  {
    q: "How can I find the current class timetable?",
    a: "Class times may change. Send the team a WhatsApp message or call before visiting to confirm the latest weekly timetable.",
  },
];
