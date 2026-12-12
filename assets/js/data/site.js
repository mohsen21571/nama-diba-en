/* =====================================================================
   site.js — site settings: brand, menu, social links, contact, hero slider
   ---------------------------------------------------------------------
   ⚠️ Everything marked "TODO owner" is a placeholder and must be replaced
   with Nama Negareh Diba's real details.
   ===================================================================== */
window.SITE = {
  brand: {
    name: "Nama Negareh Diba",
    nameEn: "Film & Media Production", // small line under the name
    tagline: "Film and media production",
    description:
      "Nama Negareh Diba produces feature films, series, documentaries, animation and media content — from idea to release.",
    // TODO owner: put the logo file in assets/img/ and set its path here (e.g. "assets/img/logo.svg").
    logo: "",
  },

  // Main menu. On the home page it jumps to the "anchor" section; on other pages it goes to "href".
  nav: [
    { id: "home", label: "Home", anchor: "#top", href: "index.html" },
    { id: "news", label: "News & events", anchor: "#news", href: "news.html" },
    { id: "media", label: "Productions", anchor: "#media", href: "media.html" },
    { id: "works", label: "Featured works", anchor: "#works", href: "works.html" },
    { id: "about", label: "About us", href: "about.html" },
    { id: "contact", label: "Contact", anchor: "#contact", href: "contact.html" },
  ],

  // Persian edition: opens the same page there. TODO owner: final Persian site address (local preview for now)
  altLang: { label: "فا", lang: "fa", title: "نسخهٔ فارسی", base: "https://mohsen21571.github.io/nama-diba/" },

  // Diba family (footer). TODO owner: final Dibano address (local preview for now)
  family: [{ name: "Dibano", note: "AI visual studio (Persian)", href: "https://mohsen21571.github.io/dibano/" }],

  cta: { label: "Pitch a project", href: "contact.html#form" },

  // TODO owner: profile links. Empty links are hidden.
  social: [
    { name: "Instagram", icon: "instagram", href: "" },
    { name: "Telegram", icon: "telegram", href: "" },
    { name: "YouTube", icon: "youtube", href: "" },
    { name: "Aparat", icon: "aparat", href: "" },
  ],

  // TODO owner: real contact details
  contact: {
    address: "Sample Street, Tehran, Iran (sample)",
    phones: ["+98 21 0000 0000"],
    email: "info@example.com",
    hours: "Saturday to Wednesday, 9:00–17:00 (Tehran time)",
    mapLink: "",
    formEndpoint: "", // empty = the form does not send and says so
  },

  hero: [
    { title: "“Flight Over the City” — coming soon to cinemas", sub: "Feature film — sample", href: "work.html?id=parvaz", colors: ["#0c1f35", "#1b5e94"] },
    { title: "Open call for young filmmakers", sub: "Event — sample", href: "post.html?id=farakhan-1405", colors: ["#0a2540", "#3a8fc2"] },
    { title: "“House in the Fog” is now in production", sub: "Series — sample", href: "work.html?id=khane-dar-meh", colors: ["#102a44", "#2a74ad"] },
    { title: "“The Dirt Road” selected for a documentary festival", sub: "Documentary — sample", href: "work.html?id=rah", colors: ["#0f1a2a", "#4f86b3"] },
  ],

  copyright: "© Nama Negareh Diba. All rights reserved.",
};
