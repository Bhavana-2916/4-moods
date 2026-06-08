/**
 * Mood Board — JavaScript
 * Updates theme, text, and Spotify playlist when a mood is clicked.
 */

const MOODS = {
  focused: {
    title: "Focused",
    description: "Deep work and concentration",
    playlistName: "Deep Focus",
    spotifyUrl:
      "https://open.spotify.com/embed/playlist/37i9dQZF1DX8NTLI2TptJp?utm_source=generator",
  },
  chill: {
    title: "Chill",
    description: "Relax and relax",
    playlistName: "Chill Hits",
    spotifyUrl:
      "https://open.spotify.com/embed/playlist/37i9dQZF1DX3Ogo9pFvBVG?utm_source=generator",
  },
  hype: {
    title: "Hype",
    description: "High energy and motivation",
    playlistName: "Beast Mode",
    spotifyUrl:
      "https://open.spotify.com/embed/playlist/37i9dQZF1DX76WlfnD7cZc?utm_source=generator",
  },
  sad: {
    title: "Sad",
    description: "Emotional and reflective",
    playlistName: "Peaceful Piano",
    spotifyUrl:
      "https://open.spotify.com/embed/playlist/37i9dQZF1DX4sWSpwq3LiO?utm_source=generator",
  },
};

const body = document.body;
const moodTitle = document.getElementById("mood-title");
const moodDescription = document.getElementById("mood-description");
const playlistName = document.getElementById("playlist-name");
const spotifyPlayer = document.getElementById("spotify-player");
const moodButtons = document.querySelectorAll(".mood-btn");

function changeMood(mood) {
  const data = MOODS[mood];
  if (!data) return;

  body.className = "mood-" + mood;
  moodTitle.textContent = data.title;
  moodDescription.textContent = data.description;
  playlistName.textContent = data.playlistName;
  spotifyPlayer.src = data.spotifyUrl;

  moodButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mood === mood);
  });

  try {
    localStorage.setItem("mood", mood);
  } catch (_) {}
}

moodButtons.forEach((btn) => {
  btn.addEventListener("click", () => changeMood(btn.dataset.mood));
});

document.addEventListener("DOMContentLoaded", () => {
  let start = "focused";
  try {
    const saved = localStorage.getItem("mood");
    if (saved && MOODS[saved]) start = saved;
  } catch (_) {}
  changeMood(start);
});
