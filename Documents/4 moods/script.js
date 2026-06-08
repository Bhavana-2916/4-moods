/**
 * Mood Board — JavaScript
 */

const MOODS = {
  focused: {
    title: "Focused",
    description: "Deep work and concentration",
    playlistName: "Deep Focus",
    spotifyUrl:
      "https://open.spotify.com/embed/playlist/37i9dQZF1DX8Uebhn9wzrS",
  },

  chill: {
    title: "Chill",
    description: "Relax and unwind",
    playlistName: "Chill Hits",
    spotifyUrl:
      "https://open.spotify.com/embed/playlist/37i9dQZF1DX4WYpdgoIcn6",
  },

  hype: {
    title: "Hype",
    description: "High energy and motivation",
    playlistName: "Workout Mix",
    spotifyUrl:
      "https://open.spotify.com/embed/playlist/37i9dQZF1DX70RN3TfWWJh",
  },

  sad: {
    title: "Sad",
    description: "Emotional and reflective",
    playlistName: "Peaceful Piano",
    spotifyUrl:
      "https://open.spotify.com/embed/playlist/37i9dQZF1DX4sWSpwq3LiO",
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
    btn.classList.remove("active");

    if (btn.dataset.mood === mood) {
      btn.classList.add("active");
    }
  });

  localStorage.setItem("mood", mood);
}

moodButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    changeMood(btn.dataset.mood);
  });
});

window.onload = () => {
  const savedMood = localStorage.getItem("mood") || "focused";
  changeMood(savedMood);
};