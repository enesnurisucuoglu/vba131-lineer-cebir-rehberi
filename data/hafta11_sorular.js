window.VBA131_DATA = window.VBA131_DATA || {};
window.VBA131_DATA.hafta11Sorular = [
  // ==========================================
  // ÖRNEKLER (1 - 22)
  // ==========================================
  {
    id: "h11-ornek-1",
    week: 11,
    category: "Örnek",
    code: "Örnek 1",
    slide: 11,
    topic: "Matris Çarpımı",
    title: "2×2 Matrislerde Temel Çarpım",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 2 & 0 \\\\ 1 & 3 \\end{bmatrix}$ matrisleri veriliyor. $AB$ çarpımını hesaplayınız.",
    hint: "Matris çarpımında $AB$'nin $(i,j)$ elemanı, $A$'nın $i$. satırı ile $B$'nin $j$. sütununun iç çarpımıdır (karşılıklı elemanları çarpıp topla).",
    steps: [
      {
        label: "Adım 1: Boyut Kontrolü",
        detail: "$A$ matrisi $2 \\times 2$, $B$ matrisi $2 \\times 2$ boyutundadır. İç boyutlar eşit ($2 = 2$) olduğundan çarpım tanımlıdır ve sonuç $2 \\times 2$ boyutunda olacaktır."
      },
      {
        label: "Adım 2: 1. Satır Elemanlarını Hesapla",
        detail: "$(1,1)$ elemanı ($A$'nın 1. satırı $\\cdot$ $B$'nin 1. sütunu): $1 \\cdot 2 + 2 \\cdot 1 = 2 + 2 = 4$.<br>$(1,2)$ elemanı ($A$'nın 1. satırı $\\cdot$ $B$'nin 2. sütunu): $1 \\cdot 0 + 2 \\cdot 3 = 0 + 6 = 6$."
      },
      {
        label: "Adım 3: 2. Satır Elemanlarını Hesapla",
        detail: "$(2,1)$ elemanı ($A$'nın 2. satırı $\\cdot$ $B$'nin 1. sütunu): $3 \\cdot 2 + 4 \\cdot 1 = 6 + 4 = 10$.<br>$(2,2)$ elemanı ($A$'nın 2. satırı $\\cdot$ $B$'nin 2. sütunu): $3 \\cdot 0 + 4 \\cdot 3 = 0 + 12 = 12$."
      },
      {
        label: "Adım 4: Sonuç Matrisini Yaz",
        detail: "Bulduğumuz dört elemanı yerlerine yerleştirdiğimizde: $$AB = \\begin{bmatrix} 4 & 6 \\\\ 10 & 12 \\end{bmatrix}$$"
      }
    ],
    answer: "$$AB = \\begin{bmatrix} 4 & 6 \\\\ 10 & 12 \\end{bmatrix}$$"
  },
  {
    id: "h11-ornek-2",
    week: 11,
    category: "Örnek",
    code: "Örnek 2",
    slide: 12,
    topic: "Matris Çarpımı",
    title: "Satır Vektörü ile Sütun Vektörünün Çarpımı (İç Çarpım)",
    question: "$A = \\begin{bmatrix} 1 & 2 & 3 \\end{bmatrix}_{1 \\times 3}$ ve $B = \\begin{bmatrix} 4 \\\\ 5 \\\\ 6 \\end{bmatrix}_{3 \\times 1}$ veriliyor. $AB$ çarpımını bulunuz.",
    hint: "$(1 \\times 3)$ ile $(3 \\times 1)$ matrislerinin çarpımı $(1 \\times 1)$ boyutunda tek bir sayı (skaler) verir.",
    steps: [
      {
        label: "Adım 1: Boyut Kontrolü",
        detail: "$A$ ($1 \\times 3$) ve $B$ ($3 \\times 1$) için iç boyutlar $3 = 3$ olduğundan çarpım tanımlıdır. Sonuç matrisi dış boyutlar olan $1 \\times 1$ boyutunda olacaktır."
      },
      {
        label: "Adım 2: Karşılıklı Elemanları Çarp ve Topla",
        detail: "Tek satır ile tek sütunun iç çarpımını alıyoruz: $$AB = \\begin{bmatrix} 1 \\cdot 4 + 2 \\cdot 5 + 3 \\cdot 6 \\end{bmatrix} = \\begin{bmatrix} 4 + 10 + 18 \\end{bmatrix} = \\begin{bmatrix} 32 \\end{bmatrix}$$"
      }
    ],
    answer: "$$AB = \\begin{bmatrix} 32 \\end{bmatrix} \\quad (\\text{skaler olarak } 32)$$"
  },
  {
    id: "h11-ornek-3",
    week: 11,
    category: "Örnek",
    code: "Örnek 3",
    slide: 13,
    topic: "Ax = b & Lineer Sistemler",
    title: "Matris-Vektör Çarpımını Lineer Kombinasyon Olarak Yazma",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $x = \\begin{bmatrix} 5 \\\\ 2 \\end{bmatrix}$ veriliyor. $Ax$ çarpımını $A$'nın sütunlarının lineer kombinasyonu olarak bulunuz.",
    hint: "$Ax$ çarpımı, $A$'nın 1. sütununu $x_1$ ile, 2. sütununu $x_2$ ile çarpıp toplamaktır.",
    steps: [
      {
        label: "Adım 1: Sütun Görünümünü Kur",
        detail: "$A$'nın sütunları $\\mathbf{a}_1 = \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix}$ ve $\\mathbf{a}_2 = \\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix}$ olup $x$ vektörünün bileşenleri $5$ ve $2$'dir. Bu nedenle: $$Ax = 5 \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix} + 2 \\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Skaler Çarpımları Yap",
        detail: "Her sütun vektörünü kendi katsayısıyla çarpıyoruz: $$5 \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 15 \\end{bmatrix}, \\quad 2 \\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 8 \\end{bmatrix}$$"
      },
      {
        label: "Adım 3: Vektörleri Topla",
        detail: "$$Ax = \\begin{bmatrix} 5 \\\\ 15 \\end{bmatrix} + \\begin{bmatrix} 4 \\\\ 8 \\end{bmatrix} = \\begin{bmatrix} 5 + 4 \\\\ 15 + 8 \\end{bmatrix} = \\begin{bmatrix} 9 \\\\ 23 \\end{bmatrix}$$"
      }
    ],
    answer: "$$Ax = \\begin{bmatrix} 9 \\\\ 23 \\end{bmatrix}$$"
  },
  {
    id: "h11-ornek-4",
    week: 11,
    category: "Örnek",
    code: "Örnek 4",
    slide: 14,
    topic: "Matris Çarpımı",
    title: "3×3 Matris Çarpımı",
    question: "$A = \\begin{bmatrix} 1 & 0 & 2 \\\\ 0 & 1 & 3 \\\\ 1 & 1 & 0 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 0 & 1 \\end{bmatrix}$ matrisleri için $AB$ çarpımını hesaplayınız.",
    hint: "$3 \\times 3$ boyutundaki iki matrisin çarpımı yine $3 \\times 3$ boyutundadır; toplam 9 eleman için satır-sütun iç çarpımı yapılır.",
    steps: [
      {
        label: "Adım 1: 1. Satır Elemanları",
        detail: "$(1,1): 1\\cdot1 + 0\\cdot0 + 2\\cdot1 = 3$<br>$(1,2): 1\\cdot1 + 0\\cdot1 + 2\\cdot0 = 1$<br>$(1,3): 1\\cdot0 + 0\\cdot1 + 2\\cdot1 = 2$"
      },
      {
        label: "Adım 2: 2. Satır Elemanları",
        detail: "$(2,1): 0\\cdot1 + 1\\cdot0 + 3\\cdot1 = 3$<br>$(2,2): 0\\cdot1 + 1\\cdot1 + 3\\cdot0 = 1$<br>$(2,3): 0\\cdot0 + 1\\cdot1 + 3\\cdot1 = 4$"
      },
      {
        label: "Adım 3: 3. Satır Elemanları",
        detail: "$(3,1): 1\\cdot1 + 1\\cdot0 + 0\\cdot1 = 1$<br>$(3,2): 1\\cdot1 + 1\\cdot1 + 0\\cdot0 = 2$<br>$(3,3): 1\\cdot0 + 1\\cdot1 + 0\\cdot1 = 1$"
      },
      {
        label: "Adım 4: Sonucu Birleştir",
        detail: "$$AB = \\begin{bmatrix} 3 & 1 & 2 \\\\ 3 & 1 & 4 \\\\ 1 & 2 & 1 \\end{bmatrix}$$"
      }
    ],
    answer: "$$AB = \\begin{bmatrix} 3 & 1 & 2 \\\\ 3 & 1 & 4 \\\\ 1 & 2 & 1 \\end{bmatrix}$$"
  },
  {
    id: "h11-ornek-5",
    week: 11,
    category: "Örnek",
    code: "Örnek 5",
    slide: 15,
    topic: "Veri Bilimi & Dönüşüm",
    title: "2B Düzlemde 90° Döndürme Matrisi",
    question: "2B düzlemde saat yönünün tersine $90^\\circ$ döndürme matrisi $R = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}$ ile $\\vec{v} = \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix}$ vektörünü çarpınız ve sonucu geometrik olarak yorumlayınız.",
    hint: "Matris-vektör çarpımını yaptıktan sonra $(1,0)$ noktasının koordinat düzleminde nereye taşındığına bakın.",
    steps: [
      {
        label: "Adım 1: Matris-Vektör Çarpımını Hesapla",
        detail: "$$R\\vec{v} = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix} \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 0 \\cdot 1 + (-1) \\cdot 0 \\\\ 1 \\cdot 1 + 0 \\cdot 0 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Geometrik Yorum",
        detail: "Başlangıç vektörü $\\vec{v} = (1,0)$ pozitif $x$-ekseni üzerindedir. $R$ matrisi ile çarpıldığında uzunluğu değişmeden ($1$ birim kalarak) saat yönünün tersine $90^\\circ$ dönmüş ve pozitif $y$-ekseni üzerindeki $(0,1)$ vektörüne dönüşmüştür."
      }
    ],
    answer: "$$R\\vec{v} = \\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix}$$ (Pozitif $x$-eksenindeki birim vektör, saat yönünün tersine $90^\\circ$ dönerek pozitif $y$-eksenindeki birim vektöre dönüşür.)"
  },
  {
    id: "h11-ornek-6",
    week: 11,
    category: "Örnek",
    code: "Örnek 6",
    slide: 16,
    topic: "Ax = b & Lineer Sistemler",
    title: "3B Uzayda Lineer Kombinasyon (3×2 Matris × 2×1 Vektör)",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\\\ 5 & 6 \\end{bmatrix}$ ve $x = \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}$ veriliyor. $Ax$ çarpımını sütunların lineer kombinasyonu olarak hesaplayınız.",
    hint: "$A$ matrisinin $2$ sütunu ve $x$ vektörünün $2$ bileşeni vardır; sonuç $3 \\times 1$ boyutunda bir 3B vektör çıkacaktır.",
    steps: [
      {
        label: "Adım 1: Boyut Kontrolü ve Sütun Formu",
        detail: "$A$ ($3 \\times 2$) ile $x$ ($2 \\times 1$) çarpımı $3 \\times 1$ boyutundadır: $$Ax = 1 \\begin{bmatrix} 1 \\\\ 3 \\\\ 5 \\end{bmatrix} + 2 \\begin{bmatrix} 2 \\\\ 4 \\\\ 6 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Skaler Çarpım ve Toplama",
        detail: "$$Ax = \\begin{bmatrix} 1 \\\\ 3 \\\\ 5 \\end{bmatrix} + \\begin{bmatrix} 4 \\\\ 8 \\\\ 12 \\end{bmatrix} = \\begin{bmatrix} 1+4 \\\\ 3+8 \\\\ 5+12 \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 11 \\\\ 17 \\end{bmatrix}$$"
      }
    ],
    answer: "$$Ax = \\begin{bmatrix} 5 \\\\ 11 \\\\ 17 \\end{bmatrix}$$"
  },
  {
    id: "h11-ornek-7",
    week: 11,
    category: "Örnek",
    code: "Örnek 7",
    slide: 17,
    topic: "Matris Çarpımı",
    title: "Dikdörtgen Matrislerin Çarpımı (2×3 × 3×2)",
    question: "$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{bmatrix}_{2 \\times 3}$ ve $B = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 1 \\end{bmatrix}_{3 \\times 2}$ matrisleri için $AB$ çarpımını hesaplayınız.",
    hint: "$(2 \\times 3)$ ile $(3 \\times 2)$ çarpıldığında iç boyutlar ($3$) eşleşir ve sonuç dış boyutlar olan $(2 \\times 2)$ olur.",
    steps: [
      {
        label: "Adım 1: Boyut Analizi",
        detail: "$(2 \\times 3) \\cdot (3 \\times 2) \\Rightarrow 2 \\times 2$ boyutunda bir kare matris elde edeceğiz."
      },
      {
        label: "Adım 2: 1. Satır Elemanları",
        detail: "$(1,1): 1\\cdot1 + 2\\cdot0 + 3\\cdot1 = 1 + 0 + 3 = 4$<br>$(1,2): 1\\cdot0 + 2\\cdot1 + 3\\cdot1 = 0 + 2 + 3 = 5$"
      },
      {
        label: "Adım 3: 2. Satır Elemanları",
        detail: "$(2,1): 4\\cdot1 + 5\\cdot0 + 6\\cdot1 = 4 + 0 + 6 = 10$<br>$(2,2): 4\\cdot0 + 5\\cdot1 + 6\\cdot1 = 0 + 5 + 6 = 11$"
      },
      {
        label: "Adım 4: Sonucu Yaz",
        detail: "$$AB = \\begin{bmatrix} 4 & 5 \\\\ 10 & 11 \\end{bmatrix}$$"
      }
    ],
    answer: "$$AB = \\begin{bmatrix} 4 & 5 \\\\ 10 & 11 \\end{bmatrix}$$"
  },
  {
    id: "h11-ornek-8",
    week: 11,
    category: "Örnek",
    code: "Örnek 8",
    slide: 18,
    topic: "Matris Çarpımı",
    title: "Dış Çarpım (AB) ile İç Çarpım (BA) Farkı",
    question: "$A = \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}_{2 \\times 1}$ ve $B = \\begin{bmatrix} 3 & 4 \\end{bmatrix}_{1 \\times 2}$ veriliyor. Hem $AB$ hem de $BA$ çarpımlarını hesaplayıp boyutlarını karşılaştırınız.",
    hint: "Sıra değiştiğinde sadece sayılar değil, sonuç matrisinin boyutu bile tamamen değişebilir!",
    steps: [
      {
        label: "Adım 1: AB Çarpımı (Dış Çarpım)",
        detail: "$A$ ($2 \\times 1$) ve $B$ ($1 \\times 2$) olduğundan $AB$ matrisi $2 \\times 2$ boyutundadır: $$AB = \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} \\begin{bmatrix} 3 & 4 \\end{bmatrix} = \\begin{bmatrix} 1\\cdot3 & 1\\cdot4 \\\\ 2\\cdot3 & 2\\cdot4 \\end{bmatrix} = \\begin{bmatrix} 3 & 4 \\\\ 6 & 8 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: BA Çarpımı (İç Çarpım)",
        detail: "$B$ ($1 \\times 2$) ve $A$ ($2 \\times 1$) olduğundan $BA$ matrisi $1 \\times 1$ boyutundadır: $$BA = \\begin{bmatrix} 3 & 4 \\end{bmatrix} \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 3\\cdot1 + 4\\cdot2 \\end{bmatrix} = \\begin{bmatrix} 11 \\end{bmatrix}$$"
      },
      {
        label: "Adım 3: Karşılaştırma",
        detail: "$AB$ bir $2 \\times 2$ matris iken, $BA$ bir $1 \\times 1$ matristir (skaler $11$). Bu durum matris çarpımında sıranın ne kadar kritik olduğunu gösterir."
      }
    ],
    answer: "$$AB = \\begin{bmatrix} 3 & 4 \\\\ 6 & 8 \\end{bmatrix}, \\quad BA = \\begin{bmatrix} 11 \\end{bmatrix}$$"
  },
  {
    id: "h11-ornek-9",
    week: 11,
    category: "Örnek",
    code: "Örnek 9",
    slide: 25,
    topic: "Çarpım Özellikleri",
    title: "Birleşme (Associativity) Özelliğinin Doğrulanması",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix}$, $B = \\begin{bmatrix} 2 & 0 \\\\ 1 & 3 \\end{bmatrix}$ ve $C = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$ matrisleri için $(AB)C = A(BC)$ eşitliğini doğrulayınız.",
    hint: "Sol taraf için önce $AB$'yi bulup sağdan $C$ ile çarpın; sağ taraf için önce $BC$'yi bulup soldan $A$ ile çarpın.",
    steps: [
      {
        label: "Adım 1: Sol Taraf — Önce AB'yi Hesapla",
        detail: "$$AB = \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 2 & 0 \\\\ 1 & 3 \\end{bmatrix} = \\begin{bmatrix} 1\\cdot2+2\\cdot1 & 1\\cdot0+2\\cdot3 \\\\ 0\\cdot2+1\\cdot1 & 0\\cdot0+1\\cdot3 \\end{bmatrix} = \\begin{bmatrix} 4 & 6 \\\\ 1 & 3 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Sol Taraf — (AB)C'yi Hesapla",
        detail: "$$(AB)C = \\begin{bmatrix} 4 & 6 \\\\ 1 & 3 \\end{bmatrix} \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 4\\cdot1+6\\cdot0 & 4\\cdot1+6\\cdot1 \\\\ 1\\cdot1+3\\cdot0 & 1\\cdot1+3\\cdot1 \\end{bmatrix} = \\begin{bmatrix} 4 & 10 \\\\ 1 & 4 \\end{bmatrix}$$"
      },
      {
        label: "Adım 3: Sağ Taraf — Önce BC'yi Hesapla",
        detail: "$$BC = \\begin{bmatrix} 2 & 0 \\\\ 1 & 3 \\end{bmatrix} \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 2\\cdot1+0\\cdot0 & 2\\cdot1+0\\cdot1 \\\\ 1\\cdot1+3\\cdot0 & 1\\cdot1+3\\cdot1 \\end{bmatrix} = \\begin{bmatrix} 2 & 2 \\\\ 1 & 4 \\end{bmatrix}$$"
      },
      {
        label: "Adım 4: Sağ Taraf — A(BC)'yi Hesapla ve Karşılaştır",
        detail: "$$A(BC) = \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 2 & 2 \\\\ 1 & 4 \\end{bmatrix} = \\begin{bmatrix} 1\\cdot2+2\\cdot1 & 1\\cdot2+2\\cdot4 \\\\ 0\\cdot2+1\\cdot1 & 0\\cdot2+1\\cdot4 \\end{bmatrix} = \\begin{bmatrix} 4 & 10 \\\\ 1 & 4 \\end{bmatrix}$$<br>Her iki taraf da aynı matrisi verdiğinden $(AB)C = A(BC)$ doğrulanmıştır."
      }
    ],
    answer: "$$(AB)C = A(BC) = \\begin{bmatrix} 4 & 10 \\\\ 1 & 4 \\end{bmatrix}$$"
  },
  {
    id: "h11-ornek-10",
    week: 11,
    category: "Örnek",
    code: "Örnek 10",
    slide: 26,
    topic: "Çarpım Özellikleri",
    title: "Değişme Özelliğinin Olmaması (AB ≠ BA)",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$ matrisleri için $AB$ ve $BA$ çarpımlarını hesaplayıp karşılaştırınız.",
    hint: "$B$ bir permütasyon (yer değiştirme) matrisidir: sağdan çarpıldığında sütunları, soldan çarpıldığında satırları yer değiştirir.",
    steps: [
      {
        label: "Adım 1: AB Çarpımını Hesapla",
        detail: "$$AB = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix} = \\begin{bmatrix} 1\\cdot0+2\\cdot1 & 1\\cdot1+2\\cdot0 \\\\ 3\\cdot0+4\\cdot1 & 3\\cdot1+4\\cdot0 \\end{bmatrix} = \\begin{bmatrix} 2 & 1 \\\\ 4 & 3 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: BA Çarpımını Hesapla",
        detail: "$$BA = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} = \\begin{bmatrix} 0\\cdot1+1\\cdot3 & 0\\cdot2+1\\cdot4 \\\\ 1\\cdot1+0\\cdot3 & 1\\cdot2+0\\cdot4 \\end{bmatrix} = \\begin{bmatrix} 3 & 4 \\\\ 1 & 2 \\end{bmatrix}$$"
      },
      {
        label: "Adım 3: Sonuçları Karşılaştır",
        detail: "$\\begin{bmatrix} 2 & 1 \\\\ 4 & 3 \\end{bmatrix} \\neq \\begin{bmatrix} 3 & 4 \\\\ 1 & 2 \\end{bmatrix}$ olduğundan $AB \\neq BA$'dır. Matris çarpımı genel olarak değişmeli (komütatif) değildir."
      }
    ],
    answer: "$$AB = \\begin{bmatrix} 2 & 1 \\\\ 4 & 3 \\end{bmatrix}, \\quad BA = \\begin{bmatrix} 3 & 4 \\\\ 1 & 2 \\end{bmatrix} \\implies AB \\neq BA$$"
  },
  {
    id: "h11-ornek-11",
    week: 11,
    category: "Örnek",
    code: "Örnek 11",
    slide: 27,
    topic: "Çarpım Özellikleri",
    title: "Sıfır Olmayan İki Matrisin Çarpımının Sıfır Olması",
    question: "$A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 0 & 0 \\\\ 0 & 1 \\end{bmatrix}$ matrisleri için $AB$ çarpımını bulunuz ve sonucu yorumlayınız.",
    hint: "Reel sayılarda $a \\cdot b = 0$ ise en az biri sıfırdır; ancak matrislerde bu kural geçerli değildir!",
    steps: [
      {
        label: "Adım 1: AB Çarpımını Hesapla",
        detail: "$$AB = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix} \\begin{bmatrix} 0 & 0 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 1\\cdot0+0\\cdot0 & 1\\cdot0+0\\cdot1 \\\\ 0\\cdot0+0\\cdot0 & 0\\cdot0+0\\cdot1 \\end{bmatrix} = \\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Yorum",
        detail: "$A \\neq 0$ ve $B \\neq 0$ olmasına rağmen $AB = 0$ (sıfır matrisi) elde edildi. Bu durum, matrislerde 'çarpım sıfırsa çarpanlardan biri sıfırdır' kuralının geçerli olmadığını ve sadeleştirme kuralının her zaman uygulanamayacağını gösterir."
      }
    ],
    answer: "$$AB = \\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix} = 0 \\quad (A \\neq 0 \\text{ ve } B \\neq 0 \\text{ iken})$$"
  },
  {
    id: "h11-ornek-12",
    week: 11,
    category: "Örnek",
    code: "Örnek 12",
    slide: 28,
    topic: "Çarpım Özellikleri",
    title: "Birim Matrisin Etkisiz Eleman Özelliği",
    question: "$A = \\begin{bmatrix} 2 & -1 \\\\ 3 & 4 \\end{bmatrix}$ ve $I_2 = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$ için $AI_2$ ve $I_2A$ çarpımlarını hesaplayınız.",
    hint: "Birim matris $I$, matris çarpımında reel sayılardaki $1$ gibi davranır.",
    steps: [
      {
        label: "Adım 1: Sağdan Çarpım (AI₂)",
        detail: "$$AI_2 = \\begin{bmatrix} 2 & -1 \\\\ 3 & 4 \\end{bmatrix} \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 2\\cdot1+(-1)\\cdot0 & 2\\cdot0+(-1)\\cdot1 \\\\ 3\\cdot1+4\\cdot0 & 3\\cdot0+4\\cdot1 \\end{bmatrix} = \\begin{bmatrix} 2 & -1 \\\\ 3 & 4 \\end{bmatrix} = A$$"
      },
      {
        label: "Adım 2: Soldan Çarpım (I₂A)",
        detail: "$$I_2A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 2 & -1 \\\\ 3 & 4 \\end{bmatrix} = \\begin{bmatrix} 1\\cdot2+0\\cdot3 & 1\\cdot(-1)+0\\cdot4 \\\\ 0\\cdot2+1\\cdot3 & 0\\cdot(-1)+1\\cdot4 \\end{bmatrix} = \\begin{bmatrix} 2 & -1 \\\\ 3 & 4 \\end{bmatrix} = A$$"
      }
    ],
    answer: "$$AI_2 = I_2A = \\begin{bmatrix} 2 & -1 \\\\ 3 & 4 \\end{bmatrix} = A$$"
  },
  {
    id: "h11-ornek-13",
    week: 11,
    category: "Örnek",
    code: "Örnek 13",
    slide: 29,
    topic: "Çarpım Özellikleri",
    title: "Dağılma Özelliğinin Gösterilmesi",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$, $B = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$ ve $C = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$ için $A(B+C) = AB + AC$ eşitliğini gösteriniz.",
    hint: "Sol taraf için önce $B+C$ toplamını bulup $A$ ile çarpın; sağ taraf için $AB$ ve $AC$ çarpımlarını ayrı ayrı bulup toplayın.",
    steps: [
      {
        label: "Adım 1: Sol Taraf — B + C Toplamı",
        detail: "$$B + C = \\begin{bmatrix} 0+1 & 1+1 \\\\ 1+0 & 0+1 \\end{bmatrix} = \\begin{bmatrix} 1 & 2 \\\\ 1 & 1 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Sol Taraf — A(B + C) Çarpımı",
        detail: "$$A(B+C) = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 1 & 1 \\end{bmatrix} = \\begin{bmatrix} 1\\cdot1+2\\cdot1 & 1\\cdot2+2\\cdot1 \\\\ 3\\cdot1+4\\cdot1 & 3\\cdot2+4\\cdot1 \\end{bmatrix} = \\begin{bmatrix} 3 & 4 \\\\ 7 & 10 \\end{bmatrix}$$"
      },
      {
        label: "Adım 3: Sağ Taraf — AB ve AC Çarpımları",
        detail: "$$AB = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix} = \\begin{bmatrix} 2 & 1 \\\\ 4 & 3 \\end{bmatrix}$$<br>$$AC = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 1\\cdot1+2\\cdot0 & 1\\cdot1+2\\cdot1 \\\\ 3\\cdot1+4\\cdot0 & 3\\cdot1+4\\cdot1 \\end{bmatrix} = \\begin{bmatrix} 1 & 3 \\\\ 3 & 7 \\end{bmatrix}$$"
      },
      {
        label: "Adım 4: Sağ Taraf — AB + AC Toplamı",
        detail: "$$AB + AC = \\begin{bmatrix} 2+1 & 1+3 \\\\ 4+3 & 3+7 \\end{bmatrix} = \\begin{bmatrix} 3 & 4 \\\\ 7 & 10 \\end{bmatrix}$$<br>Her iki taraf eşit olduğundan dağılma özelliği doğrulanmıştır."
      }
    ],
    answer: "$$A(B+C) = AB + AC = \\begin{bmatrix} 3 & 4 \\\\ 7 & 10 \\end{bmatrix}$$"
  },
  {
    id: "h11-ornek-14",
    week: 11,
    category: "Örnek",
    code: "Örnek 14",
    slide: 33,
    topic: "Ax = b & Lineer Sistemler",
    title: "Lineer Denklem Sistemini Ax = b Formunda Yazma ve Çözme",
    question: "$$\\begin{cases} x + 2y = 8 \\\\ 3x + 4y = 20 \\end{cases}$$ lineer denklem sistemini $A\\mathbf{x} = b$ matris formunda yazıp $\\mathbf{x}$ vektörünü bulunuz.",
    hint: "Bilinmeyenlerin katsayılarını $A$ matrisine, bilinmeyenleri $\\mathbf{x}$ vektörüne, sabit terimleri $b$ vektörüne yerleştirin.",
    steps: [
      {
        label: "Adım 1: Matris Formuna Dönüştür",
        detail: "$$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}, \\quad \\mathbf{x} = \\begin{bmatrix} x \\\\ y \\end{bmatrix}, \\quad b = \\begin{bmatrix} 8 \\\\ 20 \\end{bmatrix} \\implies \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} 8 \\\\ 20 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Yok Etme / Yerine Koyma ile Çöz",
        detail: "1. denklemden $x = 8 - 2y$ yazıp 2. denklemde yerine koyalım:<br>$3(8 - 2y) + 4y = 20 \\implies 24 - 6y + 4y = 20 \\implies -2y = -4 \\implies y = 2$."
      },
      {
        label: "Adım 3: x Değerini Bul ve Doğrula",
        detail: "$x = 8 - 2(2) = 4$.<br>Kontrol: $4 + 2(2) = 8$ ve $3(4) + 4(2) = 12 + 8 = 20$. Doğru!"
      }
    ],
    answer: "$$\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} 8 \\\\ 20 \\end{bmatrix}, \\quad \\mathbf{x} = \\begin{bmatrix} 4 \\\\ 2 \\end{bmatrix}$$"
  },
  {
    id: "h11-ornek-15",
    week: 11,
    category: "Örnek",
    code: "Örnek 15",
    slide: 34,
    topic: "Ax = b & Lineer Sistemler",
    title: "Ax Çarpımının Sütunların Lineer Kombinasyonu Olarak İfadesi",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $x = \\begin{bmatrix} 2 \\\\ 3 \\end{bmatrix}$ için $Ax$ çarpımını $A$'nın sütunlarının lineer kombinasyonu olarak yazıp hesaplayınız.",
    hint: "$x$'in elemanları ($2$ ve $3$), $A$'nın sütun vektörlerinin ağırlıklarıdır.",
    steps: [
      {
        label: "Adım 1: Lineer Kombinasyon Biçiminde Yaz",
        detail: "$$Ax = 2 \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix} + 3 \\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Çarp ve Topla",
        detail: "$$Ax = \\begin{bmatrix} 2 \\\\ 6 \\end{bmatrix} + \\begin{bmatrix} 6 \\\\ 12 \\end{bmatrix} = \\begin{bmatrix} 8 \\\\ 18 \\end{bmatrix}$$"
      }
    ],
    answer: "$$Ax = 2 \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix} + 3 \\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix} = \\begin{bmatrix} 8 \\\\ 18 \\end{bmatrix}$$"
  },
  {
    id: "h11-ornek-16",
    week: 11,
    category: "Örnek",
    code: "Örnek 16",
    slide: 35,
    topic: "Ax = b & Lineer Sistemler",
    title: "Negatif Katsayılı Sistemi Matris Formunda Çözme",
    question: "$$\\begin{cases} 2x - y = 3 \\\\ x + 3y = 5 \\end{cases}$$ sistemini $A\\mathbf{x} = b$ matris formunda yazınız ve çözünüz.",
    hint: "1. denklemdeki $-y$ teriminin katsayısı $-1$'dir; $A$ matrisine işaretiyle birlikte yazmayı unutmayın.",
    steps: [
      {
        label: "Adım 1: Matris Formu",
        detail: "$$\\begin{bmatrix} 2 & -1 \\\\ 1 & 3 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} 3 \\\\ 5 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: y'yi Yok Et",
        detail: "1. denklemi $3$ ile çarpıp 2. denklemle toplayalım:<br>$3(2x - y) + (x + 3y) = 3(3) + 5 \\implies 6x - 3y + x + 3y = 14 \\implies 7x = 14 \\implies x = 2$."
      },
      {
        label: "Adım 3: y'yi Bul ve Doğrula",
        detail: "1. denklemde $x=2$ yazarsak: $2(2) - y = 3 \\implies 4 - y = 3 \\implies y = 1$.<br>Kontrol: $2(2) - 1 = 3$ ve $2 + 3(1) = 5$."
      }
    ],
    answer: "$$\\begin{bmatrix} 2 & -1 \\\\ 1 & 3 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} 3 \\\\ 5 \\end{bmatrix}, \\quad \\mathbf{x} = \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix}$$"
  },
  {
    id: "h11-ornek-17",
    week: 11,
    category: "Örnek",
    code: "Örnek 17",
    slide: 36,
    topic: "Ax = b & Lineer Sistemler",
    title: "Sütun Uzayı (Column Space) Üyelik Kontrolü",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $b = \\begin{bmatrix} 5 \\\\ 6 \\end{bmatrix}$ veriliyor. $b$ vektörü $A$'nın sütun uzayında mıdır?",
    hint: "$b$'nin $A$'nın sütun uzayında olması, $Ax = b$ denkleminin en az bir çözümünün olması demektir.",
    steps: [
      {
        label: "Adım 1: Sütun Uzayı Koşulunu Denklem Olarak Yaz",
        detail: "$b$'nin $A$'nın sütunlarının bir lineer kombinasyonu olup olmadığını araştırıyoruz: $$x_1 \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix} + x_2 \\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 6 \\end{bmatrix} \\iff \\begin{cases} x_1 + 2x_2 = 5 \\\\ 3x_1 + 4x_2 = 6 \\end{cases}$$"
      },
      {
        label: "Adım 2: Sistemi Çöz",
        detail: "1. denklemden $x_1 = 5 - 2x_2$ yazıp 2. denklemde yerine koyalım:<br>$3(5 - 2x_2) + 4x_2 = 6 \\implies 15 - 6x_2 + 4x_2 = 6 \\implies -2x_2 = -9 \\implies x_2 = \\frac{9}{2}$."
      },
      {
        label: "Adım 3: x₁'i Bul ve Doğrula",
        detail: "$x_1 = 5 - 2\\left(\\frac{9}{2}\\right) = 5 - 9 = -4$.<br>Kontrol: $-4\\begin{bmatrix}1\\\\3\\end{bmatrix} + \\frac{9}{2}\\begin{bmatrix}2\\\\4\\end{bmatrix} = \\begin{bmatrix}-4\\\\-12\\end{bmatrix} + \\begin{bmatrix}9\\\\18\\end{bmatrix} = \\begin{bmatrix}5\\\\6\\end{bmatrix} = b$.<br>Çözüm var olduğu için $b$, $A$'nın sütun uzayındadır."
      }
    ],
    answer: "Evet, $b$ vektörü $A$'nın sütun uzayındadır. Çözüm: $x = \\begin{bmatrix} -4 \\\\ 9/2 \\end{bmatrix}$."
  },
  {
    id: "h11-ornek-18",
    week: 11,
    category: "Örnek",
    code: "Örnek 18",
    slide: 39,
    topic: "Transpoz & Simetri",
    title: "Çarpımın Transpozu Kuralı: (AB)ᵀ = BᵀAᵀ",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$ için $(AB)^T = B^T A^T$ olduğunu gösteriniz.",
    hint: "Çarpımın transpozu alınırken matrislerin sırası TERS çevrilir! ('Çorap-Ayakkabı Kuralı')",
    steps: [
      {
        label: "Adım 1: Sol Taraf — Önce AB, Sonra (AB)ᵀ",
        detail: "$$AB = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix} = \\begin{bmatrix} 2 & 1 \\\\ 4 & 3 \\end{bmatrix} \\implies (AB)^T = \\begin{bmatrix} 2 & 4 \\\\ 1 & 3 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Sağ Taraf — Aᵀ ve Bᵀ Matrislerini Bul",
        detail: "Satırları sütun yaparak transpozları alıyoruz: $$A^T = \\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix}, \\quad B^T = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$$"
      },
      {
        label: "Adım 3: BᵀAᵀ Çarpımını Hesapla ve Karşılaştır",
        detail: "$$B^T A^T = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix} \\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix} = \\begin{bmatrix} 0\\cdot1+1\\cdot2 & 0\\cdot3+1\\cdot4 \\\\ 1\\cdot1+0\\cdot2 & 1\\cdot3+0\\cdot4 \\end{bmatrix} = \\begin{bmatrix} 2 & 4 \\\\ 1 & 3 \\end{bmatrix}$$<br>Görüldüğü gibi $(AB)^T = B^T A^T$ eşitliği sağlanır."
      }
    ],
    answer: "$$(AB)^T = B^T A^T = \\begin{bmatrix} 2 & 4 \\\\ 1 & 3 \\end{bmatrix}$$"
  },
  {
    id: "h11-ornek-19",
    week: 11,
    category: "Örnek",
    code: "Örnek 19",
    slide: 41,
    topic: "Transpoz & Simetri",
    title: "3×3 Matrisin Simetrik Olup Olmadığını Kontrol Etme",
    question: "$S = \\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 5 \\\\ 3 & 5 & 6 \\end{bmatrix}$ matrisi simetrik midir?",
    hint: "Bir matrisin simetrik olması için $S^T = S$ (yani ana köşegene göre karşılıklı elemanların eşit: $s_{ij} = s_{ji}$) olması gerekir.",
    steps: [
      {
        label: "Adım 1: S Matrisinin Transpozunu Al",
        detail: "1., 2. ve 3. satırları sırasıyla sütun olarak yazıyoruz: $$S^T = \\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 5 \\\\ 3 & 5 & 6 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Köşegen Dışı Elemanları Karşılaştır",
        detail: "$s_{12} = s_{21} = 2$, $s_{13} = s_{31} = 3$ ve $s_{23} = s_{32} = 5$.<br>$S^T = S$ olduğundan $S$ simetrik bir matristir."
      }
    ],
    answer: "Evet, $S^T = S$ olduğu için $S$ simetrik bir matristir."
  },
  {
    id: "h11-ornek-20",
    week: 11,
    category: "Örnek",
    code: "Örnek 20",
    slide: 42,
    topic: "Transpoz & Simetri",
    title: "Gram Matrisi (AᵀA) Hesabı ve Simetrisi",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ için $A^T A$ (Gram matrisi) çarpımını hesaplayınız.",
    hint: "Herhangi bir $A$ matrisi için $A^T A$ çarpımı her zaman kare ve simetrik bir matris üretir.",
    steps: [
      {
        label: "Adım 1: Aᵀ Matrisini Yaz",
        detail: "$$A^T = \\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: AᵀA Çarpımını Hesapla",
        detail: "$$A^T A = \\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} = \\begin{bmatrix} 1\\cdot1 + 3\\cdot3 & 1\\cdot2 + 3\\cdot4 \\\\ 2\\cdot1 + 4\\cdot3 & 2\\cdot2 + 4\\cdot4 \\end{bmatrix} = \\begin{bmatrix} 10 & 14 \\\\ 14 & 20 \\end{bmatrix}$$"
      },
      {
        label: "Adım 3: Simetri Gözlemi",
        detail: "Köşegen dışı elemanlar $14 = 14$ olduğundan $A^T A$ simetriktir (en küçük kareler ve regresyon analizinde kritik rol oynar)."
      }
    ],
    answer: "$$A^T A = \\begin{bmatrix} 10 & 14 \\\\ 14 & 20 \\end{bmatrix}$$"
  },
  {
    id: "h11-ornek-21",
    week: 11,
    category: "Örnek",
    code: "Örnek 21",
    slide: 44,
    topic: "Veri Bilimi & Dönüşüm",
    title: "Yapay Sinir Ağı Katmanı: y = Wx + b",
    question: "Bir yapay sinir ağı katmanında ağırlık matrisi $W = \\begin{bmatrix} 0.5 & -0.2 \\\\ 0.3 & 0.8 \\end{bmatrix}$, girdi vektörü $x = \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}$ ve sapma (bias) vektörü $b = \\begin{bmatrix} 0.1 \\\\ -0.1 \\end{bmatrix}$ veriliyor. $y = Wx + b$ çıktı vektörünü hesaplayınız.",
    hint: "Önce $Wx$ matris-vektör çarpımını yapın, ardından elde edilen vektöre $b$ vektörünü eleman bazında ekleyin.",
    steps: [
      {
        label: "Adım 1: Wx Çarpımını Hesapla",
        detail: "$$Wx = \\begin{bmatrix} 0.5 & -0.2 \\\\ 0.3 & 0.8 \\end{bmatrix} \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 0.5(1) + (-0.2)(2) \\\\ 0.3(1) + 0.8(2) \\end{bmatrix} = \\begin{bmatrix} 0.5 - 0.4 \\\\ 0.3 + 1.6 \\end{bmatrix} = \\begin{bmatrix} 0.1 \\\\ 1.9 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Bias Vektörü b'yi Ekle",
        detail: "$$y = Wx + b = \\begin{bmatrix} 0.1 \\\\ 1.9 \\end{bmatrix} + \\begin{bmatrix} 0.1 \\\\ -0.1 \\end{bmatrix} = \\begin{bmatrix} 0.1 + 0.1 \\\\ 1.9 - 0.1 \\end{bmatrix} = \\begin{bmatrix} 0.2 \\\\ 1.8 \\end{bmatrix}$$"
      }
    ],
    answer: "$$y = \\begin{bmatrix} 0.2 \\\\ 1.8 \\end{bmatrix}$$"
  },
  {
    id: "h11-ornek-22",
    week: 11,
    category: "Örnek",
    code: "Örnek 22",
    slide: 45,
    topic: "Veri Bilimi & Dönüşüm",
    title: "Doğrusal Regresyon Tahmin Vektörü: ŷ = Xw",
    question: "Doğrusal regresyonda tasarım (özellik) matrisi $X = \\begin{bmatrix} 1 & 1 \\\\ 1 & 2 \\\\ 1 & 3 \\end{bmatrix}$ ve parametre vektörü $w = \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix}$ veriliyor. Tahmin vektörü $\\hat{y} = Xw$'yi hesaplayınız.",
    hint: "$X$'in 1. sütunundaki $1$'ler sabit terimi (kesişimi) temsil eder; yani model $\\hat{y}_i = 2 + 1 \\cdot x_i$ doğrusudur.",
    steps: [
      {
        label: "Adım 1: Boyut Kontrolü",
        detail: "$X$ ($3 \\times 2$) ve $w$ ($2 \\times 1$) olduğundan 3 gözlem için $3 \\times 1$ boyutunda bir tahmin vektörü $\\hat{y}$ elde edeceğiz."
      },
      {
        label: "Adım 2: Matris-Vektör Çarpımını Hesapla",
        detail: "$$\\hat{y} = Xw = \\begin{bmatrix} 1 & 1 \\\\ 1 & 2 \\\\ 1 & 3 \\end{bmatrix} \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 1\\cdot2 + 1\\cdot1 \\\\ 1\\cdot2 + 2\\cdot1 \\\\ 1\\cdot2 + 3\\cdot1 \\end{bmatrix} = \\begin{bmatrix} 3 \\\\ 4 \\\\ 5 \\end{bmatrix}$$"
      }
    ],
    answer: "$$\\hat{y} = \\begin{bmatrix} 3 \\\\ 4 \\\\ 5 \\end{bmatrix}$$"
  },

  // ==========================================
  // ALIŞTIRMALAR (1 - 10, Strang)
  // ==========================================
  {
    id: "h11-alistirma-1",
    week: 11,
    category: "Alıştırma",
    code: "Alıştırma 1",
    slide: 46,
    topic: "Matris Çarpımı",
    title: "Strang 1.4 — AB ve BA Karşılaştırması",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 2 & 1 \\\\ 0 & 3 \\end{bmatrix}$ için $AB$ ve $BA$ çarpımlarını hesaplayınız.",
    hint: "Her iki çarpımda da sol matrisin satırları ile sağ matrisin sütunlarının iç çarpımını alın.",
    steps: [
      {
        label: "Adım 1: AB Çarpımını Hesapla",
        detail: "$$AB = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} \\begin{bmatrix} 2 & 1 \\\\ 0 & 3 \\end{bmatrix} = \\begin{bmatrix} 1\\cdot2+2\\cdot0 & 1\\cdot1+2\\cdot3 \\\\ 3\\cdot2+4\\cdot0 & 3\\cdot1+4\\cdot3 \\end{bmatrix} = \\begin{bmatrix} 2 & 7 \\\\ 6 & 15 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: BA Çarpımını Hesapla",
        detail: "$$BA = \\begin{bmatrix} 2 & 1 \\\\ 0 & 3 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} = \\begin{bmatrix} 2\\cdot1+1\\cdot3 & 2\\cdot2+1\\cdot4 \\\\ 0\\cdot1+3\\cdot3 & 0\\cdot2+3\\cdot4 \\end{bmatrix} = \\begin{bmatrix} 5 & 8 \\\\ 9 & 12 \\end{bmatrix}$$"
      }
    ],
    answer: "$$AB = \\begin{bmatrix} 2 & 7 \\\\ 6 & 15 \\end{bmatrix}, \\quad BA = \\begin{bmatrix} 5 & 8 \\\\ 9 & 12 \\end{bmatrix} \\quad (AB \\neq BA)$$"
  },
  {
    id: "h11-alistirma-2",
    week: 11,
    category: "Alıştırma",
    code: "Alıştırma 2",
    slide: 47,
    topic: "Çarpım Özellikleri",
    title: "Strang 1.4 — Birim Matrisin Karesi",
    question: "$A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$ için $A^2$ matrisini bulunuz.",
    hint: "$A = I_2$ birim matristir; birim matrisin kendisiyle çarpımı yine kendisidir.",
    steps: [
      {
        label: "Adım 1: A² = AA Çarpımını Yap",
        detail: "$$A^2 = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 1\\cdot1+0\\cdot0 & 1\\cdot0+0\\cdot1 \\\\ 0\\cdot1+1\\cdot0 & 0\\cdot0+1\\cdot1 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$$"
      }
    ],
    answer: "$$A^2 = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I_2$$"
  },
  {
    id: "h11-alistirma-3",
    week: 11,
    category: "Alıştırma",
    code: "Alıştırma 3",
    slide: 48,
    topic: "Ax = b & Lineer Sistemler",
    title: "Strang 2.1 — Birim Ağırlıklarla Lineer Kombinasyon",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $x = \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$ veriliyor. $Ax$ çarpımını sütunların lineer kombinasyonu olarak bulunuz.",
    hint: "Tüm elemanları $1$ olan vektörle çarpmak, $A$'nın sütunlarını doğrudan toplamak demektir.",
    steps: [
      {
        label: "Adım 1: Sütunların Lineer Kombinasyonu",
        detail: "$$Ax = 1 \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix} + 1 \\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix} = \\begin{bmatrix} 1+2 \\\\ 3+4 \\end{bmatrix} = \\begin{bmatrix} 3 \\\\ 7 \\end{bmatrix}$$"
      }
    ],
    answer: "$$Ax = \\begin{bmatrix} 3 \\\\ 7 \\end{bmatrix}$$"
  },
  {
    id: "h11-alistirma-4",
    week: 11,
    category: "Alıştırma",
    code: "Alıştırma 4",
    slide: 49,
    topic: "Transpoz & Simetri",
    title: "Strang 2.1 — Temel Transpoz İşlemi",
    question: "$A = \\begin{bmatrix} 1 & 1 \\\\ 2 & 2 \\end{bmatrix}$ matrisinin transpozunu ($A^T$) bulunuz.",
    hint: "1. satır 1. sütuna, 2. satır 2. sütuna dönüşür.",
    steps: [
      {
        label: "Adım 1: Satırları Sütun Olarak Yaz",
        detail: "$A$'nın 1. satırı $\\begin{bmatrix} 1 & 1 \\end{bmatrix}$ ve 2. satırı $\\begin{bmatrix} 2 & 2 \\end{bmatrix}$ olduğundan: $$A^T = \\begin{bmatrix} 1 & 2 \\\\ 1 & 2 \\end{bmatrix}$$"
      }
    ],
    answer: "$$A^T = \\begin{bmatrix} 1 & 2 \\\\ 1 & 2 \\end{bmatrix}$$"
  },
  {
    id: "h11-alistirma-5",
    week: 11,
    category: "Alıştırma",
    code: "Alıştırma 5",
    slide: 50,
    topic: "Transpoz & Simetri",
    title: "Strang 2.2 — Birim Matrisle Çarpımın Transpozu",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$ için $(AB)^T$ matrisini bulunuz.",
    hint: "$B = I_2$ olduğundan önce $AB = A$ sadeleştirmesini kullanabilirsiniz.",
    steps: [
      {
        label: "Adım 1: AB Çarpımını Bul",
        detail: "$B = I_2$ birim matris olduğu için $AB = AI_2 = A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$."
      },
      {
        label: "Adım 2: Transpozunu Al",
        detail: "$$(AB)^T = A^T = \\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix}$$"
      }
    ],
    answer: "$$(AB)^T = \\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix}$$"
  },
  {
    id: "h11-alistirma-6",
    week: 11,
    category: "Alıştırma",
    code: "Alıştırma 6",
    slide: 51,
    topic: "Ax = b & Lineer Sistemler",
    title: "Strang 2.2 — Simetrik Matrisle Vektör Çarpımı",
    question: "$A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$ ve $x = \\begin{bmatrix} 3 \\\\ 1 \\end{bmatrix}$ için $Ax$ çarpımını hesaplayınız.",
    hint: "İster satır iç çarpımıyla ister $3 \\cdot \\text{sütun}_1 + 1 \\cdot \\text{sütun}_2$ şeklinde çözebilirsiniz.",
    steps: [
      {
        label: "Adım 1: Çarpımı Hesapla",
        detail: "$$Ax = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix} \\begin{bmatrix} 3 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 2\\cdot3 + 1\\cdot1 \\\\ 1\\cdot3 + 2\\cdot1 \\end{bmatrix} = \\begin{bmatrix} 6 + 1 \\\\ 3 + 2 \\end{bmatrix} = \\begin{bmatrix} 7 \\\\ 5 \\end{bmatrix}$$"
      }
    ],
    answer: "$$Ax = \\begin{bmatrix} 7 \\\\ 5 \\end{bmatrix}$$"
  },
  {
    id: "h11-alistirma-7",
    week: 11,
    category: "Alıştırma",
    code: "Alıştırma 7",
    slide: 52,
    topic: "Ax = b & Lineer Sistemler",
    title: "Strang 2.3 — Denklem Sistemini Ax = b Formunda Yazma",
    question: "$$\\begin{cases} x + y = 3 \\\\ 2x - y = 0 \\end{cases}$$ sistemini $A\\mathbf{x} = b$ formunda yazınız (ve bonus olarak çözünüz).",
    hint: "Katsayıları sırasıyla $x$ ve $y$ sütunlarına yerleştirin; işaretlere dikkat edin.",
    steps: [
      {
        label: "Adım 1: Matris Formunu Oluştur",
        detail: "$$A = \\begin{bmatrix} 1 & 1 \\\\ 2 & -1 \\end{bmatrix}, \\quad \\mathbf{x} = \\begin{bmatrix} x \\\\ y \\end{bmatrix}, \\quad b = \\begin{bmatrix} 3 \\\\ 0 \\end{bmatrix} \\implies \\begin{bmatrix} 1 & 1 \\\\ 2 & -1 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} 3 \\\\ 0 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Bonus Çözüm",
        detail: "İki denklemi taraf tarafa toplayalım: $(x + y) + (2x - y) = 3 + 0 \\implies 3x = 3 \\implies x = 1$.<br>1. denklemde yerine koyarsak $1 + y = 3 \\implies y = 2$."
      }
    ],
    answer: "$$\\begin{bmatrix} 1 & 1 \\\\ 2 & -1 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} 3 \\\\ 0 \\end{bmatrix} \\quad (\\text{Çözüm: } x=1, \\; y=2)$$"
  },
  {
    id: "h11-alistirma-8",
    week: 11,
    category: "Alıştırma",
    code: "Alıştırma 8",
    slide: 53,
    topic: "Transpoz & Simetri",
    title: "Strang 2.3 — 2×2 Matris Simetri Kontrolü",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$ matrisi simetrik midir?",
    hint: "$A^T$ matrisini alıp $A$ ile karşılaştırın.",
    steps: [
      {
        label: "Adım 1: Aᵀ Matrisini Bul",
        detail: "$$A^T = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Karşılaştır",
        detail: "$a_{12} = a_{21} = 2$ ve $A^T = A$ olduğundan $A$ simetrik bir matristir."
      }
    ],
    answer: "Evet, $A^T = A$ olduğu için $A$ simetriktir."
  },
  {
    id: "h11-alistirma-9",
    week: 11,
    category: "Alıştırma",
    code: "Alıştırma 9",
    slide: 54,
    topic: "Transpoz & Simetri",
    title: "Strang 2.3 — Simetrik Matrisler İçin (AB)ᵀ = BᵀAᵀ",
    question: "$A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 2 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 3 & 1 \\\\ 1 & 3 \\end{bmatrix}$ için $(AB)^T = B^T A^T$ eşitliğini doğrulayınız.",
    hint: "Dikkat: Hem $A$ hem $B$ simetriktir ($A^T=A, B^T=B$), ama çarpımları $AB$ simetrik çıkmayacaktır!",
    steps: [
      {
        label: "Adım 1: AB ve (AB)ᵀ Hesabı",
        detail: "$$AB = \\begin{bmatrix} 1 & 0 \\\\ 0 & 2 \\end{bmatrix} \\begin{bmatrix} 3 & 1 \\\\ 1 & 3 \\end{bmatrix} = \\begin{bmatrix} 3 & 1 \\\\ 2 & 6 \\end{bmatrix} \\implies (AB)^T = \\begin{bmatrix} 3 & 2 \\\\ 1 & 6 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: BᵀAᵀ Hesabı",
        detail: "$A^T = A$ ve $B^T = B$ olduğundan: $$B^T A^T = \\begin{bmatrix} 3 & 1 \\\\ 1 & 3 \\end{bmatrix} \\begin{bmatrix} 1 & 0 \\\\ 0 & 2 \\end{bmatrix} = \\begin{bmatrix} 3\\cdot1+1\\cdot0 & 3\\cdot0+1\\cdot2 \\\\ 1\\cdot1+3\\cdot0 & 1\\cdot0+3\\cdot2 \\end{bmatrix} = \\begin{bmatrix} 3 & 2 \\\\ 1 & 6 \\end{bmatrix}$$"
      },
      {
        label: "Adım 3: Sonuç",
        detail: "$(AB)^T = B^T A^T = \\begin{bmatrix} 3 & 2 \\\\ 1 & 6 \\end{bmatrix}$ eşitliği doğrulanmıştır."
      }
    ],
    answer: "$$(AB)^T = B^T A^T = \\begin{bmatrix} 3 & 2 \\\\ 1 & 6 \\end{bmatrix}$$"
  },
  {
    id: "h11-alistirma-10",
    week: 11,
    category: "Alıştırma",
    code: "Alıştırma 10",
    slide: 55,
    topic: "Transpoz & Simetri",
    title: "Strang 2.3 — AᵀA Çarpımının Hesaplanması",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ matrisi için $A^T A$ çarpımını bulunuz.",
    hint: "$A^T A$'nın $(i,j)$ elemanı, $A$'nın $i$. sütunu ile $j$. sütununun iç çarpımıdır.",
    steps: [
      {
        label: "Adım 1: Aᵀ Matrisini Yaz",
        detail: "$$A^T = \\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: AᵀA Çarpımını Yap",
        detail: "$$A^T A = \\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} = \\begin{bmatrix} 1^2+3^2 & 1\\cdot2+3\\cdot4 \\\\ 2\\cdot1+4\\cdot3 & 2^2+4^2 \\end{bmatrix} = \\begin{bmatrix} 10 & 14 \\\\ 14 & 20 \\end{bmatrix}$$"
      }
    ],
    answer: "$$A^T A = \\begin{bmatrix} 10 & 14 \\\\ 14 & 20 \\end{bmatrix}$$"
  },

  // ==========================================
  // EKSTRA ALIŞTIRMALAR (11 - 20)
  // ==========================================
  {
    id: "h11-ekstra-11",
    week: 11,
    category: "Ekstra Alıştırma",
    code: "Ekstra Alıştırma 11",
    slide: 56,
    topic: "Matris Çarpımı",
    title: "2×3 ve 3×2 Matris Çarpımı Pekiştirme",
    question: "$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 1 \\end{bmatrix}$ için $AB$ çarpımını hesaplayınız.",
    hint: "$B$'nin sütunları, $A$'nın hangi sütunlarının toplanacağını gösterir (1. sütun: $A$'nın 1. ve 3. sütunu; 2. sütun: $A$'nın 2. ve 3. sütunu).",
    steps: [
      {
        label: "Adım 1: Boyut Kontrolü",
        detail: "$(2 \\times 3) \\cdot (3 \\times 2) \\Rightarrow 2 \\times 2$ boyutunda sonuç elde edilir."
      },
      {
        label: "Adım 2: Elemanları Hesapla",
        detail: "$(1,1): 1\\cdot1 + 2\\cdot0 + 3\\cdot1 = 4$<br>$(1,2): 1\\cdot0 + 2\\cdot1 + 3\\cdot1 = 5$<br>$(2,1): 4\\cdot1 + 5\\cdot0 + 6\\cdot1 = 10$<br>$(2,2): 4\\cdot0 + 5\\cdot1 + 6\\cdot1 = 11$"
      }
    ],
    answer: "$$AB = \\begin{bmatrix} 4 & 5 \\\\ 10 & 11 \\end{bmatrix}$$"
  },
  {
    id: "h11-ekstra-12",
    week: 11,
    category: "Ekstra Alıştırma",
    code: "Ekstra Alıştırma 12",
    slide: 57,
    topic: "Çarpım Özellikleri",
    title: "Birim Matrisle Soldan ve Sağdan Çarpım",
    question: "$A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 2 & 3 \\\\ 4 & 5 \\end{bmatrix}$ için $AB$ ve $BA$ çarpımlarını bulunuz.",
    hint: "$A = I_2$ birim matris olduğundan $I_2 B = B I_2 = B$ olmalıdır.",
    steps: [
      {
        label: "Adım 1: AB Çarpımı",
        detail: "$$AB = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 2 & 3 \\\\ 4 & 5 \\end{bmatrix} = \\begin{bmatrix} 2 & 3 \\\\ 4 & 5 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: BA Çarpımı",
        detail: "$$BA = \\begin{bmatrix} 2 & 3 \\\\ 4 & 5 \\end{bmatrix} \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 2 & 3 \\\\ 4 & 5 \\end{bmatrix}$$"
      }
    ],
    answer: "$$AB = BA = \\begin{bmatrix} 2 & 3 \\\\ 4 & 5 \\end{bmatrix}$$"
  },
  {
    id: "h11-ekstra-13",
    week: 11,
    category: "Ekstra Alıştırma",
    code: "Ekstra Alıştırma 13",
    slide: 58,
    topic: "Matris Çarpımı",
    title: "Matrisin Karesi (A² = AA)",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$ matrisi için $A^2$ çarpımını hesaplayınız.",
    hint: "DİKKAT: $A^2$ elemanların tek tek karesini almak DEĞİLDİR! $A^2 = A \\cdot A$ matris çarpımıdır.",
    steps: [
      {
        label: "Adım 1: AA Matris Çarpımını Kur",
        detail: "$$A^2 = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Elemanları Hesapla",
        detail: "$(1,1): 1\\cdot1 + 2\\cdot2 = 5$<br>$(1,2): 1\\cdot2 + 2\\cdot4 = 10$<br>$(2,1): 2\\cdot1 + 4\\cdot2 = 10$<br>$(2,2): 2\\cdot2 + 4\\cdot4 = 20$"
      },
      {
        label: "Adım 3: Sonucu Yaz",
        detail: "$$A^2 = \\begin{bmatrix} 5 & 10 \\\\ 10 & 20 \\end{bmatrix} = 5A$$"
      }
    ],
    answer: "$$A^2 = \\begin{bmatrix} 5 & 10 \\\\ 10 & 20 \\end{bmatrix}$$"
  },
  {
    id: "h11-ekstra-14",
    week: 11,
    category: "Ekstra Alıştırma",
    code: "Ekstra Alıştırma 14",
    slide: 59,
    topic: "Ax = b & Lineer Sistemler",
    title: "Standart Birim Vektörle Sütun Seçimi",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $x = \\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix}$ için $Ax$ çarpımını lineer kombinasyon olarak bulunuz.",
    hint: "$e_2 = \\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix}$ vektörü ile bir matrisi sağdan çarpmak, doğrudan 2. sütunu seçip çıkarır.",
    steps: [
      {
        label: "Adım 1: Lineer Kombinasyon Olarak Yaz",
        detail: "$$Ax = 0 \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix} + 1 \\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 0 \\end{bmatrix} + \\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix}$$"
      }
    ],
    answer: "$$Ax = \\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix}$$"
  },
  {
    id: "h11-ekstra-15",
    week: 11,
    category: "Ekstra Alıştırma",
    code: "Ekstra Alıştırma 15",
    slide: 60,
    topic: "Çarpım Özellikleri",
    title: "3×3 Birim Matrisin Kuvvetleri",
    question: "$A = I_3 = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$ için $A^2$ ve $A^3$ matrislerini bulunuz.",
    hint: "Birim matris kendisiyle kaç kez çarpılırsa çarpılsın yine birim matristir ($I^k = I$).",
    steps: [
      {
        label: "Adım 1: A² Hesabı",
        detail: "$$A^2 = I_3 \\cdot I_3 = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix} = I_3$$"
      },
      {
        label: "Adım 2: A³ Hesabı",
        detail: "$$A^3 = A^2 \\cdot A = I_3 \\cdot I_3 = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix} = I_3$$"
      }
    ],
    answer: "$$A^2 = A^3 = I_3 = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$$"
  },
  {
    id: "h11-ekstra-16",
    week: 11,
    category: "Ekstra Alıştırma",
    code: "Ekstra Alıştırma 16",
    slide: 61,
    topic: "Veri Bilimi & Dönüşüm",
    title: "Genel Vektörün 90° Döndürülmesi",
    question: "$R = \\begin{bmatrix} \\cos 90^\\circ & -\\sin 90^\\circ \\\\ \\sin 90^\\circ & \\cos 90^\\circ \\end{bmatrix} = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}$ döndürme matrisi ile $\\vec{v} = \\begin{bmatrix} 2 \\\\ 3 \\end{bmatrix}$ vektörünü saat yönünün tersine $90^\\circ$ döndürünüz.",
    hint: "$(x, y)$ noktasını $90^\\circ$ saat yönünün tersine döndürdüğümüzde $(-y, x)$ elde ederiz.",
    steps: [
      {
        label: "Adım 1: Matris-Vektör Çarpımını Uygula",
        detail: "$$R\\vec{v} = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix} \\begin{bmatrix} 2 \\\\ 3 \\end{bmatrix} = \\begin{bmatrix} 0\\cdot2 + (-1)\\cdot3 \\\\ 1\\cdot2 + 0\\cdot3 \\end{bmatrix} = \\begin{bmatrix} -3 \\\\ 2 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Uzunluk ve Diklik Kontrolü",
        detail: "Eski ve yeni vektörün iç çarpımı $2(-3) + 3(2) = -6 + 6 = 0$ (tam $90^\\circ$ dik!), uzunlukları ise $\\sqrt{2^2+3^2} = \\sqrt{(-3)^2+2^2} = \\sqrt{13}$ olarak korunmuştur."
      }
    ],
    answer: "$$R\\vec{v} = \\begin{bmatrix} -3 \\\\ 2 \\end{bmatrix}$$"
  },
  {
    id: "h11-ekstra-17",
    week: 11,
    category: "Ekstra Alıştırma",
    code: "Ekstra Alıştırma 17",
    slide: 62,
    topic: "Veri Bilimi & Dönüşüm",
    title: "Doğrusal Regresyon Tahminleri (ŷ = Xw)",
    question: "$X = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix}$ ve $w = \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}$ için $\\hat{y} = Xw$ vektörünü hesaplayınız.",
    hint: "Her satırda $1 \\cdot 1 + x_i \\cdot 2 = 1 + 2x_i$ işlemini yapıyoruz.",
    steps: [
      {
        label: "Adım 1: Xw Çarpımını Hesapla",
        detail: "$$\\hat{y} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{bmatrix} \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 1\\cdot1 + 0\\cdot2 \\\\ 1\\cdot1 + 1\\cdot2 \\\\ 1\\cdot1 + 2\\cdot2 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 3 \\\\ 5 \\end{bmatrix}$$"
      }
    ],
    answer: "$$\\hat{y} = \\begin{bmatrix} 1 \\\\ 3 \\\\ 5 \\end{bmatrix}$$"
  },
  {
    id: "h11-ekstra-18",
    week: 11,
    category: "Ekstra Alıştırma",
    code: "Ekstra Alıştırma 18",
    slide: 63,
    topic: "Veri Bilimi & Dönüşüm",
    title: "Sinir Ağı Lineer Katman Hesabı",
    question: "$W = \\begin{bmatrix} 1 & -1 \\\\ 2 & 1 \\end{bmatrix}$, $x = \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}$ ve $b = \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix}$ veriliyor. $y = Wx + b$ vektörünü bulunuz.",
    hint: "Önce $Wx$ çarpımını bulun, sonra $b$ vektörünü ekleyin.",
    steps: [
      {
        label: "Adım 1: Wx Çarpımını Hesapla",
        detail: "$$Wx = \\begin{bmatrix} 1 & -1 \\\\ 2 & 1 \\end{bmatrix} \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 1(1) + (-1)(2) \\\\ 2(1) + 1(2) \\end{bmatrix} = \\begin{bmatrix} -1 \\\\ 4 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: b Vektörünü Ekle",
        detail: "$$y = \\begin{bmatrix} -1 \\\\ 4 \\end{bmatrix} + \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 4 \\end{bmatrix}$$"
      }
    ],
    answer: "$$y = \\begin{bmatrix} 0 \\\\ 4 \\end{bmatrix}$$"
  },
  {
    id: "h11-ekstra-19",
    week: 11,
    category: "Ekstra Alıştırma",
    code: "Ekstra Alıştırma 19",
    slide: 64,
    topic: "Çarpım Özellikleri",
    title: "Sıfır Matrisi ile Çarpım (Yutan Eleman)",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix}$ için $AB$ çarpımını bulunuz.",
    hint: "Sıfır matrisi ile hangi matris çarpılırsa çarpılsın (boyutlar uyumluysa) sonuç sıfır matrisidir.",
    steps: [
      {
        label: "Adım 1: AB Çarpımını Hesapla",
        detail: "$$AB = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} \\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix} = \\begin{bmatrix} 1\\cdot0+2\\cdot0 & 1\\cdot0+2\\cdot0 \\\\ 3\\cdot0+4\\cdot0 & 3\\cdot0+4\\cdot0 \\end{bmatrix} = \\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix}$$"
      }
    ],
    answer: "$$AB = \\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix}$$"
  },
  {
    id: "h11-ekstra-20",
    week: 11,
    category: "Ekstra Alıştırma",
    code: "Ekstra Alıştırma 20",
    slide: 65,
    topic: "Transpoz & Simetri",
    title: "Simetrik Matrisin Transpozu ve Gram Matrisi",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$ için $A^T$ ve $A^T A$ matrislerini bulunuz.",
    hint: "$A$ zaten simetrik olduğundan $A^T = A$ ve dolayısıyla $A^T A = A^2$ olacaktır.",
    steps: [
      {
        label: "Adım 1: Aᵀ Matrisini Bul",
        detail: "$$A^T = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix} = A$$ ($A$ simetrik bir matristir.)"
      },
      {
        label: "Adım 2: AᵀA Çarpımını Hesapla",
        detail: "$$A^T A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix} = \\begin{bmatrix} 1\\cdot1+2\\cdot2 & 1\\cdot2+2\\cdot1 \\\\ 2\\cdot1+1\\cdot2 & 2\\cdot2+1\\cdot1 \\end{bmatrix} = \\begin{bmatrix} 5 & 4 \\\\ 4 & 5 \\end{bmatrix}$$"
      }
    ],
    answer: "$$A^T = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}, \\quad A^T A = \\begin{bmatrix} 5 & 4 \\\\ 4 & 5 \\end{bmatrix}$$"
  },

  // ==========================================
  // KAPSAMLI ÖRNEK (1 Soru)
  // ==========================================
  {
    id: "h11-kapsamli-1",
    week: 11,
    category: "Kapsamlı Örnek",
    code: "Kapsamlı Örnek",
    slide: 66,
    topic: "Ax = b & Lineer Sistemler",
    title: "Matris Formu, Denklem Sistemi ve Sütun Yorumunun Birlikte Çözümü",
    question: "$A = \\begin{bmatrix} 2 & -1 \\\\ 1 & 3 \\end{bmatrix}$, $x = \\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix}$ ve $b = \\begin{bmatrix} 3 \\\\ 5 \\end{bmatrix}$ veriliyor. $Ax = b$ sistemini açık denklem ve matris formunda yazıp çözünüz, ardından sonucu sütun kombinasyonu olarak doğrulayınız.",
    hint: "Önce $Ax = b$ çarpımını iki lineer denkleme açın, $x_1$ ve $x_2$'yi bulun, sonra $x_1 \\mathbf{a}_1 + x_2 \\mathbf{a}_2 = b$ kontrolü yapın.",
    steps: [
      {
        label: "Adım 1: Matris ve Açık Denklem Formu",
        detail: "$$\\begin{bmatrix} 2 & -1 \\\\ 1 & 3 \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix} = \\begin{bmatrix} 3 \\\\ 5 \\end{bmatrix} \\iff \\begin{cases} 2x_1 - x_2 = 3 \\\\ x_1 + 3x_2 = 5 \\end{cases}$$"
      },
      {
        label: "Adım 2: Bilinmeyenleri Çöz",
        detail: "1. denklemden $x_2 = 2x_1 - 3$ elde edilir. 2. denklemde yerine koyalım:<br>$x_1 + 3(2x_1 - 3) = 5 \\implies x_1 + 6x_1 - 9 = 5 \\implies 7x_1 = 14 \\implies x_1 = 2$."
      },
      {
        label: "Adım 3: x₂'yi Bul",
        detail: "$x_2 = 2(2) - 3 = 1$. Böylece çözüm vektörü $x = \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix}$ olur."
      },
      {
        label: "Adım 4: Sütun Kombinasyonu ile Doğrulama",
        detail: "$$2 \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} + 1 \\begin{bmatrix} -1 \\\\ 3 \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 2 \\end{bmatrix} + \\begin{bmatrix} -1 \\\\ 3 \\end{bmatrix} = \\begin{bmatrix} 3 \\\\ 5 \\end{bmatrix} = b$$"
      }
    ],
    answer: "$$x = \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} \\quad (x_1 = 2, \\; x_2 = 1)$$"
  },

  // ==========================================
  // ÇALIŞMA ALIŞTIRMALARI 1-4 (12 Soru)
  // ==========================================
  // Çalışma 1 (s.67, Strang 1.4)
  {
    id: "h11-calisma-1-1",
    week: 11,
    category: "Çalışma Alıştırması",
    code: "Çalışma 1 - Soru 1",
    slide: 67,
    topic: "Matris Çarpımı",
    title: "Çalışma 1 (Strang 1.4) — Klasik 2×2 Çarpım",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 5 & 6 \\\\ 7 & 8 \\end{bmatrix}$ için $AB$ çarpımını hesaplayınız.",
    hint: "Her satırı her sütunla sırayla iç çarpıma sokun.",
    steps: [
      {
        label: "Adım 1: 1. Satır Elemanları",
        detail: "$(1,1): 1\\cdot5 + 2\\cdot7 = 5 + 14 = 19$<br>$(1,2): 1\\cdot6 + 2\\cdot8 = 6 + 16 = 22$"
      },
      {
        label: "Adım 2: 2. Satır Elemanları",
        detail: "$(2,1): 3\\cdot5 + 4\\cdot7 = 15 + 28 = 43$<br>$(2,2): 3\\cdot6 + 4\\cdot8 = 18 + 32 = 50$"
      }
    ],
    answer: "$$AB = \\begin{bmatrix} 19 & 22 \\\\ 43 & 50 \\end{bmatrix}$$"
  },
  {
    id: "h11-calisma-1-2",
    week: 11,
    category: "Çalışma Alıştırması",
    code: "Çalışma 1 - Soru 2",
    slide: 67,
    topic: "Matris Çarpımı",
    title: "Çalışma 1 (Strang 1.4) — Satır × Sütun İç Çarpım",
    question: "$A = \\begin{bmatrix} 1 & 2 & 3 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 4 \\\\ 5 \\\\ 6 \\end{bmatrix}$ için $AB$ çarpımını bulunuz.",
    hint: "$(1 \\times 3) \\cdot (3 \\times 1) = (1 \\times 1)$ boyutunda tek bir sayı elde edilir.",
    steps: [
      {
        label: "Adım 1: İç Çarpımı Hesapla",
        detail: "$$AB = \\begin{bmatrix} 1\\cdot4 + 2\\cdot5 + 3\\cdot6 \\end{bmatrix} = \\begin{bmatrix} 4 + 10 + 18 \\end{bmatrix} = \\begin{bmatrix} 32 \\end{bmatrix}$$"
      }
    ],
    answer: "$$AB = \\begin{bmatrix} 32 \\end{bmatrix}$$"
  },
  {
    id: "h11-calisma-1-3",
    week: 11,
    category: "Çalışma Alıştırması",
    code: "Çalışma 1 - Soru 3",
    slide: 67,
    topic: "Çarpım Özellikleri",
    title: "Çalışma 1 (Strang 1.4) — Birim Matrisle Çarpım",
    question: "$A = I_2 = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 2 & 3 \\\\ 4 & 5 \\end{bmatrix}$ için $AB$ ve $BA$ çarpımlarını bulunuz.",
    hint: "Birim matris etkisiz elemandır; hangi taraftan çarpılırsa çarpılsın $B$'yi değiştirmez.",
    steps: [
      {
        label: "Adım 1: AB ve BA Hesabı",
        detail: "$$AB = I_2 B = \\begin{bmatrix} 2 & 3 \\\\ 4 & 5 \\end{bmatrix}, \\quad BA = B I_2 = \\begin{bmatrix} 2 & 3 \\\\ 4 & 5 \\end{bmatrix}$$"
      }
    ],
    answer: "$$AB = BA = \\begin{bmatrix} 2 & 3 \\\\ 4 & 5 \\end{bmatrix}$$"
  },

  // Çalışma 2 (s.68, Strang 2.1-2.2)
  {
    id: "h11-calisma-2-1",
    week: 11,
    category: "Çalışma Alıştırması",
    code: "Çalışma 2 - Soru 1",
    slide: 68,
    topic: "Ax = b & Lineer Sistemler",
    title: "Çalışma 2 (Strang 2.1-2.2) — Ax Lineer Kombinasyonu",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $x = \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}$ için $Ax$ çarpımını sütunların lineer kombinasyonu olarak bulunuz.",
    hint: "1. sütunu $1$ ile, 2. sütunu $2$ ile çarpıp toplayın.",
    steps: [
      {
        label: "Adım 1: Sütun Kombinasyonunu Hesapla",
        detail: "$$Ax = 1 \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix} + 2 \\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix} + \\begin{bmatrix} 4 \\\\ 8 \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 11 \\end{bmatrix}$$"
      }
    ],
    answer: "$$Ax = \\begin{bmatrix} 5 \\\\ 11 \\end{bmatrix}$$"
  },
  {
    id: "h11-calisma-2-2",
    week: 11,
    category: "Çalışma Alıştırması",
    code: "Çalışma 2 - Soru 2",
    slide: 68,
    topic: "Ax = b & Lineer Sistemler",
    title: "Çalışma 2 (Strang 2.1-2.2) — Matris-Vektör Çarpımı",
    question: "$A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$ ve $x = \\begin{bmatrix} 3 \\\\ 1 \\end{bmatrix}$ için $Ax$ çarpımını bulunuz.",
    hint: "$3 \\cdot \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} + 1 \\cdot \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}$ şeklinde de hızlıca hesaplayabilirsiniz.",
    steps: [
      {
        label: "Adım 1: Çarpımı Yap",
        detail: "$$Ax = \\begin{bmatrix} 2\\cdot3 + 1\\cdot1 \\\\ 1\\cdot3 + 2\\cdot1 \\end{bmatrix} = \\begin{bmatrix} 7 \\\\ 5 \\end{bmatrix}$$"
      }
    ],
    answer: "$$Ax = \\begin{bmatrix} 7 \\\\ 5 \\end{bmatrix}$$"
  },
  {
    id: "h11-calisma-2-3",
    week: 11,
    category: "Çalışma Alıştırması",
    code: "Çalışma 2 - Soru 3",
    slide: 68,
    topic: "Ax = b & Lineer Sistemler",
    title: "Çalışma 2 (Strang 2.1-2.2) — Sistemi Ax = b Formuna Çevirme",
    question: "$$\\begin{cases} x + y = 3 \\\\ 2x - y = 0 \\end{cases}$$ sistemini $A\\mathbf{x} = b$ formunda yazınız.",
    hint: "1. satır katsayıları $[1, 1]$, 2. satır katsayıları $[2, -1]$ ve sağ taraf vektörü $[3, 0]^T$ olur.",
    steps: [
      {
        label: "Adım 1: Matris Formunu Yaz",
        detail: "$$\\begin{bmatrix} 1 & 1 \\\\ 2 & -1 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} 3 \\\\ 0 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Hızlı Çözüm Kontrolü",
        detail: "Denklemleri toplarsak $3x = 3 \\implies x = 1$ ve $y = 2$ bulunur."
      }
    ],
    answer: "$$\\begin{bmatrix} 1 & 1 \\\\ 2 & -1 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} 3 \\\\ 0 \\end{bmatrix} \\quad (x=1, \\; y=2)$$"
  },

  // Çalışma 3 (s.69, Strang 2.2-2.3)
  {
    id: "h11-calisma-3-1",
    week: 11,
    category: "Çalışma Alıştırması",
    code: "Çalışma 3 - Soru 1",
    slide: 69,
    topic: "Transpoz & Simetri",
    title: "Çalışma 3 (Strang 2.2-2.3) — Simetri Testi",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$ matrisi simetrik midir?",
    hint: "$A^T = A$ olup olmadığını kontrol edin.",
    steps: [
      {
        label: "Adım 1: Transpozu Al ve Karşılaştır",
        detail: "$$A^T = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix} = A$$<br>Transpozu kendisine eşit olduğundan $A$ simetrik bir matristir."
      }
    ],
    answer: "Evet, $A^T = A$ olduğundan simetriktir."
  },
  {
    id: "h11-calisma-3-2",
    week: 11,
    category: "Çalışma Alıştırması",
    code: "Çalışma 3 - Soru 2",
    slide: 69,
    topic: "Transpoz & Simetri",
    title: "Çalışma 3 (Strang 2.2-2.3) — (AB)ᵀ = BᵀAᵀ Doğrulaması",
    question: "$A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 2 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 3 & 1 \\\\ 1 & 3 \\end{bmatrix}$ için $(AB)^T = B^T A^T$ olduğunu gösteriniz.",
    hint: "Önce $AB$'yi çarpıp transpozunu alın, sonra $B^T$ ile $A^T$'yi çarpıp sonuçların aynı olduğunu gösterin.",
    steps: [
      {
        label: "Adım 1: Sol Taraf — (AB)ᵀ",
        detail: "$$AB = \\begin{bmatrix} 3 & 1 \\\\ 2 & 6 \\end{bmatrix} \\implies (AB)^T = \\begin{bmatrix} 3 & 2 \\\\ 1 & 6 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: Sağ Taraf — BᵀAᵀ",
        detail: "$$B^T A^T = \\begin{bmatrix} 3 & 1 \\\\ 1 & 3 \\end{bmatrix} \\begin{bmatrix} 1 & 0 \\\\ 0 & 2 \\end{bmatrix} = \\begin{bmatrix} 3 & 2 \\\\ 1 & 6 \\end{bmatrix}$$<br>Her iki taraf eşittir."
      }
    ],
    answer: "$$(AB)^T = B^T A^T = \\begin{bmatrix} 3 & 2 \\\\ 1 & 6 \\end{bmatrix}$$"
  },
  {
    id: "h11-calisma-3-3",
    week: 11,
    category: "Çalışma Alıştırması",
    code: "Çalışma 3 - Soru 3",
    slide: 69,
    topic: "Transpoz & Simetri",
    title: "Çalışma 3 (Strang 2.2-2.3) — Gram Matrisi (AᵀA)",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ için $A^T A$ matrisini hesaplayınız.",
    hint: "$A^T$'yi sola, $A$'yı sağa yazarak çarpın; sonuç mutlaka simetrik çıkmalıdır.",
    steps: [
      {
        label: "Adım 1: AᵀA Çarpımı",
        detail: "$$A^T A = \\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} = \\begin{bmatrix} 10 & 14 \\\\ 14 & 20 \\end{bmatrix}$$"
      }
    ],
    answer: "$$A^T A = \\begin{bmatrix} 10 & 14 \\\\ 14 & 20 \\end{bmatrix}$$"
  },

  // Çalışma 4 (s.70, Strang 2.4-2.5 İleri Düzey)
  {
    id: "h11-calisma-4-1",
    week: 11,
    category: "Çalışma Alıştırması",
    code: "Çalışma 4 - Soru 1",
    slide: 70,
    topic: "Matris Çarpımı",
    title: "Çalışma 4 (İleri Düzey) — 2×3 ve 3×2 Çarpımı",
    question: "$A = \\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 1 & 1 \\end{bmatrix}$ için $AB$ çarpımını hesaplayınız.",
    hint: "$(2 \\times 3) \\cdot (3 \\times 2)$ çarpımı $2 \\times 2$ boyutunda bir matris verir.",
    steps: [
      {
        label: "Adım 1: 1. Satır Elemanları",
        detail: "$(1,1): 1\\cdot1 + 1\\cdot0 + 1\\cdot1 = 2$<br>$(1,2): 1\\cdot0 + 1\\cdot1 + 1\\cdot1 = 2$"
      },
      {
        label: "Adım 2: 2. Satır Elemanları",
        detail: "$(2,1): 1\\cdot1 + 2\\cdot0 + 3\\cdot1 = 4$<br>$(2,2): 1\\cdot0 + 2\\cdot1 + 3\\cdot1 = 5$"
      }
    ],
    answer: "$$AB = \\begin{bmatrix} 2 & 2 \\\\ 4 & 5 \\end{bmatrix}$$"
  },
  {
    id: "h11-calisma-4-2",
    week: 11,
    category: "Çalışma Alıştırması",
    code: "Çalışma 4 - Soru 2",
    slide: 70,
    topic: "Çarpım Özellikleri",
    title: "Çalışma 4 (İleri Düzey) — Skaler Matris ile Değişme Özelliği",
    question: "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 2 & 0 \\\\ 0 & 2 \\end{bmatrix}$ için $AB$ ve $BA$ çarpımlarını hesaplayıp karşılaştırınız.",
    hint: "$B = 2I_2$ bir skaler matristir. Skaler matrisler her kare matrisle değişme özelliği gösterir ($A(cI) = (cI)A = cA$).",
    steps: [
      {
        label: "Adım 1: AB Çarpımı",
        detail: "$$AB = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} \\begin{bmatrix} 2 & 0 \\\\ 0 & 2 \\end{bmatrix} = \\begin{bmatrix} 2 & 4 \\\\ 6 & 8 \\end{bmatrix}$$"
      },
      {
        label: "Adım 2: BA Çarpımı ve Yorum",
        detail: "$$BA = \\begin{bmatrix} 2 & 0 \\\\ 0 & 2 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} = \\begin{bmatrix} 2 & 4 \\\\ 6 & 8 \\end{bmatrix}$$<br>Matris çarpımı genel olarak değişmeli olmasa da, $B = 2I_2$ gibi skaler matrisler tüm $2 \\times 2$ matrislerle değişme özelliğine sahiptir: $AB = BA = 2A$."
      }
    ],
    answer: "$$AB = BA = \\begin{bmatrix} 2 & 4 \\\\ 6 & 8 \\end{bmatrix} = 2A$$"
  },
  {
    id: "h11-calisma-4-3",
    week: 11,
    category: "Çalışma Alıştırması",
    code: "Çalışma 4 - Soru 3",
    slide: 70,
    topic: "Matris Çarpımı",
    title: "Çalışma 4 (İleri Düzey) — Boyut Uyumsuzluğu Tuzağı!",
    question: "$x = \\begin{bmatrix} 1 \\\\ 1 \\\\ 1 \\end{bmatrix}$ ve $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\\\ 5 & 6 \\end{bmatrix}$ veriliyor. $Ax$ çarpımı nedir?",
    hint: "Herhangi bir matris çarpımına başlamadan ÖNCE mutlaka boyutları $(m \\times n) \\cdot (p \\times q)$ şeklinde yazıp $n = p$ kontrolü yapın!",
    steps: [
      {
        label: "Adım 1: Boyutları Kontrol Et",
        detail: "$A$ matrisinin boyutu $3 \\times 2$ (3 satır, 2 sütun), $x$ vektörünün boyutu ise $3 \\times 1$ (3 satır, 1 sütun) şeklindedir."
      },
      {
        label: "Adım 2: İç Boyutları Karşılaştır",
        detail: "$(3 \\times \\mathbf{2}) \\cdot (\\mathbf{3} \\times 1)$ çarpımında iç boyutlar eşit değildir ($2 \\neq 3$). $A$'nın her satırında 2 eleman varken $x$'te 3 eleman vardır; dolayısıyla iç çarpım yapılamaz ve $A$'nın 2 sütununu 3 katsayıyla birleştiremeyiz."
      },
      {
        label: "Adım 3: Sonuç ve Ek Not (xᵀA Durumu)",
        detail: "Bu nedenle $Ax$ çarpımı **TANIMSIZDIR**.<br><em>Ek Not:</em> Eğer soru $x^T A$ olsaydı, boyutlar $(1 \\times 3) \\cdot (3 \\times 2) = (1 \\times 2)$ olacağından tanımlı olur ve $A$'nın sütun toplamlarını verirdi: $$x^T A = \\begin{bmatrix} 1 & 1 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\\\ 5 & 6 \\end{bmatrix} = \\begin{bmatrix} 9 & 12 \\end{bmatrix}$$"
      }
    ],
    answer: "$Ax$ çarpımı **TANIMSIZDIR** (çünkü $A$ boyutu $3 \\times 2$, $x$ boyutu $3 \\times 1$ olup iç boyutlar $2 \\neq 3$'tür). Not: $x^T A = \\begin{bmatrix} 9 & 12 \\end{bmatrix}$ tanımlıdır."
  }
];
