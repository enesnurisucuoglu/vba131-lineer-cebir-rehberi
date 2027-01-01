window.VBA131_DATA = window.VBA131_DATA || {};
window.VBA131_DATA.hafta13Konu = {
  id: "hafta13",
  title: "Hafta 13: Ters Matris ve Determinant",
  subtitle: "Prof. Dr. Atila GÖKTAŞ — Ostim Teknik Üniversitesi, VBA 131 Matematik I (Güz 2026)",
  intro:
    "Normal sayılarda $3x = 12$ denklemini çözmek için iki tarafı $3$'e böleriz — yani $3^{-1}$ ile çarparız. Peki matrislerde \"bölme\" yoksa $Ax = b$ denklemini nasıl tek hamlede çözeceğiz? İşte bu haftanın süper kahramanları **Ters Matris ($A^{-1}$)** ve onun \"ters var mı, yok mu?\" dedektörü olan **Determinant ($\\det(A)$)**! Sıfırdan en sezgisel haliyle başlayıp $2\\times 2$ ve $3\\times 3$ kofaktör yöntemine, Sarrus kuralına, determinantın 8 altın özelliğine, tekil matrislere ve veri bilimindeki doğrusal regresyon / Mahalanobis uygulamalarına kadar her detayı keşfedeceğiz.",
  objectives: [
    "Ters matris kavramını, $AA^{-1} = A^{-1}A = I$ ilişkisini ve ters matrisin 5 temel özelliğini açıklamak",
    "$2\\times 2$ matrisin tersini formülle, $3\\times 3$ matrisin tersini kofaktör/adjugate yöntemiyle hesaplamak",
    "Ters matris kullanarak $Ax = b$ sistemini $x = A^{-1}b$ ile çözmek ve $AA^{-1}=I$ doğrulaması yapmak",
    "Determinantın tanımını ve geometrik anlamını (alan ve hacim) kavramak",
    "$2\\times 2$ determinant, $3\\times 3$ Sarrus kuralı ve kofaktör (Laplace) açılımı hesaplarını yapmak",
    "Determinantın 8 temel özelliğini ve üçgen/köşegen matris kısayolunu uygulamak",
    "Bir matrisin tekil (singüler, $\\det = 0$) olup olmadığını belirlemek ve 5 denk terslenebilirlik koşulunu yorumlamak"
  ],
  sections: [
    {
      id: "h13-b1",
      number: "Bölüm 1",
      title: "Ters Matris ve Sistem Çözümü",
      summary:
        "Matrislerde \"bölme\" yerine geçen ters matris ($A^{-1}$), temel özellikleri, $2\\times 2$ ters formülü, $3\\times 3$ kofaktör (adjugate) yöntemi ve $Ax=b \\implies x=A^{-1}b$ çözümü.",
      blocks: [
        {
          type: "eli5",
          title: "En Basit Haliyle (5 Yaşındaki Biri İçin): Geri Al (Ctrl+Z) Tuşu!",
          content:
            "Bir oyun oynuyorsun ve karakterini bir makineye sokup $2$ kat büyüttün ve sağa döndürdün ($A$ makinesi). Şimdi \"Eyvah, eski haline geri dönsün!\" diyorsun. İşte seni **tam başlangıç haline** geri getiren \"**Geri Al / Ctrl+Z**\" makinesine **Ters Matris ($A^{-1}$)** denir!\n\nNormal sayılarda $5$'in tersi $\\frac{1}{5}$'tir çünkü $5 \\times \\frac{1}{5} = 1$. Matrislerde de $1$'in karşılığı **Birim Matris ($I$)** olduğu için $A \\cdot A^{-1} = I$ olur.\n\n**Ama dikkat:** Eğer bir makine resmi tamamen ezerek düz bir çizgiye veya noktaya çevirirse (tıpkı $0$ ile çarpmak gibi!), artık eski resmi geri getiremezsin! İşte öyle \"geri alınamayan\" matrislere **tekil (tersi yok)** matris denir."
        },
        {
          type: "story",
          title: "Neden Ters Matris ve Determinant Öğreniyoruz? (PDF Slayt 5)",
          content:
            "• **Sistem Çözümü:** $Ax = b$ sistemini tek hamlede $x = A^{-1}b$ ile çözeriz.\n• **Veri Bilimi:** Doğrusal regresyonda en iyi katsayıları $w = (X^T X)^{-1} X^T y$ formülüyle doğrudan buluruz.\n• **Mühendislik:** Elektrik devreleri ve köprü/bina yapısal analizleri.\n• **Bilgisayar Grafikleri:** 3B sahnelerde ters dönüşümler (*undo* / kameradan dünyaya geçiş).\n• **Kriptografi:** Mesajları matrisle şifreleyip ters matrisle geri çözme (deşifreleme)."
        },
        {
          type: "formula",
          title: "Ters Matris Tanımı (PDF Slayt 7)",
          latex:
            "A \\cdot A^{-1} = A^{-1} \\cdot A = I",
          explanation:
            "Bir $A$ **kare** matrisi için yukarıdaki eşitliği sağlayan $A^{-1}$ matrisine $A$'nın **tersi (inverse)** denir. Sağdan da soldan da çarpıldığında aynı boyutlu birim matris $I$'yı verir."
        },
        {
          type: "concept",
          title: "Ters Matrisin 5 Temel Özelliği (PDF Slayt 7)",
          content:
            "1. **Sadece kare matrisler** ($n \\times n$) için tanımlıdır.\n2. Her kare matrisin tersi **yoktur**. Tersi olan matrislere **terslenebilir (invertible / regüler)** denir.\n3. $A$ terslenebilir ise **tersi tektir** (iki farklı tersi olamaz).\n4. Tersin tersi kendisine eşittir: **$(A^{-1})^{-1} = A$** (Ctrl+Z'nin tersi yine ileri almaktır).\n5. **Çarpımın tersi (Çorap–Ayakkabı Kuralı!):** **$(AB)^{-1} = B^{-1}A^{-1}$**. Sabah önce çorap ($A$), sonra ayakkabı ($B$) giyersin; akşam çıkarırken **önce ayakkabıyı ($B^{-1}$), sonra çorabı ($A^{-1}$)** çıkarırsın — sıra TERS döner!"
        },
        {
          type: "formula",
          title: "$2 \\times 2$ Matrisin Tersi Formülü (PDF Slayt 8)",
          latex:
            "A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} \\quad \\Longrightarrow \\quad A^{-1} = \\frac{1}{ad - bc} \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}",
          explanation:
            "**Ezberleme hilesi:**\n• **Ana köşegen ($a$ ve $d$):** **Yer değiştirir** ($a \\leftrightarrow d$).\n• **Yan köşegen ($b$ ve $c$):** Yerleri kalır, **işaretleri değişir** ($-b, -c$).\n• **Öne** $\\frac{1}{ad - bc}$ yazılır! Buradaki $ad - bc$ sayısına **determinant** ($\\det(A)$) denir. Eğer $\\det(A) = 0$ ise $0$'a bölme yapılamaz; matris **tekildir (singüler)** ve tersi YOKTUR!"
        },
        {
          type: "example",
          title: "Hızlı $2 \\times 2$ Ters Matris ve Kontrolü",
          question:
            "$A = \\begin{bmatrix} 4 & 2 \\\\ 3 & 1 \\end{bmatrix}$ matrisinin tersini bulunuz ve $AA^{-1} = I$ ile doğrulayınız.",
          steps: [
            "Determinantı hesapla: $\\det(A) = 4(1) - 2(3) = 4 - 6 = -2 \\neq 0$ (tersi var!).",
            "Ana köşegeni yer değiştir ($4 \\leftrightarrow 1$), yan köşegenin işaretini değiştir ($-2, -3$): $\\begin{bmatrix} 1 & -2 \\\\ -3 & 4 \\end{bmatrix}$.",
            "$\\frac{1}{-2}$ ile çarp: $A^{-1} = \\frac{1}{-2}\\begin{bmatrix} 1 & -2 \\\\ -3 & 4 \\end{bmatrix} = \\begin{bmatrix} -1/2 & 1 \\\\ 3/2 & -2 \\end{bmatrix}$.",
            "Kontrol: $AA^{-1} = \\begin{bmatrix} 4(-1/2)+2(3/2) & 4(1)+2(-2) \\\\ 3(-1/2)+1(3/2) & 3(1)+1(-2) \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I$ ✓"
          ],
          answer: "$A^{-1} = \\begin{bmatrix} -1/2 & 1 \\\\ 3/2 & -2 \\end{bmatrix}$"
        },
        {
          type: "concept",
          title: "$3 \\times 3$ Matrisin Tersi: Kofaktör (Adjugate) Yöntemi (PDF Slayt 12)",
          content:
            "$3 \\times 3$ matriste $2 \\times 2$ gibi kısa bir yer değiştirme yoktur; ama **4 çok düzenli adımla** her zaman bulunur:\n\n1. **Determinantı hesapla** ($\\det(A) \\neq 0$ olmalı; $0$ çıkarsa dur, tersi yok!).\n2. **Kofaktör matrisini ($C$) oluştur:** Her $(i, j)$ hücresi için $i$-inci satırı ve $j$-inci sütunu kapat, kalan $2\\times 2$ alt matrisin determinantını ($M_{ij}$) al ve dama tahtası işareti $(-1)^{i+j}$ ile çarp:\n   $$C_{ij} = (-1)^{i+j} \\det(M_{ij}), \\qquad \\text{işaret tablosu: } \\begin{bmatrix} + & - & + \\\\ - & + & - \\\\ + & - & + \\end{bmatrix}$$\n3. **Kofaktör matrisinin transpozunu al:** Buna **ek matris (adjugate)** denir: $\\operatorname{adj}(A) = C^T$.\n4. **Determinanta böl:** $A^{-1} = \\dfrac{1}{\\det(A)} \\operatorname{adj}(A)$."
        },
        {
          type: "formula",
          title: "Ters Matris ile Denklem Sistemi Çözümü (PDF Slayt 14)",
          latex:
            "Ax = b \\quad \\xrightarrow{\\text{soldan } A^{-1} \\text{ ile çarp}} \\quad A^{-1}Ax = A^{-1}b \\quad \\Longrightarrow \\quad x = A^{-1}b",
          explanation:
            "**Örnek (Slayt 14):** $\\begin{cases} 2x + y = 5 \\\\ x - 3y = 6 \\end{cases}$ sisteminde $A = \\begin{bmatrix} 2 & 1 \\\\ 1 & -3 \\end{bmatrix}$, $b = \\begin{bmatrix} 5 \\\\ 6 \\end{bmatrix}$. $\\det(A) = 2(-3)-1(1) = -7$, $A^{-1} = \\frac{1}{-7}\\begin{bmatrix} -3 & -1 \\\\ -1 & 2 \\end{bmatrix}$. Buradan $x = \\frac{1}{-7}\\begin{bmatrix} -15-6 \\\\ -5+12 \\end{bmatrix} = \\frac{1}{-7}\\begin{bmatrix} -21 \\\\ 7 \\end{bmatrix} = \\begin{bmatrix} 3 \\\\ -1 \\end{bmatrix}$!"
        }
      ],
      quiz: [
        {
          id: "h13-q1-1",
          question: "$(AB)^{-1}$ ifadesi aşağıdakilerden hangisine eşittir?",
          options: ["$A^{-1} B^{-1}$", "$B^{-1} A^{-1}$", "$(BA)^{-1}$", "$A^T B^T$"],
          correctIndex: 1,
          explanation: "Çarpımın tersinde sıra ters döner (çorap–ayakkabı kuralı): $(AB)^{-1} = B^{-1}A^{-1}$."
        },
        {
          id: "h13-q1-2",
          question: "$A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 3 \\end{bmatrix}$ matrisinin tersi aşağıdakilerden hangisidir?",
          options: [
            "$\\frac{1}{5}\\begin{bmatrix} 3 & -1 \\\\ -1 & 2 \\end{bmatrix}$",
            "$\\frac{1}{5}\\begin{bmatrix} 2 & -1 \\\\ -1 & 3 \\end{bmatrix}$",
            "$\\frac{1}{7}\\begin{bmatrix} 3 & -1 \\\\ -1 & 2 \\end{bmatrix}$",
            "Tersi yoktur"
          ],
          correctIndex: 0,
          explanation: "$\\det(A) = 2(3) - 1(1) = 5$. Ana köşegen yer değiştirir ($3, 2$), yan köşegen eksi olur ($-1, -1$)."
        },
        {
          id: "h13-q1-3",
          question: "Bir kare matrisin tersinin **tek olması** ne demektir?",
          options: ["Sadece $1\\times 1$ matristir", "Bir matrisin tersi varsa yalnızca bir tane $A^{-1}$ vardır", "Her zaman birim matrise eşittir", "Determinantı $1$'dir"],
          correctIndex: 1,
          explanation: "Terslenebilir her $A$ matrisinin $AA^{-1}=A^{-1}A=I$ şartını sağlayan tek bir ters matrisi vardır."
        },
        {
          id: "h13-q1-4",
          question: "$3\\times 3$ kofaktör matrisinde **$(2, 3)$ konumundaki** dama tahtası işareti nedir?",
          options: ["$+$", "$-$", "$0$", "$2$"],
          correctIndex: 1,
          explanation: "$(-1)^{2+3} = (-1)^5 = -1$, yani **$-$ (eksi)** işareti gelir."
        }
      ]
    },
    {
      id: "h13-b2",
      number: "Bölüm 2",
      title: "Determinant: Alan, Hacim, Sarrus ve Kofaktör",
      summary:
        "Determinantın geometrik anlamı (paralelkenar alanı / paralelyüz hacmi), $2\\times 2$ formül, $3\\times 3$ Sarrus kuralı ve kofaktör (Laplace) açılımı.",
      blocks: [
        {
          type: "eli5",
          title: "En Basit Haliyle (5 Yaşındaki Biri İçin): Lastik Kareyi Ne Kadar Büyüttün?",
          content:
            "Kareli defterde $1\\times 1$ küçük bir kare çiz (alanı tam **$1$**!). Sonra bir matris makinesi bu kareyi tutup çekiştiriyor, büyütüyor, küçültüyor ya da döndürüyor. İşte:\n• Kareyi $6$ kat büyük bir paralelkenara dönüştürürse $\\det(A) = 6$!\n• Kareyi ters yüz (ayna görüntüsü gibi) çevirip $2$ kat büyütürse $\\det(A) = -2$!\n• Kareyi tamamen **ezip dümdüz bir çizgiye** sıkıştırırsa (alan **$0$** olursa!) $\\det(A) = 0$!\n\nİşte **Determinant**, matrisin alanı (2B'de) veya hacmi (3B'de) **kaç katına çıkardığını** söyleyen sihirli tek bir sayıdır!"
        },
        {
          type: "concept",
          title: "Determinant Tanımı ve Geometrik Anlamı (PDF Slayt 18)",
          content:
            "Determinant, bir $A$ **kare** matrisine karşılık gelen ve matrisin terslenebilir olup olmadığını belirten skaler bir değerdir. **$\\det(A)$** veya dik çizgilerle **$|A|$** şeklinde gösterilir.\n\n**Geometrik Anlam:**\n• **$2 \\times 2$ matris için:** Determinant, matrisin sütun vektörlerinin oluşturduğu **paralelkenarın işaretli alanıdır**. İşaret eksi çıkarsa yönelim tersine dönmüş (ayna yansıması) demektir!\n• **$3 \\times 3$ matris için:** Determinant, sütun vektörlerinin oluşturduğu **paralelyüzün (eğik kutunun) işaretli hacmidir**. Hacim $0$ ise 3 vektör aynı düzlemde ezilmiştir!"
        },
        {
          type: "formula",
          title: "$2 \\times 2$ Determinant Formülü (PDF Slayt 19)",
          latex:
            "A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} \\quad \\Longrightarrow \\quad \\det(A) = |A| = ad - bc",
          explanation:
            "**Slayt 19 Örneği:** $A = \\begin{bmatrix} 3 & 1 \\\\ -2 & 4 \\end{bmatrix} \\implies \\det(A) = 3(4) - 1(-2) = 12 - (-2) = 12 + 2 = 14$. İki eksinin yan yana gelince **$+$** olduğuna çok dikkat et!"
        },
        {
          type: "visual",
          visualId: "det-inverse-lab",
          title: "2×2 Determinant, Alan & Ters Matris Laboratuvarı",
          description:
            "Matris elemanlarını kaydırarak paralelkenar alanının ($\\det$) canlı büyümesini, negatif olunca renk/yön değişimini, $\\det = 0$ olunca alanın çöküp tekil olmasını ve $A^{-1}$ hesabını canlı keşfet!"
        },
        {
          type: "concept",
          title: "$3 \\times 3$ Determinant: Sarrus Kuralı (PDF Slayt 20)",
          content:
            "Sarrus kuralı **YALNIZCA $3 \\times 3$ matrislerde** çalışır! İlk iki sütunu matrisin sağına (veya ilk iki satırı altına) kopyala:\n• **Sağa aşağı inen 3 çapraz** çarpılıp **TOPLANIR (+):** $aei + bfg + cdh$\n• **Sola aşağı inen 3 çapraz** çarpılıp **ÇIKARILIR (−):** $-ceg - bdi - afh$\n\n$$\\det(A) = (aei + bfg + cdh) - (ceg + bdi + afh)$$"
        },
        {
          type: "diagram",
          diagramId: "sarrus-rule",
          title: "Sarrus Kuralı Çapraz Şeması (Slayt 20)",
          description: "Teal (turkuaz) oklar (+) toplanan köşegenleri, kırmızı oklar (−) çıkarılan köşegenleri gösterir."
        },
        {
          type: "formula",
          title: "$3 \\times 3$ Determinant: Kofaktör (Laplace) Açılımı (PDF Slayt 21)",
          latex:
            "\\det(A) = a_{11}\\det(M_{11}) - a_{12}\\det(M_{12}) + a_{13}\\det(M_{13})",
          explanation:
            "Burada $M_{ij}$, **$i$-inci satır ve $j$-inci sütunun silinmesiyle** kalan $2 \\times 2$ alt matristir. Herhangi bir satır veya sütuna göre açabilirsin — **sıfırı EN ÇOK olan satır/sütunu seçmek** sana sınavda büyük hız kazandırır! **Önemli:** Sadece $3\\times 3$'te değil, **$4\\times 4$, $5\\times 5$ tüm kare matrislerde** çalışır."
        },
        {
          type: "example",
          title: "Kofaktör Açılımı ile $3\\times 3$ Determinant (Slayt 21)",
          question:
            "$B = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 5 & 6 & 0 \\end{bmatrix}$ matrisinin determinantını ilk satıra göre kofaktör açılımı ile bulunuz.",
          steps: [
            "İşaretler: $+, -, +$. İlk satır elemanları: $1, 2, 3$.",
            "1. terim: $+1 \\cdot \\det\\begin{bmatrix} 1 & 4 \\\\ 6 & 0 \\end{bmatrix} = 1(1\\cdot 0 - 4\\cdot 6) = 1(-24) = -24$.",
            "2. terim: $-2 \\cdot \\det\\begin{bmatrix} 0 & 4 \\\\ 5 & 0 \\end{bmatrix} = -2(0\\cdot 0 - 4\\cdot 5) = -2(-20) = +40$.",
            "3. terim: $+3 \\cdot \\det\\begin{bmatrix} 0 & 1 \\\\ 5 & 6 \\end{bmatrix} = +3(0\\cdot 6 - 1\\cdot 5) = 3(-5) = -15$.",
            "Topla: $-24 + 40 - 15 = 1$."
          ],
          answer: "$\\det(B) = 1$"
        }
      ],
      quiz: [
        {
          id: "h13-q2-1",
          question: "Sarrus kuralı hangi boyuttaki matrislerde kullanılabilir?",
          options: ["Tüm kare matrislerde", "Sadece $2\\times 2$", "Sadece $3\\times 3$", "$3\\times 3$ ve $4\\times 4$"],
          correctIndex: 2,
          explanation: "Sarrus kuralı **yalnızca $3\\times 3$** matrisler için geçerlidir! $4\\times 4$ ve üzerinde kofaktör açılımı veya satır indirgeme kullanılır."
        },
        {
          id: "h13-q2-2",
          question: "$A = \\begin{bmatrix} 3 & 1 \\\\ -2 & 4 \\end{bmatrix}$ matrisinin determinantı kaçtır?",
          options: ["$10$", "$12$", "$14$", "$-14$"],
          correctIndex: 2,
          explanation: "$3(4) - 1(-2) = 12 + 2 = 14$."
        },
        {
          id: "h13-q2-3",
          question: "Bir $2\\times 2$ matrisin determinantı geometrik olarak neyi ifade eder?",
          options: ["Köşegen uzunluğunu", "Sütun vektörlerinin oluşturduğu paralelkenarın işaretli alanını", "Satır sayısını", "Vektörler arası açıyı"],
          correctIndex: 1,
          explanation: "$2\\times 2$ determinant, sütun vektörlerinin gerdiği paralelkenarın işaretli alanına eşittir ($3\\times 3$ için paralelyüz hacmi)."
        },
        {
          id: "h13-q2-4",
          question: "Kofaktör açılımında hesaplamayı en hızlı yapmak için hangi satır/sütun seçilmelidir?",
          options: ["En büyük sayıları içeren", "En çok $0$ (sıfır) içeren", "Her zaman son satır", "Sadece 1. sütun"],
          correctIndex: 1,
          explanation: "$0$ ile çarpılan terimlerin alt determinantlarını hesaplamaya gerek kalmadığı için en bol sıfırlı satır/sütun büyük zaman kazandırır."
        }
      ]
    },
    {
      id: "h13-b3",
      number: "Bölüm 3",
      title: "Determinantın Özellikleri ve Üçgen Matrisler",
      summary:
        "Hesap yapmadan determinantı saniyeler içinde bulmanı sağlayan 8 temel özellik, $c^n\\det(A)$ tuzağı ve üçgen/köşegen matris kısayolu.",
      blocks: [
        {
          type: "eli5",
          title: "En Basit Haliyle (5 Yaşındaki Biri İçin): Alanı Şipşak Hesaplama Hileleri!",
          content:
            "Bir odanın alanını büyütürken sadece **enini $2$ katına** çıkarırsan alan **$2$ katına** çıkar. Ama hem **enini hem boyunu** $2$ katına çıkarırsan ($2A$!) alan **$2 \\times 2 = 4$ katına** çıkar! Küpte (3B) hem en, boy, yükseklik $2$ katına çıkarsa hacim **$2^3 = 8$ katına** çıkar!\n\nİşte sınavda öğrencilerin yarısının düştüğü **$c^n \\det(A)$** kuralı bu kadar basit!"
        },
        {
          type: "concept",
          title: "Determinantın 8 Temel Özelliği (PDF Slayt 27)",
          content:
            "1. **Birim matris:** $\\det(I) = 1$ (hiç büyütme, alan $1$ kalır).\n2. **Sıfır satır/sütun:** Bir satır veya sütun tamamen $0$ ise **$\\det(A) = 0$**.\n3. **Aynı satır/sütun:** İki satır (veya iki sütun) tamamen aynıysa (veya birbirinin katıysa!) **$\\det(A) = 0$**.\n4. **Satır takası ($R_i \\leftrightarrow R_j$):** İki satır yer değiştirirse determinant **işaret değiştirir** ($\\det \\to -\\det$).\n5. **Tek satırı ölçekleme:** Yalnızca **bir** satır $c$ ile çarpılırsa determinant **$c$** ile çarpılır.\n   *(⚠️ **Bütün matris** $c$ ile çarpılırsa her satır çarpıldığı için $\\det(cA) = c^n \\det(A)$ olur!)*\n6. **Transpoz:** **$\\det(A^T) = \\det(A)$** (satırlar ve sütunlar yer değiştirse de alan aynı!).\n7. **Çarpım:** **$\\det(AB) = \\det(A) \\cdot \\det(B)$** (önce $B$ sonra $A$ alanı ayrı ayrı ölçekler!).\n8. **Ters matris:** **$\\det(A^{-1}) = \\dfrac{1}{\\det(A)}$** ($\\det(A) \\neq 0$ iken)."
        },
        {
          type: "warning",
          title: "En Büyük Sınav Tuzağı: $\\det(cA)$ vs. Tek Satır!",
          content:
            "• Bir $2\\times 2$ matriste $\\det(A) = -2$ ise:\n  $\\det(2A) = 2^2 \\cdot (-2) = 4 \\cdot (-2) = -8$ (**$-4$ DEĞİL!**)\n• Bir $3\\times 3$ matriste $\\det(A) = 5$ ise:\n  $\\det(2A) = 2^3 \\cdot 5 = 8 \\cdot 5 = 40$ (**$10$ DEĞİL!**)\n• Ayrıca **toplamada dağılma YOKTUR:** Genel olarak $\\det(A + B) \\neq \\det(A) + \\det(B)$!"
        },
        {
          type: "formula",
          title: "Üçgen ve Köşegen Matris Kuralı (PDF Slayt 28)",
          latex:
            "U = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\\\ 0 & 0 & 6 \\end{bmatrix} \\quad \\Longrightarrow \\quad \\det(U) = 1 \\cdot 4 \\cdot 6 = 24",
          explanation:
            "**Üst üçgen, alt üçgen veya köşegen** matrislerin determinantı, **ana köşegen elemanlarının çarpımına** eşittir! Hiç Sarrus veya kofaktör yapmana gerek yoktur — köşegendeki sayıları çarp, bitti!"
        },
        {
          type: "example",
          title: "Özelliklerle Saniyede Determinant (Slayt 29–31 Özeti)",
          question:
            "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 2 & 0 \\\\ 1 & 3 \\end{bmatrix}$ için a) $\\det(2A)$, b) $\\det(AB)$, c) $\\det(A^{-1})$, d) $\\det(A^T)$ değerlerini matrisleri çarpmadan/tersini almadan bulunuz.",
          steps: [
            "Önce temel determinantlar: $\\det(A) = 1(4)-2(3) = -2$ ve $\\det(B) = 2(3)-0(1) = 6$.",
            "a) $A$ bir $2\\times 2$ matris ($n=2$): $\\det(2A) = 2^2 \\det(A) = 4(-2) = -8$.",
            "b) Çarpım kuralı: $\\det(AB) = \\det(A)\\det(B) = (-2)(6) = -12$.",
            "c) Ters kuralı: $\\det(A^{-1}) = \\frac{1}{\\det(A)} = \\frac{1}{-2} = -\\frac{1}{2}$.",
            "d) Transpoz kuralı: $\\det(A^T) = \\det(A) = -2$."
          ],
          answer: "a) $-8$, b) $-12$, c) $-1/2$, d) $-2$"
        }
      ],
      quiz: [
        {
          id: "h13-q3-1",
          question: "$A$ bir **$3\\times 3$** matris ve $\\det(A) = 4$ ise $\\det(2A)$ kaçtır?",
          options: ["$8$", "$16$", "$32$", "$64$"],
          correctIndex: 2,
          explanation: "$n = 3$ olduğu için $\\det(2A) = 2^3 \\cdot \\det(A) = 8 \\cdot 4 = 32$."
        },
        {
          id: "h13-q3-2",
          question: "Bir matrisin **iki satırı yer değiştirilirse** determinantına ne olur?",
          options: ["Değişmez", "$0$ olur", "İşareti değişir ($-\\det(A)$)", "$2$ katına çıkar"],
          correctIndex: 2,
          explanation: "Her satır takası determinantın işaretini tersine çevirir."
        },
        {
          id: "h13-q3-3",
          question: "$\\det(A) = 5$ ve $\\det(B) = -3$ ise $\\det(A^T B^{-1})$ kaçtır?",
          options: ["$-15$", "$-5/3$", "$5/3$", "$-3/5$"],
          correctIndex: 1,
          explanation: "$\\det(A^T B^{-1}) = \\det(A^T)\\det(B^{-1}) = \\det(A) \\cdot \\frac{1}{\\det(B)} = 5 \\cdot (-\\frac{1}{3}) = -\\frac{5}{3}$."
        },
        {
          id: "h13-q3-4",
          question: "Üst üçgen $U = \\begin{bmatrix} 2 & 9 & -4 \\\\ 0 & -3 & 7 \\\\ 0 & 0 & 5 \\end{bmatrix}$ matrisinin determinantı nedir?",
          options: ["$-30$", "$30$", "$4$", "$0$"],
          correctIndex: 0,
          explanation: "Üçgen matrisin determinantı köşegen çarpımıdır: $2 \\cdot (-3) \\cdot 5 = -30$."
        }
      ]
    },
    {
      id: "h13-b4",
      number: "Bölüm 4",
      title: "Tekil Matrisler, Terslenebilirlik Teoremi ve Veri Bilimi",
      summary:
        "Tekil (singüler) matrisleri hemen tanımak, Hafta 10–13'ü tek potada birleştiren 5 denk Terslenebilirlik Koşulu ve Veri Biliminde ters matris (regresyon, kovaryans, Gauss süreçleri).",
      blocks: [
        {
          type: "eli5",
          title: "En Basit Haliyle (5 Yaşındaki Biri İçin): 5 Farklı Dedektif, Tek Bir Gerçek!",
          content:
            "Bir matrisin \"sağlıklı ve geri alınabilir\" (terslenebilir) olup olmadığını anlamak için **5 farklı dedektif** çalıştırabilirsin. Şaşırtıcı olan şu: **bir tanesi bile \"EVET\" derse hepsi \"EVET\" der; bir tanesi bile \"HAYIR\" derse hepsi \"HAYIR\" der!**\n\nÖrneğin:\n• Veri setinde \"Sıcaklık (°C)\" ve \"Sıcaklık (°F)\" gibi **kopya/bağımlı iki sütun** mu var? $\\implies$ Rank düşer $\\implies$ $\\det = 0$ olur $\\implies$ matris **tekil** olur $\\implies$ tersi alınamaz $\\implies$ bilgisayar `LinAlgError: Singular matrix` diye bağırır!"
        },
        {
          type: "concept",
          title: "Tekil (Singüler) Matrisler (PDF Slayt 33)",
          content:
            "$\\det(A) = 0$ olan kare matrislere **tekil (singüler)** matris denir. Tekil matrislerin **tersi YOKTUR!**\n\n**Tekil Matrisin 3 Klasik İmzası:**\n• Satırları (veya sütunları) **lineer bağımlı** olan matrisler (örn. $\\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$, 2. satır = 2 × 1. satır).\n• En az bir **satırı (veya sütunu) tamamen sıfır** olan matrisler.\n• En az **iki satırı (veya sütunu) tamamen aynı** olan matrisler."
        },
        {
          type: "formula",
          title: "Büyük Birleşme: Terslenebilirlik Teoremi (PDF Slayt 34 — 5 Denk Koşul)",
          latex:
            "\\begin{aligned} &\\text{1. } A \\text{ terslenebilirdir } (A^{-1} \\text{ vardır}) \\\\ &\\iff \\text{2. } \\det(A) \\neq 0 \\\\ &\\iff \\text{3. } \\operatorname{rank}(A) = n \\text{ (tam rank!)} \\\\ &\\iff \\text{4. } A\\text{'nın sütunları (ve satırları) lineer bağımsızdır} \\\\ &\\iff \\text{5. } Ax = 0 \\text{ homojen sisteminin tek çözümü } x = 0\\text{'dır} \\end{aligned}",
          explanation:
            "Bir **$n \\times n$ kare matris** için bu 5 cümlenin tamamı **mantıksal olarak BİRBİRİNE DENKTİR**! Hafta 10'dan (vektörler), Hafta 11'den (matrisler), Hafta 12'den (rank & bağımsızlık) ve Hafta 13'ten (determinant & ters) öğrendiğimiz her şey işte bu tek teoremde birleşir!"
        },
        {
          type: "concept",
          title: "Veri Biliminde Ters Matris (PDF Slayt 35)",
          content:
            "• **Doğrusal Regresyon (En Küçük Kareler / Normal Denklem):**\n  $$w = (X^T X)^{-1} X^T y$$\n  Model katsayılarını ($w$) bulmak için $X^T X$ matrisi **terslenebilir olmalıdır**! Eğer özellikler arasında **çoklu doğrusal bağlantı** (lineer bağımlılık) varsa $\\det(X^T X) = 0$ olur ve ters alınamaz (işte bu yüzden Ridge regresyonda $X^T X + \\lambda I$ eklenerek matris terslenebilir hale getirilir!).\n• **Kovaryans Matrisi ve Mahalanobis Uzaklığı:** Verinin yayılımını ve korelasyonlarını hesaba katan istatistiksel uzaklıkta (aykırı değer tespiti!) **ters kovaryans matrisi** $\\Sigma^{-1}$ kullanılır: $D_M(x) = \\sqrt{(x - \\mu)^T \\Sigma^{-1} (x - \\mu)}$.\n• **Gauss Süreçleri (Gaussian Processes):** Makine öğrenmesinde belirsizlik tahmini yapan bu güçlü yöntemde tahmin dağılımı (ortalama ve varyans) çekirdek matrisinin tersi ($K^{-1}$) ile hesaplanır."
        },
        {
          type: "diagram",
          diagramId: "h13-concept-map",
          title: "Hafta 13 Kavram Haritası (Slayt 64)",
          description: "Kare Matris → Determinant → Terslenebilir ($\\det\\neq 0$) / Tekil ($\\det=0$) → Ters Matris → Sistem Çözümü."
        }
      ],
      quiz: [
        {
          id: "h13-q4-1",
          question: "Bir $4\\times 4$ matris için **$\\operatorname{rank}(A) = 3$** ise aşağıdakilerden hangisi KESİNLİKLE doğrudur?",
          options: ["$A$ terslenebilirdir", "$\\det(A) \\neq 0$", "$A$ tekildir ve $\\det(A) = 0$", "$Ax=0$'ın tek çözümü $x=0$'dır"],
          correctIndex: 2,
          explanation: "Terslenebilirlik için $\\operatorname{rank}(A) = n = 4$ gerekirdi. Rank $3 < 4$ olduğu için matris **tekildir** ve $\\det(A) = 0$'dır."
        },
        {
          id: "h13-q4-2",
          question: "Aşağıdaki matrislerden hangisi **tekil (singüler)** değildir (terslenebilir)?",
          options: [
            "$\\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$",
            "$\\begin{bmatrix} 0 & 0 \\\\ 3 & 5 \\end{bmatrix}$",
            "$\\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 9 \\end{bmatrix}$",
            "$\\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 5 & 6 & 0 \\end{bmatrix}$"
          ],
          correctIndex: 3,
          explanation: "İlk üç matrisin determinantı $0$'dır. Dördüncü matrisin (Örnek 4/14) determinantı $1 \\neq 0$ olduğu için terslenebilirdir!"
        },
        {
          id: "h13-q4-3",
          question: "Doğrusal regresyonda $w = (X^T X)^{-1} X^T y$ formülünün çalışması için $X^T X$ hakkında ne doğru olmalıdır?",
          options: ["Tekil olmalıdır", "Determinantı $0$ olmalıdır", "Terslenebilir (çoklu doğrusal bağlantı olmamalı)", "Köşegen olmalıdır"],
          correctIndex: 2,
          explanation: "$(X^T X)^{-1}$ tersinin var olması için özelliklerin lineer bağımsız olması (çoklu doğrusal bağlantı olmaması) gerekir."
        },
        {
          id: "h13-q4-4",
          question: "İstatistiksel uzaklık (Mahalanobis) hesaplamalarında hangi matrisin tersi kullanılır?",
          options: ["Birim matris", "Sıfır matrisi", "Kovaryans matrisi ($\\Sigma^{-1}$)", "Sadece üçgen matris"],
          correctIndex: 2,
          explanation: "Mahalanobis uzaklığında değişkenler arası korelasyonu ve varyans farkını dengelemek için ters kovaryans matrisi $\\Sigma^{-1}$ kullanılır."
        }
      ]
    }
  ],
  mistakes: [
    {
      title: "1. Determinant hesaplarken işaret hatası yapmak",
      wrong: "$\\begin{bmatrix} 3 & 1 \\\\ -2 & 4 \\end{bmatrix}$ için $3(4) - 1(-2)$ yerine $12 - 2 = 10$ yazmak.",
      right: "Formüldeki eksi işareti ile elemanın kendi eksi işareti çarpılır: $12 - (-2) = 12 + 2 = 14$!"
    },
    {
      title: "2. Ters matris formülünde $a$ ve $d$'nin yerini karıştırmak",
      wrong: "$2\\times 2$ ters formülünde $a$ ve $d$'nin **işaretini** değiştirip $b, c$'nin yerini değiştirmek.",
      right: "Ana köşegen **($a \\leftrightarrow d$) yer değiştirir**; yan köşegen **($b, c$) işaret değiştirir ($-b, -c$)**!"
    },
    {
      title: "3. $\\det(A) = 0$ iken ters matris hesaplamaya çalışmak",
      wrong: "$\\frac{1}{0}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$ yazıp işleme devam etmek.",
      right: "İlk adım her zaman $\\det(A)$ kontrolüdür! **$\\det(A) = 0$ ise dur: matris tekildir, tersi yoktur.**"
    },
    {
      title: "4. $\\det(cA) = c\\det(A)$ sanmak",
      wrong: "$2\\times 2$ bir matriste $\\det(3A) = 3\\det(A)$ yazmak.",
      right: "Doğrusu **$\\det(cA) = c^n \\det(A)$**! Çünkü $c$ sabiti **her $n$ satıra** ayrı ayrı dağılır ($2\\times 2$'de $c^2$, $3\\times 3$'te $c^3$)."
    },
    {
      title: "5. Kofaktör açılımında işaretleri ($+-+$) karıştırmak",
      wrong: "İlk satıra göre açarken 2. terimin başına $(-)$ koymayı unutmak: $+a_{11}M_{11} + a_{12}M_{12} + a_{13}M_{13}$.",
      right: "Dama tahtası kuralı **$(-1)^{i+j}$** asla unutulmaz! 1. satır için **$+,-,+$;** 2. satır için **$-,+,-$;** 3. satır için **$+,-,+$**."
    }
  ],
  cheatSheet: [
    { name: "Ters Matris Tanımı", formula: "AA^{-1} = A^{-1}A = I", note: "Sadece kare ve $\\det(A)\\neq 0$ matrisler için" },
    { name: "Çarpımın Tersi", formula: "(AB)^{-1} = B^{-1}A^{-1}, \\quad (A^{-1})^{-1} = A", note: "Sıra ters döner!" },
    { name: "$2\\times 2$ Ters Formülü", formula: "A^{-1} = \\frac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}", note: "$a\\leftrightarrow d$, $-b, -c$" },
    { name: "$3\\times 3$ Kofaktör (Adjugate)", formula: "A^{-1} = \\frac{1}{\\det(A)}\\operatorname{adj}(A) = \\frac{1}{\\det(A)}C^T", note: "$C_{ij} = (-1)^{i+j}\\det(M_{ij})$" },
    { name: "Ters Matrisle Çözüm", formula: "Ax = b \\implies x = A^{-1}b", note: "Soldan $A^{-1}$ ile çarp" },
    { name: "Sarrus Kuralı ($3\\times 3$)", formula: "\\det(A) = (aei+bfg+cdh) - (ceg+bdi+afh)", note: "Yalnızca $3\\times 3$ matrisler için!" },
    { name: "Ölçek, Çarpım, Transpoz, Ters", formula: "\\det(cA)=c^n\\det(A),\\; \\det(AB)=\\det(A)\\det(B),\\; \\det(A^T)=\\det(A),\\; \\det(A^{-1})=\\frac{1}{\\det(A)}", note: "En çok çıkan sınav özellikleri" },
    { name: "Doğrusal Regresyon", formula: "w = (X^T X)^{-1} X^T y", note: "$X^TX$ terslenebilir olmalı" }
  ],
  resources: [
    "Strang, G. (2016). *Introduction to Linear Algebra*, 5th ed. Wellesley-Cambridge Press — Bölüm 1.6: Ters Matrisler ve Transpozlar (s. 50–66)",
    "Strang, G. (2016) — Bölüm 4.1: Determinantlara Giriş (s. 225–227)",
    "Strang, G. (2016) — Bölüm 4.2: Determinantın Özellikleri (s. 227–236)",
    "Strang, G. (2016) — Bölüm 4.3: Determinant Formülleri (s. 236–247)",
    "Strang, G. (2016) — Bölüm 4.4: Determinant Uygulamaları (s. 247–258)"
  ],
  nextWeek: {
    title: "Gelecek Hafta: Özdeğerler ve Özvektörler",
    bullets: ["Özdeğer tanımı ($Av = \\lambda v$)", "Karakteristik denklem ($\\det(A - \\lambda I) = 0$)", "$2\\times 2$ matrisler için özdeğer/özvektör", "Özuzay kavramı", "Köşegenleştirme (giriş)", "Veri bilimi bağlantısı (PCA)"]
  }
};
