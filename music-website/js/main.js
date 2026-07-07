// ============================================================
// JIA WEI LEE — site scripts
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile nav toggle ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

  /* ---------- Portfolio category filter ---------- */
  const tabButtons = document.querySelectorAll('.tab-btn');
  const workCards = document.querySelectorAll('[data-categories]');
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      workCards.forEach((card) => {
        const cats = card.dataset.categories.split(' ');
        card.style.display = (filter === 'all' || cats.includes(filter)) ? '' : 'none';
      });
    });
  });

  /* ---------- Custom audio players ---------- */
  document.querySelectorAll('.audio-player').forEach((player) => {
    const audio = player.querySelector('audio');
    const btn = player.querySelector('.ap-btn');
    const track = player.querySelector('.ap-track');
    const fill = player.querySelector('.ap-fill');
    const timeLabel = player.querySelector('.ap-time');
    if (!audio || !btn || !track || !fill) return;

    const formatTime = (secs) => {
      if (!isFinite(secs)) return '0:00';
      const m = Math.floor(secs / 60);
      const s = Math.floor(secs % 60).toString().padStart(2, '0');
      return `${m}:${s}`;
    };

    // Pause all other players when this one plays
    audio.addEventListener('play', () => {
      document.querySelectorAll('.audio-player audio').forEach((a) => {
        if (a !== audio) a.pause();
      });
      player.classList.add('playing');
    });
    audio.addEventListener('pause', () => player.classList.remove('playing'));
    audio.addEventListener('ended', () => {
      player.classList.remove('playing');
      fill.style.width = '0%';
    });

    audio.addEventListener('loadedmetadata', () => {
      if (timeLabel) timeLabel.textContent = formatTime(audio.duration);
    });
    audio.addEventListener('timeupdate', () => {
      if (audio.duration) {
        fill.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
      }
      if (timeLabel) {
        const remaining = audio.duration - audio.currentTime;
        timeLabel.textContent = formatTime(audio.duration ? remaining : 0);
      }
    });
    audio.addEventListener('error', () => {
      player.classList.add('has-error');
    });

    btn.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().catch(() => { /* sample audio may be a placeholder path */ });
      } else {
        audio.pause();
      }
    });

    track.addEventListener('click', (e) => {
      if (!audio.duration) return;
      const rect = track.getBoundingClientRect();
      const ratio = (e.clientX - rect.left) / rect.width;
      audio.currentTime = ratio * audio.duration;
    });
  });

  /* ---------- Showreel play button (hero) ---------- */
  const showreelFrame = document.querySelector('.media-frame.has-play');
  if (showreelFrame) {
    showreelFrame.addEventListener('click', () => {
      const video = showreelFrame.dataset.video;
      if (video) {
        window.open(video, '_blank');
      }
    });
  }

  /* ---------- Contact form: file drop ---------- */
  const fileDrop = document.querySelector('.file-drop');
  const fileInput = document.querySelector('.file-drop-input');
  if (fileDrop && fileInput) {
    const fileNameEl = fileDrop.querySelector('.file-drop-text');

    const showFileName = (files) => {
      if (files && files.length && fileNameEl) {
        const names = Array.from(files).map((f) => f.name).join(', ');
        fileNameEl.innerHTML = `<span class="file-name">${names}</span>`;
      }
    };

    fileDrop.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', () => showFileName(fileInput.files));

    ['dragenter', 'dragover'].forEach((evt) => {
      fileDrop.addEventListener(evt, (e) => {
        e.preventDefault();
        fileDrop.classList.add('dragover');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      fileDrop.addEventListener(evt, (e) => {
        e.preventDefault();
        fileDrop.classList.remove('dragover');
      });
    });
    fileDrop.addEventListener('drop', (e) => {
      if (e.dataTransfer.files.length) {
        fileInput.files = e.dataTransfer.files;
        showFileName(e.dataTransfer.files);
      }
    });
  }

});
