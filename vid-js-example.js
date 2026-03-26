const videoElements = document.querySelectorAll('video');

videoElements.forEach(element => {
  element.addEventListener('click', toggleFullScreen);
});

function toggleFullScreen() {
  if (!document.fullscreenElement) {
    this.requestFullscreen();
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  }
}
