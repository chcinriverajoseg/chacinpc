export const CONTACT = {
  whatsappNumber: "56944019952",
  instagram: "https://www.instagram.com/chacinpc/",
  instagramHandle: "@chacinpc",
  googleReviews: "https://g.page/r/CW2ZVZZCS0LmEBM/review",
  facebook: "https://www.facebook.com/profile.php?id=61590455891797",
  github: "https://github.com/chcinriverajoseg",
  linkedin: "https://www.linkedin.com/in/jose-chacin-946a4330b",
  email: "josegregoriochacin@gmail.com",
  location: "Concón · Viña del Mar · Quintero",
};

export const whatsappLink = (message) => {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};


