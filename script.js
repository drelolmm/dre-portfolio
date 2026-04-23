// 🔴 PUT YOUR YOUTUBE CHANNEL ID HERE
const channelID = "UC4EyQDoAywwm5iFAlyviMiQ";

// YouTube RSS feed (auto latest videos)
const feedURL = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelID}`;

fetch(feedURL)
  .then(res => res.text())
  .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
  .then(data => {
    const entries = data.querySelectorAll("entry");
    let html = "";

    entries.forEach((el, i) => {
      if (i < 3) {
        const title = el.querySelector("title").textContent;
        const videoId = el.querySelector("videoId").textContent;

        html += `
          <iframe 
            src="https://www.youtube.com/embed/${videoId}" 
            frameborder="0"
            allowfullscreen>
          </iframe>
          <p>${title}</p>
        `;
      }
    });

    document.getElementById("videos").innerHTML = html;
  })
  .catch(() => {
    document.getElementById("videos").innerHTML = "Failed to load videos.";
  });
