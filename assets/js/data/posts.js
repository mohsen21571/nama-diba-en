/* =====================================================================
   posts.js — "News & events"
   ---------------------------------------------------------------------
   ⚠️ All posts below are samples (TODO owner: real news and events).

   Fields: id, kind ("news" | "event"), title,
   date — Persian (Jalali) calendar date "1405/08/01"; the site shows it as a Western date,
   lead, body [paragraphs], tags, pick (true = show under "Editor's picks"),
   when, place (events), image, colors (two colours for the sample image)
   ===================================================================== */
window.POSTS = [
  { id: "farakhan-1405", kind: "event", title: "Open call for young filmmakers", date: "1405/08/01",
    lead: "Nama Negareh Diba invites young filmmakers to submit short film and documentary projects for production support. (Sample text)",
    body: ["This is sample text. The call's conditions, deadline, selection process and support are described here.", "Submit your project through the Contact page."],
    tags: ["Open call", "Short film", "Documentary"], pick: true, when: "Deadline: 21 December 2026", place: "Online submission", colors: ["#0c1f35", "#1b5e94"] },
  { id: "parvaz-ekran", kind: "news", title: "“Flight Over the City” is ready for release", date: "1405/07/24",
    lead: "Post-production on the feature film “Flight Over the City” is complete and the film is ready for release. (Sample text)",
    body: ["This is sample text. Release details, cinemas and the press conference go here."], tags: ["Feature film", "Release"], pick: true, colors: ["#0a2540", "#3a8fc2"] },
  { id: "khane-tolid", kind: "news", title: "Filming begins on the series “House in the Fog”", date: "1405/07/10",
    lead: "Filming of the 15-episode series “House in the Fog” has started on location in the north of the country. (Sample text)",
    body: ["This is sample text."], tags: ["Series", "Behind the scenes"], colors: ["#102a44", "#2a74ad"] },
  { id: "rah-jashnvareh", kind: "news", title: "“The Dirt Road” selected for festival competition", date: "1405/06/28",
    lead: "The documentary “The Dirt Road” has been selected for the official competition of a national documentary festival. (Sample text)",
    body: ["This is sample text."], tags: ["Documentary", "Festival"], pick: true, colors: ["#0f1a2a", "#4f86b3"] },
  { id: "kargah-filmname", kind: "event", title: "Short screenwriting workshop", date: "1405/06/15",
    lead: "A four-session workshop for anyone interested in writing short films. (Sample text)",
    body: ["This is sample text."], tags: ["Training", "Screenwriting"], when: "Thursdays, 4 pm", place: "Company meeting room", colors: ["#0b2236", "#1f6fa8"] },
  { id: "nahang-ekran", kind: "news", title: "“The Blue Whale” welcomes families to cinemas", date: "1405/05/30",
    lead: "The animated feature “The Blue Whale” opened to a warm response from families. (Sample text)",
    body: ["This is sample text."], tags: ["Animation", "Release"], colors: ["#14243a", "#5b97c4"] },
  { id: "neshast-mostanad", kind: "event", title: "Screening and Q&A: the documentary “Hands”", date: "1405/05/12",
    lead: "A critique session on the documentary “Hands” was held with the filmmakers. (Sample text)",
    body: ["This is sample text."], tags: ["Documentary", "Q&A"], colors: ["#0c1f35", "#1b5e94"] },
  { id: "hamkari-tv", kind: "news", title: "Agreement signed for a documentary series", date: "1405/04/20",
    lead: "Nama Negareh Diba has signed an agreement to produce a series of short documentaries. (Sample text)",
    body: ["This is sample text."], tags: ["Partnership", "Documentary"], colors: ["#0a2540", "#3a8fc2"] },
];
