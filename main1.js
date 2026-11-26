class Media {
  constructor(nama) {
    this.nama = nama;
  }

  info() {
    console.log(`Media: ${this.nama}`);
  }
}

class MediaAudio extends Media {
  putar(menit) {
    console.log(`${this.nama} diputar selama ${menit} menit.`);
  }
}

class MediaBaca extends Media {
  baca(halaman) {
    console.log(`${this.nama} dibaca sampai halaman ${halaman}.`);
  }
}

class Podcast extends MediaAudio {}

class Ebook extends MediaBaca {}

class LaguMP3 extends MediaAudio {}

function putarSemua(daftar) {
  daftar.forEach((item) => item.putar(10));
}

function bacaSemua(daftar) {
  daftar.forEach((item) => item.baca(25));
}

const Podcast_3570 = new Podcast("Podcast_3570");
const Ebook_3570 = new Ebook("Ebook_3570");
const Lagu_3570 = new LaguMP3("Lagu_3570");

Podcast_3570.info();
Ebook_3570.info();
Lagu_3570.info();

putarSemua([Podcast_3570, Lagu_3570]);
bacaSemua([Ebook_3570]);
