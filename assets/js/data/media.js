/* =====================================================================
   media.js — "Productions": music videos, teasers, motion graphics, posters, photos
   ---------------------------------------------------------------------
   ⚠️ All samples (TODO owner: real clips and posters).
   Fields: id, title, kind (a MEDIA_TYPES slug), year, desc,
   ratio ("16:9" | "4:5" | "2:3" | "1:1" | "3:4"), image, embed (Aparat/YouTube embed URL), colors
   ===================================================================== */
window.MEDIA_TYPES = [
  { slug: "musicvideo", title: "Music videos" },
  { slug: "teaser", title: "Teasers & trailers" },
  { slug: "motion", title: "Motion graphics" },
  { slug: "poster", title: "Posters" },
  { slug: "photo", title: "Photos" },
];

window.MEDIA = [
  { id: "m-hamseda", title: "Music video: “In One Voice”", kind: "musicvideo", year: "2026", ratio: "16:9", desc: "A music video about hope and solidarity. (Sample)", colors: ["#0c1f35", "#1b5e94"] },
  { id: "m-parvaz-teaser", title: "Teaser: “Flight Over the City”", kind: "teaser", year: "2026", ratio: "16:9", desc: "Official teaser. (Sample)", colors: ["#0a2540", "#3a8fc2"] },
  { id: "m-poster-nahang", title: "Poster: “The Blue Whale”", kind: "poster", year: "2025", ratio: "2:3", desc: "Main poster for the animated feature. (Sample)", colors: ["#102a44", "#2a74ad"] },
  { id: "m-motion-tarikh", title: "Motion graphic: “A Century of Cinema”", kind: "motion", year: "2025", ratio: "16:9", desc: "A visual history of cinema. (Sample)", colors: ["#0f1a2a", "#4f86b3"] },
  { id: "m-poster-rah", title: "Poster: “The Dirt Road”", kind: "poster", year: "2025", ratio: "2:3", desc: "Documentary poster. (Sample)", colors: ["#0b2236", "#1f6fa8"] },
  { id: "m-photo-poshte", title: "Behind the scenes: “House in the Fog”", kind: "photo", year: "2026", ratio: "4:5", desc: "Set photo. (Sample)", colors: ["#14243a", "#5b97c4"] },
  { id: "m-baran", title: "Music video: “Rain”", kind: "musicvideo", year: "2025", ratio: "16:9", desc: "Music video. (Sample)", colors: ["#0c1f35", "#1b5e94"] },
  { id: "m-motion-ab", title: "Motion graphic: “Drop”", kind: "motion", year: "2024", ratio: "1:1", desc: "A public-information piece on saving water. (Sample)", colors: ["#0a2540", "#3a8fc2"] },
  { id: "m-teaser-khane", title: "Trailer: “House in the Fog”", kind: "teaser", year: "2026", ratio: "16:9", desc: "Series trailer. (Sample)", colors: ["#102a44", "#2a74ad"] },
  { id: "m-photo-dast", title: "A still from “Hands”", kind: "photo", year: "2023", ratio: "3:4", desc: "Documentary still. (Sample)", colors: ["#0f1a2a", "#4f86b3"] },
  { id: "m-poster-atash", title: "Poster: “Fire Under the Ashes”", kind: "poster", year: "2024", ratio: "2:3", desc: "Poster. (Sample)", colors: ["#0b2236", "#1f6fa8"] },
  { id: "m-vatan", title: "Music video: “My Homeland”", kind: "musicvideo", year: "2024", ratio: "16:9", desc: "Music video. (Sample)", colors: ["#14243a", "#5b97c4"] },
];
