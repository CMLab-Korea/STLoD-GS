if (location.hostname === "cmlab-korea.github.io" &&
    location.pathname.startsWith("/STLoD-GS/")) {
  const badge = new Image();
  badge.alt = "Project page views";
  badge.src = "https://hits.sh/cmlab-korea.github.io/STLoD-GS.svg?label=Pageviews&color=0d207f";
  document.getElementById("project-pageviews").append(badge);
}
