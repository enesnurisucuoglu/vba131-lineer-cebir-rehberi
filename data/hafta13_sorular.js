window.VBA131_DATA = window.VBA131_DATA || {};
window.VBA131_DATA.hafta13Sorular = [
  // =========================================================================
  // ÖRNEKLER 1 - 15
  // =========================================================================
  {
    id: "h13-ornek-1",
    week: 13,
    category: "Örnek",
    code: "Örnek 1",
    slide: 9,
    topic: "2×2 Ters Matris",
    title: "2×2 Matrisin Tersini Bulma",
    question: "$A = \\begin{bmatrix} 4 & 2 \\\\ 3 & 1 \\end{bmatrix}$ matrisinin tersini bulunuz.",
    hint: "Formül: $A^{-1} = \\frac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$.",
    steps: [
      { label: "Determinantı hesapla", detail: "$\\det(A) = 4(1) - 2(3) = 4 - 6 = -2 \\neq 0$ (tersi vardır)." },
      { label: "Köşegenleri düzenle", detail: "Ana köşegeni yer değiştir ($4 \\leftrightarrow 1$), yan köşegenin işaretini değiştir ($-2, -3$): $\\begin{bmatrix} 1 & -2 \\\\ -3 & 4 \\end{bmatrix}$." },
      { label: "Determinanta böl", detail: "$$A^{-1} = \\frac{1}{-2}\\begin{bmatrix} 1 & -2 \\\\ -3 & 4 \\end{bmatrix} = \\begin{bmatrix} -1/2 & 1 \\\\ 3/2 & -2 \\end{bmatrix}$$" }
    ],
    answer: "$A^{-1} = \\begin{bmatrix} -1/2 & 1 \\\\ 3/2 & -2 \\end{bmatrix}$"
  },
  {
    id: "h13-ornek-2",
    week: 13,
    category: "Örnek",
    code: "Örnek 2",
    slide: 10,
    topic: "Tekil Matris",
    title: "Ters Matris Yok (Tekil)",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$ matrisinin tersini bulunuz.",
    hint: "Önce her zaman determinantı kontrol et!",
    steps: [
      { label: "Determinantı hesapla", detail: "$\\det(A) = 1(4) - 2(2) = 4 - 4 = 0$." },
      { label: "Yorum", detail: "$0$'a bölme yapılamadığı için matris **tekildir (singüler)** ve tersi **yoktur** (2. satır 1. satırın tam $2$ katıdır)." }
    ],
    answer: "Tersi yoktur (tekil matris, $\\det(A) = 0$)."
  },
  {
    id: "h13-ornek-3",
    week: 13,
    category: "Örnek",
    code: "Örnek 3",
    slide: 11,
    topic: "2×2 Ters Matris",
    title: "Birim Matrisin Tersi",
    question: "$I = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$ matrisinin tersini bulunuz.",
    hint: "Birim matrisi kendisiyle çarpınca ne çıkar?",
    steps: [
      { label: "Determinant ve formül", detail: "$\\det(I) = 1(1) - 0(0) = 1$. $I^{-1} = \\frac{1}{1}\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I$." },
      { label: "Sezgi", detail: "$I \\cdot I = I$ olduğundan birim matrisin tersi **kendisidir**." }
    ],
    answer: "$I^{-1} = I = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$"
  },
  {
    id: "h13-ornek-4",
    week: 13,
    category: "Örnek",
    code: "Örnek 4",
    slide: 13,
    topic: "3×3 Ters Matris",
    title: "Kofaktör Yöntemiyle 3×3 Ters Matris",
    question: "$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 5 & 6 & 0 \\end{bmatrix}$ matrisinin tersini kofaktör (adjugate) yöntemiyle bulunuz.",
    hint: "1) $\\det(A)$, 2) 9 kofaktörün tamamı $C_{ij}=(-1)^{i+j}\\det(M_{ij})$, 3) Transpoz $\\operatorname{adj}(A)=C^T$, 4) $\\frac{1}{\\det(A)}\\operatorname{adj}(A)$.",
    steps: [
      { label: "Adım 1: Determinantı hesapla (1. satıra göre)", detail: "$\\det(A) = 1(0-24) - 2(0-20) + 3(0-5) = -24 + 40 - 15 = 1 \\neq 0$ (tersi var!)." },
      { label: "Adım 2a: 1. satır kofaktörleri ($+, -, +$)", detail: "$C_{11} = +\\det\\begin{bmatrix} 1 & 4 \\\\ 6 & 0 \\end{bmatrix} = -24$<br>$C_{12} = -\\det\\begin{bmatrix} 0 & 4 \\\\ 5 & 0 \\end{bmatrix} = -(-20) = 20$<br>$C_{13} = +\\det\\begin{bmatrix} 0 & 1 \\\\ 5 & 6 \\end{bmatrix} = -5$" },
      { label: "Adım 2b: 2. satır kofaktörleri ($-, +, -$)", detail: "$C_{21} = -\\det\\begin{bmatrix} 2 & 3 \\\\ 6 & 0 \\end{bmatrix} = -(-18) = 18$<br>$C_{22} = +\\det\\begin{bmatrix} 1 & 3 \\\\ 5 & 0 \\end{bmatrix} = -15$<br>$C_{23} = -\\det\\begin{bmatrix} 1 & 2 \\\\ 5 & 6 \\end{bmatrix} = -(-4) = 4$" },
      { label: "Adım 2c: 3. satır kofaktörleri ($+, -, +$)", detail: "$C_{31} = +\\det\\begin{bmatrix} 2 & 3 \\\\ 1 & 4 \\end{bmatrix} = 5$<br>$C_{32} = -\\det\\begin{bmatrix} 1 & 3 \\\\ 0 & 4 \\end{bmatrix} = -4$<br>$C_{33} = +\\det\\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix} = 1$" },
      { label: "Adım 3: Kofaktör matrisi $C$ ve transpozu $\\operatorname{adj}(A) = C^T$", detail: "$$C = \\begin{bmatrix} -24 & 20 & -5 \\\\ 18 & -15 & 4 \\\\ 5 & -4 & 1 \\end{bmatrix} \\implies \\operatorname{adj}(A) = C^T = \\begin{bmatrix} -24 & 18 & 5 \\\\ 20 & -15 & -4 \\\\ -5 & 4 & 1 \\end{bmatrix}$$" },
      { label: "Adım 4: Determinanta böl ($\\det(A) = 1$)", detail: "$$A^{-1} = \\frac{1}{1}\\operatorname{adj}(A) = \\begin{bmatrix} -24 & 18 & 5 \\\\ 20 & -15 & -4 \\\\ -5 & 4 & 1 \\end{bmatrix}$$ Kontrol: $A\\cdot A^{-1} = I_3$ ✓" }
    ],
    answer: "$A^{-1} = \\begin{bmatrix} -24 & 18 & 5 \\\\ 20 & -15 & -4 \\\\ -5 & 4 & 1 \\end{bmatrix}$"
  },
  {
    id: "h13-ornek-5",
    week: 13,
    category: "Örnek",
    code: "Örnek 5",
    slide: 15,
    topic: "Ters Matrisle Sistem Çözümü",
    title: "2×2 Sistemi Ters Matris ile Çözme",
    question: "$\\begin{cases} x + 2y = 4 \\\\ 3x + 4y = 6 \\end{cases}$ sistemini ters matris ($x = A^{-1}b$) ile çözünüz.",
    hint: "Önce $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ matrisinin tersini bul, sonra $b = \\begin{bmatrix} 4 \\\\ 6 \\end{bmatrix}$ ile soldan çarp.",
    steps: [
      { label: "Matris formu $Ax = b$", detail: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}, \\quad b = \\begin{bmatrix} 4 \\\\ 6 \\end{bmatrix}$." },
      { label: "$A^{-1}$ matrisini bul", detail: "$\\det(A) = 4 - 6 = -2$. $A^{-1} = \\frac{1}{-2}\\begin{bmatrix} 4 & -2 \\\\ -3 & 1 \\end{bmatrix} = \\begin{bmatrix} -2 & 1 \\\\ 3/2 & -1/2 \\end{bmatrix}$." },
      { label: "$x = A^{-1}b$ çarpımını yap", detail: "$$\\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\frac{1}{-2}\\begin{bmatrix} 4 & -2 \\\\ -3 & 1 \\end{bmatrix}\\begin{bmatrix} 4 \\\\ 6 \\end{bmatrix} = \\frac{1}{-2}\\begin{bmatrix} 16 - 12 \\\\ -12 + 6 \\end{bmatrix} = \\frac{1}{-2}\\begin{bmatrix} 4 \\\\ -6 \\end{bmatrix} = \\begin{bmatrix} -2 \\\\ 3 \\end{bmatrix}$$" },
      { label: "Sağlama", detail: "$-2 + 2(3) = 4$ ✓ ve $3(-2) + 4(3) = 6$ ✓." }
    ],
    answer: "$x = -2, \\; y = 3$"
  },
  {
    id: "h13-ornek-6",
    week: 13,
    category: "Örnek",
    code: "Örnek 6",
    slide: 16,
    topic: "Ters Matris Doğrulama",
    title: "AA⁻¹ = I Doğrulaması",
    question: "$A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 3 \\end{bmatrix}$ matrisinin tersinin $A^{-1} = \\frac{1}{5}\\begin{bmatrix} 3 & -1 \\\\ -1 & 2 \\end{bmatrix}$ olduğunu doğrulayınız.",
    hint: "İki matrisi çarpıp birim matris $I_2 = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$ çıktığını göster.",
    steps: [
      { label: "Matris çarpımını kur", detail: "$$AA^{-1} = \\frac{1}{5}\\begin{bmatrix} 2 & 1 \\\\ 1 & 3 \\end{bmatrix}\\begin{bmatrix} 3 & -1 \\\\ -1 & 2 \\end{bmatrix}$$" },
      { label: "Satır × sütun hesapla", detail: "$$= \\frac{1}{5}\\begin{bmatrix} 2(3)+1(-1) & 2(-1)+1(2) \\\\ 1(3)+3(-1) & 1(-1)+3(2) \\end{bmatrix} = \\frac{1}{5}\\begin{bmatrix} 5 & 0 \\\\ 0 & 5 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I$$" }
    ],
    answer: "$AA^{-1} = I_2$ olduğundan doğrulanmıştır ✓"
  },
  {
    id: "h13-ornek-7",
    week: 13,
    category: "Örnek",
    code: "Örnek 7",
    slide: 22,
    topic: "2×2 Determinant",
    title: "Temel 2×2 Determinant",
    question: "$A = \\begin{bmatrix} 2 & 5 \\\\ 1 & 3 \\end{bmatrix}$ matrisinin determinantını bulunuz.",
    hint: "$ad - bc$ formülünü uygula.",
    steps: [
      { label: "Hesapla", detail: "$\\det(A) = 2(3) - 5(1) = 6 - 5 = 1$." }
    ],
    answer: "$\\det(A) = 1$"
  },
  {
    id: "h13-ornek-8",
    week: 13,
    category: "Örnek",
    code: "Örnek 8",
    slide: 23,
    topic: "2×2 Determinant",
    title: "Sıfır Determinantlı 2×2 Matris",
    question: "$A = \\begin{bmatrix} 4 & 8 \\\\ 1 & 2 \\end{bmatrix}$ matrisinin determinantını bulunuz.",
    hint: "1. satır 2. satırın tam $4$ katı!",
    steps: [
      { label: "Hesapla", detail: "$\\det(A) = 4(2) - 8(1) = 8 - 8 = 0$." }
    ],
    answer: "$\\det(A) = 0$ (tekil matris)"
  },
  {
    id: "h13-ornek-9",
    week: 13,
    category: "Örnek",
    code: "Örnek 9",
    slide: 24,
    topic: "3×3 Determinant",
    title: "Sarrus Kuralı ile 3×3 Determinant",
    question: "$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 9 \\end{bmatrix}$ matrisinin determinantını Sarrus kuralı ile bulunuz.",
    hint: "Sağa aşağı (+) ve sola aşağı (−) üçer çapraz çarpım!",
    steps: [
      { label: "Pozitif çaprazlar ($+$)", detail: "$1\\cdot 5\\cdot 9 + 2\\cdot 6\\cdot 7 + 3\\cdot 4\\cdot 8 = 45 + 84 + 96 = 225$." },
      { label: "Negatif çaprazlar ($-$)", detail: "$3\\cdot 5\\cdot 7 + 1\\cdot 6\\cdot 8 + 2\\cdot 4\\cdot 9 = 105 + 48 + 72 = 225$." },
      { label: "Fark", detail: "$\\det(A) = 225 - 225 = 0$." }
    ],
    answer: "$\\det(A) = 0$"
  },
  {
    id: "h13-ornek-10",
    week: 13,
    category: "Örnek",
    code: "Örnek 10",
    slide: 25,
    topic: "3×3 Determinant",
    title: "Kofaktör Açılımı ile 3×3 Determinant",
    question: "$B = \\begin{bmatrix} 2 & 0 & 1 \\\\ 1 & 3 & 2 \\\\ 0 & 1 & 4 \\end{bmatrix}$ matrisinin determinantını kofaktör açılımı ile bulunuz.",
    hint: "1. satırda $0$ var; 2. terim direkt sıfırlanır!",
    steps: [
      { label: "1. satıra göre aç ($+, -, +$)", detail: "$\\det(B) = 2\\det\\begin{bmatrix} 3 & 2 \\\\ 1 & 4 \\end{bmatrix} - 0\\det\\begin{bmatrix} 1 & 2 \\\\ 0 & 4 \\end{bmatrix} + 1\\det\\begin{bmatrix} 1 & 3 \\\\ 0 & 1 \\end{bmatrix}$" },
      { label: "Alt determinantları hesapla", detail: "$= 2(12 - 2) - 0 + 1(1 - 0) = 2(10) + 1 = 21$." }
    ],
    answer: "$\\det(B) = 21$"
  },
  {
    id: "h13-ornek-11",
    week: 13,
    category: "Örnek",
    code: "Örnek 11",
    slide: 29,
    topic: "Determinant Özellikleri",
    title: "Skaler Katın Determinantı: det(2A)",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $\\det(A) = -2$. $2A$'nın determinantı nedir?",
    hint: "Dikkat! $\\det(cA) = c^n \\det(A)$ ($n = 2$).",
    steps: [
      { label: "Özellik kullan", detail: "$A$ bir $2\\times 2$ matris ($n=2$): $\\det(2A) = 2^2 \\det(A) = 4(-2) = -8$." },
      { label: "Doğrulama", detail: "$2A = \\begin{bmatrix} 2 & 4 \\\\ 6 & 8 \\end{bmatrix} \\implies 2(8) - 4(6) = 16 - 24 = -8$ ✓" }
    ],
    answer: "$\\det(2A) = -8$"
  },
  {
    id: "h13-ornek-12",
    week: 13,
    category: "Örnek",
    code: "Örnek 12",
    slide: 30,
    topic: "Determinant Özellikleri",
    title: "Çarpım Determinantı: det(AB)",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 2 & 0 \\\\ 1 & 3 \\end{bmatrix}$. $\\det(AB)$ nedir?",
    hint: "Matrisleri çarpmadan önce $\\det(AB) = \\det(A)\\cdot\\det(B)$ özelliğini kullan!",
    steps: [
      { label: "Ayrı ayrı determinantları bul", detail: "$\\det(A) = 1(4) - 2(3) = -2$. $\\; \\det(B) = 2(3) - 0(1) = 6$." },
      { label: "Çarp", detail: "$\\det(AB) = (-2) \\cdot 6 = -12$." }
    ],
    answer: "$\\det(AB) = -12$"
  },
  {
    id: "h13-ornek-13",
    week: 13,
    category: "Örnek",
    code: "Örnek 13",
    slide: 31,
    topic: "Determinant Özellikleri",
    title: "Ters Matris Determinantı: det(A⁻¹)",
    question: "$A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 3 \\end{bmatrix}$. $\\det(A^{-1})$ nedir?",
    hint: "Tersini hesaplamaya gerek yok! $\\det(A^{-1}) = 1 / \\det(A)$.",
    steps: [
      { label: "$\\det(A)$ hesapla", detail: "$\\det(A) = 2(3) - 1(1) = 5$." },
      { label: "Özellik uygula", detail: "$\\det(A^{-1}) = \\frac{1}{\\det(A)} = \\frac{1}{5}$." }
    ],
    answer: "$\\det(A^{-1}) = \\frac{1}{5}$"
  },
  {
    id: "h13-ornek-14",
    week: 13,
    category: "Örnek",
    code: "Örnek 14",
    slide: 36,
    topic: "Terslenebilirlik",
    title: "3×3 Terslenebilirlik Kontrolü",
    question: "$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 5 & 6 & 0 \\end{bmatrix}$ matrisi terslenebilir mi?",
    hint: "Terslenebilirlik için $\\det(A) \\neq 0$ şartını kontrol et.",
    steps: [
      { label: "Determinantı bul", detail: "$\\det(A) = 1(0-24) - 2(0-20) + 3(0-5) = -24 + 40 - 15 = 1$." },
      { label: "Karar", detail: "$\\det(A) = 1 \\neq 0$ olduğu için $A$ **terslenebilirdir** (ve $\\operatorname{rank}(A)=3$)." }
    ],
    answer: "Evet, terslenebilirdir ($\\det(A) = 1 \\neq 0$)."
  },
  {
    id: "h13-ornek-15",
    week: 13,
    category: "Örnek",
    code: "Örnek 15",
    slide: 37,
    topic: "Tekil Matris",
    title: "3×3 Tekil Matris Kontrolü",
    question: "$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 9 \\end{bmatrix}$ matrisi terslenebilir mi?",
    hint: "Örnek 9'da bu matrisin determinantını bulmuştuk!",
    steps: [
      { label: "Determinantı kontrol et", detail: "Örnek 9'dan $\\det(A) = 225 - 225 = 0$ (ayrıca $R_1 + R_3 = 2R_2$, yani satırlar lineer bağımlıdır)." },
      { label: "Karar", detail: "$\\det(A) = 0$ olduğu için $A$ **tekildir (singüler)**, terslenemez." }
    ],
    answer: "Hayır, **tekildir** ve terslenemez ($\\det(A) = 0$)."
  },

  // =========================================================================
  // ALIŞTIRMALAR 1 - 5 (Strang Bölüm 4.1 - 4.3)
  // =========================================================================
  {
    id: "h13-al-1",
    week: 13,
    category: "Alıştırma",
    code: "Alıştırma 1 (Strang 4.1)",
    slide: 38,
    topic: "2×2 Determinant",
    title: "Strang 4.1 — Simetrik 2×2 Determinant",
    question: "$A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$ matrisinin determinantını bulunuz.",
    hint: "$ad - bc$ uygula.",
    steps: [
      { label: "Hesapla", detail: "$\\det(A) = 2(2) - 1(1) = 4 - 1 = 3$." }
    ],
    answer: "$\\det(A) = 3$"
  },
  {
    id: "h13-al-2",
    week: 13,
    category: "Alıştırma",
    code: "Alıştırma 2 (Strang 4.1)",
    slide: 39,
    topic: "Tekil Matris",
    title: "Strang 4.1 — Tekil 2×2 Ters Kontrolü",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 6 \\end{bmatrix}$ matrisinin tersini bulunuz.",
    hint: "Determinantı kontrol et!",
    steps: [
      { label: "Determinant", detail: "$\\det(A) = 1(6) - 2(3) = 6 - 6 = 0$." },
      { label: "Sonuç", detail: "Matris tekildir; tersi yoktur." }
    ],
    answer: "Tersi yoktur (tekil matris, $\\det(A) = 0$)."
  },
  {
    id: "h13-al-3",
    week: 13,
    category: "Alıştırma",
    code: "Alıştırma 3 (Strang 4.2)",
    slide: 40,
    topic: "3×3 Determinant",
    title: "Strang 4.2 — Bol Sıfırlı 3×3 Determinant",
    question: "$A = \\begin{bmatrix} 1 & 0 & 2 \\\\ 0 & 1 & 0 \\\\ 3 & 0 & 4 \\end{bmatrix}$ matrisinin determinantını bulunuz.",
    hint: "2. satıra (veya 2. sütuna) göre açılım yap — sadece tek bir terim kalır!",
    steps: [
      { label: "2. satıra göre kofaktör açılımı", detail: "2. satırda sadece $a_{22} = 1$ sıfırdan farklı (işareti $(-1)^{2+2} = +$).<br>$$\\det(A) = +1 \\cdot \\det\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} = 1(4 - 6) = -2$$" }
    ],
    answer: "$\\det(A) = -2$"
  },
  {
    id: "h13-al-4",
    week: 13,
    category: "Alıştırma",
    code: "Alıştırma 4 (Strang 4.2)",
    slide: 41,
    topic: "Üçgen Matris Determinantı",
    title: "Strang 4.2 — Üst Üçgen Matris",
    question: "$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 0 & 0 & 5 \\end{bmatrix}$ matrisinin determinantını bulunuz.",
    hint: "Üst üçgen matris: sadece ana köşegen elemanlarını çarp!",
    steps: [
      { label: "Köşegen çarpımı", detail: "$\\det(A) = 1 \\cdot 1 \\cdot 5 = 5$." }
    ],
    answer: "$\\det(A) = 5$"
  },
  {
    id: "h13-al-5",
    week: 13,
    category: "Alıştırma",
    code: "Alıştırma 5 (Strang 4.3)",
    slide: 42,
    topic: "Ters Matrisle Sistem Çözümü",
    title: "Strang 4.3 — Ters Matrisle 2×2 Sistem",
    question: "$\\begin{cases} 2x + y = 3 \\\\ x + 3y = 5 \\end{cases}$ sistemini ters matris ile çözünüz.",
    hint: "$A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 3 \\end{bmatrix}$ matrisinin tersini bulup $b = \\begin{bmatrix} 3 \\\\ 5 \\end{bmatrix}$ ile çarp.",
    steps: [
      { label: "$A^{-1}$ matrisini bul", detail: "$\\det(A) = 6 - 1 = 5$. $A^{-1} = \\frac{1}{5}\\begin{bmatrix} 3 & -1 \\\\ -1 & 2 \\end{bmatrix}$." },
      { label: "$x = A^{-1}b$", detail: "$$\\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\frac{1}{5}\\begin{bmatrix} 3(3) + (-1)(5) \\\\ (-1)(3) + 2(5) \\end{bmatrix} = \\frac{1}{5}\\begin{bmatrix} 4 \\\\ 7 \\end{bmatrix} = \\begin{bmatrix} 4/5 \\\\ 7/5 \\end{bmatrix}$$" }
    ],
    answer: "$x = \\frac{4}{5}, \\; y = \\frac{7}{5}$"
  },

  // =========================================================================
  // EKSTRA ALIŞTIRMALAR 6 - 20
  // =========================================================================
  {
    id: "h13-ek-6",
    week: 13,
    category: "Ekstra Alıştırma",
    code: "Ekstra 6",
    slide: 43,
    topic: "2×2 Ters Matris",
    title: "Klasik [[1,2],[3,4]] Ters Matrisi",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ matrisinin tersini bulunuz.",
    hint: "$\\det(A) = -2$.",
    steps: [
      { label: "Formülü uygula", detail: "$A^{-1} = \\frac{1}{-2}\\begin{bmatrix} 4 & -2 \\\\ -3 & 1 \\end{bmatrix} = \\begin{bmatrix} -2 & 1 \\\\ 3/2 & -1/2 \\end{bmatrix}$." }
    ],
    answer: "$A^{-1} = \\begin{bmatrix} -2 & 1 \\\\ 3/2 & -1/2 \\end{bmatrix}$"
  },
  {
    id: "h13-ek-7",
    week: 13,
    category: "Ekstra Alıştırma",
    code: "Ekstra 7",
    slide: 44,
    topic: "Üçgen Matris Determinantı",
    title: "2×2 Köşegen Matris Determinantı",
    question: "$A = \\begin{bmatrix} 2 & 0 \\\\ 0 & 3 \\end{bmatrix}$ matrisinin determinantını bulunuz.",
    hint: "Köşegen elemanlarını çarp.",
    steps: [
      { label: "Hesapla", detail: "$\\det(A) = 2 \\cdot 3 = 6$." }
    ],
    answer: "$\\det(A) = 6$"
  },
  {
    id: "h13-ek-8",
    week: 13,
    category: "Ekstra Alıştırma",
    code: "Ekstra 8",
    slide: 45,
    topic: "3×3 Determinant",
    title: "Son Elemanı 10 Olan 1–9 Matrisi",
    question: "$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 10 \\end{bmatrix}$ matrisinin determinantını bulunuz.",
    hint: "Örnek 9'dan tek farkı $a_{33} = 9$ yerine $10$ olması!",
    steps: [
      { label: "1. satıra göre kofaktör açılımı", detail: "$\\det(A) = 1(50 - 48) - 2(40 - 42) + 3(32 - 35)$<br>$= 1(2) - 2(-2) + 3(-3) = 2 + 4 - 9 = -3$." }
    ],
    answer: "$\\det(A) = -3$"
  },
  {
    id: "h13-ek-9",
    week: 13,
    category: "Ekstra Alıştırma",
    code: "Ekstra 9",
    slide: 46,
    topic: "Tekil Matris",
    title: "Tekil Matris Testi",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$ matrisi tekil midir?",
    hint: "$\\det(A) = 0$ mı kontrol et.",
    steps: [
      { label: "Determinant", detail: "$\\det(A) = 1(4) - 2(2) = 0$." }
    ],
    answer: "Evet, **tekildir** ($\\det(A) = 0$)."
  },
  {
    id: "h13-ek-10",
    week: 13,
    category: "Ekstra Alıştırma",
    code: "Ekstra 10",
    slide: 47,
    topic: "2×2 Ters Matris",
    title: "Birim Matrisin Determinantı ve Tersi",
    question: "$A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$ matrisinin determinantı ve tersi nedir?",
    hint: "$I_2$ için $\\det(I)=1$ ve $I^{-1}=I$.",
    steps: [
      { label: "Hesapla", detail: "$\\det(I) = 1\\cdot 1 - 0 = 1$ ve $I^{-1} = I$." }
    ],
    answer: "$\\det(A) = 1$, $\\; A^{-1} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$"
  },
  {
    id: "h13-ek-11",
    week: 13,
    category: "Ekstra Alıştırma",
    code: "Ekstra 11",
    slide: 48,
    topic: "Determinant Özellikleri",
    title: "det(3A) Hesabı (2×2)",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ için $\\det(3A)$ nedir?",
    hint: "$\\det(3A) = 3^2 \\det(A)$ ($9 \\times (-2)$)!",
    steps: [
      { label: "Özellik uygula", detail: "$\\det(A) = -2$. $n = 2$ olduğu için $\\det(3A) = 3^2 \\cdot (-2) = 9(-2) = -18$." }
    ],
    answer: "$\\det(3A) = -18$"
  },
  {
    id: "h13-ek-12",
    week: 13,
    category: "Ekstra Alıştırma",
    code: "Ekstra 12",
    slide: 49,
    topic: "Determinant Özellikleri",
    title: "Satır Değiştirme Matrisiyle det(AB)",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$. $\\det(AB)$ nedir?",
    hint: "$\\det(AB) = \\det(A)\\cdot\\det(B)$.",
    steps: [
      { label: "Determinantları bul ve çarp", detail: "$\\det(A) = 4 - 6 = -2$, $\\; \\det(B) = 0 - 1 = -1$.<br>$\\det(AB) = (-2)(-1) = 2$." }
    ],
    answer: "$\\det(AB) = 2$"
  },
  {
    id: "h13-ek-13",
    week: 13,
    category: "Ekstra Alıştırma",
    code: "Ekstra 13",
    slide: 50,
    topic: "Üçgen Matris Determinantı",
    title: "Birim Köşegenli Üst Üçgen Matris",
    question: "$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 0 & 0 & 1 \\end{bmatrix}$ matrisinin determinantı nedir?",
    hint: "Ana köşegen elemanlarını çarp.",
    steps: [
      { label: "Köşegen çarpımı", detail: "$\\det(A) = 1 \\cdot 1 \\cdot 1 = 1$." }
    ],
    answer: "$\\det(A) = 1$"
  },
  {
    id: "h13-ek-14",
    week: 13,
    category: "Ekstra Alıştırma",
    code: "Ekstra 14",
    slide: 51,
    topic: "Ters Matrisle Sistem Çözümü",
    title: "Ters Matrisle Ax = [1,1] Çözümü",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ matrisinin tersini kullanarak $Ax = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$ sistemini çözünüz.",
    hint: "Ekstra 6'da bulduğun $A^{-1}$ matrisini $\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$ ile çarp.",
    steps: [
      { label: "$A^{-1}$ ile çarp", detail: "$$x = A^{-1}b = \\frac{1}{-2}\\begin{bmatrix} 4 & -2 \\\\ -3 & 1 \\end{bmatrix}\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix} = \\frac{1}{-2}\\begin{bmatrix} 2 \\\\ -2 \\end{bmatrix} = \\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix}$$" },
      { label: "Sağlama", detail: "$-1 + 2(1) = 1$ ✓ ve $3(-1) + 4(1) = 1$ ✓." }
    ],
    answer: "$x = \\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix}$ ($x_1=-1, x_2=1$)"
  },
  {
    id: "h13-ek-15",
    week: 13,
    category: "Ekstra Alıştırma",
    code: "Ekstra 15",
    slide: 52,
    topic: "Terslenebilirlik",
    title: "Terslenebilirlik Testi (Pozitif)",
    question: "$A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$ matrisi terslenebilir mi?",
    hint: "$\\det(A) \\neq 0$ mı bak.",
    steps: [
      { label: "Determinant kontrolü", detail: "$\\det(A) = 4 - 1 = 3 \\neq 0$." }
    ],
    answer: "Evet, terslenebilirdir ($\\det(A) = 3 \\neq 0$)."
  },
  {
    id: "h13-ek-16",
    week: 13,
    category: "Ekstra Alıştırma",
    code: "Ekstra 16",
    slide: 53,
    topic: "Terslenebilirlik",
    title: "Terslenebilirlik Testi (Negatif)",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$ matrisi terslenebilir mi?",
    hint: "2. satır 1. satırın 2 katı!",
    steps: [
      { label: "Determinant kontrolü", detail: "$\\det(A) = 4 - 4 = 0$." }
    ],
    answer: "Hayır, **terslenemez** (tekil matris)."
  },
  {
    id: "h13-ek-17",
    week: 13,
    category: "Ekstra Alıştırma",
    code: "Ekstra 17",
    slide: 54,
    topic: "Üçgen Matris Determinantı",
    title: "3×3 Köşegen Matris",
    question: "$A = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 3 \\end{bmatrix}$ matrisinin determinantı nedir?",
    hint: "Köşegendeki sayıları çarp.",
    steps: [
      { label: "Köşegen çarpımı", detail: "$\\det(A) = 1 \\cdot 2 \\cdot 3 = 6$." }
    ],
    answer: "$\\det(A) = 6$"
  },
  {
    id: "h13-ek-18",
    week: 13,
    category: "Ekstra Alıştırma",
    code: "Ekstra 18",
    slide: 55,
    topic: "Determinant Özellikleri",
    title: "Transpozun Determinantı: det(Aᵀ)",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ matrisinin $\\det(A^T)$ değeri nedir?",
    hint: "$\\det(A^T) = \\det(A)$ özelliğini kullan.",
    steps: [
      { label: "Özellik kullan", detail: "$\\det(A^T) = \\det(A) = 1(4) - 2(3) = -2$." }
    ],
    answer: "$\\det(A^T) = -2$"
  },
  {
    id: "h13-ek-19",
    week: 13,
    category: "Ekstra Alıştırma",
    code: "Ekstra 19",
    slide: 56,
    topic: "3×3 Determinant",
    title: "2. Satırı Bol Sıfırlı Simetrik 3×3",
    question: "$A = \\begin{bmatrix} 1 & 0 & 2 \\\\ 0 & 1 & 0 \\\\ 2 & 0 & 1 \\end{bmatrix}$ matrisinin determinantı nedir?",
    hint: "2. satıra göre açılım yap!",
    steps: [
      { label: "2. satıra göre kofaktör açılımı", detail: "$\\det(A) = +1 \\cdot \\det\\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix} = 1(1 - 4) = -3$." }
    ],
    answer: "$\\det(A) = -3$"
  },
  {
    id: "h13-ek-20",
    week: 13,
    category: "Ekstra Alıştırma",
    code: "Ekstra 20",
    slide: 57,
    topic: "2×2 Ters Matris",
    title: "Tam Sayı Ters Matris",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 5 \\end{bmatrix}$ matrisinin tersini bulunuz.",
    hint: "$\\det(A) = 1$ çıktığı için kesir yok!",
    steps: [
      { label: "Determinant ve formül", detail: "$\\det(A) = 5 - 4 = 1$. $A^{-1} = \\frac{1}{1}\\begin{bmatrix} 5 & -2 \\\\ -2 & 1 \\end{bmatrix} = \\begin{bmatrix} 5 & -2 \\\\ -2 & 1 \\end{bmatrix}$." }
    ],
    answer: "$A^{-1} = \\begin{bmatrix} 5 & -2 \\\\ -2 & 1 \\end{bmatrix}$"
  },

  // =========================================================================
  // ÇALIŞMA ALIŞTIRMALARI 1 - 4 (Her biri 3 soru = 12 soru)
  // =========================================================================
  {
    id: "h13-cal-1-1",
    week: 13,
    category: "Çalışma Alıştırması",
    code: "Çalışma 1 - Soru 1",
    slide: 58,
    topic: "2×2 Determinant",
    title: "Strang 4.1 — 2×2 Determinant",
    question: "$A = \\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix}$ matrisinin determinantını bulunuz.",
    hint: "$1(4) - 3(2)$ hesapla.",
    steps: [
      { label: "Hesapla", detail: "$\\det(A) = 1(4) - 3(2) = 4 - 6 = -2$." }
    ],
    answer: "$\\det(A) = -2$"
  },
  {
    id: "h13-cal-1-2",
    week: 13,
    category: "Çalışma Alıştırması",
    code: "Çalışma 1 - Soru 2",
    slide: 58,
    topic: "2×2 Ters Matris",
    title: "Strang 4.1 — 2×2 Ters Matris",
    question: "$A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 3 \\end{bmatrix}$ matrisinin tersini bulunuz.",
    hint: "$\\det(A) = 5$.",
    steps: [
      { label: "Formül", detail: "$A^{-1} = \\frac{1}{5}\\begin{bmatrix} 3 & -1 \\\\ -1 & 2 \\end{bmatrix} = \\begin{bmatrix} 3/5 & -1/5 \\\\ -1/5 & 2/5 \\end{bmatrix}$." }
    ],
    answer: "$A^{-1} = \\frac{1}{5}\\begin{bmatrix} 3 & -1 \\\\ -1 & 2 \\end{bmatrix}$"
  },
  {
    id: "h13-cal-1-3",
    week: 13,
    category: "Çalışma Alıştırması",
    code: "Çalışma 1 - Soru 3",
    slide: 58,
    topic: "Tekil Matris",
    title: "Strang 4.1 — Tekil Kontrolü",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$ matrisi tekil midir?",
    hint: "$\\det(A)$ değerini bul.",
    steps: [
      { label: "Determinant", detail: "$\\det(A) = 1(4) - 2(2) = 0$." }
    ],
    answer: "Evet, tekildir."
  },
  {
    id: "h13-cal-2-1",
    week: 13,
    category: "Çalışma Alıştırması",
    code: "Çalışma 2 - Soru 1",
    slide: 59,
    topic: "3×3 Determinant",
    title: "Strang 4.2 — 3×3 Determinant",
    question: "$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 10 \\end{bmatrix}$ matrisinin determinantını bulunuz.",
    hint: "Ekstra 8 ile aynı matris: 1. satırdan kofaktör açılımı yap.",
    steps: [
      { label: "Kofaktör açılımı", detail: "$1(50-48) - 2(40-42) + 3(32-35) = 2 + 4 - 9 = -3$." }
    ],
    answer: "$\\det(A) = -3$"
  },
  {
    id: "h13-cal-2-2",
    week: 13,
    category: "Çalışma Alıştırması",
    code: "Çalışma 2 - Soru 2",
    slide: 59,
    topic: "Üçgen Matris Determinantı",
    title: "Strang 4.2 — Köşegen Matris Determinantı",
    question: "$A = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 3 \\end{bmatrix}$ matrisinin determinantını bulunuz.",
    hint: "Köşegen çarpımı.",
    steps: [
      { label: "Köşegen çarpımı", detail: "$\\det(A) = 1 \\cdot 2 \\cdot 3 = 6$." }
    ],
    answer: "$\\det(A) = 6$"
  },
  {
    id: "h13-cal-2-3",
    week: 13,
    category: "Çalışma Alıştırması",
    code: "Çalışma 2 - Soru 3",
    slide: 59,
    topic: "Determinant Özellikleri",
    title: "Strang 4.2 — det(2A) Hesabı",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ için $\\det(2A)$ nedir?",
    hint: "$2^2 \\cdot \\det(A)$.",
    steps: [
      { label: "Hesapla", detail: "$\\det(A) = -2 \\implies \\det(2A) = 2^2(-2) = -8$." }
    ],
    answer: "$\\det(2A) = -8$"
  },
  {
    id: "h13-cal-3-1",
    week: 13,
    category: "Çalışma Alıştırması",
    code: "Çalışma 3 - Soru 1",
    slide: 60,
    topic: "Ters Matrisle Sistem Çözümü",
    title: "Strang 4.3 — Ters Matrisle Sistem",
    question: "$\\begin{cases} x + y = 3 \\\\ 2x - y = 0 \\end{cases}$ sistemini ters matris ile çözünüz.",
    hint: "$A = \\begin{bmatrix} 1 & 1 \\\\ 2 & -1 \\end{bmatrix}$, $b = \\begin{bmatrix} 3 \\\\ 0 \\end{bmatrix}$.",
    steps: [
      { label: "$A^{-1}$ bul", detail: "$\\det(A) = -1 - 2 = -3$. $A^{-1} = \\frac{1}{-3}\\begin{bmatrix} -1 & -1 \\\\ -2 & 1 \\end{bmatrix}$." },
      { label: "$x = A^{-1}b$", detail: "$$\\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\frac{1}{-3}\\begin{bmatrix} -3 \\\\ -6 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}$$" }
    ],
    answer: "$x = 1, \\; y = 2$"
  },
  {
    id: "h13-cal-3-2",
    week: 13,
    category: "Çalışma Alıştırması",
    code: "Çalışma 3 - Soru 2",
    slide: 60,
    topic: "Determinant Özellikleri",
    title: "Strang 4.3 — det(AB) Hesabı",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$, $B = \\begin{bmatrix} 2 & 0 \\\\ 1 & 3 \\end{bmatrix}$ için $\\det(AB)$ nedir?",
    hint: "$\\det(AB) = \\det(A)\\det(B)$.",
    steps: [
      { label: "Hesapla", detail: "$\\det(A) = -2$, $\\; \\det(B) = 6 \\implies \\det(AB) = (-2)(6) = -12$." }
    ],
    answer: "$\\det(AB) = -12$"
  },
  {
    id: "h13-cal-3-3",
    week: 13,
    category: "Çalışma Alıştırması",
    code: "Çalışma 3 - Soru 3",
    slide: 60,
    topic: "2×2 Ters Matris",
    title: "Strang 4.3 — Simetrik 2×2 Tersi",
    question: "$A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$ matrisinin tersini bulunuz.",
    hint: "$\\det(A) = 3$.",
    steps: [
      { label: "Formül", detail: "$A^{-1} = \\frac{1}{3}\\begin{bmatrix} 2 & -1 \\\\ -1 & 2 \\end{bmatrix} = \\begin{bmatrix} 2/3 & -1/3 \\\\ -1/3 & 2/3 \\end{bmatrix}$." }
    ],
    answer: "$A^{-1} = \\frac{1}{3}\\begin{bmatrix} 2 & -1 \\\\ -1 & 2 \\end{bmatrix}$"
  },
  {
    id: "h13-cal-4-1",
    week: 13,
    category: "Çalışma Alıştırması",
    code: "Çalışma 4 - Soru 1",
    slide: 61,
    topic: "3×3 Determinant",
    title: "Strang 4.4 — 3×3 Determinant",
    question: "$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 5 & 6 & 0 \\end{bmatrix}$ matrisinin determinantını bulunuz.",
    hint: "1. satıra veya 1. sütuna göre kofaktör açılımı yap.",
    steps: [
      { label: "Kofaktör açılımı", detail: "$1(0-24) - 2(0-20) + 3(0-5) = -24 + 40 - 15 = 1$." }
    ],
    answer: "$\\det(A) = 1$"
  },
  {
    id: "h13-cal-4-2",
    week: 13,
    category: "Çalışma Alıştırması",
    code: "Çalışma 4 - Soru 2",
    slide: 61,
    topic: "Terslenebilirlik",
    title: "Strang 4.4 — Tersi Var mı?",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 6 \\end{bmatrix}$ matrisinin tersi var mıdır?",
    hint: "Determinant $0$ mı kontrol et.",
    steps: [
      { label: "Determinant", detail: "$\\det(A) = 1(6) - 2(3) = 0$." }
    ],
    answer: "Hayır, tersi yoktur (tekil matris)."
  },
  {
    id: "h13-cal-4-3",
    week: 13,
    category: "Çalışma Alıştırması",
    code: "Çalışma 4 - Soru 3",
    slide: 61,
    topic: "2×2 Ters Matris",
    title: "Strang 4.4 — Birim Matrisin Tersi",
    question: "$A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$ matrisinin tersini bulunuz.",
    hint: "Birim matrisin tersi kendisidir.",
    steps: [
      { label: "Sonuç", detail: "$\\det(I) = 1$ ve $I \\cdot I = I$ olduğundan $I^{-1} = I$." }
    ],
    answer: "$A^{-1} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$"
  }
];
