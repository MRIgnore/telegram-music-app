tg.expand();

const playlist = [
  { name: "Track 1", file: "music/track1.mp3" },
  { name: "Track 2", file: "music/track2.mp3" },
  { name: "Track 3", file: "music/track3.mp3" }
];

const playlistEl = document.getElementById("playlist");
const player = document.getElementById("player");

// نمایش لیست
playlist.forEach((track, index) => {
  const li = document.createElement("li");
  li.textContent = track.name;
  li.onclick = () => playTrack(index);
  playlistEl.appendChild(li);
});

// پخش آهنگ
function playTrack(index) {
  player.src = playlist[index].file;
  player.play();
}
vaScript Document