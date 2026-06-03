const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  reveals.forEach(el => observer.observe(el));

  document.querySelectorAll('.p-item, .tech-video-wrap').forEach(item => {
    const video = item.querySelector('video');
    item.addEventListener('click', () => {
      if (video.paused) {
        document.querySelectorAll('.p-item video, .tech-video-wrap video').forEach(v => {
          v.pause();
          v.closest('.p-item, .tech-video-wrap').classList.remove('playing');
        });
        video.play();
        item.classList.add('playing');
      } else {
        video.pause();
        item.classList.remove('playing');
      }
    });
  });