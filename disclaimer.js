(function () {
  const DISCLAIMER_I18N = {
    id: {
      title: 'Disclaimer',
      body: [
        'Website ini memproses gambar Dokumen langsung melalui browser pada perangkat pengguna (client-side). Gambar Dokumen tidak diunggah ke server untuk diproses.',
        'Website mendukung penuh penggunaan offline. Pengguna dapat upload, menambahkan watermark dan mengunduh hasil gambar dokumen tanpa koneksi internet.',
        'Hosting website menggunakan Vercel hanya untuk menyediakan halaman, tools website, tidak bertujuan untuk memalsukan salinan gambar dokumen. Segala bentuk privasi dan keamanan menjadi tanggung jawab pengguna tools.',
        'Dasar referensi: Panduan IndonesiaBaik.id (Kementerian Kominfo) mengenai pemberian watermark pada salinan KTP dan Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi.'
      ]
    },
    en: {
      title: 'Disclaimer',
      body: [
        'This website processes document images directly in the browser on the user’s device (client-side). Document images are not uploaded to any server for processing.',
        'This website fully supports offline use. Users can upload, add watermarks, and download processed document images without an internet connection.',
        'Hosting on Vercel is solely to provide the website pages and tools, and is not intended to falsify document copies. All privacy and security remain the responsibility of the tool user.',
        'Reference basis: IndonesiaBaik.id (Ministry of Communication and Informatics) guide on watermarking ID card (KTP) copies and Law No. 27 of 2022 on Personal Data Protection.'
      ]
    }
  };

  // Deteksi bahasa: jika 'id' pakai Indonesia, selain itu otomatis English
  const sysLang = (document.documentElement.lang || navigator.language || 'id').toLowerCase().slice(0, 2);
  const lang = sysLang === 'id' ? 'id' : 'en';
  const d = DISCLAIMER_I18N[lang];

  // Buat elemen wrapper agar sejajar dengan max-width main (1152px)
  const wrapper = document.createElement('section');
  wrapper.setAttribute('aria-label', d.title);
  wrapper.style.cssText = `
    max-width: 1152px;
    width: 100%;
    margin: 16px auto 0;
    padding: 0 16px;
  `;

  const box = document.createElement('div');
  box.style.cssText = `
    background: rgba(239, 68, 68, 0.12);
    border: 1px solid rgba(239, 68, 68, 0.45);
    border-radius: 12px;
    padding: 12px 16px;
    font-size: 12px;
    line-height: 1.5;
    color: var(--text-soft);
  `;

  const titleEl = document.createElement('div');
  titleEl.textContent = d.title + ':';
  titleEl.style.cssText = `
    font-weight: 700;
    color: #ef4444;
    margin-bottom: 4px;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  `;

  const textEl = document.createElement('div');
  textEl.innerHTML = d.body.map(line => `<p style="margin: 2px 0;">${line}</p>`).join('');

  box.appendChild(titleEl);
  box.appendChild(textEl);
  wrapper.appendChild(box);

  // Sisipkan persis di bawah <header>
  const header = document.querySelector('header');
  if (header && header.parentNode) {
    header.insertAdjacentElement('afterend', wrapper);
  } else {
    document.body.prepend(wrapper);
  }
})();
