/* =====================================================================
   works.js — "Featured works": feature films, series, documentaries, animation, shorts
   ---------------------------------------------------------------------
   ⚠️ All works below are samples (TODO owner: real list + posters).
   Keep the same "id" as the Persian site so both sites link to the same work.

   Fields: id, title, type (a WORK_TYPES slug), year, genre, status, featured,
   director, producer, writer, music, duration / episodes, summary, body [paragraphs],
   crew [{ name, role, photo? }], awards [...], poster, backdrop, stills [...],
   trailers [{ title, embed }], colors (two colours for the sample image)
   ===================================================================== */
window.WORK_TYPES = [
  { slug: "feature", title: "Feature film" },
  { slug: "series", title: "Series" },
  { slug: "documentary", title: "Documentary" },
  { slug: "animation", title: "Animation" },
  { slug: "short", title: "Short film" },
];

window.WORKS = [
  {
    id: "parvaz", title: "Flight Over the City", type: "feature", year: "2026", genre: "Social drama", status: "Ready for release", featured: true,
    director: "Sample Director", producer: "Sample Producer", writer: "Sample Writer", music: "Sample Composer", duration: "105 min",
    summary: "A man must face the past he has spent years running from, to bring peace back to his family.",
    body: [
      "This is sample text. The full introduction, story and production notes go here.",
      "Sample actors appear in this film. Real details will be added once they are provided.",
    ],
    crew: [
      { name: "Sample DoP", role: "Director of photography" },
      { name: "Sample Editor", role: "Editor" },
      { name: "Sample Designer", role: "Production & costume design" },
      { name: "Sample Sound", role: "Sound" },
    ],
    awards: ["Sample: nominated for best cinematography at a national festival"],
    colors: ["#0c1f35", "#1b5e94"],
    trailers: [{ title: "Official teaser", embed: "" }, { title: "Behind the scenes", embed: "" }],
  },
  {
    id: "khane-dar-meh", title: "House in the Fog", type: "series", year: "2026", genre: "Family mystery", status: "In production", featured: true,
    director: "Sample Director", producer: "Sample Producer", writer: "Sample Writer", music: "Sample Composer", episodes: "15 episodes",
    summary: "A family's return to their old home in the north wakes secrets everyone wanted to forget.",
    body: ["This is sample text. The full series introduction, seasons and broadcaster go here."],
    crew: [{ name: "Sample DoP", role: "Director of photography" }, { name: "Sample Editor", role: "Editor" }],
    colors: ["#0a2540", "#3a8fc2"],
    trailers: [{ title: "First teaser", embed: "" }],
  },
  {
    id: "rah", title: "The Dirt Road", type: "documentary", year: "2025", genre: "Social documentary", status: "Released", featured: true,
    director: "Sample Documentarian", producer: "Sample Producer", duration: "52 min",
    summary: "A documentary about people who redefine life in the heart of the desert.",
    body: ["This is sample text. The story, filming locations and festivals go here."],
    crew: [{ name: "Sample Camera", role: "Camera" }],
    awards: ["Sample: official competition at a documentary festival"],
    colors: ["#102a44", "#2a74ad"],
    trailers: [{ title: "Teaser", embed: "" }],
  },
  {
    id: "nahang", title: "The Blue Whale", type: "animation", year: "2025", genre: "Family animation", status: "In cinemas", featured: true,
    director: "Sample Animation Director", producer: "Sample Producer", music: "Sample Composer", duration: "82 min",
    summary: "A curious baby whale's journey home through an ocean full of new friends.",
    body: ["This is sample text. The film introduction, target age group and design team go here."],
    crew: [{ name: "Sample Character Designer", role: "Character design" }, { name: "Sample Animator", role: "Animation supervisor" }],
    colors: ["#0f1a2a", "#4f86b3"],
    trailers: [{ title: "Teaser", embed: "" }],
  },
  { id: "sokoot", title: "The Long Silence", type: "short", year: "2025", genre: "Drama", status: "Festival selection", director: "Sample Director", producer: "Sample Producer", duration: "18 min",
    summary: "A day in the life of a village teacher whose small decision changes a generation.", body: ["This is sample text."], colors: ["#0b2236", "#1f6fa8"] },
  { id: "atash", title: "Fire Under the Ashes", type: "feature", year: "2024", genre: "Historical drama", status: "Released", director: "Sample Director", producer: "Sample Producer", writer: "Sample Writer", duration: "118 min",
    summary: "The tense days of a border town and the people who would not leave their homes.", body: ["This is sample text."], colors: ["#14243a", "#5b97c4"] },
  { id: "panjere", title: "A Window to the Sea", type: "series", year: "2024", genre: "Drama", status: "Aired", director: "Sample Director", producer: "Sample Producer", episodes: "26 episodes",
    summary: "One eventful year in the lives of the residents of an old seaside building.", body: ["This is sample text."], colors: ["#0c1f35", "#1b5e94"] },
  { id: "roya", title: "Midnight Dream", type: "animation", year: "2024", genre: "Fantasy", status: "Released", director: "Sample Director", producer: "Sample Producer", duration: "12 min",
    summary: "Every night a girl travels in her dreams to the land of her grandmother's stories.", body: ["This is sample text."], colors: ["#0a2540", "#3a8fc2"] },
  { id: "dastha", title: "Hands", type: "documentary", year: "2023", genre: "Arts documentary", status: "Released", director: "Sample Documentarian", producer: "Sample Producer", duration: "40 min",
    summary: "A portrait of the last masters of a fading handicraft.", body: ["This is sample text."], colors: ["#102a44", "#2a74ad"] },
  { id: "akharin-istgah", title: "Last Stop", type: "short", year: "2023", genre: "Drama", status: "Released", director: "Sample Director", producer: "Sample Producer", duration: "15 min",
    summary: "Two strangers, a night train and a conversation that changes them both.", body: ["This is sample text."], colors: ["#0f1a2a", "#4f86b3"] },
];
