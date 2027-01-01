(() => {
  'use strict';

  /**
   * =========================================================================
   * İNDİRME BAĞLANTILARI AYARI (TEK MERKEZ)
   * -------------------------------------------------------------------------
   * GitHub Releases üzerine .dmg ve .exe dosyalarınızı yükledikten sonra
   * aşağıdaki `url` alanlarına doğrudan indirme bağlantılarını yapıştırmanız
   * yeterlidir. Boş bırakıldığında kullanıcıya kurulum paketi bilgisi ve
   * adım adım kurulum rehberi penceresi gösterilir.
   * =========================================================================
   */
  const RELEASE_BASE =
    'https://github.com/ekip-yonetim-hq/ekip-yonetim-releases/releases/download/v1.2.0';

  const DOWNLOAD_CONFIG = {
    version: 'v1.2.0',
    checksumsUrl: `${RELEASE_BASE}/SHA256SUMS.txt`,
    platforms: {
      'mac-arm64': {
        title: 'macOS (Apple Silicon · M1/M2/M3/M4)',
        fileName: 'Strata-1.2.0-arm64.dmg',
        url: `${RELEASE_BASE}/Strata-1.2.0-arm64.dmg`,
        sha256: '50e24e6c7ecf15ed22b6a801daac270384182bb27a2dce283b066a9c9bc0e9e8',
        verifyCmd: 'shasum -a 256 ~/Downloads/Strata-1.2.0-arm64.dmg',
        guideTitle: 'macOS Kurulum Adımları',
        steps: [
          'İndirilen .dmg dosyasını çift tıklayıp Strata simgesini Applications (Uygulamalar) klasörüne sürükleyin.',
          'İlk açılışta macOS geliştirici onayı isterse Sistem Ayarları → Gizlilik ve Güvenlik bölümünden "Yine de Aç" butonuna tıklayın.',
          'macOS Sequoia veya yeni sürümlerde "hasarlı" uyarısı görünürse Terminalde şu komutu çalıştırın: xattr -cr /Applications/Strata.app',
          'Yöneticinizden aldığınız davet koduyla katılın veya "Yeni Şirket / Ekip Kur" ile kendi organizasyonunuzu oluşturun.',
        ],
      },
      'mac-x64': {
        title: 'macOS (Intel İşlemci · x64)',
        fileName: 'Strata-1.2.0-x64.dmg',
        url: `${RELEASE_BASE}/Strata-1.2.0-x64.dmg`,
        sha256: '4f3fa3386a038c1732562b0d9a2f749a0908ab8ef70fce8f12a89fb81be134ca',
        verifyCmd: 'shasum -a 256 ~/Downloads/Strata-1.2.0-x64.dmg',
        guideTitle: 'macOS (Intel) Kurulum Adımları',
        steps: [
          'İndirilen .dmg dosyasını çift tıklayıp Strata simgesini Applications (Uygulamalar) klasörüne bırakın.',
          'İlk açılışta uyarı çıkarsa Sistem Ayarları → Gizlilik ve Güvenlik bölümünden "Yine de Aç" deyin (gerekirse Terminalde: xattr -cr /Applications/Strata.app).',
          'Hesabınızla giriş yapın, davet koduyla katılın veya yeni bir şirket/ekip kurun.',
        ],
      },
      'win-x64': {
        title: 'Windows 10 / 11 (64-bit Kurulum)',
        fileName: 'Strata-Setup-1.2.0-x64.exe',
        url: `${RELEASE_BASE}/Strata-Setup-1.2.0-x64.exe`,
        sha256: '8647dca1f86757d7a59fd213954139b6d110c8658d986623abbeb6b8eed7269b',
        verifyCmd: 'certutil -hashfile Strata-Setup-1.2.0-x64.exe SHA256',
        guideTitle: 'Windows Kurulum Adımları',
        steps: [
          'İndirilen "Strata-Setup-1.2.0-x64.exe" kurulum dosyasını çift tıklayıp çalıştırın.',
          'Mavi Windows SmartScreen penceresi açılırsa "Ek bilgi" (More info) → "Yine de çalıştır" (Run anyway) adımıyla devam edin.',
          'Kurulum tamamlandığında masaüstündeki Strata kısayolundan giriş yapın.',
        ],
      },
      'win-portable': {
        title: 'Windows Taşınabilir (Kurulumsuz)',
        fileName: 'Strata-Portable-1.2.0-x64.exe',
        url: `${RELEASE_BASE}/Strata-Portable-1.2.0-x64.exe`,
        sha256: 'f4e78a93eb76a4732f78c1f52ed2e8ce37f4d9c3dda56bdd6954fbd528e23212',
        verifyCmd: 'certutil -hashfile Strata-Portable-1.2.0-x64.exe SHA256',
        guideTitle: 'Windows Taşınabilir Sürüm Adımları',
        steps: [
          'İndirilen "Strata-Portable-1.2.0-x64.exe" dosyasını kurulum gerektirmeden doğrudan çift tıklayıp çalıştırın.',
          'Windows SmartScreen uyarısında "Ek bilgi" → "Yine de çalıştır" ile açabilirsiniz; oturum anahtarlarınız Windows DPAPI ile şifrelenir.',
        ],
      },
    },
  };

  /* -----------------------------------------------------------------------
   * 1. AÇIK / KOYU TEMA GEÇİŞİ (Masaüstü Uygulamasıyla Aynı Palet)
   * ----------------------------------------------------------------------- */
  const THEME_KEY = 'ekip_web_theme_v1';
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    const resolved = theme === 'light' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', resolved);
    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        'content',
        resolved === 'dark' ? '#0c1020' : '#f8f9fc',
      );
    }
    try {
      window.localStorage.setItem(THEME_KEY, resolved);
    } catch {
      // Depolama erişilemiyorsa geç
    }
  }

  try {
    const savedTheme = window.localStorage.getItem(THEME_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      applyTheme(savedTheme);
    }
  } catch {
    // Varsayılan koyu tema
  }

  themeBtn?.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  /* -----------------------------------------------------------------------
   * 2. OTOMATİK İŞLETİM SİSTEMİ ALGILAMA (macOS / Windows Öne Çıkarma)
   * ----------------------------------------------------------------------- */
  function detectVisitorOS() {
    const ua = (navigator.userAgent || '').toLowerCase();
    const plat = (navigator.platform || '').toLowerCase();
    if (plat.includes('mac') || ua.includes('mac os')) return 'mac';
    if (plat.includes('win') || ua.includes('windows')) return 'win';
    return null;
  }

  const detectedOs = detectVisitorOS();
  if (detectedOs) {
    document
      .querySelectorAll(`[data-rec-for="${detectedOs}"]`)
      .forEach((el) => el.classList.add('is-visible'));
    document
      .querySelectorAll(`[data-card-rec="${detectedOs}"]`)
      .forEach((el) => el.classList.add('is-visible'));

    const heroMacBtn = document.getElementById('heroMacBtn');
    const heroWinBtn = document.getElementById('heroWinBtn');
    const cardMac = document.getElementById('cardMac');
    const cardWin = document.getElementById('cardWin');

    if (detectedOs === 'win' && heroMacBtn && heroWinBtn) {
      heroWinBtn.classList.remove('btn-secondary');
      heroWinBtn.classList.add('btn-primary');
      heroMacBtn.classList.remove('btn-primary');
      heroMacBtn.classList.add('btn-secondary');
      cardWin?.classList.add('is-recommended');
    } else if (detectedOs === 'mac') {
      cardMac?.classList.add('is-recommended');
    }
  }

  /* -----------------------------------------------------------------------
   * 3. İNTERAKTİF MASAÜSTÜ UYGULAMA ÖNİZLEME SEKMELERİ
   * ----------------------------------------------------------------------- */
  const showcaseTabs = document.querySelectorAll('.showcase-tab');
  const previewPanes = document.querySelectorAll('.preview-pane');

  showcaseTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-preview');
      if (!target) return;

      showcaseTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      previewPanes.forEach((pane) => {
        pane.classList.toggle(
          'is-active',
          pane.getAttribute('data-pane') === target,
        );
      });
    });
  });

  /* -----------------------------------------------------------------------
   * 4. 4 KADEMELİ RBAC HİYERARŞİ KEŞFEDİCİ
   * ----------------------------------------------------------------------- */
  const RBAC_DATA = {
    boss: {
      badge: 'SEVİYE 4 · TAM YETKİ',
      title: 'Ana Yönetici (Kurucu / Başkan)',
      desc: 'Tüm departmanlar, üyeler, özel sesli odalar, yardımcı yetki profilleri ve değiştirilemez denetim kayıtları üzerinde tam kontrol.',
      perms: [
        'Tüm departmanları açar, düzenler ve güvenli onay penceresiyle siler',
        'Her Yönetici Yardımcısına ayrı "Yapabilecekleri" (Kapalı / Onaylı / Doğrudan) kuralı tanımlar',
        'Yardımcılardan gelen rol ve görev taleplerini bildirim kutusundan onaylar veya reddeder',
        'Sohbet kanallarını tek tıkla "Duyuru Modu"na alır ve moderatör atar',
        'Özel sesli/görüntülü odalar kurar, kişi limiti ve minimum giriş rolü belirler',
        'Tüm ekip ve departmanlar için PDF/Excel rapor ve Aurora performans analizi alır',
      ],
    },
    vice: {
      badge: 'SEVİYE 3 · DELEGE EDİLEBİLİR YÖNETİM',
      title: 'Yönetici Yardımcısı',
      desc: 'Ana Yöneticinin belirlediği departman kapsamı ve onay kurallarına göre operasyonel yönetimi ve koordinasyonu üstlenir.',
      perms: [
        'Atandığı departman kapsamındaki görev ve ekip süreçlerini yönetir',
        'Onaylı modda başlattığı rol/görev değişiklikleri Başkan bildirim kutusuna düşer',
        'Yetki sınırları yalnızca arayüzde değil PostgreSQL RLS katmanında zorlanır',
        'Alt kademeler için süreli ve kullanım limitli davet kodları üretebilir (yetkiliyse)',
        'Departman ve üye bazında performans yorumları ve Excel/PDF raporları alabilir',
        'Ana Yöneticinin rolünü veya mesajlarını hiçbir koşulda değiştiremez',
      ],
    },
    lead: {
      badge: 'SEVİYE 2 · DEPARTMAN LİDERLİĞİ',
      title: 'Departman Yöneticisi',
      desc: 'Kendi departmanının görev dağılımını, belge havuzunu, toplantılarını ve ekip içi takibini kesintisiz yürütür.',
      perms: [
        'Kendi departmanında yeni görev açar, üyelere atar ve son teslim tarihi belirler',
        'Departman sohbetinde önemli mesajları tek tıkla göreve dönüştürür',
        'Departman belgelerini yönetir, kendi ekip üyelerinin çalışma alanını inceler',
        'Kendi departmanı için toplantı planlar ve görüntülü odaları yönetir',
        'Aurora Asistan ile kendi departmanı ve üyelerinin performans raporunu alır',
        'Diğer departmanların görev, sohbet ve belgelerine erişemez (RLS izolasyonu)',
      ],
    },
    member: {
      badge: 'SEVİYE 1 · ODAKLI ÇALIŞMA ALANI',
      title: 'Departman Elemanı',
      desc: 'Kendi görevlerine, kişisel belge geçmişine ve departman içi iletişime odaklanan sade ve güvenli çalışma ortamı.',
      perms: [
        'Kendisine atanan görevlerin durumunu (Beklemede → Sürüyor → Tamamlandı) günceller',
        'Görev teslim tarihi ve başlıkları veritabanı tetikleyicisiyle koruma altındadır',
        '49 MB yerel dosya sıkıştırıcıyla belgelerini hızla departman havuzuna yükler',
        'Departman sohbeti, hızlı tepkiler, @etiketleme ve görüntülü odalara katılır',
        'Kişisel çalışma alanında tüm görevlerini ve yüklediği dosyaları tek yerde görür',
        'Aurora Asistan ile kendi özetini ve kişisel performans yorumunu sorgular',
      ],
    },
  };

  const rbacPills = document.querySelectorAll('.rbac-pill');
  const rbacBadge = document.getElementById('rbacBadge');
  const rbacTitle = document.getElementById('rbacTitle');
  const rbacDesc = document.getElementById('rbacDesc');
  const rbacPermsList = document.getElementById('rbacPermsList');

  function renderRbacRole(roleKey) {
    const info = RBAC_DATA[roleKey];
    if (!info || !rbacBadge || !rbacTitle || !rbacDesc || !rbacPermsList) return;

    rbacBadge.textContent = info.badge;
    rbacTitle.textContent = info.title;
    rbacDesc.textContent = info.desc;

    rbacPermsList.textContent = '';
    info.perms.forEach((perm) => {
      const li = document.createElement('li');
      li.textContent = perm;
      rbacPermsList.appendChild(li);
    });
  }

  rbacPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const roleKey = pill.getAttribute('data-role');
      if (!roleKey) return;
      rbacPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', String(active));
      });
      renderRbacRole(roleKey);
    });
  });

  renderRbacRole('boss');

  /* -----------------------------------------------------------------------
   * 5. İNDİRME TETİKLEYİCİLERİ & KURULUM MODALI
   * ----------------------------------------------------------------------- */
  const modal = document.getElementById('downloadModal');
  const modalClose = document.getElementById('modalClose');
  const modalOkBtn = document.getElementById('modalOkBtn');
  const modalKicker = document.getElementById('modalKicker');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalFileName = document.getElementById('modalFileName');
  const modalVersion = document.getElementById('modalVersion');
  const modalGuideTitle = document.getElementById('modalGuideTitle');
  const modalGuideSteps = document.getElementById('modalGuideSteps');
  const modalDirectLink = document.getElementById('modalDirectLink');
  const modalChecksumBox = document.getElementById('modalChecksumBox');
  const modalSha256 = document.getElementById('modalSha256');
  const modalVerifyCmd = document.getElementById('modalVerifyCmd');
  const modalCopyShaBtn = document.getElementById('modalCopyShaBtn');
  const modalChecksumsLink = document.getElementById('modalChecksumsLink');

  let activeSha256 = '';

  function openDownloadModal(platformKey) {
    const cfg = DOWNLOAD_CONFIG.platforms[platformKey];
    if (!cfg || !modal) return;

    const trimmedUrl = typeof cfg.url === 'string' ? cfg.url.trim() : '';
    const hasLiveUrl =
      trimmedUrl.startsWith('https://') ||
      trimmedUrl.startsWith('./') ||
      trimmedUrl.startsWith('/');

    if (modalKicker) {
      modalKicker.textContent = hasLiveUrl
        ? 'DOĞRULANMIŞ SÜRÜM PAKETİ'
        : 'KURULUM PAKETİ HAZIRLIK BİLGİSİ';
    }
    if (modalTitle) {
      modalTitle.textContent = cfg.title;
    }
    if (modalBody) {
      modalBody.textContent = hasLiveUrl
        ? 'Aşağıdaki "İndirmeyi Başlat" butonu ile resmi GitHub Releases paketini indirebilir, ardından SHA-256 özetiyle dosya bütünlüğünü doğrulayabilirsiniz.'
        : 'Bu mimari için paket henüz GitHub Releases yayınında yer almıyor. Yayınlandığında bu pencereden tek tıkla indirilebilecektir.';
    }
    if (modalFileName) modalFileName.textContent = cfg.fileName;
    if (modalVersion) modalVersion.textContent = DOWNLOAD_CONFIG.version;
    if (modalGuideTitle) modalGuideTitle.textContent = cfg.guideTitle;

    if (modalChecksumBox && modalSha256 && modalVerifyCmd) {
      if (cfg.sha256) {
        activeSha256 = cfg.sha256;
        modalSha256.textContent = cfg.sha256;
        modalVerifyCmd.textContent = cfg.verifyCmd || '';
        if (modalChecksumsLink) {
          modalChecksumsLink.href = DOWNLOAD_CONFIG.checksumsUrl;
        }
        if (modalCopyShaBtn) {
          modalCopyShaBtn.textContent = 'Kopyala';
          modalCopyShaBtn.hidden = false;
        }
        modalChecksumBox.hidden = false;
      } else if (hasLiveUrl) {
        activeSha256 = '';
        modalSha256.textContent = 'Resmi özet dosyası: SHA256SUMS.txt';
        modalVerifyCmd.textContent = cfg.verifyCmd || '';
        if (modalChecksumsLink) {
          modalChecksumsLink.href = DOWNLOAD_CONFIG.checksumsUrl;
        }
        if (modalCopyShaBtn) {
          modalCopyShaBtn.hidden = true;
        }
        modalChecksumBox.hidden = false;
      } else {
        activeSha256 = '';
        modalChecksumBox.hidden = true;
      }
    }

    if (modalGuideSteps) {
      modalGuideSteps.textContent = '';
      cfg.steps.forEach((step) => {
        const li = document.createElement('li');
        li.textContent = step;
        modalGuideSteps.appendChild(li);
      });
    }

    if (modalDirectLink) {
      if (hasLiveUrl) {
        modalDirectLink.href = trimmedUrl;
        modalDirectLink.setAttribute('download', cfg.fileName);
        modalDirectLink.rel = 'noopener noreferrer';
        modalDirectLink.textContent = 'İndirmeyi Başlat';
        modalDirectLink.hidden = false;
      } else {
        modalDirectLink.hidden = true;
      }
    }

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    if (hasLiveUrl && modalDirectLink) {
      modalDirectLink.focus();
    } else {
      modalOkBtn?.focus();
    }
  }

  modalCopyShaBtn?.addEventListener('click', async () => {
    if (!activeSha256 || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(activeSha256);
      modalCopyShaBtn.textContent = 'Kopyalandı ✓';
      window.setTimeout(() => {
        modalCopyShaBtn.textContent = 'Kopyala';
      }, 1800);
    } catch {
      // pano erişimi yoksa sessizce geç
    }
  });

  function closeDownloadModal() {
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.download-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-platform');
      if (key) openDownloadModal(key);
    });
  });

  modalClose?.addEventListener('click', closeDownloadModal);
  modalOkBtn?.addEventListener('click', closeDownloadModal);
  modal?.addEventListener('click', (ev) => {
    if (ev.target === modal) closeDownloadModal();
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && modal && !modal.hidden) {
      closeDownloadModal();
    }
  });

  /* -----------------------------------------------------------------------
   * 6. KAYDIRMA GÖRÜNÜRLÜK ANİMASYONLARI (IntersectionObserver)
   * ----------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' },
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }
})();
