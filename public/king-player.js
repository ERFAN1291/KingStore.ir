(() => {
  'use strict';

  const base = 'https://raw.githubusercontent.com/ERFAN1291/KingStore.ir/b8fb49b1a40b92b189815970dc3972ef18b98aed/public/';
  const tracks = [
    { title: 'Calmly', artist: 'Calmly', src: base + 'music/Calmly%20-%203%20-%20128.mp3' },
    { title: 'Del To Mitunest Bere Vali Khob', artist: 'Persian Music', src: base + 'music/Del%20To%20Mitunest%20Bere%20Vali%20Khob%20~%20UpMusic.mp3' },
    { title: 'Nemitoonam Faramoosh Konam', artist: 'Durrci', src: base + 'music/Durrci%20-%20Nemitoonam%20Faramoosh%20Konam%20(320).mp3' },
    { title: 'Earlier', artist: 'Earlier', src: base + 'music/Earlier%20-%204%20-%20128.mp3' },
    { title: 'Style', artist: 'Matin Fattahi', src: base + 'music/Style%20-%2010%20-%20128.mp3' },
    { title: 'Wait', artist: 'Matin Fattahi', src: base + 'music/Wait%20-%205%20-%20128.mp3' },
    { title: "You Haven't Seen Dumb Yet", artist: 'Matin Fattahi', src: base + "music/You%20haven't%20seen%20dumb%20yet%20-%201%20-%20128.mp3" },
    { title: 'Ey Gham', artist: 'Dariush', src: base + 'music01/Dariush%20-%20Ey%20Gham.mp3' },
    { title: 'Mahasti — Album 15', artist: 'Mahasti', src: base + 'music01/album-mahasti--15(iran-music.com).mp3' },
    { title: 'Babydoll', artist: 'Dominic Fike', src: base + 'music02/Dominic%20Fike-Babydoll%20-musicdel.ir.mp3' },
    { title: 'Mahasti — Album 8', artist: 'Mahasti', src: base + 'music02/album-mahasti--8(iran-music.com).mp3' },
    { title: 'Man Kardam', artist: 'Poori', src: 'https://raw.githubusercontent.com/ERFAN1291/KingStore.ir/b45ae6ca4adc1cb64cff4580f77d33a1b1e6e230/public/Poori%20-%20Man%20Kardam.mp3' }
  ];

  const $ = id => document.getElementById(id);
  const prompt = $('kpPrompt'), player = $('kpPlayer'), fab = $('kpFab'), audio = $('kpAudio');
  if (!audio || !$('kpList')) return;

  let current = 0, playing = false, shuffle = false, repeat = false;
  const fmt = n => Number.isFinite(n)
    ? `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(Math.floor(n % 60)).padStart(2, '0')}`
    : '--:--';

  audio.preload = 'auto';
  audio.volume = 0.7;

  function renderList() {
    $('kpList').innerHTML = tracks.map((t, i) =>
      `<div class="kp-track ${i === current ? 'active' : ''}" data-index="${i}" role="button" tabindex="0" aria-label="پخش ${t.title}">
        <span class="kp-track-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="kp-track-name"><strong>${t.title}</strong><small>${t.artist}</small></span>
        <span class="kp-track-state">${i === current && playing ? '♫' : '›'}</span>
      </div>`
    ).join('');
  }

  function updateTrackLabels() {
    const t = tracks[current];
    $('kpTrackTitle').textContent = t.title;
    $('kpTrackArtist').textContent = t.artist;
    $('kpMiniTitle').textContent = t.title;
    $('kpMiniArtist').textContent = t.artist;
  }

  function selectTrack(i) {
    current = (i + tracks.length) % tracks.length;
    const t = tracks[current];
    audio.pause();
    audio.src = t.src;
    audio.load();
    playing = false;
    $('kpPlay').textContent = '▶';
    $('kpMiniPlay').textContent = '▶';
    $('kpStatus').textContent = 'آهنگ آماده پخش است';
    $('kpSeek').value = 0;
    $('kpElapsed').textContent = '00:00';
    $('kpDuration').textContent = '--:--';
    updateTrackLabels();
    renderList();
  }

  async function play() {
    if (!audio.src) audio.src = tracks[current].src;
    try {
      await audio.play();
      playing = true;
      $('kpPlay').textContent = 'Ⅱ';
      $('kpMiniPlay').textContent = 'Ⅱ';
      $('kpStatus').textContent = 'در حال پخش';
      renderList();
    } catch (e) {
      playing = false;
      $('kpStatus').textContent = 'پخش شروع نشد؛ اتصال اینترنت یا فایل را بررسی کن';
      $('kpPlay').textContent = '▶';
      $('kpMiniPlay').textContent = '▶';
      renderList();
    }
  }

  function pause() {
    audio.pause();
    playing = false;
    $('kpPlay').textContent = '▶';
    $('kpMiniPlay').textContent = '▶';
    $('kpStatus').textContent = 'متوقف شد';
    renderList();
  }

  function next(manual = true) {
    const resume = manual ? playing : true;
    let target;
    if (shuffle) {
      target = Math.floor(Math.random() * tracks.length);
      if (tracks.length > 1 && target === current) target = (target + 1) % tracks.length;
    } else target = current + 1;
    selectTrack(target);
    if (resume) play();
  }

  function previous() {
    const resume = playing;
    selectTrack(current - 1);
    if (resume) play();
  }

  $('kpYes').addEventListener('click', () => {
    if (prompt) prompt.hidden = true;
    if (player) player.hidden = false;
    if (fab) fab.hidden = true;
    play();
  });
  $('kpNo').addEventListener('click', () => {
    if (prompt) prompt.hidden = true;
    if (player) player.hidden = true;
    if (fab) fab.hidden = false;
  });
  $('kpMiniOpen').addEventListener('click', () => { fab.hidden = true; player.hidden = false; });
  $('kpMiniPlay').addEventListener('click', () => playing ? pause() : play());
  $('kpMiniPrev').addEventListener('click', previous);
  $('kpMiniNext').addEventListener('click', () => next(true));
  $('kpMin').addEventListener('click', () => { player.hidden = true; fab.hidden = false; });
  $('kpClose').addEventListener('click', () => { pause(); player.hidden = true; fab.hidden = false; });
  $('kpPlay').addEventListener('click', () => playing ? pause() : play());
  $('kpNext').addEventListener('click', () => next(true));
  $('kpPrev').addEventListener('click', previous);

  $('kpShuffle').addEventListener('click', () => {
    shuffle = !shuffle;
    $('kpShuffle').classList.toggle('active', shuffle);
    $('kpStatus').textContent = shuffle ? 'پخش تصادفی روشن شد' : 'پخش تصادفی خاموش شد';
  });
  $('kpRepeat').addEventListener('click', () => {
    repeat = !repeat;
    audio.loop = repeat;
    $('kpRepeat').classList.toggle('active', repeat);
    $('kpStatus').textContent = repeat ? 'تکرار آهنگ روشن شد' : 'تکرار آهنگ خاموش شد';
  });
  $('kpVolume').addEventListener('input', e => { audio.volume = Number(e.target.value); });
  $('kpSeek').addEventListener('input', e => {
    if (Number.isFinite(audio.duration)) audio.currentTime = audio.duration * Number(e.target.value) / 100;
  });
  audio.addEventListener('timeupdate', () => {
    if (Number.isFinite(audio.duration)) {
      $('kpSeek').value = audio.currentTime / audio.duration * 100;
      $('kpElapsed').textContent = fmt(audio.currentTime);
      $('kpDuration').textContent = fmt(audio.duration);
    }
  });
  audio.addEventListener('ended', () => { if (!repeat) next(false); });
  audio.addEventListener('waiting', () => { if (playing) $('kpStatus').textContent = 'در حال بارگذاری آهنگ…'; });
  audio.addEventListener('playing', () => { $('kpStatus').textContent = 'در حال پخش'; });
  audio.addEventListener('error', () => { playing = false; $('kpStatus').textContent = 'بارگذاری آهنگ ناموفق بود؛ لینک فایل را بررسی کن'; renderList(); });

  $('kpList').addEventListener('click', e => {
    const row = e.target.closest('.kp-track');
    if (row) { selectTrack(Number(row.dataset.index)); play(); }
  });
  $('kpList').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const row = e.target.closest('.kp-track');
      if (row) { e.preventDefault(); selectTrack(Number(row.dataset.index)); play(); }
    }
  });

  selectTrack(0);
})();