// 🎵 HY ART 背景音樂控制整合版
let player;
let isPlaying = true;
let ready = false;

// 建立 YouTube 播放器
window.onYouTubeIframeAPIReady = function() {
  player = new YT.Player('yt-player-placeholder', {
    height: '0',
    width: '0',
    videoId: 'jfKfPfyJRdk', // LoFi Girl
    playerVars: {
      autoplay: 1,
      loop: 1,
      playlist: 'jfKfPfyJRdk',
      controls: 0,
      mute: 1, // 初始靜音以通過 Chrome 檢查
    },
    events: {
      onReady: (e) => {
        ready = true;
        e.target.setVolume(30);
        e.target.playVideo();
        document.getElementById("music-icon").classList.add("playing");
      }
    }
  });
};

// 用戶互動後解除靜音
window.addEventListener('click', () => {
  if (ready && player && player.unMute) {
    player.unMute();
    player.playVideo();
    document.getElementById("music-icon").classList.add("playing");
  }
});

// 音量控制
document.getElementById("volume").addEventListener("input", (e) => {
  if (player && player.setVolume) player.setVolume(e.target.value);
});

// 播放 / 暫停切換
const musicIcon = document.getElementById("music-icon");
musicIcon.addEventListener("click", () => {
  if (!player || !ready) return;
  if (isPlaying) {
    player.pauseVideo();
    musicIcon.classList.remove("playing");
  } else {
    player.playVideo();
    musicIcon.classList.add("playing");
  }
  isPlaying = !isPlaying;
});
