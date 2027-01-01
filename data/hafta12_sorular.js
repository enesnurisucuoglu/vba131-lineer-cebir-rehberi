window.VBA131_DATA = window.VBA131_DATA || {};
window.VBA131_DATA.hafta12Sorular = [
  // =========================================================================
  // ÖRNEKLER 1 - 10
  // =========================================================================
  {
    id: "h12-ornek-1",
    week: 12,
    category: "Örnek",
    code: "Örnek 1",
    slide: 14,
    topic: "Gauss Eliminasyonu",
    title: "Basit Gauss Eliminasyonu (2×2)",
    question: "$\\begin{cases} x + 2y = 8 \\\\ 3x + 4y = 20 \\end{cases}$ sistemini Gauss eliminasyonu ile çözünüz.",
    hint: "İlk önce genişletilmiş matris $[A|b]$ yaz, sonra 2. satırdaki $3$'ü $R_2 \\leftarrow R_2 - 3R_1$ ile sıfırla.",
    steps: [
      { label: "Genişletilmiş matrisi yaz", detail: "$$\\left[\\begin{array}{cc|c} 1 & 2 & 8 \\\\ 3 & 4 & 20 \\end{array}\\right]$$" },
      { label: "Pivotun altını sıfırla ($R_2 \\leftarrow R_2 - 3R_1$)", detail: "$R_2$'den $3R_1 = [3, 6 \\mid 24]$ çıkarılır: $$\\left[\\begin{array}{cc|c} 1 & 2 & 8 \\\\ 0 & -2 & -4 \\end{array}\\right]$$" },
      { label: "Geriye doğru yerine koyma", detail: "2. satırdan: $-2y = -4 \\implies y = 2$. 1. satırdan: $x + 2(2) = 8 \\implies x = 4$." },
      { label: "Sağlama", detail: "$4 + 2(2) = 8$ ✓ ve $3(4) + 4(2) = 12 + 8 = 20$ ✓" }
    ],
    answer: "$x = 4, \\; y = 2$ (tek çözüm)"
  },
  {
    id: "h12-ornek-2",
    week: 12,
    category: "Örnek",
    code: "Örnek 2",
    slide: 15,
    topic: "Gauss Eliminasyonu",
    title: "Üç Değişkenli Sistem (3×3)",
    question: "$\\begin{cases} x + y + z = 6 \\\\ 2x - y + z = 3 \\\\ x + 2y - z = 2 \\end{cases}$ sistemini Gauss eliminasyonu ile çözünüz.",
    hint: "Önce 1. sütunun altını ($R_2 - 2R_1$ ve $R_3 - R_1$) sıfırla, ardından 2. sütunun altını temizle.",
    steps: [
      { label: "Genişletilmiş matris", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 2 & -1 & 1 & 3 \\\\ 1 & 2 & -1 & 2 \\end{array}\\right]$$" },
      { label: "1. sütunu temizle ($R_2 \\leftarrow R_2 - 2R_1$, $R_3 \\leftarrow R_3 - R_1$)", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & -3 & -1 & -9 \\\\ 0 & 1 & -2 & -4 \\end{array}\\right]$$" },
      { label: "Kolay pivot için $R_2 \\leftrightarrow R_3$", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & 1 & -2 & -4 \\\\ 0 & -3 & -1 & -9 \\end{array}\\right]$$" },
      { label: "2. sütunu temizle ($R_3 \\leftarrow R_3 + 3R_2$)", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & 1 & -2 & -4 \\\\ 0 & 0 & -7 & -21 \\end{array}\\right]$$" },
      { label: "Geri yerine koyma", detail: "$-7z = -21 \\implies z = 3$. Sonra $y - 2(3) = -4 \\implies y = 2$. Sonra $x + 2 + 3 = 6 \\implies x = 1$." }
    ],
    answer: "$x = 1, \\; y = 2, \\; z = 3$"
  },
  {
    id: "h12-ornek-3",
    week: 12,
    category: "Örnek",
    code: "Örnek 3",
    slide: 16,
    topic: "Gauss Eliminasyonu",
    title: "Pivot Sıfır Olduğunda (Satır Değiştirme)",
    question: "$\\begin{cases} 2y + z = 5 \\\\ x + y + z = 6 \\\\ 2x - y + 3z = 3 \\end{cases}$ sistemini çözünüz.",
    hint: "İlk satırda $x$ katsayısı $0$! Önce $R_1 \\leftrightarrow R_2$ ile pivotu $1$ yap.",
    steps: [
      { label: "Genişletilmiş matris (pivot = 0!)", detail: "$$\\left[\\begin{array}{ccc|c} 0 & 2 & 1 & 5 \\\\ 1 & 1 & 1 & 6 \\\\ 2 & -1 & 3 & 3 \\end{array}\\right]$$" },
      { label: "Satır değiştir ($R_1 \\leftrightarrow R_2$)", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & 2 & 1 & 5 \\\\ 2 & -1 & 3 & 3 \\end{array}\\right]$$" },
      { label: "$R_3 \\leftarrow R_3 - 2R_1$", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & 2 & 1 & 5 \\\\ 0 & -3 & 1 & -9 \\end{array}\\right]$$" },
      { label: "$R_3 \\leftarrow R_3 + \\frac{3}{2}R_2$", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & 2 & 1 & 5 \\\\ 0 & 0 & 5/2 & -3/2 \\end{array}\\right]$$" },
      { label: "Geri yerine koyma", detail: "$\\frac{5}{2}z = -\\frac{3}{2} \\implies z = -\\frac{3}{5}$.<br>$2y - \\frac{3}{5} = 5 = \\frac{25}{5} \\implies 2y = \\frac{28}{5} \\implies y = \\frac{14}{5}$.<br>$x + \\frac{14}{5} - \\frac{3}{5} = 6 = \\frac{30}{5} \\implies x = \\frac{19}{5}$." }
    ],
    answer: "$x = \\frac{19}{5}, \\; y = \\frac{14}{5}, \\; z = -\\frac{3}{5}$"
  },
  {
    id: "h12-ornek-4",
    week: 12,
    category: "Örnek",
    code: "Örnek 4",
    slide: 17,
    topic: "Çözüm Durumları",
    title: "Çözüm Yok Durumu (Paralel Doğrular)",
    question: "$\\begin{cases} x + y = 2 \\\\ x + y = 5 \\end{cases}$ sistemini çözünüz.",
    hint: "Aynı sol taraf ($x+y$) hem $2$ hem $5$ olabilir mi? Eliminasyonda çelişkiyi gör.",
    steps: [
      { label: "Genişletilmiş matris", detail: "$$\\left[\\begin{array}{cc|c} 1 & 1 & 2 \\\\ 1 & 1 & 5 \\end{array}\\right]$$" },
      { label: "$R_2 \\leftarrow R_2 - R_1$", detail: "$$\\left[\\begin{array}{cc|c} 1 & 1 & 2 \\\\ 0 & 0 & 3 \\end{array}\\right]$$" },
      { label: "Yorum", detail: "2. satır $0x + 0y = 3 \\implies 0 = 3$ çelişkisi! Ayrıca $\\operatorname{rank}(A) = 1 < 2 = \\operatorname{rank}([A|b])$. Geometrik olarak iki doğru paraleldir." }
    ],
    answer: "Çözüm yok (tutarsız sistem)"
  },
  {
    id: "h12-ornek-5",
    week: 12,
    category: "Örnek",
    code: "Örnek 5",
    slide: 18,
    topic: "Çözüm Durumları",
    title: "Sonsuz Çözüm Durumu (Çakışık Doğrular)",
    question: "$\\begin{cases} x + 2y = 4 \\\\ 2x + 4y = 8 \\end{cases}$ sistemini çözünüz.",
    hint: "2. denklem 1. denklemin tam 2 katı! Bir serbest değişken ($y = t$) kullan.",
    steps: [
      { label: "Genişletilmiş matris", detail: "$$\\left[\\begin{array}{cc|c} 1 & 2 & 4 \\\\ 2 & 4 & 8 \\end{array}\\right]$$" },
      { label: "$R_2 \\leftarrow R_2 - 2R_1$", detail: "$$\\left[\\begin{array}{cc|c} 1 & 2 & 4 \\\\ 0 & 0 & 0 \\end{array}\\right]$$" },
      { label: "Rank ve serbest değişken", detail: "$\\operatorname{rank}(A) = \\operatorname{rank}([A|b]) = 1 < 2 = n$. Pivot sütun $x$; serbest değişken $y = t \\in \\mathbb{R}$." },
      { label: "Genel çözüm", detail: "$x + 2t = 4 \\implies x = 4 - 2t$." }
    ],
    answer: "Sonsuz çözüm: $(x, y) = (4 - 2t, \\; t), \\; t \\in \\mathbb{R}$"
  },
  {
    id: "h12-ornek-6",
    week: 12,
    category: "Örnek",
    code: "Örnek 6",
    slide: 21,
    topic: "Gauss-Jordan (RREF)",
    title: "Gauss-Jordan ile Çözüm",
    question: "$\\begin{cases} x + 2y = 8 \\\\ 3x + 4y = 20 \\end{cases}$ sistemini Gauss-Jordan (RREF) ile çözünüz.",
    hint: "Örnek 1'in devamı: 2. pivotu $1$ yap ve 1. satırdaki $2$'yi de sıfırla.",
    steps: [
      { label: "Üst üçgen forma gel ($R_2 \\leftarrow R_2 - 3R_1$)", detail: "$$\\left[\\begin{array}{cc|c} 1 & 2 & 8 \\\\ 0 & -2 & -4 \\end{array}\\right]$$" },
      { label: "2. pivotu $1$ yap ($R_2 \\leftarrow -\\frac{1}{2}R_2$)", detail: "$$\\left[\\begin{array}{cc|c} 1 & 2 & 8 \\\\ 0 & 1 & 2 \\end{array}\\right]$$" },
      { label: "2. pivotun üstünü sıfırla ($R_1 \\leftarrow R_1 - 2R_2$)", detail: "$$\\left[\\begin{array}{cc|c} 1 & 0 & 4 \\\\ 0 & 1 & 2 \\end{array}\\right]$$" },
      { label: "Doğrudan oku", detail: "Matris RREF formunda! Hiç geri yerine koymadan direkt $x = 4, y = 2$ okunur." }
    ],
    answer: "$x = 4, \\; y = 2$"
  },
  {
    id: "h12-ornek-7",
    week: 12,
    category: "Örnek",
    code: "Örnek 7",
    slide: 24,
    topic: "Rank",
    title: "3×3 Matrisin Rankını Hesaplama",
    question: "$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ 1 & 1 & 1 \\end{bmatrix}$ matrisinin rankını bulunuz.",
    hint: "2. satırın 1. satırın tam 2 katı olduğuna dikkat et! Sıfır olmayan satır (pivot) sayısını bul.",
    steps: [
      { label: "$R_2 \\leftarrow R_2 - 2R_1$ ve $R_3 \\leftarrow R_3 - R_1$", detail: "$$\\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 0 & 0 \\\\ 0 & -1 & -2 \\end{bmatrix}$$" },
      { label: "Sıfır satırını en alta indir ($R_2 \\leftrightarrow R_3$)", detail: "$$\\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & -1 & -2 \\\\ 0 & 0 & 0 \\end{bmatrix}$$" },
      { label: "Pivot sayısını say", detail: "1. satırda pivot $1$, 2. satırda pivot $-1$. 3. satır tamamen sıfır (ranka sayılmaz!)." }
    ],
    answer: "$\\operatorname{rank}(A) = 2$"
  },
  {
    id: "h12-ornek-8",
    week: 12,
    category: "Örnek",
    code: "Örnek 8",
    slide: 26,
    topic: "Rank & Çözüm Durumu",
    title: "Rank ile Çözüm Durumu Belirleme",
    question: "$\\begin{cases} x + 2y + z = 3 \\\\ 2x + 4y + 2z = 6 \\end{cases}$ sisteminin çözüm durumunu rank ile belirleyiniz.",
    hint: "Bilinmeyen sayısı $n=3$. $\\operatorname{rank}(A)$ ile $\\operatorname{rank}([A|b])$ ve $n$'yi kıyasla.",
    steps: [
      { label: "Genişletilmiş matris ve $R_2 \\leftarrow R_2 - 2R_1$", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 2 & 1 & 3 \\\\ 2 & 4 & 2 & 6 \\end{array}\\right] \\longrightarrow \\left[\\begin{array}{ccc|c} 1 & 2 & 1 & 3 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right]$$" },
      { label: "Rankları hesapla", detail: "$\\operatorname{rank}(A) = 1$, $\\; \\operatorname{rank}([A|b]) = 1$, bilinmeyen sayısı $n = 3$." },
      { label: "Sonuç tablosu", detail: "$\\operatorname{rank}(A) = \\operatorname{rank}([A|b]) = 1 < 3 = n$ olduğundan **sonsuz çözüm** vardır ($3-1=2$ serbest değişken: $y=s, z=t$, $x = 3-2s-t$)." }
    ],
    answer: "Sonsuz çözüm ($\\operatorname{rank}(A)=\\operatorname{rank}([A|b])=1<3$)"
  },
  {
    id: "h12-ornek-9",
    week: 12,
    category: "Örnek",
    code: "Örnek 9",
    slide: 30,
    topic: "Lineer Bağımsızlık",
    title: "Standart Baz Vektörlerinin Bağımsızlığı",
    question: "$\\vec{v}_1 = (1, 0, 0)$, $\\vec{v}_2 = (0, 1, 0)$, $\\vec{v}_3 = (0, 0, 1)$ vektörleri lineer bağımsız mıdır?",
    hint: "Vektörleri sütun olarak yaz: karşına birim matris $I_3$ çıkacak!",
    steps: [
      { label: "Sütun matrisini oluştur", detail: "$$A = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix} = I_3$$" },
      { label: "Rankı bul", detail: "Matris zaten RREF formunda ve $3$ pivot var: $\\operatorname{rank}(A) = 3$." },
      { label: "Vektör sayısı $k=3$ ile kıyasla", detail: "$\\operatorname{rank}(A) = 3 = k$ olduğundan küme **lineer bağımsızdır**. (Alternatif: $c_1(1,0,0)+c_2(0,1,0)+c_3(0,0,1)=(0,0,0) \\implies c_1=c_2=c_3=0$.)" }
    ],
    answer: "Evet, lineer bağımsızdır ($\\operatorname{rank} = 3 = k$)."
  },
  {
    id: "h12-ornek-10",
    week: 12,
    category: "Örnek",
    code: "Örnek 10",
    slide: 31,
    topic: "Lineer Bağımsızlık",
    title: "Üç Boyutlu Vektörlerde Lineer Bağımlılık",
    question: "$\\vec{v}_1 = (1, 2, 3)$, $\\vec{v}_2 = (2, 4, 6)$, $\\vec{v}_3 = (1, 1, 1)$ vektörleri lineer bağımsız mıdır?",
    hint: "İlk iki vektöre dikkatli bak: $\\vec{v}_2$ sayısı $\\vec{v}_1$'in kaç katı?",
    steps: [
      { label: "Sütun matrisini yaz", detail: "$$A = \\begin{bmatrix} 1 & 2 & 1 \\\\ 2 & 4 & 1 \\\\ 3 & 6 & 1 \\end{bmatrix}$$" },
      { label: "Eliminasyon ($R_2 - 2R_1$, $R_3 - 3R_1$)", detail: "$$\\begin{bmatrix} 1 & 2 & 1 \\\\ 0 & 0 & -1 \\\\ 0 & 0 & -2 \\end{bmatrix} \\xrightarrow{R_3 - 2R_2} \\begin{bmatrix} 1 & 2 & 1 \\\\ 0 & 0 & -1 \\\\ 0 & 0 & 0 \\end{bmatrix}$$" },
      { label: "Rankı kıyasla", detail: "Pivotlar 1. ve 3. sütundadır: $\\operatorname{rank}(A) = 2 < 3 = k$." },
      { label: "Açık bağımlılık", detail: "$\\vec{v}_2 = 2\\vec{v}_1$ yani $2\\vec{v}_1 - \\vec{v}_2 + 0\\vec{v}_3 = \\vec{0}$." }
    ],
    answer: "Hayır, **lineer bağımlıdır** ($\\operatorname{rank} = 2 < 3$)."
  },

  // =========================================================================
  // ALIŞTIRMALAR 1 - 6 (Strang Bölüm 2.1 - 2.4)
  // =========================================================================
  {
    id: "h12-al-1",
    week: 12,
    category: "Alıştırma",
    code: "Alıştırma 1 (Strang 2.1)",
    slide: 33,
    topic: "Gauss Eliminasyonu",
    title: "Strang 2.1 — 2×2 Gauss Eliminasyonu",
    question: "$\\begin{cases} x + 2y = 5 \\\\ 3x + 4y = 6 \\end{cases}$ sistemini Gauss eliminasyonu ile çözünüz.",
    hint: "$R_2 \\leftarrow R_2 - 3R_1$ yapıp geriye doğru yerine koy.",
    steps: [
      { label: "Genişletilmiş matris ve $R_2 \\leftarrow R_2 - 3R_1$", detail: "$$\\left[\\begin{array}{cc|c} 1 & 2 & 5 \\\\ 3 & 4 & 6 \\end{array}\\right] \\longrightarrow \\left[\\begin{array}{cc|c} 1 & 2 & 5 \\\\ 0 & -2 & -9 \\end{array}\\right]$$" },
      { label: "Geri yerine koyma", detail: "$-2y = -9 \\implies y = \\frac{9}{2}$. Sonra $x + 2\\left(\\frac{9}{2}\\right) = 5 \\implies x + 9 = 5 \\implies x = -4$." },
      { label: "Sağlama", detail: "$-4 + 9 = 5$ ✓, $3(-4) + 4(9/2) = -12 + 18 = 6$ ✓." }
    ],
    answer: "$x = -4, \\; y = \\frac{9}{2}$"
  },
  {
    id: "h12-al-2",
    week: 12,
    category: "Alıştırma",
    code: "Alıştırma 2 (Strang 2.2)",
    slide: 34,
    topic: "Gauss Eliminasyonu",
    title: "Strang 2.2 — 3×3 Sistem Çözümü",
    question: "$\\begin{cases} 2x + y - z = 1 \\\\ x - y + z = 2 \\\\ 3x + 2y - z = 3 \\end{cases}$ sistemini çözünüz.",
    hint: "Kesirlerden kaçınmak için önce $R_1 \\leftrightarrow R_2$ ile $x$ katsayısı $1$ olan satırı en üste al!",
    steps: [
      { label: "Genişletilmiş matris ve $R_1 \\leftrightarrow R_2$", detail: "$$\\left[\\begin{array}{ccc|c} 1 & -1 & 1 & 2 \\\\ 2 & 1 & -1 & 1 \\\\ 3 & 2 & -1 & 3 \\end{array}\\right]$$" },
      { label: "$R_2 \\leftarrow R_2 - 2R_1$, $R_3 \\leftarrow R_3 - 3R_1$", detail: "$$\\left[\\begin{array}{ccc|c} 1 & -1 & 1 & 2 \\\\ 0 & 3 & -3 & -3 \\\\ 0 & 5 & -4 & -3 \\end{array}\\right]$$" },
      { label: "$R_2 \\leftarrow \\frac{1}{3}R_2$", detail: "$$\\left[\\begin{array}{ccc|c} 1 & -1 & 1 & 2 \\\\ 0 & 1 & -1 & -1 \\\\ 0 & 5 & -4 & -3 \\end{array}\\right]$$" },
      { label: "$R_3 \\leftarrow R_3 - 5R_2$", detail: "$$\\left[\\begin{array}{ccc|c} 1 & -1 & 1 & 2 \\\\ 0 & 1 & -1 & -1 \\\\ 0 & 0 & 1 & 2 \\end{array}\\right]$$" },
      { label: "Geri yerine koyma", detail: "$z = 2$. $y - 2 = -1 \\implies y = 1$. $x - 1 + 2 = 2 \\implies x = 1$." }
    ],
    answer: "$x = 1, \\; y = 1, \\; z = 2$"
  },
  {
    id: "h12-al-3",
    week: 12,
    category: "Alıştırma",
    code: "Alıştırma 3 (Strang 2.2)",
    slide: 35,
    topic: "Çözüm Durumları",
    title: "Strang 2.2 — Eksik Denklemde Çözüm Durumu",
    question: "$\\begin{cases} x + y + z = 1 \\\\ 2x + 2y + 2z = 2 \\end{cases}$ sisteminin çözüm durumunu belirleyiniz.",
    hint: "$R_2 \\leftarrow R_2 - 2R_1$ uygula ve $\\operatorname{rank}(A)$ ile $n=3$'ü karşılaştır.",
    steps: [
      { label: "Eliminasyon", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 1 \\\\ 2 & 2 & 2 & 2 \\end{array}\\right] \\xrightarrow{R_2 - 2R_1} \\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right]$$" },
      { label: "Rank karşılaştırması", detail: "$\\operatorname{rank}(A) = \\operatorname{rank}([A|b]) = 1 < 3 = n$. $2$ serbest değişken ($y=s, z=t$) vardır." }
    ],
    answer: "Sonsuz çözüm: $(1 - s - t, \\; s, \\; t), \\; s, t \\in \\mathbb{R}$"
  },
  {
    id: "h12-al-4",
    week: 12,
    category: "Alıştırma",
    code: "Alıştırma 4 (Strang 2.3)",
    slide: 36,
    topic: "Rank",
    title: "Strang 2.3 — Rank-1 Matris",
    question: "$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ 3 & 6 & 9 \\end{bmatrix}$ matrisinin rankını bulunuz.",
    hint: "2. ve 3. satırların 1. satırla ilişkisine bak!",
    steps: [
      { label: "$R_2 \\leftarrow R_2 - 2R_1$ ve $R_3 \\leftarrow R_3 - 3R_1$", detail: "$$\\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$$" },
      { label: "Pivot say", detail: "Sadece $1$ adet sıfır olmayan satır (pivot) kaldı." }
    ],
    answer: "$\\operatorname{rank}(A) = 1$"
  },
  {
    id: "h12-al-5",
    week: 12,
    category: "Alıştırma",
    code: "Alıştırma 5 (Strang 2.3)",
    slide: 37,
    topic: "Lineer Bağımsızlık",
    title: "Strang 2.3 — 3B Lineer Bağımsızlık",
    question: "$\\vec{v}_1 = (1, 1, 0)$, $\\vec{v}_2 = (0, 1, 1)$, $\\vec{v}_3 = (1, 0, 1)$ vektörleri lineer bağımsız mıdır?",
    hint: "Sütun matrisi oluşturup Gauss eliminasyonu ile pivot sayısını bul.",
    steps: [
      { label: "Sütun matrisi", detail: "$$A = \\begin{bmatrix} 1 & 0 & 1 \\\\ 1 & 1 & 0 \\\\ 0 & 1 & 1 \\end{bmatrix}$$" },
      { label: "$R_2 \\leftarrow R_2 - R_1$", detail: "$$\\begin{bmatrix} 1 & 0 & 1 \\\\ 0 & 1 & -1 \\\\ 0 & 1 & 1 \\end{bmatrix}$$" },
      { label: "$R_3 \\leftarrow R_3 - R_2$", detail: "$$\\begin{bmatrix} 1 & 0 & 1 \\\\ 0 & 1 & -1 \\\\ 0 & 0 & 2 \\end{bmatrix}$$" },
      { label: "Sonuç", detail: "$3$ pivot var: $\\operatorname{rank}(A) = 3 = k$. (Ayrıca $\\det(A) = 2 \\neq 0$.)" }
    ],
    answer: "Evet, **lineer bağımsızdır** ($\\operatorname{rank} = 3 = k$)."
  },
  {
    id: "h12-al-6",
    week: 12,
    category: "Alıştırma",
    code: "Alıştırma 6 (Strang 2.4)",
    slide: 38,
    topic: "Rank & Çözüm Durumu",
    title: "Strang 2.4 — Üç Çakışık Düzlem",
    question: "$\\begin{cases} x + 2y + 3z = 1 \\\\ 2x + 4y + 6z = 2 \\\\ 3x + 6y + 9z = 3 \\end{cases}$ sisteminin çözüm durumunu belirleyiniz.",
    hint: "2. ve 3. denklemler 1. denklemin katlarıdır.",
    steps: [
      { label: "$R_2 - 2R_1$ ve $R_3 - 3R_1$", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 2 & 3 & 1 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right]$$" },
      { label: "Rank kontrolü", detail: "$\\operatorname{rank}(A) = \\operatorname{rank}([A|b]) = 1 < 3 = n$. $2$ serbest değişken vardır ($y=s, z=t$)." }
    ],
    answer: "Sonsuz çözüm ($x = 1 - 2s - 3t, \\; y = s, \\; z = t$)"
  },

  // =========================================================================
  // EKSTRA ALIŞTIRMALAR 7 - 20
  // =========================================================================
  {
    id: "h12-ek-7",
    week: 12,
    category: "Ekstra Alıştırma",
    code: "Ekstra 7",
    slide: 39,
    topic: "Çözüm Durumları",
    title: "Çakışık Doğrular",
    question: "$\\begin{cases} 2x + 3y = 7 \\\\ 4x + 6y = 14 \\end{cases}$ sistemini çözünüz.",
    hint: "$R_2 \\leftarrow R_2 - 2R_1$ yap ve serbest değişken $y=t$ seç.",
    steps: [
      { label: "$R_2 \\leftarrow R_2 - 2R_1$", detail: "$$\\left[\\begin{array}{cc|c} 2 & 3 & 7 \\\\ 0 & 0 & 0 \\end{array}\\right] \\xrightarrow{\\frac{1}{2}R_1} \\left[\\begin{array}{cc|c} 1 & 3/2 & 7/2 \\\\ 0 & 0 & 0 \\end{array}\\right]$$" },
      { label: "Genel çözüm", detail: "$\\operatorname{rank}(A) = \\operatorname{rank}([A|b]) = 1 < 2$. $y = t$ için $x = \\frac{7 - 3t}{2}$." }
    ],
    answer: "Sonsuz çözüm: $\\left(\\frac{7 - 3t}{2}, \\; t\\right), \\; t \\in \\mathbb{R}$"
  },
  {
    id: "h12-ek-8",
    week: 12,
    category: "Ekstra Alıştırma",
    code: "Ekstra 8",
    slide: 40,
    topic: "Çözüm Durumları",
    title: "Paralel Doğrular (Çelişki)",
    question: "$\\begin{cases} x - y = 2 \\\\ 2x - 2y = 5 \\end{cases}$ sistemini çözünüz.",
    hint: "$R_2 \\leftarrow R_2 - 2R_1$ ile son satırı incele.",
    steps: [
      { label: "$R_2 \\leftarrow R_2 - 2R_1$", detail: "$$\\left[\\begin{array}{cc|c} 1 & -1 & 2 \\\\ 0 & 0 & 1 \\end{array}\\right]$$" },
      { label: "Çelişki", detail: "Son satır $0 = 1$ çelişkisidir! $\\operatorname{rank}(A) = 1 < 2 = \\operatorname{rank}([A|b])$." }
    ],
    answer: "Çözüm yok (tutarsız sistem)"
  },
  {
    id: "h12-ek-9",
    week: 12,
    category: "Ekstra Alıştırma",
    code: "Ekstra 9",
    slide: 41,
    topic: "Rank",
    title: "2×2 Tam Rank Matris",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ matrisinin rankını bulunuz.",
    hint: "2. satırdan 1. satırın 3 katını çıkar.",
    steps: [
      { label: "$R_2 \\leftarrow R_2 - 3R_1$", detail: "$$\\begin{bmatrix} 1 & 2 \\\\ 0 & -2 \\end{bmatrix}$$" },
      { label: "Pivot say", detail: "İki satırda da sıfırdan farklı pivot var ($1$ ve $-2$)." }
    ],
    answer: "$\\operatorname{rank}(A) = 2$"
  },
  {
    id: "h12-ek-10",
    week: 12,
    category: "Ekstra Alıştırma",
    code: "Ekstra 10",
    slide: 42,
    topic: "Lineer Bağımsızlık",
    title: "İki Boyutlu Bağımsız Vektörler",
    question: "$\\vec{v}_1 = (1, 2)$ ve $\\vec{v}_2 = (3, 4)$ vektörleri lineer bağımsız mıdır?",
    hint: "Sütun matrisinin rankını bul veya biri diğerinin katı mı kontrol et.",
    steps: [
      { label: "Sütun matrisi ve eliminasyon", detail: "$$\\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix} \\xrightarrow{R_2 - 2R_1} \\begin{bmatrix} 1 & 3 \\\\ 0 & -2 \\end{bmatrix}$$" },
      { label: "Sonuç", detail: "$\\operatorname{rank} = 2 = k$ olduğundan bağımsızdır. ($\\det = -2 \\neq 0$.)" }
    ],
    answer: "Evet, **lineer bağımsızdır**."
  },
  {
    id: "h12-ek-11",
    week: 12,
    category: "Ekstra Alıştırma",
    code: "Ekstra 11",
    slide: 43,
    topic: "Lineer Bağımsızlık",
    title: "Paralel İki Vektör",
    question: "$\\vec{v}_1 = (1, 1)$ ve $\\vec{v}_2 = (2, 2)$ vektörleri lineer bağımsız mıdır?",
    hint: "$\\vec{v}_2 = 2\\vec{v}_1$ ilişkisine dikkat et!",
    steps: [
      { label: "Sütun matrisi ve eliminasyon", detail: "$$\\begin{bmatrix} 1 & 2 \\\\ 1 & 2 \\end{bmatrix} \\xrightarrow{R_2 - R_1} \\begin{bmatrix} 1 & 2 \\\\ 0 & 0 \\end{bmatrix}$$" },
      { label: "Sonuç", detail: "$\\operatorname{rank} = 1 < 2 = k$. Ayrıca $\\vec{v}_2 = 2\\vec{v}_1$." }
    ],
    answer: "Hayır, **lineer bağımlıdır**."
  },
  {
    id: "h12-ek-12",
    week: 12,
    category: "Ekstra Alıştırma",
    code: "Ekstra 12",
    slide: 44,
    topic: "Gauss-Jordan (RREF)",
    title: "2 Denklem, 3 Bilinmeyen Çözüm Kümesi",
    question: "$\\begin{cases} x + y + z = 3 \\\\ x - y + z = 1 \\end{cases}$ sisteminin çözüm kümesini bulunuz.",
    hint: "RREF'e indirge; pivot olmayan sütun ($z$) serbest değişkendir.",
    steps: [
      { label: "$R_2 \\leftarrow R_2 - R_1$", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\\\ 0 & -2 & 0 & -2 \\end{array}\\right]$$" },
      { label: "$R_2 \\leftarrow -\\frac{1}{2}R_2$", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\\\ 0 & 1 & 0 & 1 \\end{array}\\right]$$" },
      { label: "$R_1 \\leftarrow R_1 - R_2$ (RREF)", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 0 & 1 & 2 \\\\ 0 & 1 & 0 & 1 \\end{array}\\right]$$" },
      { label: "Serbest değişken $z = t$", detail: "$y = 1$ (sabit!) ve $x + t = 2 \\implies x = 2 - t$." }
    ],
    answer: "$\\{(2 - t, \\; 1, \\; t) : t \\in \\mathbb{R}\\}$"
  },
  {
    id: "h12-ek-13",
    week: 12,
    category: "Ekstra Alıştırma",
    code: "Ekstra 13",
    slide: 45,
    topic: "Rank",
    title: "Üst Üçgen Matrisin Rankı",
    question: "$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 0 & 0 & 1 \\end{bmatrix}$ matrisinin rankını bulunuz.",
    hint: "Matris zaten üst üçgen eşelon formunda! Köşegendeki sıfır olmayan elemanları say.",
    steps: [
      { label: "Pivotları işaretle", detail: "1. satırda $1$, 2. satırda $1$, 3. satırda $1$ olmak üzere her satırda pivot vardır." }
    ],
    answer: "$\\operatorname{rank}(A) = 3$"
  },
  {
    id: "h12-ek-14",
    week: 12,
    category: "Ekstra Alıştırma",
    code: "Ekstra 14",
    slide: 46,
    topic: "Rank",
    title: "Tüm Elemanları 1 Olan Matris",
    question: "$A = \\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 1 & 1 \\\\ 1 & 1 & 1 \\end{bmatrix}$ matrisinin rankını bulunuz.",
    hint: "2. ve 3. satırdan 1. satırı çıkar.",
    steps: [
      { label: "$R_2 \\leftarrow R_2 - R_1$, $R_3 \\leftarrow R_3 - R_1$", detail: "$$\\begin{bmatrix} 1 & 1 & 1 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$$" },
      { label: "Pivot say", detail: "Yalnızca $1$ adet sıfır olmayan satır vardır." }
    ],
    answer: "$\\operatorname{rank}(A) = 1$"
  },
  {
    id: "h12-ek-15",
    week: 12,
    category: "Ekstra Alıştırma",
    code: "Ekstra 15",
    slide: 47,
    topic: "Çözüm Durumları",
    title: "Paralel Doğrular (Çözüm Yok)",
    question: "$\\begin{cases} x + 2y = 4 \\\\ 2x + 4y = 9 \\end{cases}$ sistemini çözünüz.",
    hint: "$R_2 \\leftarrow R_2 - 2R_1$ uygula.",
    steps: [
      { label: "$R_2 \\leftarrow R_2 - 2R_1$", detail: "$$\\left[\\begin{array}{cc|c} 1 & 2 & 4 \\\\ 0 & 0 & 1 \\end{array}\\right]$$" },
      { label: "Yorum", detail: "2. satır $0 = 1$ çelişkisi veriyor. $\\operatorname{rank}(A) = 1 < 2 = \\operatorname{rank}([A|b])$." }
    ],
    answer: "Çözüm yok"
  },
  {
    id: "h12-ek-16",
    week: 12,
    category: "Ekstra Alıştırma",
    code: "Ekstra 16",
    slide: 48,
    topic: "Rank",
    title: "Tekil 2×2 Matrisin Rankı",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$ matrisinin rankını bulunuz.",
    hint: "2. satır 1. satırın 2 katıdır.",
    steps: [
      { label: "$R_2 \\leftarrow R_2 - 2R_1$", detail: "$$\\begin{bmatrix} 1 & 2 \\\\ 0 & 0 \\end{bmatrix}$$" },
      { label: "Sonuç", detail: "Sadece $1$ pivot var." }
    ],
    answer: "$\\operatorname{rank}(A) = 1$"
  },
  {
    id: "h12-ek-17",
    week: 12,
    category: "Ekstra Alıştırma",
    code: "Ekstra 17",
    slide: 49,
    topic: "Lineer Bağımsızlık",
    title: "Toplam İlişkisi Olan 3 Vektör",
    question: "$\\vec{v}_1 = (1, 0, 1)$, $\\vec{v}_2 = (0, 1, 1)$, $\\vec{v}_3 = (1, 1, 2)$ vektörleri lineer bağımsız mıdır?",
    hint: "$\\vec{v}_1 + \\vec{v}_2$ neye eşit? Hemen gör!",
    steps: [
      { label: "Sütun matrisi ve $R_3 \\leftarrow R_3 - R_1 - R_2$", detail: "$$\\begin{bmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\\\ 1 & 1 & 2 \\end{bmatrix} \\longrightarrow \\begin{bmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 0 \\end{bmatrix}$$" },
      { label: "Sonuç", detail: "$\\operatorname{rank}(A) = 2 < 3 = k$. Açıkça $\\vec{v}_3 = \\vec{v}_1 + \\vec{v}_2$." }
    ],
    answer: "Hayır, **lineer bağımlıdır** ($\\vec{v}_3 = \\vec{v}_1 + \\vec{v}_2$)."
  },
  {
    id: "h12-ek-18",
    week: 12,
    category: "Ekstra Alıştırma",
    code: "Ekstra 18",
    slide: 50,
    topic: "Gauss-Jordan (RREF)",
    title: "3 Bilinmeyenli Parametrik Çözüm",
    question: "$\\begin{cases} x - y + z = 0 \\\\ 2x + y - z = 1 \\end{cases}$ sisteminin çözüm kümesini bulunuz.",
    hint: "RREF'e indirge; $y$ pivot, $z = t$ serbest değişken olsun.",
    steps: [
      { label: "$R_2 \\leftarrow R_2 - 2R_1$", detail: "$$\\left[\\begin{array}{ccc|c} 1 & -1 & 1 & 0 \\\\ 0 & 3 & -3 & 1 \\end{array}\\right]$$" },
      { label: "$R_2 \\leftarrow \\frac{1}{3}R_2$", detail: "$$\\left[\\begin{array}{ccc|c} 1 & -1 & 1 & 0 \\\\ 0 & 1 & -1 & 1/3 \\end{array}\\right]$$" },
      { label: "$R_1 \\leftarrow R_1 + R_2$ (RREF)", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 0 & 0 & 1/3 \\\\ 0 & 1 & -1 & 1/3 \\end{array}\\right]$$" },
      { label: "Genel çözüm ($z = t$)", detail: "$x = \\frac{1}{3}$ (sabit!), $y - t = \\frac{1}{3} \\implies y = \\frac{1}{3} + t$." }
    ],
    answer: "$\\left\\{\\left(\\frac{1}{3}, \\; \\frac{1}{3} + t, \\; t\\right) : t \\in \\mathbb{R}\\right\\}$"
  },
  {
    id: "h12-ek-19",
    week: 12,
    category: "Ekstra Alıştırma",
    code: "Ekstra 19",
    slide: 51,
    topic: "Homojen Sistem (Ax=0)",
    title: "Tam Ranklı Homojen Sistem",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$ matrisi için $Ax = 0$ sisteminin çözüm kümesini bulunuz.",
    hint: "$\\operatorname{rank}(A) = 2 = n$ ise homojen sistemin yalnızca sıfır (trivial) çözümü vardır.",
    steps: [
      { label: "Genişletilmiş matris ve eliminasyon", detail: "$$\\left[\\begin{array}{cc|c} 1 & 2 & 0 \\\\ 2 & 1 & 0 \\end{array}\\right] \\xrightarrow{R_2 - 2R_1} \\left[\\begin{array}{cc|c} 1 & 2 & 0 \\\\ 0 & -3 & 0 \\end{array}\\right]$$" },
      { label: "Geri yerine koyma", detail: "$-3y = 0 \\implies y = 0$. Sonra $x + 2(0) = 0 \\implies x = 0$." }
    ],
    answer: "Tek (trivial) çözüm: $\\left\\{\\begin{bmatrix} 0 \\\\ 0 \\end{bmatrix}\\right\\}$"
  },
  {
    id: "h12-ek-20",
    week: 12,
    category: "Ekstra Alıştırma",
    code: "Ekstra 20",
    slide: 52,
    topic: "Homojen Sistem (Ax=0)",
    title: "Tekil Matrisle Homojen Sistem",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$ matrisi için $Ax = 0$ sisteminin çözüm kümesini bulunuz.",
    hint: "Rank $1 < 2$ olduğu için sonsuz tane sıfır-dışı çözüm vardır (null space = sıfır uzayı!).",
    steps: [
      { label: "Eliminasyon ($R_2 \\leftarrow R_2 - 2R_1$)", detail: "$$\\left[\\begin{array}{cc|c} 1 & 2 & 0 \\\\ 0 & 0 & 0 \\end{array}\\right]$$" },
      { label: "Serbest değişken $x_2 = t$", detail: "$x_1 + 2t = 0 \\implies x_1 = -2t$." }
    ],
    answer: "Sonsuz çözüm: $\\left\\{t\\begin{bmatrix} -2 \\\\ 1 \\end{bmatrix} : t \\in \\mathbb{R}\\right\\}$"
  },

  // =========================================================================
  // ÇALIŞMA ALIŞTIRMALARI 1 - 4 (Her biri 3 soru = 12 soru)
  // =========================================================================
  {
    id: "h12-cal-1-1",
    week: 12,
    category: "Çalışma Alıştırması",
    code: "Çalışma 1 - Soru 1",
    slide: 53,
    topic: "Gauss Eliminasyonu",
    title: "Strang 2.1 — İki Bilinmeyenli Gauss",
    question: "$\\begin{cases} x + y = 3 \\\\ 2x - y = 0 \\end{cases}$ sistemini Gauss eliminasyonu ile çözünüz.",
    hint: "$R_2 \\leftarrow R_2 - 2R_1$ ile $x$'i yok et.",
    steps: [
      { label: "Eliminasyon", detail: "$$\\left[\\begin{array}{cc|c} 1 & 1 & 3 \\\\ 2 & -1 & 0 \\end{array}\\right] \\xrightarrow{R_2 - 2R_1} \\left[\\begin{array}{cc|c} 1 & 1 & 3 \\\\ 0 & -3 & -6 \\end{array}\\right]$$" },
      { label: "Geri yerine koyma", detail: "$-3y = -6 \\implies y = 2$. $x + 2 = 3 \\implies x = 1$." }
    ],
    answer: "$x = 1, \\; y = 2$"
  },
  {
    id: "h12-cal-1-2",
    week: 12,
    category: "Çalışma Alıştırması",
    code: "Çalışma 1 - Soru 2",
    slide: 53,
    topic: "Gauss Eliminasyonu",
    title: "Strang 2.1 — Kesirli Çözümlü 2×2 Sistem",
    question: "$\\begin{cases} 2x + 3y = 8 \\\\ x - y = 1 \\end{cases}$ sistemini çözünüz.",
    hint: "Kesirden kaçmak için $R_1 \\leftrightarrow R_2$ ile başla.",
    steps: [
      { label: "$R_1 \\leftrightarrow R_2$ ve $R_2 \\leftarrow R_2 - 2R_1$", detail: "$$\\left[\\begin{array}{cc|c} 1 & -1 & 1 \\\\ 2 & 3 & 8 \\end{array}\\right] \\longrightarrow \\left[\\begin{array}{cc|c} 1 & -1 & 1 \\\\ 0 & 5 & 6 \\end{array}\\right]$$" },
      { label: "Geri yerine koyma", detail: "$y = \\frac{6}{5}$. $x = 1 + \\frac{6}{5} = \\frac{11}{5}$." }
    ],
    answer: "$x = \\frac{11}{5}, \\; y = \\frac{6}{5}$"
  },
  {
    id: "h12-cal-1-3",
    week: 12,
    category: "Çalışma Alıştırması",
    code: "Çalışma 1 - Soru 3",
    slide: 53,
    topic: "Gauss Eliminasyonu",
    title: "Strang 2.1 — 3×3 Sistem Çözümü",
    question: "$\\begin{cases} x + 2y + z = 4 \\\\ 2x - y + z = 1 \\\\ x + y - z = 0 \\end{cases}$ sistemini çözünüz.",
    hint: "1. sütunda $R_2 - 2R_1$ ve $R_3 - R_1$ ile başla.",
    steps: [
      { label: "1. sütunu sıfırla ($R_2 - 2R_1$, $R_3 - R_1$)", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 2 & 1 & 4 \\\\ 0 & -5 & -1 & -7 \\\\ 0 & -1 & -2 & -4 \\end{array}\\right]$$" },
      { label: "$R_2 \\leftrightarrow R_3$ ve $R_2 \\leftarrow -R_2$", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 2 & 1 & 4 \\\\ 0 & 1 & 2 & 4 \\\\ 0 & -5 & -1 & -7 \\end{array}\\right]$$" },
      { label: "$R_3 \\leftarrow R_3 + 5R_2$", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 2 & 1 & 4 \\\\ 0 & 1 & 2 & 4 \\\\ 0 & 0 & 9 & 13 \\end{array}\\right]$$" },
      { label: "Geri yerine koyma", detail: "$z = \\frac{13}{9}$.<br>$y = 4 - \\frac{26}{9} = \\frac{10}{9}$.<br>$x = 4 - 2\\left(\\frac{10}{9}\\right) - \\frac{13}{9} = \\frac{36 - 20 - 13}{9} = \\frac{3}{9} = \\frac{1}{3}$." }
    ],
    answer: "$x = \\frac{1}{3}, \\; y = \\frac{10}{9}, \\; z = \\frac{13}{9}$"
  },
  {
    id: "h12-cal-2-1",
    week: 12,
    category: "Çalışma Alıştırması",
    code: "Çalışma 2 - Soru 1",
    slide: 54,
    topic: "Gauss-Jordan (RREF)",
    title: "Strang 2.2 — Eksik Denklemde Çözüm Kümesi",
    question: "$\\begin{cases} x + y + z = 1 \\\\ x - y + z = 1 \\end{cases}$ sisteminin çözüm kümesini bulunuz.",
    hint: "İki denklemi çıkarınca $y$'nin direkt $0$ çıktığını gör!",
    steps: [
      { label: "$R_2 \\leftarrow R_2 - R_1$ ve $R_2 \\leftarrow -\\frac{1}{2}R_2$", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 1 \\\\ 0 & 1 & 0 & 0 \\end{array}\\right]$$" },
      { label: "$R_1 \\leftarrow R_1 - R_2$", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 0 & 1 & 1 \\\\ 0 & 1 & 0 & 0 \\end{array}\\right]$$" },
      { label: "Genel çözüm ($z = t$)", detail: "$y = 0$, $x = 1 - t$." }
    ],
    answer: "$\\{(1 - t, \\; 0, \\; t) : t \\in \\mathbb{R}\\}$"
  },
  {
    id: "h12-cal-2-2",
    week: 12,
    category: "Çalışma Alıştırması",
    code: "Çalışma 2 - Soru 2",
    slide: 54,
    topic: "Rank",
    title: "Strang 2.2 — Klasik 1–9 Matrisinin Rankı",
    question: "$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 9 \\end{bmatrix}$ matrisinin rankını bulunuz.",
    hint: "Eliminasyonla son satırın tamamen sıfırlandığını göster!",
    steps: [
      { label: "$R_2 - 4R_1$ ve $R_3 - 7R_1$", detail: "$$\\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & -3 & -6 \\\\ 0 & -6 & -12 \\end{bmatrix}$$" },
      { label: "$R_3 \\leftarrow R_3 - 2R_2$", detail: "$$\\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & -3 & -6 \\\\ 0 & 0 & 0 \\end{bmatrix}$$" },
      { label: "Pivot say", detail: "$2$ adet sıfır olmayan satır (pivot) var." }
    ],
    answer: "$\\operatorname{rank}(A) = 2$"
  },
  {
    id: "h12-cal-2-3",
    week: 12,
    category: "Çalışma Alıştırması",
    code: "Çalışma 2 - Soru 3",
    slide: 54,
    topic: "Çözüm Durumları",
    title: "Strang 2.2 — Katı Olan İki Denklem",
    question: "$\\begin{cases} 2x + 4y = 6 \\\\ x + 2y = 3 \\end{cases}$ sisteminin çözüm durumunu belirleyiniz.",
    hint: "1. denklem 2. denklemin tam 2 katı!",
    steps: [
      { label: "$R_1 \\leftarrow R_1 - 2R_2$ ve satır sırası", detail: "$$\\left[\\begin{array}{cc|c} 1 & 2 & 3 \\\\ 0 & 0 & 0 \\end{array}\\right]$$" },
      { label: "Sonuç", detail: "$\\operatorname{rank}(A) = \\operatorname{rank}([A|b]) = 1 < 2 = n \\implies$ **sonsuz çözüm** ($x = 3 - 2t, y = t$)." }
    ],
    answer: "Sonsuz çözüm"
  },
  {
    id: "h12-cal-3-1",
    week: 12,
    category: "Çalışma Alıştırması",
    code: "Çalışma 3 - Soru 1",
    slide: 55,
    topic: "Lineer Bağımsızlık",
    title: "Strang 2.3 — (1,2,3), (4,5,6), (7,8,9) Vektörleri",
    question: "$\\vec{v}_1 = (1, 2, 3)$, $\\vec{v}_2 = (4, 5, 6)$, $\\vec{v}_3 = (7, 8, 9)$ vektörleri lineer bağımsız mıdır?",
    hint: "Orta vektörün 2 katı ile uç vektörlerin toplamını karşılaştır: $2\\vec{v}_2$ vs. $\\vec{v}_1 + \\vec{v}_3$!",
    steps: [
      { label: "Sütun matrisi ve rank", detail: "$A = \\begin{bmatrix} 1 & 4 & 7 \\\\ 2 & 5 & 8 \\\\ 3 & 6 & 9 \\end{bmatrix}$. Çalışma 2-2'deki matrisin transpozudur; $\\operatorname{rank}(A) = \\operatorname{rank}(A^T) = 2 < 3 = k$." },
      { label: "Açık ilişki", detail: "$\\vec{v}_1 - 2\\vec{v}_2 + \\vec{v}_3 = (1-8+7,\\; 2-10+8,\\; 3-12+9) = (0,0,0)$!" }
    ],
    answer: "Hayır, **lineer bağımlıdır** ($\\operatorname{rank} = 2 < 3$)."
  },
  {
    id: "h12-cal-3-2",
    week: 12,
    category: "Çalışma Alıştırması",
    code: "Çalışma 3 - Soru 2",
    slide: 55,
    topic: "Rank",
    title: "Strang 2.3 — Birlerden Oluşan 2×2 Matris",
    question: "$A = \\begin{bmatrix} 1 & 1 \\\\ 1 & 1 \\end{bmatrix}$ matrisinin rankını bulunuz.",
    hint: "İki satır birebir aynı!",
    steps: [
      { label: "$R_2 \\leftarrow R_2 - R_1$", detail: "$$\\begin{bmatrix} 1 & 1 \\\\ 0 & 0 \\end{bmatrix}$$" }
    ],
    answer: "$\\operatorname{rank}(A) = 1$"
  },
  {
    id: "h12-cal-3-3",
    week: 12,
    category: "Çalışma Alıştırması",
    code: "Çalışma 3 - Soru 3",
    slide: 55,
    topic: "Çözüm Durumları",
    title: "Strang 2.3 — Tutarsız 2×2 Sistem",
    question: "$\\begin{cases} x + y = 2 \\\\ x + y = 3 \\end{cases}$ sisteminin çözüm durumunu belirleyiniz.",
    hint: "$R_2 \\leftarrow R_2 - R_1$ yap.",
    steps: [
      { label: "Eliminasyon", detail: "$$\\left[\\begin{array}{cc|c} 1 & 1 & 2 \\\\ 0 & 0 & 1 \\end{array}\\right]$$" },
      { label: "Sonuç", detail: "$0 = 1$ çelişkisi! $\\operatorname{rank}(A) = 1 < 2 = \\operatorname{rank}([A|b])$." }
    ],
    answer: "Çözüm yok"
  },
  {
    id: "h12-cal-4-1",
    week: 12,
    category: "Çalışma Alıştırması",
    code: "Çalışma 4 - Soru 1",
    slide: 56,
    topic: "Gauss-Jordan (RREF)",
    title: "Strang 2.4 — Bağımlı 3. Denklemli 3×3 Sistem",
    question: "$\\begin{cases} x + 2y + 3z = 1 \\\\ 2x + 5y + 7z = 2 \\\\ 3x + 7y + 10z = 3 \\end{cases}$ sistemini çözünüz.",
    hint: "1. ve 2. denklemi toplayınca ne elde ediyorsun?",
    steps: [
      { label: "$R_2 - 2R_1$ ve $R_3 - 3R_1$", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 2 & 3 & 1 \\\\ 0 & 1 & 1 & 0 \\\\ 0 & 1 & 1 & 0 \\end{array}\\right]$$" },
      { label: "$R_3 - R_2$ ve $R_1 - 2R_2$ (RREF)", detail: "$$\\left[\\begin{array}{ccc|c} 1 & 0 & 1 & 1 \\\\ 0 & 1 & 1 & 0 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right]$$" },
      { label: "Serbest değişken $z = t$", detail: "$x = 1 - t$, $\\; y = -t$, $\\; z = t$." }
    ],
    answer: "Sonsuz çözüm: $\\{(1 - t, \\; -t, \\; t) : t \\in \\mathbb{R}\\}$"
  },
  {
    id: "h12-cal-4-2",
    week: 12,
    category: "Çalışma Alıştırması",
    code: "Çalışma 4 - Soru 2",
    slide: 56,
    topic: "Rank",
    title: "Strang 2.4 — Simetrik 2×2 Matrisin Rankı",
    question: "$A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$ matrisinin rankını bulunuz.",
    hint: "$R_1 \\leftrightarrow R_2$ ve $R_2 - 2R_1$ uygula.",
    steps: [
      { label: "Eliminasyon", detail: "$$\\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix} \\xrightarrow{R_2 - 2R_1} \\begin{bmatrix} 1 & 2 \\\\ 0 & -3 \\end{bmatrix}$$" },
      { label: "Pivot say", detail: "$2$ pivot var." }
    ],
    answer: "$\\operatorname{rank}(A) = 2$"
  },
  {
    id: "h12-cal-4-3",
    week: 12,
    category: "Çalışma Alıştırması",
    code: "Çalışma 4 - Soru 3",
    slide: 56,
    topic: "Lineer Bağımsızlık",
    title: "Strang 2.4 — $\\mathbb{R}^3$'te İki Standart Vektör",
    question: "$\\vec{v}_1 = (1, 0, 0)$ ve $\\vec{v}_2 = (0, 1, 0)$ vektörleri lineer bağımsız mıdır?",
    hint: "Dikkat! Vektör sayısı $k=2$'dir (ortam boyutu $3$ olsa bile rankı $k=2$ ile kıyasla!).",
    steps: [
      { label: "Sütun matrisi", detail: "$$A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$$" },
      { label: "Rankı $k$ ile kıyasla", detail: "$2$ pivot vardır: $\\operatorname{rank}(A) = 2 = k$. Bu yüzden vektörler lineer bağımsızdır." }
    ],
    answer: "Evet, **lineer bağımsızdır** ($\\operatorname{rank} = 2 = k$)."
  }
];
