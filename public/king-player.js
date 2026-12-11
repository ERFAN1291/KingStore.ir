
(() => {
  'use strict';

  const tracks = [
    ['بوی گندم','داریوش'],['ای غم بیا','داریوش'],['انتخاب داریوش ۳','داریوش'],['انتخاب داریوش ۴','داریوش'],['انتخاب داریوش ۵','داریوش'],['انتخاب داریوش ۶','داریوش'],['انتخاب داریوش ۷','داریوش'],['انتخاب داریوش ۸','داریوش'],['انتخاب داریوش ۹','داریوش'],
    ['من باهات قهرم (دل من تنگه واسه تو)','تتلو'],['بی‌لیاقت','تتلو'],['نمی‌تونم فراموش کنم','تتلو'],
    ['Babydoll','Artist / source to confirm'],['You Haven’t Seen Dumb Yet','متین فتاحی'],['Wait','متین فتاحی'],['Style','متین فتاحی'],['Earlier','هنرمند برای تأیید'],['Calmly','هنرمند برای تأیید'],
    ['انتخاب گوگوش ۱','گوگوش'],['انتخاب گوگوش ۲','گوگوش'],['انتخاب گوگوش ۳','گوگوش'],['انتخاب گوگوش ۴','گوگوش'],['انتخاب گوگوش ۵','گوگوش'],
    ['انتخاب مهستی ۱','مهستی'],['انتخاب مهستی ۲','مهستی'],['انتخاب مهستی ۳','مهستی'],['انتخاب مهستی ۴','مهستی'],['انتخاب مهستی ۵','مهستی'],
    ['مهم نیست','هنرمند برای تأیید'],['من کردم','هنرمند برای تأیید']
  ].map(([title, artist]) => ({ title, artist, src: '' }));

  // اتصال آهنگ شماره ۳۰: من کردم - Poori
  tracks[29].src = 'https://raw.githubusercontent.com/ERFAN1291/KingStore.ir/b45ae6ca4adc1cb64cff4580f77d33a1b1e6e230/public/Poori%20-%20Man%20Kardam.mp3';

  const $ = id => document.getElementById(id);
  const prompt = $('kpPrompt'), player = $('kpPlayer'), fab = $('kpFab'), audio = $('kpAudio');

  let current = 0, playing = false, shuffle = false, repeat = false;

  const fmt = n => Number.isFinite(n)
    ? `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(Math.floor(n % 60)).padStart(2, '0')}`
    : '--:--';

  function renderList() {
    $('kpList').innerHTML = tracks.map((t, i) =>
      `<div class="kp-track ${i === current ? 'active' : ''}" data-index="${i}" role="button" tabindex="0">
        <span class="kp-track-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="kp-track-name"><strong>${t.title}</strong><small>${t.artist}</small></span>
        <span class="kp-track-state">${i === current && playing ? '♫' : '›'}</span>
      </div>`
    ).join('');
  }

  function selectTrack(i) {
    current = (i + tracks.length) % tracks.length;
    const t = tracks[current];

    $('kpTrackTitle').textContent = t.title;
    $('kpTrackArtist').textContent = t.artist;
    $('kpMiniTitle').textContent = t.title;
    $('kpMiniArtist').textContent = t.artist;

    audio.pause();
    audio.removeAttribute('src');
    audio.load();

    playing = false;
    $('kpPlay').textContent = '▶';
    $('kpMiniPlay').textContent = '▶';
    $('kpStatus').textContent = t.src
      ? 'آهنگ آماده پخش است'
      : 'منبع صوتی این آهنگ هنوز متصل نیست';

    $('kpSeek').value = 0;
    $('kpElapsed').textContent = '00:00';
    $('kpDuration').textContent = '--:--';

    renderList();
  }

  async function play() {
    const t = tracks[current];

    if (!t.src) {
      $('kpStatus').textContent = 'منبع صوتی این آهنگ هنوز متصل نیست';
      return;
    }

    if (audio.src !== new URL(t.src, location.href).href) {
      audio.src = t.src;
    }

    try {
      await audio.play();
      playing = true;
      $('kpPlay').textContent = 'Ⅱ';
      $('kpMiniPlay').textContent = 'Ⅱ';
      $('kpStatus').textContent = 'در حال پخش';
      renderList();
    } catch (e) {
      $('kpStatus').textContent = 'پخش شروع نشد؛ دوباره لمس کن';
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

  function next() {
    const resume = playing;
    selectTrack(shuffle
      ? Math.floor(Math.random() * tracks.length)
      : current + 1
    );
    if (resume) play();
  }

  $('kpYes').addEventListener('click', () => {
    prompt.hidden = true;
    player.hidden = false;
    fab.hidden = true;
    selectTrack(current);
    play();
  });

  $('kpNo').addEventListener('click', () => {
    prompt.hidden = true;
    player.hidden = true;
    fab.hidden = false;
  });

  $('kpMiniOpen').addEventListener('click', () => {
    fab.hidden = true;
    player.hidden = false;
  });

  $('kpMiniPlay').addEventListener('click', () => playing ? pause() : play());

  $('kpMiniPrev').addEventListener('click', () => {
    const resume = playing;
    selectTrack(current - 1);
    if (resume) play();
  });

  $('kpMiniNext').addEventListener('click', next);

  $('kpMin').addEventListener('click', () => {
    player.hidden = true;
    fab.hidden = false;
  });

  $('kpClose').addEventListener('click', () => {
    pause();
    player.hidden = true;
    fab.hidden = false;
  });

  $('kpPlay').addEventListener('click', () => playing ? pause() : play());

  $('kpNext').addEventListener('click', next);

  $('kpPrev').addEventListener('click', () => {
    const resume = playing;
    selectTrack(current - 1);
    if (resume) play();
  });

  $('kpShuffle').addEventListener('click', () => {
    shuffle = !shuffle;
    $('kpShuffle').classList.toggle('active', shuffle);
    $('kpStatus').textContent = shuffle
      ? 'پخش تصادفی روشن شد'
      : 'پخش تصادفی خاموش شد';
  });

  $('kpRepeat').addEventListener('click', () => {
    repeat = !repeat;
    audio.loop = repeat;
    $('kpRepeat').classList.toggle('active', repeat);
    $('kpStatus').textContent = repeat
      ? 'تکرار آهنگ روشن شد'
      : 'تکرار آهنگ خاموش شد';
  });

  $('kpVolume').addEventListener('input', e => {
    audio.volume = Number(e.target.value);
  });

  audio.volume = 0.7;

  $('kpSeek').addEventListener('input', e => {
    if (Number.isFinite(audio.duration)) {
      audio.currentTime = audio.duration * Number(e.target.value) / 100;
    }
  });

  audio.addEventListener('timeupdate', () => {
    if (Number.isFinite(audio.duration)) {
      $('kpSeek').value = audio.currentTime / audio.duration * 100;
      $('kpElapsed').textContent = fmt(audio.currentTime);
      $('kpDuration').textContent = fmt(audio.duration);
    }
  });

  audio.addEventListener('ended', () => {
    if (!repeat) next();
  });

  $('kpList').addEventListener('click', e => {
    const row = e.target.closest('.kp-track');
    if (row) selectTrack(Number(row.dataset.index));
  });

  $('kpList').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const row = e.target.closest('.kp-track');
      if (row) {
        e.preventDefault();
        selectTrack(Number(row.dataset.index));
      }
    }
  });

  renderList();
  selectTrack(0);
})();
