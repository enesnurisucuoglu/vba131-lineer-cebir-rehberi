window.VBA131_DATA = window.VBA131_DATA || {};
window.VBA131_DATA.hafta10Sorular = [
  // =========================================================================
  // ÖRNEKLER 1 - 30
  // =========================================================================
  {
    id: "h10-ornek-1",
    week: 10,
    category: "Örnek",
    code: "Örnek 1",
    slide: 14,
    topic: "Vektör İşlemleri",
    title: "Temel Vektör Toplama, Skaler Çarpım ve Değişme Özelliği",
    question: "$\\vec{a} = [2, -1, 4]^T$, $\\vec{b} = [0, 3, -2]^T$ ve $\\vec{c} = [1, 1, 1]^T$ vektörleri veriliyor. a) $\\vec{a} + \\vec{b}$ toplamını, b) $3\\vec{a} - 2\\vec{b} + \\vec{c}$ ifadesini hesaplayınız. c) $\\vec{a} + \\vec{b} = \\vec{b} + \\vec{a}$ olduğunu gösteriniz.",
    hint: "Vektör toplamada karşılıklı (aynı konumdaki) bileşenler toplanır; skaler çarpmada ise sayı vektörün her bir bileşeniyle ayrı ayrı çarpılır.",
    steps: [
      {
        label: "Adım 1: a) şıkkı — Vektörleri bileşen bileşen toplama",
        detail: "İki sütun vektörünü toplamak için 1., 2. ve 3. bileşenleri kendi aralarında toplarız: $$\\vec{a} + \\vec{b} = \\begin{bmatrix} 2 \\\\ -1 \\\\ 4 \\end{bmatrix} + \\begin{bmatrix} 0 \\\\ 3 \\\\ -2 \\end{bmatrix} = \\begin{bmatrix} 2 + 0 \\\\ -1 + 3 \\\\ 4 + (-2) \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 2 \\\\ 2 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: b) şıkkı — Skaler katları hesaplama",
        detail: "Önce $3\\vec{a}$ ve $-2\\vec{b}$ vektörlerini bulalım: $$3\\vec{a} = \\begin{bmatrix} 3 \\cdot 2 \\\\ 3 \\cdot (-1) \\\\ 3 \\cdot 4 \\end{bmatrix} = \\begin{bmatrix} 6 \\\\ -3 \\\\ 12 \\end{bmatrix}, \\quad -2\\vec{b} = \\begin{bmatrix} -2 \\cdot 0 \\\\ -2 \\cdot 3 \\\\ -2 \\cdot (-2) \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ -6 \\\\ 4 \\end{bmatrix}$$"
      },
      {
        label: "Adım 3: b) şıkkı — Elde edilen vektörleri toplama",
        detail: "Şimdi $3\\vec{a}$, $-2\\vec{b}$ ve $\\vec{c}$ vektörlerini karşılıklı bileşenleriyle toplarız: $$3\\vec{a} - 2\\vec{b} + \\vec{c} = \\begin{bmatrix} 6 + 0 + 1 \\\\ -3 + (-6) + 1 \\\\ 12 + 4 + 1 \\end{bmatrix} = \\begin{bmatrix} 7 \\\\ -8 \\\\ 17 \\end{bmatrix}$$"
      },
      {
        label: "Adım 4: c) şıkkı — Değişme özelliğini doğrulama",
        detail: "Şimdi ters sırada $\\vec{b} + \\vec{a}$ toplamını hesaplayalım: $$\\vec{b} + \\vec{a} = \\begin{bmatrix} 0 + 2 \\\\ 3 + (-1) \\\\ -2 + 4 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 2 \\\\ 2 \\end{bmatrix}$$ Reel sayılarda toplama işleminin değişme özelliği olduğu için $\\vec{a} + \\vec{b} = \\vec{b} + \\vec{a}$ eşitliği her zaman sağlanır."
      }
    ],
    answer: "a) $[2, 2, 2]^T$, b) $[7, -8, 17]^T$, c) $\\vec{a} + \\vec{b} = \\vec{b} + \\vec{a} = [2, 2, 2]^T$"
  },
  {
    id: "h10-ornek-2",
    week: 10,
    category: "Örnek",
    code: "Örnek 2",
    slide: 15,
    topic: "Norm & Mesafe",
    title: "3 Boyutlu Vektörün Öklid Normu",
    question: "$\\vec{v} = [1, -2, 2]^T$ vektörünün normunu (uzunluğunu) bulunuz.",
    hint: "Öklid normu ($L_2$ normu) formülü $\\|\\vec{v}\\| = \\sqrt{v_1^2 + v_2^2 + v_3^2}$ şeklindedir. Negatif bileşenlerin karesi pozitif olur.",
    steps: [
      {
        label: "Adım 1: Norm formülünü yazma",
        detail: "Bir $\\vec{v} = [v_1, v_2, v_3]^T$ vektörünün uzunluğu, bileşenlerinin kareleri toplamının kareköküdür: $$\\|\\vec{v}\\| = \\sqrt{v_1^2 + v_2^2 + v_3^2}$$"
      },
      {
        label: "Adım 2: Bileşenlerin karelerini alıp toplama",
        detail: "Bileşenleri yerine koyalım: $$\\|\\vec{v}\\| = \\sqrt{1^2 + (-2)^2 + 2^2} = \\sqrt{1 + 4 + 4} = \\sqrt{9}$$"
      },
      {
        label: "Adım 3: Karekökü hesaplama",
        detail: "$\\sqrt{9} = 3$ olduğundan vektörün uzunluğu $3$ birimdir."
      }
    ],
    answer: "$\\|\\vec{v}\\| = 3$"
  },
  {
    id: "h10-ornek-3",
    week: 10,
    category: "Örnek",
    code: "Örnek 3",
    slide: 18,
    topic: "İç Çarpım & Açı",
    title: "İç Çarpım, Açı ve Diklik Kontrolü",
    question: "$\\vec{u} = [1, 2, 2]^T$ ve $\\vec{v} = [2, -1, 0]^T$ vektörleri için: a) $\\vec{u} \\cdot \\vec{v}$ iç çarpımını bulunuz. b) Aralarındaki $\\theta$ açısını hesaplayınız. c) Bu iki vektör birbirine dik midir?",
    hint: "İki sıfır olmayan vektörün iç çarpımı $0$ ise aralarındaki açı $90^\\circ$ olur ve vektörler birbirine dik (ortogonal) demektir.",
    steps: [
      {
        label: "Adım 1: a) şıkkı — İç çarpımı hesaplama",
        detail: "Karşılıklı bileşenleri çarpıp toplayalım: $$\\vec{u} \\cdot \\vec{v} = (1)(2) + (2)(-1) + (2)(0) = 2 - 2 + 0 = 0$$"
      },
      {
        label: "Adım 2: b) şıkkı — Normları ve kosinüs değerini bulma",
        detail: "Açı formülü $\\cos\\theta = \\frac{\\vec{u} \\cdot \\vec{v}}{\\|\\vec{u}\\| \\|\\vec{v}\\|}$ şeklindedir. Normları hesaplayalım: $$\\|\\vec{u}\\| = \\sqrt{1^2 + 2^2 + 2^2} = \\sqrt{9} = 3, \\quad \\|\\vec{v}\\| = \\sqrt{2^2 + (-1)^2 + 0^2} = \\sqrt{5}$$ Formülde yerine koyarsak: $$\\cos\\theta = \\frac{0}{3\\sqrt{5}} = 0 \\implies \\theta = \\arccos(0) = 90^\\circ \\left(\\frac{\\pi}{2} \\text{ rad}\\right)$$"
      },
      {
        label: "Adım 3: c) şıkkı — Diklik (ortogonallik) kararı",
        detail: "İki vektörün iç çarpımı $\\vec{u} \\cdot \\vec{v} = 0$ (ve aralarındaki açı $90^\\circ$) olduğu için $\\vec{u}$ ve $\\vec{v}$ birbirine diktir."
      }
    ],
    answer: "a) $\\vec{u} \\cdot \\vec{v} = 0$, b) $\\theta = 90^\\circ$ ($\\frac{\\pi}{2}$ radyan), c) Evet, diktirler."
  },
  {
    id: "h10-ornek-4",
    week: 10,
    category: "Örnek",
    code: "Örnek 4",
    slide: 19,
    topic: "İç Çarpım & Açı",
    title: "İki Vektör Arasındaki Açıyı Bulma",
    question: "$\\vec{a} = [1, 0]^T$ ve $\\vec{b} = [1, 1]^T$ vektörleri arasındaki $\\theta$ açısını bulunuz.",
    hint: "$\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{\\|\\vec{a}\\| \\|\\vec{b}\\|}$ formülünü kullanın ve $\\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$ değerini hatırlayın.",
    steps: [
      {
        label: "Adım 1: İç çarpımı hesaplama",
        detail: "$$\\vec{a} \\cdot \\vec{b} = (1)(1) + (0)(1) = 1 + 0 = 1$$"
      },
      {
        label: "Adım 2: Vektörlerin normlarını bulma",
        detail: "$$\\|\\vec{a}\\| = \\sqrt{1^2 + 0^2} = 1, \\quad \\|\\vec{b}\\| = \\sqrt{1^2 + 1^2} = \\sqrt{2}$$"
      },
      {
        label: "Adım 3: Kosinüs formülünden açıyı bulma",
        detail: "$$\\cos\\theta = \\frac{1}{1 \\cdot \\sqrt{2}} = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$$ Kosinüsü $\\frac{\\sqrt{2}}{2}$ olan dar açı $\\theta = 45^\\circ$ ($\\frac{\\pi}{4}$ radyan) değeridir."
      }
    ],
    answer: "$\\theta = 45^\\circ$ ($\\frac{\\pi}{4}$ radyan)"
  },
  {
    id: "h10-ornek-5",
    week: 10,
    category: "Örnek",
    code: "Örnek 5",
    slide: 24,
    topic: "Lineer Kombinasyon & Span",
    title: "Vektörü Lineer Kombinasyon Olarak Yazma",
    question: "$\\vec{w} = [5, 4]^T$ vektörünü $\\vec{v}_1 = [1, 2]^T$ ve $\\vec{v}_2 = [3, 1]^T$ vektörlerinin lineer kombinasyonu olarak yazınız.",
    hint: "$c_1 \\vec{v}_1 + c_2 \\vec{v}_2 = \\vec{w}$ eşitliğini kurup 2 bilinmeyenli bir lineer denklem sistemi çözün.",
    steps: [
      {
        label: "Adım 1: Lineer kombinasyon denklemini kurma",
        detail: "Aradığımız $c_1, c_2 \\in \\mathbb{R}$ katsayıları için: $$c_1 \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} + c_2 \\begin{bmatrix} 3 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 4 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Bileşen eşitliğinden denklem sistemini yazma",
        detail: "Üst ve alt satırları eşitleyerek iki denklem elde ederiz: $$\\begin{cases} c_1 + 3c_2 = 5 \\\\ 2c_1 + c_2 = 4 \\end{cases}$$"
      },
      {
        label: "Adım 3: Denklem sistemini çözme",
        detail: "İkinci denklemden $c_2 = 4 - 2c_1$ çekip birinci denklemde yerine yazalım: $$c_1 + 3(4 - 2c_1) = 5 \\implies c_1 + 12 - 6c_1 = 5 \\implies -5c_1 = -7 \\implies c_1 = \\frac{7}{5}$$ Şimdi $c_2$ değerini bulalım: $$c_2 = 4 - 2\\left(\\frac{7}{5}\\right) = \\frac{20 - 14}{5} = \\frac{6}{5}$$"
      },
      {
        label: "Adım 4: Sağlama yapma",
        detail: "$$\\frac{7}{5}\\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} + \\frac{6}{5}\\begin{bmatrix} 3 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} (7 + 18)/5 \\\\ (14 + 6)/5 \\end{bmatrix} = \\begin{bmatrix} 25/5 \\\\ 20/5 \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 4 \\end{bmatrix}$$ Sonuç tam olarak $\\vec{w}$ vektörünü verir."
      }
    ],
    answer: "$\\vec{w} = \\frac{7}{5}\\vec{v}_1 + \\frac{6}{5}\\vec{v}_2$ ($c_1 = \\frac{7}{5}, \\; c_2 = \\frac{6}{5}$)"
  },
  {
    id: "h10-ornek-6",
    week: 10,
    category: "Örnek",
    code: "Örnek 6",
    slide: 25,
    topic: "Lineer Kombinasyon & Span",
    title: "Lineer Kombinasyon Olmama Durumu",
    question: "$\\vec{w} = [1, 1, 1]^T$ vektörü, $\\vec{v}_1 = [1, 0, 0]^T$ ve $\\vec{v}_2 = [0, 1, 0]^T$ vektörlerinin bir lineer kombinasyonu mudur?",
    hint: "$c_1 \\vec{v}_1 + c_2 \\vec{v}_2$ ifadesinin 3. bileşenine dikkat edin.",
    steps: [
      {
        label: "Adım 1: Genel lineer kombinasyonu yazma",
        detail: "Herhangi $c_1, c_2 \\in \\mathbb{R}$ katsayıları için: $$c_1 \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\end{bmatrix} + c_2 \\begin{bmatrix} 0 \\\\ 1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} c_1 \\\\ c_2 \\\\ 0 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Hedef vektörle karşılaştırma",
        detail: "Elde edilen vektörün $\\vec{w} = [1, 1, 1]^T$ olması için bileşenlerin eşitlenmesi gerekir: $c_1 = 1$, $c_2 = 1$ ve $0 = 1$."
      },
      {
        label: "Adım 3: Çelişkiyi yorumlama",
        detail: "$0 = 1$ çelişkisi ortaya çıkar. $\\vec{v}_1$ ve $\\vec{v}_2$ yalnızca $xy$-düzlemini ($z=0$) gerer; $z=1$ yüksekliğindeki $\\vec{w}$ bu düzlemin dışındadır."
      }
    ],
    answer: "Hayır, lineer kombinasyonu değildir (3. bileşen daima $0$ olur, $1$ elde edilemez)."
  },
  {
    id: "h10-ornek-7",
    week: 10,
    category: "Örnek",
    code: "Örnek 7",
    slide: 37,
    topic: "Matris İşlemleri",
    title: "Matris Toplama ve Skaler Lineer Kombinasyon",
    question: "$A = \\begin{bmatrix} 2 & -1 \\\\ 0 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 1 & 0 \\\\ 5 & 2 \\end{bmatrix}$ matrisleri için a) $A + B$, b) $3A - 2B$ işlemlerini yapınız.",
    hint: "Aynı boyuttaki matrislerde toplama/çıkarma aynı konumdaki elemanlar arasında yapılır; skaler çarpım tüm elemanlara dağıtılır.",
    steps: [
      {
        label: "Adım 1: a) şıkkı — $A + B$ matrisini hesaplama",
        detail: "Her bir $(i,j)$ konumundaki elemanları toplayalım: $$A + B = \\begin{bmatrix} 2+1 & -1+0 \\\\ 0+5 & 4+2 \\end{bmatrix} = \\begin{bmatrix} 3 & -1 \\\\ 5 & 6 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: b) şıkkı — $3A$ ve $2B$ matrislerini bulma",
        detail: "$$3A = \\begin{bmatrix} 3(2) & 3(-1) \\\\ 3(0) & 3(4) \\end{bmatrix} = \\begin{bmatrix} 6 & -3 \\\\ 0 & 12 \\end{bmatrix}, \\quad 2B = \\begin{bmatrix} 2(1) & 2(0) \\\\ 2(5) & 2(2) \\end{bmatrix} = \\begin{bmatrix} 2 & 0 \\\\ 10 & 4 \\end{bmatrix}$$"
      },
      {
        label: "Adım 3: b) şıkkı — $3A - 2B$ farkını alma",
        detail: "$$3A - 2B = \\begin{bmatrix} 6-2 & -3-0 \\\\ 0-10 & 12-4 \\end{bmatrix} = \\begin{bmatrix} 4 & -3 \\\\ -10 & 8 \\end{bmatrix}$$"
      }
    ],
    answer: "a) $A + B = \\begin{bmatrix} 3 & -1 \\\\ 5 & 6 \\end{bmatrix}$, b) $3A - 2B = \\begin{bmatrix} 4 & -3 \\\\ -10 & 8 \\end{bmatrix}$"
  },
  {
    id: "h10-ornek-8",
    week: 10,
    category: "Örnek",
    code: "Örnek 8",
    slide: 40,
    topic: "Veri Bilimi",
    title: "Veri Tablosunun Matris Olarak Temsili",
    question: "3 öğrencinin vize (1. sütun) ve final (2. sütun) notları $\\text{Notlar} = \\begin{bmatrix} 70 & 80 \\\\ 60 & 50 \\\\ 90 & 95 \\end{bmatrix}$ matrisi ile verilmiştir. a) Matrisin boyutu nedir? b) 2. öğrencinin vize notu kaçtır? c) 3. öğrencinin final notu kaçtır?",
    hint: "Matris boyutu 'satır sayısı $\\times$ sütun sayısı' olarak yazılır. $a_{ij}$ elemanı $i$. satır ve $j$. sütundaki değerdir.",
    steps: [
      {
        label: "Adım 1: Matris boyutunu belirleme",
        detail: "Matriste $3$ satır (3 öğrenci / gözlem) ve $2$ sütun (2 sınav / öznitelik) vardır. Dolayısıyla matrisin boyutu $3 \\times 2$ şeklindedir."
      },
      {
        label: "Adım 2: 2. öğrencinin vize notunu okuma",
        detail: "2. öğrenci 2. satıra, vize ise 1. sütuna karşılık gelir. Buna göre aranan eleman $a_{21} = 60$ değeridir."
      },
      {
        label: "Adım 3: 3. öğrencinin final notunu okuma",
        detail: "3. öğrenci 3. satıra, final ise 2. sütuna karşılık gelir. Buna göre aranan eleman $a_{32} = 95$ değeridir."
      }
    ],
    answer: "Boyut: $3 \\times 2$; 2. öğrencinin vize notu: $a_{21} = 60$; 3. öğrencinin final notu: $a_{32} = 95$"
  },
  {
    id: "h10-ornek-9",
    week: 10,
    category: "Örnek",
    code: "Örnek 9",
    slide: 44,
    topic: "Vektör İşlemleri",
    title: "Vektörlerde Lineer İşlem ($3\\vec{u} - 2\\vec{v}$)",
    question: "$\\vec{u} = (2, -1, 3)$ ve $\\vec{v} = (1, 4, -2)$ vektörleri için $3\\vec{u} - 2\\vec{v}$ vektörünü bulunuz.",
    hint: "Önce $3\\vec{u}$ ve $2\\vec{v}$ vektörlerini hesaplayıp sonra bileşen bileşen çıkarın.",
    steps: [
      {
        label: "Adım 1: Skaler çarpımları yapma",
        detail: "$$3\\vec{u} = 3(2, -1, 3) = (6, -3, 9)$$ $$2\\vec{v} = 2(1, 4, -2) = (2, 8, -4)$$"
      },
      {
        label: "Adım 2: Çıkarma işlemini yapma",
        detail: "İşaretlere dikkat ederek karşılıklı bileşenleri çıkaralım: $$3\\vec{u} - 2\\vec{v} = (6 - 2, \\; -3 - 8, \\; 9 - (-4)) = (4, -11, 13)$$"
      }
    ],
    answer: "$3\\vec{u} - 2\\vec{v} = (4, -11, 13)$"
  },
  {
    id: "h10-ornek-10",
    week: 10,
    category: "Örnek",
    code: "Örnek 10",
    slide: 45,
    topic: "İç Çarpım & Açı",
    title: "İki Vektörün Diklik Testi",
    question: "$\\vec{a} = (1, 2, -1)$ ve $\\vec{b} = (2, -1, 0)$ vektörleri birbirine dik midir?",
    hint: "İki sıfır olmayan vektörün dik olması için gerek ve yeter koşul $\\vec{a} \\cdot \\vec{b} = 0$ olmasıdır.",
    steps: [
      {
        label: "Adım 1: İç çarpımı hesaplama",
        detail: "$$\\vec{a} \\cdot \\vec{b} = (1)(2) + (2)(-1) + (-1)(0) = 2 - 2 + 0 = 0$$"
      },
      {
        label: "Adım 2: Sonucu yorumlama",
        detail: "İç çarpım sonucu $0$ çıktığı için iki vektör birbirine diktir ($\\vec{a} \\perp \\vec{b}$)."
      }
    ],
    answer: "Evet, $\\vec{a} \\cdot \\vec{b} = 0$ olduğundan vektörler birbirine diktir."
  },
  {
    id: "h10-ornek-11",
    week: 10,
    category: "Örnek",
    code: "Örnek 11",
    slide: 46,
    topic: "Norm & Mesafe",
    title: "Aynı Yönde Birim Vektör Bulma (Normalizasyon)",
    question: "$\\vec{v} = (3, 4)$ vektörü ile aynı yönde olan birim vektörü bulunuz.",
    hint: "Bir vektörü kendi normuna bölerseniz ($\\hat{v} = \\frac{\\vec{v}}{\\|\\vec{v}\\|}$) aynı yönde uzunluğu $1$ olan birim vektörü elde edersiniz.",
    steps: [
      {
        label: "Adım 1: Vektörün normunu hesaplama",
        detail: "$$\\|\\vec{v}\\| = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$$"
      },
      {
        label: "Adım 2: Vektörü normuna bölme",
        detail: "$$\\hat{v} = \\frac{\\vec{v}}{\\|\\vec{v}\\|} = \\frac{1}{5}(3, 4) = \\left(\\frac{3}{5}, \\frac{4}{5}\\right) = (0.6, 0.8)$$"
      },
      {
        label: "Adım 3: Birim uzunluk kontrolü",
        detail: "$\\|\\hat{v}\\| = \\sqrt{(3/5)^2 + (4/5)^2} = \\sqrt{9/25 + 16/25} = \\sqrt{25/25} = 1$. Doğrulandı."
      }
    ],
    answer: "$\\hat{v} = \\left(\\frac{3}{5}, \\frac{4}{5}\\right) = (0.6, 0.8)$"
  },
  {
    id: "h10-ornek-12",
    week: 10,
    category: "Örnek",
    code: "Örnek 12",
    slide: 47,
    topic: "Norm & Mesafe",
    title: "İki Vektör Arasındaki Öklid Mesafesi",
    question: "$\\vec{u} = (1, 2, 3)$ ve $\\vec{v} = (4, -1, 2)$ vektörleri arasındaki Öklid mesafesini bulunuz.",
    hint: "İki vektör arasındaki mesafe $d(\\vec{u}, \\vec{v}) = \\|\\vec{u} - \\vec{v}\\|$ formülü ile hesaplanır.",
    steps: [
      {
        label: "Adım 1: Fark vektörünü bulma",
        detail: "$$\\vec{u} - \\vec{v} = (1 - 4, \\; 2 - (-1), \\; 3 - 2) = (-3, 3, 1)$$"
      },
      {
        label: "Adım 2: Fark vektörünün normunu alma",
        detail: "$$d(\\vec{u}, \\vec{v}) = \\|\\vec{u} - \\vec{v}\\| = \\sqrt{(-3)^2 + 3^2 + 1^2} = \\sqrt{9 + 9 + 1} = \\sqrt{19} \\approx 4.359$$"
      }
    ],
    answer: "$d(\\vec{u}, \\vec{v}) = \\sqrt{19} \\approx 4.359$"
  },
  {
    id: "h10-ornek-13",
    week: 10,
    category: "Örnek",
    code: "Örnek 13",
    slide: 48,
    topic: "Lineer Kombinasyon & Span",
    title: "Standart Baz Vektörleri Cinsinden Yazım ($\\mathbb{R}^3$)",
    question: "$\\vec{w} = (1, 2, 3)$ vektörünü $\\vec{v}_1 = (1, 0, 0)$, $\\vec{v}_2 = (0, 1, 0)$ ve $\\vec{v}_3 = (0, 0, 1)$ vektörlerinin lineer kombinasyonu olarak yazınız.",
    hint: "Standart baz vektörlerinde katsayılar doğrudan hedef vektörün kendi koordinatlarıdır.",
    steps: [
      {
        label: "Adım 1: Lineer kombinasyon denklemini kurma",
        detail: "$$c_1(1, 0, 0) + c_2(0, 1, 0) + c_3(0, 0, 1) = (c_1, c_2, c_3) = (1, 2, 3)$$"
      },
      {
        label: "Adım 2: Katsayıları okuma",
        detail: "Bileşen eşitliğinden doğrudan $c_1 = 1$, $c_2 = 2$ ve $c_3 = 3$ bulunur. Dolayısıyla $\\vec{w} = 1\\vec{v}_1 + 2\\vec{v}_2 + 3\\vec{v}_3$ şeklinde yazılır."
      }
    ],
    answer: "$\\vec{w} = 1\\vec{v}_1 + 2\\vec{v}_2 + 3\\vec{v}_3$"
  },
  {
    id: "h10-ornek-14",
    week: 10,
    category: "Örnek",
    code: "Örnek 14",
    slide: 49,
    topic: "Matris İşlemleri",
    title: "$3 \\times 3$ Matrislerin Toplamı",
    question: "$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 9 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 9 & 8 & 7 \\\\ 6 & 5 & 4 \\\\ 3 & 2 & 1 \\end{bmatrix}$ matrisleri için $A + B$ toplamı nedir?",
    hint: "Her iki matris de $3 \\times 3$ boyutundadır; aynı konumdaki elemanları toplayın.",
    steps: [
      {
        label: "Adım 1: Boyut uyumluluğunu kontrol etme",
        detail: "$A$ ve $B$ matrislerinin ikisi de $3 \\times 3$ boyutunda olduğundan toplama işlemi tanımlıdır."
      },
      {
        label: "Adım 2: Eleman bazlı toplama yapma",
        detail: "$$A + B = \\begin{bmatrix} 1+9 & 2+8 & 3+7 \\\\ 4+6 & 5+5 & 6+4 \\\\ 7+3 & 8+2 & 9+1 \\end{bmatrix} = \\begin{bmatrix} 10 & 10 & 10 \\\\ 10 & 10 & 10 \\\\ 10 & 10 & 10 \\end{bmatrix}$$"
      }
    ],
    answer: "$A + B = \\begin{bmatrix} 10 & 10 & 10 \\\\ 10 & 10 & 10 \\\\ 10 & 10 & 10 \\end{bmatrix}$"
  },
  {
    id: "h10-ornek-15",
    week: 10,
    category: "Örnek",
    code: "Örnek 15",
    slide: 50,
    topic: "Matris İşlemleri",
    title: "Matrisin Skaler ile Çarpımı",
    question: "$C = \\begin{bmatrix} 1 & -2 \\\\ 3 & 0 \\end{bmatrix}$ matrisi için $5C$ nedir?",
    hint: "Matrisi bir skalerle çarpmak için matrisin her bir elemanını o skalerle çarpın.",
    steps: [
      {
        label: "Adım 1: Tüm elemanları $5$ ile çarpma",
        detail: "$$5C = \\begin{bmatrix} 5 \\cdot 1 & 5 \\cdot (-2) \\\\ 5 \\cdot 3 & 5 \\cdot 0 \\end{bmatrix} = \\begin{bmatrix} 5 & -10 \\\\ 15 & 0 \\end{bmatrix}$$"
      }
    ],
    answer: "$5C = \\begin{bmatrix} 5 & -10 \\\\ 15 & 0 \\end{bmatrix}$"
  },
  {
    id: "h10-ornek-16",
    week: 10,
    category: "Örnek",
    code: "Örnek 16",
    slide: 51,
    topic: "Özel Matrisler & Transpoz",
    title: "Dikdörtgen Matrisin Transpozu",
    question: "$D = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\\\ 5 & 6 \\end{bmatrix}$ matrisinin transpozunu ($D^T$) bulunuz.",
    hint: "Transpoz alırken matrisin satırları sütun, sütunları satır olur. $3 \\times 2$ boyutundaki bir matrisin transpozu $2 \\times 3$ olur.",
    steps: [
      {
        label: "Adım 1: Boyut değişimini belirleme",
        detail: "$D$ matrisi $3 \\times 2$ boyutundadır; dolayısıyla $D^T$ matrisi $2 \\times 3$ boyutunda olacaktır."
      },
      {
        label: "Adım 2: Satırları sütunlara yazma",
        detail: "1. satır $[1, 2]$ -> 1. sütun, 2. satır $[3, 4]$ -> 2. sütun, 3. satır $[5, 6]$ -> 3. sütun olur: $$D^T = \\begin{bmatrix} 1 & 3 & 5 \\\\ 2 & 4 & 6 \\end{bmatrix}$$"
      }
    ],
    answer: "$D^T = \\begin{bmatrix} 1 & 3 & 5 \\\\ 2 & 4 & 6 \\end{bmatrix}$"
  },
  {
    id: "h10-ornek-17",
    week: 10,
    category: "Örnek",
    code: "Örnek 17",
    slide: 52,
    topic: "Matris İşlemleri",
    title: "Matris Boyutu ve İndis Okuma",
    question: "$E = \\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{bmatrix}$ matrisinin boyutu nedir ve $e_{21}$ elemanı kaçtır?",
    hint: "$e_{ij}$ gösteriminde ilk indis ($i$) satır numarasını, ikinci indis ($j$) sütun numarasını belirtir.",
    steps: [
      {
        label: "Adım 1: Satır ve sütun sayısını sayma",
        detail: "$E$ matrisinde $2$ satır ve $3$ sütun bulunduğu için boyutu $2 \\times 3$ şeklindedir."
      },
      {
        label: "Adım 2: $e_{21}$ elemanını bulma",
        detail: "2. satır ve 1. sütunun kesişimindeki eleman $4$'tür. Yani $e_{21} = 4$."
      }
    ],
    answer: "Boyut: $2 \\times 3$, $e_{21} = 4$"
  },
  {
    id: "h10-ornek-18",
    week: 10,
    category: "Örnek",
    code: "Örnek 18",
    slide: 53,
    topic: "Özel Matrisler & Transpoz",
    title: "Simetrik Matris Kontrolü",
    question: "$S = \\begin{bmatrix} 1 & 2 \\\\ 2 & 3 \\end{bmatrix}$ matrisi simetrik midir?",
    hint: "Bir kare matrisin simetrik olması için $S^T = S$ şartını sağlaması gerekir.",
    steps: [
      {
        label: "Adım 1: Matrisin transpozunu alma",
        detail: "Satırları sütun yaparak $S^T$ matrisini oluşturalım: $$S^T = \\begin{bmatrix} 1 & 2 \\\\ 2 & 3 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Orijinal matrisle karşılaştırma",
        detail: "$S^T = S$ eşitliği sağlandığından (ve $s_{12} = s_{21} = 2$ olduğundan) $S$ matrisi simetriktir."
      }
    ],
    answer: "Evet, $S^T = S$ olduğundan simetrik matristir."
  },
  {
    id: "h10-ornek-19",
    week: 10,
    category: "Örnek",
    code: "Örnek 19",
    slide: 54,
    topic: "Özel Matrisler & Transpoz",
    title: "Birim Matris Kontrolü",
    question: "$I = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$ matrisi birim matris midir?",
    hint: "Birim matris, ana köşegenindeki tüm elemanları $1$ ve köşegen dışındaki tüm elemanları $0$ olan kare matristir.",
    steps: [
      {
        label: "Adım 1: Kare matris ve köşegen koşullarını kontrol etme",
        detail: "$I$ matrisi $2 \\times 2$ boyutunda bir kare matristir. Ana köşegen elemanları $a_{11} = 1, a_{22} = 1$; köşegen dışı elemanlar $a_{12} = 0, a_{21} = 0$ değerindedir."
      },
      {
        label: "Adım 2: Sonuç",
        detail: "Tüm koşullar sağlandığı için $I$, $2 \\times 2$ boyutunda birim matristir ($I_2$)."
      }
    ],
    answer: "Evet, $2 \\times 2$ boyutunda birim matristir ($I_2$)."
  },
  {
    id: "h10-ornek-20",
    week: 10,
    category: "Örnek",
    code: "Örnek 20",
    slide: 55,
    topic: "Özel Matrisler & Transpoz",
    title: "Köşegen (Diyagonal) Matris Kontrolü",
    question: "$D = \\begin{bmatrix} 2 & 0 \\\\ 0 & 5 \\end{bmatrix}$ matrisi köşegen matris midir?",
    hint: "Bir kare matriste ana köşegen dışındaki ($i \\neq j$) tüm elemanlar $0$ ise o matris köşegen matristir.",
    steps: [
      {
        label: "Adım 1: Köşegen dışı elemanları inceleme",
        detail: "$D$ bir $2 \\times 2$ kare matristir. Ana köşegen elemanları $d_{11} = 2$ ve $d_{22} = 5$'tir. Köşegen dışındaki elemanlar $d_{12} = 0$ ve $d_{21} = 0$ olduğundan tanım sağlanır."
      }
    ],
    answer: "Evet, ana köşegen dışındaki tüm elemanları $0$ olan bir kare matris olduğundan köşegen matristir."
  },
  {
    id: "h10-ornek-21",
    week: 10,
    category: "Örnek",
    code: "Örnek 21",
    slide: 56,
    topic: "Norm & Mesafe",
    title: "4 Boyutlu Vektörün Normu",
    question: "$\\vec{v} = (1, 2, 2, 4)$ vektörünün normunu hesaplayınız.",
    hint: "4 boyutlu vektörde de aynı Öklid normu formülü geçerlidir: $\\|\\vec{v}\\| = \\sqrt{v_1^2 + v_2^2 + v_3^2 + v_4^2}$.",
    steps: [
      {
        label: "Adım 1: Bileşenlerin karelerini toplama",
        detail: "$$\\|\\vec{v}\\| = \\sqrt{1^2 + 2^2 + 2^2 + 4^2} = \\sqrt{1 + 4 + 4 + 16} = \\sqrt{25}$$"
      },
      {
        label: "Adım 2: Karekökü alma",
        detail: "$\\sqrt{25} = 5$ olarak bulunur."
      }
    ],
    answer: "$\\|\\vec{v}\\| = 5$"
  },
  {
    id: "h10-ornek-22",
    week: 10,
    category: "Örnek",
    code: "Örnek 22",
    slide: 57,
    topic: "İç Çarpım & Açı",
    title: "4 Boyutlu Vektörlerin İç Çarpımı",
    question: "$\\vec{u} = (1, 0, 2, -1)$ ve $\\vec{v} = (2, 1, 0, 3)$ vektörlerinin iç çarpımı ($\\vec{u} \\cdot \\vec{v}$) nedir?",
    hint: "4 bileşenin her birini karşılığı ile çarpıp toplayın. İç çarpımın negatif çıkması aradaki açının geniş açı ($> 90^\\circ$) olduğunu gösterir.",
    steps: [
      {
        label: "Adım 1: Karşılıklı bileşenleri çarpma",
        detail: "$$\\vec{u} \\cdot \\vec{v} = (1)(2) + (0)(1) + (2)(0) + (-1)(3)$$"
      },
      {
        label: "Adım 2: Çarpımları toplama",
        detail: "$$\\vec{u} \\cdot \\vec{v} = 2 + 0 + 0 - 3 = -1$$"
      }
    ],
    answer: "$\\vec{u} \\cdot \\vec{v} = -1$"
  },
  {
    id: "h10-ornek-23",
    week: 10,
    category: "Örnek",
    code: "Örnek 23",
    slide: 58,
    topic: "İç Çarpım & Açı",
    title: "Düzlemde İki Vektör Arasındaki Açı",
    question: "$\\vec{a} = (1, 1)$ ve $\\vec{b} = (1, 0)$ vektörleri arasındaki açıyı bulunuz.",
    hint: "$\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{\\|\\vec{a}\\| \\|\\vec{b}\\|}$ formülünü uygulayın.",
    steps: [
      {
        label: "Adım 1: İç çarpım ve normları hesaplama",
        detail: "$$\\vec{a} \\cdot \\vec{b} = (1)(1) + (1)(0) = 1$$ $$\\|\\vec{a}\\| = \\sqrt{1^2 + 1^2} = \\sqrt{2}, \\quad \\|\\vec{b}\\| = \\sqrt{1^2 + 0^2} = 1$$"
      },
      {
        label: "Adım 2: Açıyı bulma",
        detail: "$$\\cos\\theta = \\frac{1}{\\sqrt{2} \\cdot 1} = \\frac{\\sqrt{2}}{2} \\implies \\theta = 45^\\circ \\left(\\frac{\\pi}{4} \\text{ rad}\\right)$$"
      }
    ],
    answer: "$\\theta = 45^\\circ$ ($\\frac{\\pi}{4}$ radyan)"
  },
  {
    id: "h10-ornek-24",
    week: 10,
    category: "Örnek",
    code: "Örnek 24",
    slide: 59,
    topic: "Lineer Kombinasyon & Span",
    title: "Standart Baz Cinsinden Yazım ($\\mathbb{R}^2$)",
    question: "$\\vec{w} = (1, 1)$ vektörünü $\\vec{v}_1 = (1, 0)$ ve $\\vec{v}_2 = (0, 1)$ vektörlerinin lineer kombinasyonu olarak yazınız.",
    hint: "$c_1(1,0) + c_2(0,1) = (c_1, c_2)$ eşitliğini kullanın.",
    steps: [
      {
        label: "Adım 1: Katsayıları belirleme",
        detail: "$c_1(1, 0) + c_2(0, 1) = (1, 1)$ eşitliğinden $c_1 = 1$ ve $c_2 = 1$ elde edilir."
      },
      {
        label: "Adım 2: Kombinasyonu yazma",
        detail: "$$\\vec{w} = 1\\vec{v}_1 + 1\\vec{v}_2 = \\vec{v}_1 + \\vec{v}_2$$"
      }
    ],
    answer: "$\\vec{w} = 1\\vec{v}_1 + 1\\vec{v}_2$"
  },
  {
    id: "h10-ornek-25",
    week: 10,
    category: "Örnek",
    code: "Örnek 25",
    slide: 60,
    topic: "Lineer Kombinasyon & Span",
    title: "$\\mathbb{R}^2$ Standart Bazının Germesi (Span)",
    question: "$\\vec{v}_1 = (1, 0)$ ve $\\vec{v}_2 = (0, 1)$ vektörlerinin germesi ($\\text{Span}\\{\\vec{v}_1, \\vec{v}_2\\}$) nedir?",
    hint: "Bu iki vektörün tüm $c_1 \\vec{v}_1 + c_2 \\vec{v}_2$ kombinasyonlarının hangi noktaları üretebildiğini düşünün.",
    steps: [
      {
        label: "Adım 1: Genel lineer kombinasyonu oluşturma",
        detail: "Her $x, y \\in \\mathbb{R}$ için: $$x(1, 0) + y(0, 1) = (x, y)$$"
      },
      {
        label: "Adım 2: Geometrik yorum",
        detail: "$x$ ve $y$ tüm reel sayıları alabildiğinden, 2 boyutlu düzlemdeki her $(x, y)$ noktasına ulaşılabilir. Yani bu iki vektör tüm $\\mathbb{R}^2$ düzlemini gerer."
      }
    ],
    answer: "$\\text{Span}\\{\\vec{v}_1, \\vec{v}_2\\} = \\mathbb{R}^2$ (tüm 2 boyutlu düzlem)"
  },
  {
    id: "h10-ornek-26",
    week: 10,
    category: "Örnek",
    code: "Örnek 26",
    slide: 61,
    topic: "Lineer Kombinasyon & Span",
    title: "$\\mathbb{R}^3$ İçinde İki Vektörün Germesi (Span)",
    question: "$\\vec{v}_1 = (1, 0, 0)$ ve $\\vec{v}_2 = (0, 1, 0)$ vektörlerinin germesi ($\\text{Span}\\{\\vec{v}_1, \\vec{v}_2\\}$) nedir?",
    hint: "Her iki vektörün de 3. bileşeni $0$ olduğuna göre tüm lineer kombinasyonların 3. bileşeni ne olur?",
    steps: [
      {
        label: "Adım 1: Genel lineer kombinasyonu yazma",
        detail: "Her $x, y \\in \\mathbb{R}$ için: $$x(1, 0, 0) + y(0, 1, 0) = (x, y, 0)$$"
      },
      {
        label: "Adım 2: Geometrik yorum",
        detail: "$z$ bileşeni daima $0$, $x$ ve $y$ serbest olduğu için gerilen küme 3 boyutlu uzaydaki $xy$-düzlemidir."
      }
    ],
    answer: "$\\text{Span}\\{\\vec{v}_1, \\vec{v}_2\\} = \\{(x, y, 0) : x, y \\in \\mathbb{R}\\}$ ($xy$-düzlemi)"
  },
  {
    id: "h10-ornek-27",
    week: 10,
    category: "Örnek",
    code: "Örnek 27",
    slide: 62,
    topic: "Matris İşlemleri",
    title: "Matrislerde $A + 2B$ İşlemi",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$ için $A + 2B$ nedir?",
    hint: "Önce $B$ matrisinin tüm elemanlarını $2$ ile çarpıp sonra $A$ ile toplayın.",
    steps: [
      {
        label: "Adım 1: $2B$ matrisini hesaplama",
        detail: "$$2B = 2\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix} = \\begin{bmatrix} 0 & 2 \\\\ 2 & 0 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: $A$ ile $2B$ matrislerini toplama",
        detail: "$$A + 2B = \\begin{bmatrix} 1+0 & 2+2 \\\\ 3+2 & 4+0 \\end{bmatrix} = \\begin{bmatrix} 1 & 4 \\\\ 5 & 4 \\end{bmatrix}$$"
      }
    ],
    answer: "$A + 2B = \\begin{bmatrix} 1 & 4 \\\\ 5 & 4 \\end{bmatrix}$"
  },
  {
    id: "h10-ornek-28",
    week: 10,
    category: "Örnek",
    code: "Örnek 28",
    slide: 63,
    topic: "Özel Matrisler & Transpoz",
    title: "Çarpımın Transpozu Kuralı: $(AB)^T = B^T A^T$",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$ matrisleri için $(AB)^T = B^T A^T$ özelliğini hem genel kural/boyut mantığıyla açıklayınız hem de somut çarpımla doğrulayınız.",
    hint: "Çorap-ayakkabı kuralı gibi: Çarpımın transpozunu alırken sıra tersine döner. Önce boyutların neden ters döndüğünü inceleyip sonra sol ve sağ tarafı ayrı ayrı hesaplayın.",
    steps: [
      {
        label: "Adım 1: Neden sıra ters döner? (Boyut ve kural açıklaması)",
        detail: "Genel olarak $A$ ($m \\times n$) ve $B$ ($n \\times p$) boyutundaysa $AB$ çarpımı $m \\times p$ boyutundadır ve $(AB)^T$ matrisi $p \\times m$ olur. Transpozların boyutları ise $B^T$ ($p \\times n$) ve $A^T$ ($n \\times m$) olduğundan, çarpımın tanımlı olması ve $p \\times m$ sonucunu vermesi için sıranın $B^T A^T$ şeklinde ters dönmesi zorunludur."
      },
      {
        label: "Adım 2: Sol taraf — Önce $AB$, sonra $(AB)^T$ hesaplama",
        detail: "$$AB = \\begin{bmatrix} 1(0)+2(1) & 1(1)+2(0) \\\\ 3(0)+4(1) & 3(1)+4(0) \\end{bmatrix} = \\begin{bmatrix} 2 & 1 \\\\ 4 & 3 \\end{bmatrix} \\implies (AB)^T = \\begin{bmatrix} 2 & 4 \\\\ 1 & 3 \\end{bmatrix}$$"
      },
      {
        label: "Adım 3: Sağ taraf — Önce $B^T$ ve $A^T$, sonra $B^T A^T$ hesaplama",
        detail: "$$B^T = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}, \\quad A^T = \\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix}$$ $$B^T A^T = \\begin{bmatrix} 0(1)+1(2) & 0(3)+1(4) \\\\ 1(1)+0(2) & 1(3)+0(4) \\end{bmatrix} = \\begin{bmatrix} 2 & 4 \\\\ 1 & 3 \\end{bmatrix}$$"
      },
      {
        label: "Adım 4: Eşitliği doğrulama",
        detail: "Her iki taraftan da $\\begin{bmatrix} 2 & 4 \\\\ 1 & 3 \\end{bmatrix}$ elde edildiği için $(AB)^T = B^T A^T$ doğrulanmıştır."
      }
    ],
    answer: "$(AB)^T = B^T A^T = \\begin{bmatrix} 2 & 4 \\\\ 1 & 3 \\end{bmatrix}$"
  },
  {
    id: "h10-ornek-29",
    week: 10,
    category: "Örnek",
    code: "Örnek 29",
    slide: 64,
    topic: "Veri Bilimi",
    title: "Öğrenci Not Matrisinin Boyutu",
    question: "3 öğrencinin 3 dersten aldığı notları gösteren $\\begin{bmatrix} 70 & 80 & 90 \\\\ 60 & 75 & 85 \\\\ 90 & 95 & 100 \\end{bmatrix}$ veri matrisinin boyutu nedir?",
    hint: "Satır sayısı gözlemleri (öğrencileri), sütun sayısı öznitelikleri (dersleri) gösterir.",
    steps: [
      {
        label: "Adım 1: Satır ve sütun sayılarını belirleme",
        detail: "Matriste $3$ satır (3 öğrenci) ve $3$ sütun (3 ders) vardır. Satır sayısı sütun sayısına eşit olduğundan bu aynı zamanda bir kare matristir."
      }
    ],
    answer: "$3 \\times 3$ (kare matris)"
  },
  {
    id: "h10-ornek-30",
    week: 10,
    category: "Örnek",
    code: "Örnek 30",
    slide: 65,
    topic: "Veri Bilimi",
    title: "Özellik Vektörünün Normu",
    question: "Bir öğrencinin 3 dersteki notlarını temsil eden $\\vec{v} = (70, 80, 90)$ vektörünün normu nedir?",
    hint: "Her bir notun karesini alıp toplayın ve toplamın karekökünü hesaplayın.",
    steps: [
      {
        label: "Adım 1: Bileşenlerin karelerini hesaplama",
        detail: "$$70^2 = 4900, \\quad 80^2 = 6400, \\quad 90^2 = 8100$$"
      },
      {
        label: "Adım 2: Kareleri toplayıp karekök alma",
        detail: "$$\\|\\vec{v}\\| = \\sqrt{4900 + 6400 + 8100} = \\sqrt{19400} = 10\\sqrt{194} \\approx 139.284$$"
      }
    ],
    answer: "$\\|\\vec{v}\\| = \\sqrt{19400} = 10\\sqrt{194} \\approx 139.284$"
  },
  // =========================================================================
  // ALIŞTIRMALAR 1 - 30 (STRANG)
  // =========================================================================
  {
    id: "h10-alistirma-1",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 1",
    slide: 66,
    topic: "Vektör İşlemleri",
    title: "Strang 1.1 — Toplama, Norm ve İç Çarpım",
    question: "$\\vec{u} = (1, 2)$ ve $\\vec{v} = (3, 4)$ vektörleri için a) $\\vec{u} + \\vec{v}$, b) $\\|\\vec{u}\\|$, c) $\\vec{u} \\cdot \\vec{v}$ değerlerini bulunuz.",
    hint: "Toplama vektör, norm ve iç çarpım ise birer reel sayı (skaler) üretir.",
    steps: [
      {
        label: "Adım 1: a) şıkkı — Vektör toplamı",
        detail: "$$\\vec{u} + \\vec{v} = (1 + 3, \\; 2 + 4) = (4, 6)$$"
      },
      {
        label: "Adım 2: b) şıkkı — $\\vec{u}$ vektörünün normu",
        detail: "$$\\|\\vec{u}\\| = \\sqrt{1^2 + 2^2} = \\sqrt{1 + 4} = \\sqrt{5} \\approx 2.236$$"
      },
      {
        label: "Adım 3: c) şıkkı — İç çarpım",
        detail: "$$\\vec{u} \\cdot \\vec{v} = (1)(3) + (2)(4) = 3 + 8 = 11$$"
      }
    ],
    answer: "a) $(4, 6)$, b) $\\sqrt{5}$, c) $11$"
  },
  {
    id: "h10-alistirma-2",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 2",
    slide: 67,
    topic: "İç Çarpım & Açı",
    title: "Strang 1.1 — 3B İç Çarpım ve Norm",
    question: "$\\vec{a} = (2, -1, 3)$ ve $\\vec{b} = (1, 4, -2)$ vektörleri için $\\vec{a} \\cdot \\vec{b}$ iç çarpımını ve $\\|\\vec{a}\\|$ normunu hesaplayınız.",
    hint: "Negatif işaretli bileşenleri çarparken ve karesini alırken işaret kurallarına dikkat edin.",
    steps: [
      {
        label: "Adım 1: İç çarpımı hesaplama",
        detail: "$$\\vec{a} \\cdot \\vec{b} = (2)(1) + (-1)(4) + (3)(-2) = 2 - 4 - 6 = -8$$"
      },
      {
        label: "Adım 2: $\\vec{a}$ vektörünün normunu bulma",
        detail: "$$\\|\\vec{a}\\| = \\sqrt{2^2 + (-1)^2 + 3^2} = \\sqrt{4 + 1 + 9} = \\sqrt{14} \\approx 3.742$$"
      }
    ],
    answer: "$\\vec{a} \\cdot \\vec{b} = -8$, $\\|\\vec{a}\\| = \\sqrt{14}$"
  },
  {
    id: "h10-alistirma-3",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 3",
    slide: 68,
    topic: "Matris İşlemleri",
    title: "Strang 1.2 — Matris Toplama ve Çıkarma",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$ matrisleri için $A + B$ ve $A - B$ işlemlerini yapınız.",
    hint: "Aynı satır ve sütundaki elemanları sırasıyla toplayıp çıkarın.",
    steps: [
      {
        label: "Adım 1: $A + B$ toplamını bulma",
        detail: "$$A + B = \\begin{bmatrix} 1+0 & 2+1 \\\\ 3+1 & 4+0 \\end{bmatrix} = \\begin{bmatrix} 1 & 3 \\\\ 4 & 4 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: $A - B$ farkını bulma",
        detail: "$$A - B = \\begin{bmatrix} 1-0 & 2-1 \\\\ 3-1 & 4-0 \\end{bmatrix} = \\begin{bmatrix} 1 & 1 \\\\ 2 & 4 \\end{bmatrix}$$"
      }
    ],
    answer: "$A + B = \\begin{bmatrix} 1 & 3 \\\\ 4 & 4 \\end{bmatrix}$, $A - B = \\begin{bmatrix} 1 & 1 \\\\ 2 & 4 \\end{bmatrix}$"
  },
  {
    id: "h10-alistirma-4",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 4",
    slide: 69,
    topic: "Matris İşlemleri",
    title: "Strang 1.2 — Matrisin Skaler Katı ve Tersi İşaretlisi",
    question: "$C = \\begin{bmatrix} 2 & -1 \\\\ 0 & 3 \\end{bmatrix}$ matrisi için $4C$ ve $-C$ matrislerini bulunuz.",
    hint: "$-C$ demek, matrisi $-1$ skaleri ile çarpmak yani her elemanın işaretini ters çevirmek demektir.",
    steps: [
      {
        label: "Adım 1: $4C$ matrisini hesaplama",
        detail: "$$4C = \\begin{bmatrix} 4(2) & 4(-1) \\\\ 4(0) & 4(3) \\end{bmatrix} = \\begin{bmatrix} 8 & -4 \\\\ 0 & 12 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: $-C$ matrisini hesaplama",
        detail: "$$-C = (-1)\\begin{bmatrix} 2 & -1 \\\\ 0 & 3 \\end{bmatrix} = \\begin{bmatrix} -2 & 1 \\\\ 0 & -3 \\end{bmatrix}$$"
      }
    ],
    answer: "$4C = \\begin{bmatrix} 8 & -4 \\\\ 0 & 12 \\end{bmatrix}$, $-C = \\begin{bmatrix} -2 & 1 \\\\ 0 & -3 \\end{bmatrix}$"
  },
  {
    id: "h10-alistirma-5",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 5",
    slide: 70,
    topic: "Özel Matrisler & Transpoz",
    title: "Strang 1.2 — $2 \\times 3$ Matrisin Transpozu",
    question: "$D = \\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{bmatrix}$ matrisinin transpozu ($D^T$) nedir?",
    hint: "$2 \\times 3$ boyutundaki matrisin transpozu $3 \\times 2$ boyutunda olur.",
    steps: [
      {
        label: "Adım 1: Satırları sütunlara dönüştürme",
        detail: "1. satır $[1, 2, 3]$ -> 1. sütun ve 2. satır $[4, 5, 6]$ -> 2. sütun olur: $$D^T = \\begin{bmatrix} 1 & 4 \\\\ 2 & 5 \\\\ 3 & 6 \\end{bmatrix}$$"
      }
    ],
    answer: "$D^T = \\begin{bmatrix} 1 & 4 \\\\ 2 & 5 \\\\ 3 & 6 \\end{bmatrix}$"
  },
  {
    id: "h10-alistirma-6",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 6",
    slide: 71,
    topic: "İç Çarpım & Açı",
    title: "Strang 1.3 — İç Çarpım ve Diklik Kontrolü",
    question: "$\\vec{v} = (1, 0, 1)$ ve $\\vec{w} = (0, 1, 1)$ vektörlerinin iç çarpımını ($\\vec{v} \\cdot \\vec{w}$) hesaplayınız. Bu vektörler dik midir?",
    hint: "İç çarpım $0$ çıkarsa diktir, $0$'dan farklı çıkarsa dik değildir.",
    steps: [
      {
        label: "Adım 1: İç çarpımı hesaplama",
        detail: "$$\\vec{v} \\cdot \\vec{w} = (1)(0) + (0)(1) + (1)(1) = 0 + 0 + 1 = 1$$"
      },
      {
        label: "Adım 2: Diklik kararı",
        detail: "$\\vec{v} \\cdot \\vec{w} = 1 \\neq 0$ olduğu için vektörler birbirine dik değildir (aralarındaki açı $\\arccos(1/2) = 60^\\circ$ olur)."
      }
    ],
    answer: "$\\vec{v} \\cdot \\vec{w} = 1$; hayır, dik değildirler."
  },
  {
    id: "h10-alistirma-7",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 7",
    slide: 72,
    topic: "İç Çarpım & Açı",
    title: "Strang 1.3 — Dik Vektörlerin İç Çarpımı",
    question: "$\\vec{u} = (2, 2)$ ve $\\vec{v} = (-2, 2)$ vektörleri için $\\vec{u} \\cdot \\vec{v}$ iç çarpımını bulunuz.",
    hint: "Karşılıklı bileşenleri çarpıp toplayın.",
    steps: [
      {
        label: "Adım 1: İç çarpım hesabı",
        detail: "$$\\vec{u} \\cdot \\vec{v} = (2)(-2) + (2)(2) = -4 + 4 = 0$$"
      },
      {
        label: "Adım 2: Geometrik yorum",
        detail: "Sonuç $0$ olduğu için $\\vec{u}$ ve $\\vec{v}$ birbirine diktir."
      }
    ],
    answer: "$\\vec{u} \\cdot \\vec{v} = 0$ (vektörler diktir)"
  },
  {
    id: "h10-alistirma-8",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 8",
    slide: 73,
    topic: "İç Çarpım & Açı",
    title: "Strang 2.1 — Ortogonal Köşegen Vektörler",
    question: "$\\vec{v}_1 = (1, 1)$ ve $\\vec{v}_2 = (1, -1)$ vektörlerinin iç çarpımı ($\\vec{v}_1 \\cdot \\vec{v}_2$) nedir?",
    hint: "Bileşenleri çarpıp toplayın.",
    steps: [
      {
        label: "Adım 1: İç çarpımı hesaplama",
        detail: "$$\\vec{v}_1 \\cdot \\vec{v}_2 = (1)(1) + (1)(-1) = 1 - 1 = 0$$"
      }
    ],
    answer: "$\\vec{v}_1 \\cdot \\vec{v}_2 = 0$ (birbirine diktirler)"
  },
  {
    id: "h10-alistirma-9",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 9",
    slide: 74,
    topic: "Norm & Mesafe",
    title: "Strang 2.1 — 3 Boyutlu Vektörün Normu",
    question: "$\\vec{u} = (1, 2, 3)$ vektörünün normunu ($\\|\\vec{u}\\|$) bulunuz.",
    hint: "$\\|\\vec{u}\\| = \\sqrt{u_1^2 + u_2^2 + u_3^2}$ formülünü uygulayın.",
    steps: [
      {
        label: "Adım 1: Kareler toplamını hesaplama",
        detail: "$$\\|\\vec{u}\\| = \\sqrt{1^2 + 2^2 + 3^2} = \\sqrt{1 + 4 + 9} = \\sqrt{14} \\approx 3.742$$"
      }
    ],
    answer: "$\\|\\vec{u}\\| = \\sqrt{14} \\approx 3.742$"
  },
  {
    id: "h10-alistirma-10",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 10",
    slide: 75,
    topic: "Norm & Mesafe",
    title: "Strang 2.2 — Birim Vektör Bulma",
    question: "$\\vec{w} = (3, 4)$ vektörünün yönündeki birim vektörü bulunuz.",
    hint: "Vektörü kendi normuna bölün: $\\hat{w} = \\frac{\\vec{w}}{\\|\\vec{w}\\|}$.",
    steps: [
      {
        label: "Adım 1: Normu hesaplama",
        detail: "$$\\|\\vec{w}\\| = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$$"
      },
      {
        label: "Adım 2: Normalizasyon",
        detail: "$$\\hat{w} = \\frac{1}{5}(3, 4) = \\left(\\frac{3}{5}, \\frac{4}{5}\\right) = (0.6, 0.8)$$"
      }
    ],
    answer: "$\\hat{w} = \\left(\\frac{3}{5}, \\frac{4}{5}\\right)$"
  },
  {
    id: "h10-alistirma-11",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 11",
    slide: 76,
    topic: "Vektör İşlemleri",
    title: "Strang 2.2 — Vektör Lineer Kombinasyonu ($\\vec{a} + 2\\vec{b}$)",
    question: "$\\vec{a} = (1, 2)$ ve $\\vec{b} = (3, 4)$ vektörleri için $\\vec{a} + 2\\vec{b}$ vektörünü hesaplayınız.",
    hint: "Önce $2\\vec{b}$ vektörünü hesaplayıp sonra $\\vec{a}$ ile toplayın.",
    steps: [
      {
        label: "Adım 1: $2\\vec{b}$ vektörünü bulma",
        detail: "$$2\\vec{b} = 2(3, 4) = (6, 8)$$"
      },
      {
        label: "Adım 2: Toplama işlemi",
        detail: "$$\\vec{a} + 2\\vec{b} = (1 + 6, \\; 2 + 8) = (7, 10)$$"
      }
    ],
    answer: "$\\vec{a} + 2\\vec{b} = (7, 10)$"
  },
  {
    id: "h10-alistirma-12",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 12",
    slide: 77,
    topic: "Özel Matrisler & Transpoz",
    title: "Strang 2.3 — Transpoz ve Simetri Kontrolü",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$ matrisinin transpozu ($A^T$) nedir? $A$ simetrik midir?",
    hint: "$A^T$ matrisini bulun ve $A$ ile birebir aynı olup olmadığına bakın.",
    steps: [
      {
        label: "Adım 1: Transpozu hesaplama",
        detail: "Satırları sütunlara yazalım: $$A^T = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Simetri kontrolü",
        detail: "$A^T = A$ eşitliği sağlandığından $A$ matrisi simetriktir."
      }
    ],
    answer: "$A^T = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$; evet, simetriktir."
  },
  {
    id: "h10-alistirma-13",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 13",
    slide: 78,
    topic: "Lineer Kombinasyon & Span",
    title: "Strang 2.3 — Lineer Kombinasyon Yazımı",
    question: "$\\vec{w} = (5, 7)$ vektörünü $\\vec{v}_1 = (1, 0)$ ve $\\vec{v}_2 = (0, 1)$ vektörlerinin lineer kombinasyonu olarak yazınız.",
    hint: "$c_1(1,0) + c_2(0,1) = (c_1, c_2)$ eşitliğinden katsayıları doğrudan okuyabilirsiniz.",
    steps: [
      {
        label: "Adım 1: Katsayıları belirleme",
        detail: "$$c_1(1, 0) + c_2(0, 1) = (c_1, c_2) = (5, 7) \\implies c_1 = 5, \\; c_2 = 7$$"
      },
      {
        label: "Adım 2: Kombinasyonu yazma",
        detail: "$$\\vec{w} = 5\\vec{v}_1 + 7\\vec{v}_2$$"
      }
    ],
    answer: "$\\vec{w} = 5\\vec{v}_1 + 7\\vec{v}_2$"
  },
  {
    id: "h10-alistirma-14",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 14",
    slide: 79,
    topic: "Lineer Kombinasyon & Span",
    title: "Strang 2.4 — Paralel (Lineer Bağımlı) Vektörlerin Germesi",
    question: "$\\vec{v}_1 = (1, 1)$ ve $\\vec{v}_2 = (2, 2)$ vektörlerinin germesi ($\\text{Span}\\{\\vec{v}_1, \\vec{v}_2\\}$) nedir?",
    hint: "$\\vec{v}_2$'nin $\\vec{v}_1$'in tam katı olduğuna dikkat edin. İki paralel vektör bir düzlem değil, yalnızca bir doğru gerer.",
    steps: [
      {
        label: "Adım 1: Vektörler arasındaki ilişkiyi görme",
        detail: "$\\vec{v}_2 = (2, 2) = 2(1, 1) = 2\\vec{v}_1$ olduğundan bu iki vektör aynı doğrultudadır (lineer bağımlıdır)."
      },
      {
        label: "Adım 2: Genel lineer kombinasyonu sadeleştirme",
        detail: "Her $c_1, c_2 \\in \\mathbb{R}$ için: $$c_1(1, 1) + c_2(2, 2) = (c_1 + 2c_2)(1, 1) = t(1, 1), \\quad t \\in \\mathbb{R}$$ Dolayısıyla gerilen küme orijinden geçen $y = x$ doğrusudur."
      }
    ],
    answer: "$\\text{Span}\\{\\vec{v}_1, \\vec{v}_2\\} = \\{t(1, 1) : t \\in \\mathbb{R}\\}$ (orijinden geçen $y = x$ doğrusu)"
  },
  {
    id: "h10-alistirma-15",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 15",
    slide: 80,
    topic: "İç Çarpım & Açı",
    title: "Strang 2.4 — 3B Ortogonal Vektörler",
    question: "$\\vec{u} = (1, -1, 0)$ ve $\\vec{v} = (1, 1, 0)$ vektörleri için $\\vec{u} \\cdot \\vec{v}$ iç çarpımını bulunuz.",
    hint: "Karşılıklı bileşenleri çarpıp toplayın.",
    steps: [
      {
        label: "Adım 1: İç çarpım hesabı",
        detail: "$$\\vec{u} \\cdot \\vec{v} = (1)(1) + (-1)(1) + (0)(0) = 1 - 1 + 0 = 0$$"
      }
    ],
    answer: "$\\vec{u} \\cdot \\vec{v} = 0$ (vektörler birbirine diktir)"
  },
  {
    id: "h10-alistirma-16",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 16",
    slide: 81,
    topic: "İç Çarpım & Açı",
    title: "Strang 2.5 — İki 3B Vektörün İç Çarpımı",
    question: "$\\vec{a} = (1, 2, 3)$ ve $\\vec{b} = (4, 5, 6)$ vektörlerinin iç çarpımı ($\\vec{a} \\cdot \\vec{b}$) nedir?",
    hint: "Üç bileşeni sırasıyla çarpıp sonuçları toplayın.",
    steps: [
      {
        label: "Adım 1: Karşılıklı çarpımları toplama",
        detail: "$$\\vec{a} \\cdot \\vec{b} = (1)(4) + (2)(5) + (3)(6) = 4 + 10 + 18 = 32$$"
      }
    ],
    answer: "$\\vec{a} \\cdot \\vec{b} = 32$"
  },
  {
    id: "h10-alistirma-17",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 17",
    slide: 82,
    topic: "İç Çarpım & Açı",
    title: "Strang 2.5 — Vektörler Arasındaki Açı",
    question: "$\\vec{a} = (1, 1)$ ve $\\vec{b} = (1, 0)$ vektörleri arasındaki açı kaç derecedir?",
    hint: "$\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{\\|\\vec{a}\\| \\|\\vec{b}\\|}$ formülünü kullanın.",
    steps: [
      {
        label: "Adım 1: İç çarpım ve normları hesaplama",
        detail: "$$\\vec{a} \\cdot \\vec{b} = 1(1) + 1(0) = 1, \\quad \\|\\vec{a}\\| = \\sqrt{1^2 + 1^2} = \\sqrt{2}, \\quad \\|\\vec{b}\\| = \\sqrt{1^2 + 0^2} = 1$$"
      },
      {
        label: "Adım 2: Açıyı bulma",
        detail: "$$\\cos\\theta = \\frac{1}{\\sqrt{2} \\cdot 1} = \\frac{\\sqrt{2}}{2} \\implies \\theta = 45^\\circ$$"
      }
    ],
    answer: "$45^\\circ$"
  },
  {
    id: "h10-alistirma-18",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 18",
    slide: 83,
    topic: "Özel Matrisler & Transpoz",
    title: "Strang 2.6 — Çift Transpoz Özelliği: $(A^T)^T = A$",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ matrisi için $A^T$ ve $(A^T)^T$ matrislerini bulunuz.",
    hint: "Bir matrisin transpozunu iki kez almak satır ve sütunları eski haline döndürür: $(A^T)^T = A$.",
    steps: [
      {
        label: "Adım 1: İlk transpoz ($A^T$)",
        detail: "Satırları sütun yaparak $A^T$ elde edilir: $$A^T = \\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: İkinci transpoz ($(A^T)^T$)",
        detail: "$A^T$ matrisinin satırlarını tekrar sütun yapalım: $$(A^T)^T = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} = A$$"
      }
    ],
    answer: "$A^T = \\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix}$, $(A^T)^T = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} = A$"
  },
  {
    id: "h10-alistirma-19",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 19",
    slide: 84,
    topic: "İç Çarpım & Açı",
    title: "Strang 2.6 — Dik Vektörlerin İç Çarpımı",
    question: "$\\vec{u} = (2, -2)$ ve $\\vec{v} = (2, 2)$ vektörleri için $\\vec{u} \\cdot \\vec{v}$ nedir?",
    hint: "Karşılıklı bileşenleri çarpıp toplayın.",
    steps: [
      {
        label: "Adım 1: İç çarpım hesabı",
        detail: "$$\\vec{u} \\cdot \\vec{v} = (2)(2) + (-2)(2) = 4 - 4 = 0$$"
      }
    ],
    answer: "$\\vec{u} \\cdot \\vec{v} = 0$ (vektörler birbirine diktir)"
  },
  {
    id: "h10-alistirma-20",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 20",
    slide: 85,
    topic: "Norm & Mesafe",
    title: "Strang 2.6 — Norm ve Birim Vektör",
    question: "$\\vec{v} = (3, 4)$ vektörünün normunu ve aynı yöndeki birim vektörünü bulunuz.",
    hint: "3-4-5 dik üçgeninden norm $5$'tir; birim vektör için vektörü $5$'e bölün.",
    steps: [
      {
        label: "Adım 1: Norm hesabı",
        detail: "$$\\|\\vec{v}\\| = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = 5$$"
      },
      {
        label: "Adım 2: Birim vektör hesabı",
        detail: "$$\\hat{v} = \\frac{\\vec{v}}{\\|\\vec{v}\\|} = \\left(\\frac{3}{5}, \\frac{4}{5}\\right) = (0.6, 0.8)$$"
      }
    ],
    answer: "$\\|\\vec{v}\\| = 5$, $\\hat{v} = \\left(\\frac{3}{5}, \\frac{4}{5}\\right)$"
  },
  {
    id: "h10-alistirma-21",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 21",
    slide: 87,
    topic: "Vektör İşlemleri",
    title: "Strang 1.1 — 3B Vektör Lineer Kombinasyonu",
    question: "$\\vec{u} = (1, 2, 3)$ ve $\\vec{v} = (4, 5, 6)$ vektörleri için $2\\vec{u} + 3\\vec{v}$ vektörünü hesaplayınız.",
    hint: "Önce $2\\vec{u}$ ve $3\\vec{v}$ vektörlerini ayrı ayrı hesaplayıp toplayın.",
    steps: [
      {
        label: "Adım 1: Skaler çarpımları yapma",
        detail: "$$2\\vec{u} = (2, 4, 6), \\quad 3\\vec{v} = (12, 15, 18)$$"
      },
      {
        label: "Adım 2: Vektörleri toplama",
        detail: "$$2\\vec{u} + 3\\vec{v} = (2+12, \\; 4+15, \\; 6+18) = (14, 19, 24)$$"
      }
    ],
    answer: "$2\\vec{u} + 3\\vec{v} = (14, 19, 24)$"
  },
  {
    id: "h10-alistirma-22",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 22",
    slide: 88,
    topic: "İç Çarpım & Açı",
    title: "Strang 1.1 — İç Çarpım Hesabı",
    question: "$\\vec{a} = (1, 1)$ ve $\\vec{b} = (1, -1)$ vektörleri için $\\vec{a} \\cdot \\vec{b}$ nedir?",
    hint: "Bileşenleri çarpıp toplayın.",
    steps: [
      {
        label: "Adım 1: İç çarpım hesabı",
        detail: "$$\\vec{a} \\cdot \\vec{b} = (1)(1) + (1)(-1) = 1 - 1 = 0$$"
      }
    ],
    answer: "$\\vec{a} \\cdot \\vec{b} = 0$"
  },
  {
    id: "h10-alistirma-23",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 23",
    slide: 89,
    topic: "Matris İşlemleri",
    title: "Strang 1.2 — Birim Matrisle Toplama",
    question: "$A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 2 & 3 \\\\ 4 & 5 \\end{bmatrix}$ matrisleri için $A + B$ toplamını bulunuz.",
    hint: "$A$ birim matris olduğu için toplama işlemi sadece $B$'nin ana köşegen elemanlarını $1$ artırır.",
    steps: [
      {
        label: "Adım 1: Eleman bazlı toplama",
        detail: "$$A + B = \\begin{bmatrix} 1+2 & 0+3 \\\\ 0+4 & 1+5 \\end{bmatrix} = \\begin{bmatrix} 3 & 3 \\\\ 4 & 6 \\end{bmatrix}$$"
      }
    ],
    answer: "$A + B = \\begin{bmatrix} 3 & 3 \\\\ 4 & 6 \\end{bmatrix}$"
  },
  {
    id: "h10-alistirma-24",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 24",
    slide: 90,
    topic: "Matris İşlemleri",
    title: "Strang 1.2 — Matrisin Skalerle Çarpımı ($3C$)",
    question: "$C = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ matrisi için $3C$ matrisini bulunuz.",
    hint: "Matrisin her elemanını $3$ ile çarpın.",
    steps: [
      {
        label: "Adım 1: Skaler çarpım",
        detail: "$$3C = \\begin{bmatrix} 3(1) & 3(2) \\\\ 3(3) & 3(4) \\end{bmatrix} = \\begin{bmatrix} 3 & 6 \\\\ 9 & 12 \\end{bmatrix}$$"
      }
    ],
    answer: "$3C = \\begin{bmatrix} 3 & 6 \\\\ 9 & 12 \\end{bmatrix}$"
  },
  {
    id: "h10-alistirma-25",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 25",
    slide: 91,
    topic: "İç Çarpım & Açı",
    title: "Strang 1.3 — 2B İç Çarpım",
    question: "$\\vec{v} = (2, 3)$ ve $\\vec{w} = (-1, 2)$ vektörleri için $\\vec{v} \\cdot \\vec{w}$ nedir?",
    hint: "Karşılıklı bileşenleri çarpıp toplayın.",
    steps: [
      {
        label: "Adım 1: İç çarpım hesabı",
        detail: "$$\\vec{v} \\cdot \\vec{w} = (2)(-1) + (3)(2) = -2 + 6 = 4$$"
      }
    ],
    answer: "$\\vec{v} \\cdot \\vec{w} = 4$"
  },
  {
    id: "h10-alistirma-26",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 26",
    slide: 92,
    topic: "Norm & Mesafe",
    title: "Strang 1.3 — 3 Boyutlu Birim Vektör",
    question: "$\\vec{u} = (1, 2, 3)$ vektörü ile aynı yönde olan birim vektörü bulunuz.",
    hint: "Önce $\\|\\vec{u}\\|$ normunu bulun, sonra tüm bileşenleri bu norma bölün.",
    steps: [
      {
        label: "Adım 1: Normu hesaplama",
        detail: "$$\\|\\vec{u}\\| = \\sqrt{1^2 + 2^2 + 3^2} = \\sqrt{1 + 4 + 9} = \\sqrt{14}$$"
      },
      {
        label: "Adım 2: Bileşenleri norma bölme",
        detail: "$$\\hat{u} = \\frac{\\vec{u}}{\\|\\vec{u}\\|} = \\left(\\frac{1}{\\sqrt{14}}, \\frac{2}{\\sqrt{14}}, \\frac{3}{\\sqrt{14}}\\right)$$"
      }
    ],
    answer: "$\\hat{u} = \\left(\\frac{1}{\\sqrt{14}}, \\frac{2}{\\sqrt{14}}, \\frac{3}{\\sqrt{14}}\\right)$"
  },
  {
    id: "h10-alistirma-27",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 27",
    slide: 93,
    topic: "Vektör İşlemleri",
    title: "Strang 2.1 — İki Vektörün Farkı",
    question: "$\\vec{a} = (1, 2)$ ve $\\vec{b} = (3, 1)$ vektörleri için $\\vec{a} - \\vec{b}$ vektörünü bulunuz.",
    hint: "$\\vec{a}$ vektörünün bileşenlerinden $\\vec{b}$ vektörünün karşılık gelen bileşenlerini çıkarın.",
    steps: [
      {
        label: "Adım 1: Bileşen bazlı çıkarma",
        detail: "$$\\vec{a} - \\vec{b} = (1 - 3, \\; 2 - 1) = (-2, 1)$$"
      }
    ],
    answer: "$\\vec{a} - \\vec{b} = (-2, 1)$"
  },
  {
    id: "h10-alistirma-28",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 28",
    slide: 94,
    topic: "İç Çarpım & Açı",
    title: "Strang 2.1 — İç Çarpım Hesabı",
    question: "$\\vec{u} = (2, 2)$ ve $\\vec{v} = (2, 0)$ vektörleri için $\\vec{u} \\cdot \\vec{v}$ nedir?",
    hint: "Karşılıklı bileşenleri çarpıp toplayın.",
    steps: [
      {
        label: "Adım 1: İç çarpım hesabı",
        detail: "$$\\vec{u} \\cdot \\vec{v} = (2)(2) + (2)(0) = 4 + 0 = 4$$"
      }
    ],
    answer: "$\\vec{u} \\cdot \\vec{v} = 4$"
  },
  {
    id: "h10-alistirma-29",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 29",
    slide: 95,
    topic: "Özel Matrisler & Transpoz",
    title: "Strang 2.2 — Simetrik Matrisin Transpozu",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$ matrisinin transpozunu ($A^T$) bulunuz.",
    hint: "Satırları sütun olarak yazın; simetrik matrislerde transpoz kendisiyle aynıdır.",
    steps: [
      {
        label: "Adım 1: Transpoz alma",
        detail: "$$A^T = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix} = A$$"
      }
    ],
    answer: "$A^T = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$"
  },
  {
    id: "h10-alistirma-30",
    week: 10,
    category: "Alıştırma",
    code: "Alıştırma 30",
    slide: 96,
    topic: "Lineer Kombinasyon & Span",
    title: "Strang 2.2 — Standart Bazla Lineer Kombinasyon",
    question: "$\\vec{w} = (3, 4)$ vektörünü $\\vec{v}_1 = (1, 0)$ ve $\\vec{v}_2 = (0, 1)$ vektörlerinin lineer kombinasyonu olarak yazınız.",
    hint: "$c_1 \\vec{v}_1 + c_2 \\vec{v}_2 = (c_1, c_2)$ eşitliğinden $c_1$ ve $c_2$'yi belirleyin.",
    steps: [
      {
        label: "Adım 1: Katsayıları yazma",
        detail: "$c_1(1, 0) + c_2(0, 1) = (3, 4) \\implies c_1 = 3, \\; c_2 = 4$. Dolayısıyla $\\vec{w} = 3\\vec{v}_1 + 4\\vec{v}_2$ olur."
      }
    ],
    answer: "$\\vec{w} = 3\\vec{v}_1 + 4\\vec{v}_2$"
  },
  // =========================================================================
  // ÇALIŞMA ALIŞTIRMALARI 1 - 3 (15 SORU)
  // =========================================================================
  {
    id: "h10-calisma-1-1",
    week: 10,
    category: "Çalışma Alıştırması",
    code: "Çalışma 1 - Soru 1",
    slide: 102,
    topic: "Vektör İşlemleri",
    title: "3B Vektör Toplama ve Çıkarma",
    question: "$\\vec{u} = (1, 2, 3)$ ve $\\vec{v} = (4, 5, 6)$ vektörleri için $\\vec{u} + \\vec{v}$ ve $\\vec{u} - \\vec{v}$ vektörlerini bulunuz.",
    hint: "Aynı konumdaki bileşenleri kendi aralarında toplayıp çıkarın.",
    steps: [
      {
        label: "Adım 1: $\\vec{u} + \\vec{v}$ toplamı",
        detail: "$$\\vec{u} + \\vec{v} = (1+4, \\; 2+5, \\; 3+6) = (5, 7, 9)$$"
      },
      {
        label: "Adım 2: $\\vec{u} - \\vec{v}$ farkı",
        detail: "$$\\vec{u} - \\vec{v} = (1-4, \\; 2-5, \\; 3-6) = (-3, -3, -3)$$"
      }
    ],
    answer: "$\\vec{u} + \\vec{v} = (5, 7, 9)$, $\\vec{u} - \\vec{v} = (-3, -3, -3)$"
  },
  {
    id: "h10-calisma-1-2",
    week: 10,
    category: "Çalışma Alıştırması",
    code: "Çalışma 1 - Soru 2",
    slide: 102,
    topic: "Norm & Mesafe",
    title: "3B Vektör Normu",
    question: "$\\vec{a} = (1, 0, 1)$ vektörünün normunu ($\\|\\vec{a}\\|$) hesaplayınız.",
    hint: "Bileşenlerin kareleri toplamının karekökünü alın.",
    steps: [
      {
        label: "Adım 1: Norm hesabı",
        detail: "$$\\|\\vec{a}\\| = \\sqrt{1^2 + 0^2 + 1^2} = \\sqrt{1 + 0 + 1} = \\sqrt{2} \\approx 1.414$$"
      }
    ],
    answer: "$\\|\\vec{a}\\| = \\sqrt{2} \\approx 1.414$"
  },
  {
    id: "h10-calisma-1-3",
    week: 10,
    category: "Çalışma Alıştırması",
    code: "Çalışma 1 - Soru 3",
    slide: 102,
    topic: "Norm & Mesafe",
    title: "2B Vektörün Birim Vektörü",
    question: "$\\vec{b} = (2, 3)$ vektörü ile aynı yönde olan birim vektörü bulunuz.",
    hint: "Önce $\\|\\vec{b}\\|$ uzunluğunu hesaplayın, sonra vektörü bu uzunluğa bölün.",
    steps: [
      {
        label: "Adım 1: Normu bulma",
        detail: "$$\\|\\vec{b}\\| = \\sqrt{2^2 + 3^2} = \\sqrt{4 + 9} = \\sqrt{13}$$"
      },
      {
        label: "Adım 2: Birim vektörü yazma",
        detail: "$$\\hat{b} = \\frac{\\vec{b}}{\\|\\vec{b}\\|} = \\left(\\frac{2}{\\sqrt{13}}, \\frac{3}{\\sqrt{13}}\\right)$$"
      }
    ],
    answer: "$\\hat{b} = \\left(\\frac{2}{\\sqrt{13}}, \\frac{3}{\\sqrt{13}}\\right)$"
  },
  {
    id: "h10-calisma-1-4",
    week: 10,
    category: "Çalışma Alıştırması",
    code: "Çalışma 1 - Soru 4",
    slide: 102,
    topic: "İç Çarpım & Açı",
    title: "İki Vektörün İç Çarpımı",
    question: "$\\vec{u} = (1, 2)$ ve $\\vec{v} = (3, 4)$ vektörleri için $\\vec{u} \\cdot \\vec{v}$ nedir?",
    hint: "Karşılıklı bileşenleri çarpıp toplayın.",
    steps: [
      {
        label: "Adım 1: İç çarpım hesabı",
        detail: "$$\\vec{u} \\cdot \\vec{v} = (1)(3) + (2)(4) = 3 + 8 = 11$$"
      }
    ],
    answer: "$\\vec{u} \\cdot \\vec{v} = 11$"
  },
  {
    id: "h10-calisma-1-5",
    week: 10,
    category: "Çalışma Alıştırması",
    code: "Çalışma 1 - Soru 5",
    slide: 102,
    topic: "İç Çarpım & Açı",
    title: "İki Vektörün Diklik Kontrolü",
    question: "$\\vec{a} = (1, 1)$ ve $\\vec{b} = (1, -1)$ vektörleri birbirine dik midir?",
    hint: "İç çarpımlarını hesaplayın; sonuç $0$ ise diktirler.",
    steps: [
      {
        label: "Adım 1: İç çarpım hesabı",
        detail: "$$\\vec{a} \\cdot \\vec{b} = (1)(1) + (1)(-1) = 1 - 1 = 0$$"
      },
      {
        label: "Adım 2: Yorum",
        detail: "İç çarpım $0$ olduğundan $\\vec{a}$ ve $\\vec{b}$ birbirine diktir."
      }
    ],
    answer: "Evet, $\\vec{a} \\cdot \\vec{b} = 0$ olduğu için diktirler."
  },
  {
    id: "h10-calisma-2-1",
    week: 10,
    category: "Çalışma Alıştırması",
    code: "Çalışma 2 - Soru 1",
    slide: 103,
    topic: "Matris İşlemleri",
    title: "$2 \\times 2$ Matris Toplama",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$ matrisleri için $A + B$ toplamını bulunuz.",
    hint: "Aynı konumdaki elemanları toplayın.",
    steps: [
      {
        label: "Adım 1: Eleman bazlı toplama",
        detail: "$$A + B = \\begin{bmatrix} 1+0 & 2+1 \\\\ 3+1 & 4+0 \\end{bmatrix} = \\begin{bmatrix} 1 & 3 \\\\ 4 & 4 \\end{bmatrix}$$"
      }
    ],
    answer: "$A + B = \\begin{bmatrix} 1 & 3 \\\\ 4 & 4 \\end{bmatrix}$"
  },
  {
    id: "h10-calisma-2-2",
    week: 10,
    category: "Çalışma Alıştırması",
    code: "Çalışma 2 - Soru 2",
    slide: 103,
    topic: "Matris İşlemleri",
    title: "Matrisin $2$ ile Skaler Çarpımı",
    question: "$C = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ matrisi için $2C$ matrisini bulunuz.",
    hint: "Her elemanı $2$ ile çarpın.",
    steps: [
      {
        label: "Adım 1: Tüm elemanları $2$ ile çarpma",
        detail: "$$2C = \\begin{bmatrix} 2(1) & 2(2) \\\\ 2(3) & 2(4) \\end{bmatrix} = \\begin{bmatrix} 2 & 4 \\\\ 6 & 8 \\end{bmatrix}$$"
      }
    ],
    answer: "$2C = \\begin{bmatrix} 2 & 4 \\\\ 6 & 8 \\end{bmatrix}$"
  },
  {
    id: "h10-calisma-2-3",
    week: 10,
    category: "Çalışma Alıştırması",
    code: "Çalışma 2 - Soru 3",
    slide: 103,
    topic: "Özel Matrisler & Transpoz",
    title: "$2 \\times 3$ Matrisin Transpozu",
    question: "$D = \\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{bmatrix}$ matrisinin transpozunu ($D^T$) bulunuz.",
    hint: "Satırları sütun yaparak $3 \\times 2$ boyutunda matris elde edin.",
    steps: [
      {
        label: "Adım 1: Satırları sütunlara yazma",
        detail: "$$D^T = \\begin{bmatrix} 1 & 4 \\\\ 2 & 5 \\\\ 3 & 6 \\end{bmatrix}$$"
      }
    ],
    answer: "$D^T = \\begin{bmatrix} 1 & 4 \\\\ 2 & 5 \\\\ 3 & 6 \\end{bmatrix}$"
  },
  {
    id: "h10-calisma-2-4",
    week: 10,
    category: "Çalışma Alıştırması",
    code: "Çalışma 2 - Soru 4",
    slide: 103,
    topic: "Lineer Kombinasyon & Span",
    title: "Standart Baz Cinsinden Lineer Kombinasyon",
    question: "$\\vec{w} = (5, 7)$ vektörünü $\\vec{v}_1 = (1, 0)$ ve $\\vec{v}_2 = (0, 1)$ vektörlerinin lineer kombinasyonu olarak yazınız.",
    hint: "$c_1(1,0) + c_2(0,1) = (c_1, c_2)$ eşitliğini kullanın.",
    steps: [
      {
        label: "Adım 1: Katsayıları bulma",
        detail: "$c_1 = 5$ ve $c_2 = 7$ olduğundan $\\vec{w} = 5\\vec{v}_1 + 7\\vec{v}_2$ şeklinde yazılır."
      }
    ],
    answer: "$\\vec{w} = 5\\vec{v}_1 + 7\\vec{v}_2$"
  },
  {
    id: "h10-calisma-2-5",
    week: 10,
    category: "Çalışma Alıştırması",
    code: "Çalışma 2 - Soru 5",
    slide: 103,
    topic: "İç Çarpım & Açı",
    title: "Bir Vektörün Kendisiyle İç Çarpımı ($\\vec{u} \\cdot \\vec{u} = \\|\\vec{u}\\|^2$)",
    question: "$\\vec{u} = (1, 2, 3)$ vektörü için $\\vec{u} \\cdot \\vec{u}$ iç çarpımını hesaplayınız.",
    hint: "Bir vektörün kendisiyle iç çarpımı, o vektörün normunun karesine eşittir: $\\vec{u} \\cdot \\vec{u} = \\|\\vec{u}\\|^2$.",
    steps: [
      {
        label: "Adım 1: Kendisiyle iç çarpımı hesaplama",
        detail: "$$\\vec{u} \\cdot \\vec{u} = 1^2 + 2^2 + 3^2 = 1 + 4 + 9 = 14$$"
      },
      {
        label: "Adım 2: Norm ilişkisi notu",
        detail: "Dikkat edilirse $\\|\\vec{u}\\| = \\sqrt{14}$ ve $\\|\\vec{u}\\|^2 = 14 = \\vec{u} \\cdot \\vec{u}$ eşitliği sağlanır."
      }
    ],
    answer: "$\\vec{u} \\cdot \\vec{u} = 14$"
  },
  {
    id: "h10-calisma-3-1",
    week: 10,
    category: "Çalışma Alıştırması",
    code: "Çalışma 3 - Soru 1",
    slide: 104,
    topic: "Lineer Kombinasyon & Span",
    title: "Aynı Doğrultudaki Vektörlerin Germesi",
    question: "$\\vec{v}_1 = (1, 1)$ ve $\\vec{v}_2 = (2, 2)$ vektörlerinin germesi ($\\text{Span}$) nedir?",
    hint: "$\\vec{v}_2 = 2\\vec{v}_1$ olduğundan yeni bir yön eklenmez.",
    steps: [
      {
        label: "Adım 1: Lineer bağımlılığı görme",
        detail: "$\\vec{v}_2 = 2\\vec{v}_1$ olduğu için tüm lineer kombinasyonlar $c_1(1,1) + c_2(2,2) = (c_1 + 2c_2)(1,1) = t(1,1)$ formundadır."
      },
      {
        label: "Adım 2: Gerilen kümeyi tanımlama",
        detail: "Bu küme $\\mathbb{R}^2$ içinde orijinden geçen $y = x$ doğrusudur."
      }
    ],
    answer: "$\\text{Span}\\{\\vec{v}_1, \\vec{v}_2\\} = \\{t(1, 1) : t \\in \\mathbb{R}\\}$ ($y = x$ doğrusu)"
  },
  {
    id: "h10-calisma-3-2",
    week: 10,
    category: "Çalışma Alıştırması",
    code: "Çalışma 3 - Soru 2",
    slide: 104,
    topic: "İç Çarpım & Açı",
    title: "3B İç Çarpım ve Norm Hesabı",
    question: "$\\vec{a} = (1, 2, 3)$ ve $\\vec{b} = (4, 5, 6)$ vektörleri için $\\vec{a} \\cdot \\vec{b}$ ve $\\|\\vec{a}\\|$ değerlerini bulunuz.",
    hint: "İç çarpım için karşılıklı bileşenleri çarpıp toplayın; norm için $\\vec{a}$'nın bileşenlerinin kareleri toplamının karekökünü alın.",
    steps: [
      {
        label: "Adım 1: İç çarpım hesabı",
        detail: "$$\\vec{a} \\cdot \\vec{b} = (1)(4) + (2)(5) + (3)(6) = 4 + 10 + 18 = 32$$"
      },
      {
        label: "Adım 2: Norm hesabı",
        detail: "$$\\|\\vec{a}\\| = \\sqrt{1^2 + 2^2 + 3^2} = \\sqrt{1 + 4 + 9} = \\sqrt{14} \\approx 3.742$$"
      }
    ],
    answer: "$\\vec{a} \\cdot \\vec{b} = 32$, $\\|\\vec{a}\\| = \\sqrt{14}$"
  },
  {
    id: "h10-calisma-3-3",
    week: 10,
    category: "Çalışma Alıştırması",
    code: "Çalışma 3 - Soru 3",
    slide: 104,
    topic: "Özel Matrisler & Transpoz",
    title: "Transpoz ve Simetri Testi",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$ matrisinin transpozu ($A^T$) nedir ve $A$ simetrik midir?",
    hint: "$A^T = A$ ise matris simetriktir.",
    steps: [
      {
        label: "Adım 1: Transpoz alma",
        detail: "$$A^T = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Simetri kontrolü",
        detail: "$A^T = A$ olduğundan $A$ simetrik matristir."
      }
    ],
    answer: "$A^T = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$; evet, simetriktir."
  },
  {
    id: "h10-calisma-3-4",
    week: 10,
    category: "Çalışma Alıştırması",
    code: "Çalışma 3 - Soru 4",
    slide: 104,
    topic: "İç Çarpım & Açı",
    title: "3B Vektörlerde İç Çarpım ve Ortogonallik",
    question: "$\\vec{u} = (1, 1, 1)$ ve $\\vec{v} = (1, -1, 0)$ vektörleri için $\\vec{u} \\cdot \\vec{v}$ iç çarpımını bulunuz.",
    hint: "Karşılıklı bileşenleri çarpıp toplayın.",
    steps: [
      {
        label: "Adım 1: İç çarpım hesabı",
        detail: "$$\\vec{u} \\cdot \\vec{v} = (1)(1) + (1)(-1) + (1)(0) = 1 - 1 + 0 = 0$$"
      }
    ],
    answer: "$\\vec{u} \\cdot \\vec{v} = 0$ (vektörler birbirine diktir)"
  },
  {
    id: "h10-calisma-3-5",
    week: 10,
    category: "Çalışma Alıştırması",
    code: "Çalışma 3 - Soru 5",
    slide: 104,
    topic: "Norm & Mesafe",
    title: "3B Vektörün Normu ve Birim Vektörü",
    question: "$\\vec{w} = (3, 4, 0)$ vektörünün normunu ve aynı yöndeki birim vektörünü bulunuz.",
    hint: "3. bileşen $0$ olduğundan norm hesabı 3-4-5 üçgeni ile aynıdır.",
    steps: [
      {
        label: "Adım 1: Normu hesaplama",
        detail: "$$\\|\\vec{w}\\| = \\sqrt{3^2 + 4^2 + 0^2} = \\sqrt{9 + 16 + 0} = \\sqrt{25} = 5$$"
      },
      {
        label: "Adım 2: Birim vektörü hesaplama",
        detail: "$$\\hat{w} = \\frac{\\vec{w}}{\\|\\vec{w}\\|} = \\frac{1}{5}(3, 4, 0) = \\left(\\frac{3}{5}, \\frac{4}{5}, 0\\right) = (0.6, 0.8, 0)$$"
      }
    ],
    answer: "$\\|\\vec{w}\\| = 5$, $\\hat{w} = \\left(\\frac{3}{5}, \\frac{4}{5}, 0\\right)$"
  }
];
