const paaSoitin = document.getElementById('paa-soitin');
const soivaNimi = document.getElementById('soiva-nimi');
const videoModal = document.getElementById('video-modal');
const videoSoitin = document.getElementById('video-soitin');
const videoOtsikko = document.getElementById('video-otsikko');

// Kappaleen toisto
function soitaBiisi(tiedosto, nimi, korttiId) {
  suljeVideo(); // Pysäytetään mahdollinen video

  // Poistetaan aktiivinen korostus muista korteista
  document.querySelectorAll('.media-card').forEach(k => k.classList.remove('aktiivinen'));
  document.getElementById(korttiId).classList.add('aktiivinen');

  paaSoitin.src = tiedosto;
  soivaNimi.textContent = nimi;
  paaSoitin.play().catch(() => {
    alert('Tiedostoa "' + tiedosto + '" ei vielä löydy media-kansiosta.');
  });
}

// Videon avaus ja toisto
function avaaVideo(tiedosto, nimi) {
  paaSoitin.pause(); // Pysäytetään taustamusiikki
  videoOtsikko.textContent = nimi;
  videoSoitin.src = tiedosto;
  videoModal.style.display = 'flex';
  videoSoitin.play().catch(() => {
    alert('Videotiedostoa "' + tiedosto + '" ei vielä löydy media-kansiosta.');
  });
}

function suljeVideo() {
  videoSoitin.pause();
  videoSoitin.src = '';
  videoModal.style.display = 'none';
}

function suljeVideoTaustasta(event) {
  if (event.target === videoModal) {
    suljeVideo();
  }
}

// Esc-näppäin sulkee videon (Käyttäjän hallinta)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') suljeVideo();
});

// Sisällön suodatus sivupalkista
function suodataSisalto(tyyppi, nappi) {
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  nappi.classList.add('active');

  document.querySelectorAll('.media-card').forEach(kortti => {
    if (tyyppi === 'kaikki' || kortti.dataset.tyyppi === tyyppi) {
      kortti.style.display = 'flex';
    } else {
      kortti.style.display = 'none';
    }
  });
}
