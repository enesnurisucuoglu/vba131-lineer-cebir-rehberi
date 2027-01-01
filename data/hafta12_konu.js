window.VBA131_DATA = window.VBA131_DATA || {};
window.VBA131_DATA.hafta12Konu = {
  id: "hafta12",
  title: "Hafta 12: Lineer Denklem Sistemleri ve Eliminasyon",
  subtitle: "Prof. Dr. Atila GÖKTAŞ — Ostim Teknik Üniversitesi, VBA 131 Matematik I (Güz 2026)",
  intro:
    "Birden fazla bilinmeyenli denklemle karşılaştığında hepsini aynı anda nasıl çözeceksin? Bu haftada sıfırdan başlayarak denklem sistemlerini düzenli bir sayı tablosuna ([A|b]) dönüştürmeyi, Gauss ve Gauss-Jordan eliminasyonuyla satırları sadeleştirmeyi, Pivot–Serbest değişken ve Rank (mertebe) kavramlarıyla çözümün tek mi, sonsuz mu yoksa hiç mi olmadığını tek bakışta anlamayı ve Lineer Bağımsızlığın veri bilimindeki kritik rolünü adım adım keşfedeceğiz.",
  objectives: [
    "Lineer denklem ile lineer olmayan denklemi ayırt etmek ve sistemleri $Ax = b$ ve genişletilmiş matris $[A|b]$ formunda yazmak",
    "3 temel satır işlemini ($R_i \\leftrightarrow R_j$, $cR_i \\to R_i$, $R_i + cR_j \\to R_i$) kullanarak Gauss eliminasyonu ve geriye doğru yerine koyma yapmak",
    "Gauss-Jordan eliminasyonuyla indirgenmiş satır eşelon formunu (RREF) elde etmek ve 3 temel RREF kuralını doğrulamak",
    "Pivot değişkenler ile serbest değişkenleri ayırmak, bir matrisin rankını ($\\operatorname{rank}(A)$) hesaplamak",
    "Rank karşılaştırmasıyla çözüm durumlarını (tek çözüm, sonsuz çözüm, çözüm yok) belirlemek",
    "Bir vektör kümesinin lineer bağımsız mı yoksa lineer bağımlı mı olduğunu kontrol edip veri bilimindeki (çoklu doğrusal bağlantı, PCA, özellik seçimi) anlamını yorumlamak"
  ],
  sections: [
    {
      id: "h12-b1",
      number: "Bölüm 1",
      title: "Lineer Denklem Sistemlerine Giriş",
      summary:
        "Lineer denklem nedir, ne değildir? Denklem sistemlerini $Ax = b$ ve genişletilmiş matris $[A|b]$ olarak yazmak ve 2 bilinmeyenli sistemleri düzlemde iki doğru olarak görmek.",
      blocks: [
        {
          type: "eli5",
          title: "En Basit Haliyle (5 Yaşındaki Biri İçin): Gizemli Meyve Sepetleri",
          content:
            "Markete gittin ve fiyat etiketleri düşmüş! Ama elinde iki fiş var:\n• **1. fiş:** 1 elma + 2 muz = 8 TL\n• **2. fiş:** 3 elma + 4 muz = 20 TL\n\nTek başına ilk fişe bakarsan \"elma 2 TL muz 3 TL olabilir, ya da elma 4 TL muz 2 TL olabilir\" dersin. Ama **iki fişe birlikte** baktığında gizem çözülür: tek bir doğru fiyat vardır! İşte birden fazla ipucunu (denklemi) aynı anda sağlayan gizemli sayıları bulma oyununa **lineer denklem sistemi** denir. \"Elma\", \"muz\" kelimelerini her satıra yazmak yorucu olduğu için de sadece sayıları kutulara dizeriz — buna da **genişletilmiş matris** denir!"
        },
        {
          type: "story",
          title: "Lineer Denklem Sistemleri Neden Önemli?",
          content:
            "Mühendisler elektrik devrelerindeki akımları bulurken, ekonomistler piyasadaki arz-talep dengesini hesaplarken, kimyacılar reaksiyon denklemlerini denkleştirirken, fizikçiler kuvvet dengesini çözerken, oyun motorları 3B dönüşümleri ayarlarken ve veri bilimciler doğrusal regresyon (en küçük kareler) modelini eğitirken hep aynı aracı kullanır: **Lineer Denklem Sistemleri**!"
        },
        {
          type: "concept",
          title: "Lineer Denklem Nedir, Ne Değildir?",
          content:
            "Bir denklemin **lineer (doğrusal)** olması için değişkenlerin **sadece 1. kuvveti** olmalı, değişkenler birbiriyle çarpılmamalı ve $\\sin$, $\\cos$, $\\ln$, karekök gibi eğri fonksiyonların içine girmemelidir.\n\n**Örnekler (PDF Slayt 7):**\n• $2x + 3y = 5 \\longrightarrow$ **Lineerdir** (sadece sayılarla çarpım ve toplama var).\n• $x^2 + y = 1 \\longrightarrow$ **Lineer DEĞİLDİR** (çünkü $x^2$ var — düz çizgi değil parabol çizer).\n• $\\sin x + y = 0 \\longrightarrow$ **Lineer DEĞİLDİR** (çünkü $\\sin x$ dalga çizer).\n• $xy = 4 \\longrightarrow$ **Lineer DEĞİLDİR** (değişkenler birbiriyle çarpılmış)."
        },
        {
          type: "formula",
          title: "Lineer Denklem ve Sistem Tanımı",
          latex:
            "a_1 x_1 + a_2 x_2 + \\dots + a_n x_n = b \\qquad \\Longrightarrow \\qquad \\begin{cases} a_{11}x_1 + a_{12}x_2 + \\dots + a_{1n}x_n = b_1 \\\\ a_{21}x_1 + a_{22}x_2 + \\dots + a_{2n}x_n = b_2 \\\\ \\quad \\vdots \\\\ a_{m1}x_1 + a_{m2}x_2 + \\dots + a_{mn}x_n = b_m \\end{cases}",
          explanation:
            "Burada $a_{ij}$ sayılarına **katsayılar**, $x_1, \\dots, x_n$ harflerine **değişkenler (bilinmeyenler)** ve $b_1, \\dots, b_m$ sayılarına **sabit terimler (sağ taraf vektörü)** denir. Toplam $m$ tane denklem ve $n$ tane bilinmeyen vardır."
        },
        {
          type: "concept",
          title: "Sistemin Matris Formu ($Ax = b$) ve Genişletilmiş Matris $[A|b]$",
          content:
            "Hafta 11'de öğrendiğimiz gibi bir sistemi **katsayılar matrisi** $A$, **bilinmeyenler vektörü** $x$ ve **sağ taraf vektörü** $b$ ile tek satırda $Ax = b$ olarak yazarız.\n\nEliminasyon yaparken $x, y, z$ harflerini tekrar tekrar yazmak zaman kaybıdır. Bunun yerine $A$ matrisinin sağına dikey bir çizgi çekip $b$ sütununu yanına yapıştırırız: **$[A \\mid b]$**. Buna **genişletilmiş matris (augmented matrix)** denir. Tüm satır işlemleri bu tablonun üzerinde yapılır."
        },
        {
          type: "formula",
          title: "Genişletilmiş Matris $[A \\mid b]$",
          latex:
            "\\left[\\begin{array}{cccc|c} a_{11} & a_{12} & \\cdots & a_{1n} & b_1 \\\\ a_{21} & a_{22} & \\cdots & a_{2n} & b_2 \\\\ \\vdots & \\vdots & \\ddots & \\vdots & \\vdots \\\\ a_{m1} & a_{m2} & \\cdots & a_{mn} & b_m \\end{array}\\right]",
          explanation:
            "Dikey çizgi aslında **\"$=$ (eşittir)\"** işaretinin yerini tutar! Çizginin solundaki her sütun bir bilinmeyeni ($x, y, z, \\dots$), en sağdaki sütun ise sonuçları ($b$) temsil eder."
        },
        {
          type: "example",
          title: "Denklem Sistemini $[A|b]$ Formuna Çevirme",
          question:
            "$\\begin{cases} 2x + y = 5 \\\\ x - 3y = 6 \\end{cases}$ sistemini hem $Ax = b$ hem de genişletilmiş matris $[A|b]$ formunda yazınız.",
          steps: [
            "Değişkenlerin sırası her satırda aynı olsun: önce $x$, sonra $y$.",
            "Katsayıları topla: 1. satır $(2, 1)$, 2. satır $(1, -3)$ (eksi işaretini asla unutma!).",
            "Sağ taraf değerleri: $b = [5, 6]^T$.",
            "Matris formu: $\\begin{bmatrix} 2 & 1 \\\\ 1 & -3 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 6 \\end{bmatrix}$ ve genişletilmiş matris: $\\left[\\begin{array}{cc|c} 2 & 1 & 5 \\\\ 1 & -3 & 6 \\end{array}\\right]$."
          ],
          answer: "$\\left[\\begin{array}{cc|c} 2 & 1 & 5 \\\\ 1 & -3 & 6 \\end{array}\\right]$"
        },
        {
          type: "concept",
          title: "Geometrik Yorum (2 Bilinmeyenli = İki Doğru!)",
          content:
            "2 bilinmeyenli ($x$ ve $y$) her lineer denklem, düzlemde dümdüz bir **doğru** çizer. İki doğruyu kâğıda çizdiğinde **dünyada sadece 3 olasılık** vardır:\n\n1. **Tek Çözüm (Kesişen Doğrular):** İki doğru bir **tek noktada** kesişir. İşte o noktanın $(x, y)$ koordinatı tek çözümdür.\n2. **Sonsuz Çözüm (Çakışık Doğrular):** İki denklem aslında **aynı doğruyu** anlatıyordur (biri diğerinin katıdır, örn. $x+2y=4$ ve $2x+4y=8$). Üst üste bindikleri için sonsuz tane ortak nokta vardır!\n3. **Çözüm Yok (Paralel Doğrular):** İki doğru tren rayları gibi **paraleldir**, hiç kesişmezler (örn. $x+y=2$ ve $x+y=5$). Ortak nokta yoktur."
        },
        {
          type: "visual",
          visualId: "system-geometry-lab",
          title: "2 Bilinmeyenli Lineer Sistem Geometrisi",
          description:
            "İki denklemin katsayılarını değiştirerek doğruların kesiştiğini (tek çözüm), çakıştığını (sonsuz çözüm) veya paralel olduğunu (çözüm yok) canlı gör ve rank değerlerini karşılaştır."
        }
      ],
      quiz: [
        {
          id: "h12-q1-1",
          question: "Aşağıdaki denklemlerden hangisi **lineerdir**?",
          options: ["$x^2 + 3y = 5$", "$2x - 7y + z = 4$", "$xy + y = 2$", "$\\sin(x) + y = 0$"],
          correctIndex: 1,
          explanation: "Lineer denklemde değişkenlerin kuvveti sadece 1'dir, değişkenler birbiriyle çarpılmaz ve trigonometrik fonksiyon içinde yer almaz."
        },
        {
          id: "h12-q1-2",
          question: "Düzlemde iki doğru birbirine **paralel** ise (farklı sabit terimlerle), denklem sisteminin kaç çözümü vardır?",
          options: ["Tek çözüm", "İki çözüm", "Sonsuz çözüm", "Çözüm yok"],
          correctIndex: 3,
          explanation: "Paralel doğrular hiçbir noktada kesişmedikleri için sistemi aynı anda sağlayan $(x, y)$ noktası yoktur."
        },
        {
          id: "h12-q1-3",
          question: "$\\begin{cases} 3x - y = 7 \\\\ y = 2 \\end{cases}$ sisteminin genişletilmiş matrisinde 2. satır nedir?",
          options: ["$[1, 2 \\mid 0]$", "$[0, 1 \\mid 2]$", "$[1, 0 \\mid 2]$", "$[0, 2 \\mid 1]$"],
          correctIndex: 1,
          explanation: "2. denklemde $x$ yoktur (katsayısı $0$), $y$'nin katsayısı $1$, sağ taraf $2$'dir: $[0, 1 \\mid 2]$."
        },
        {
          id: "h12-q1-4",
          question: "Bir sistemde 2. denklem, 1. denklemin tam $2$ katı ise (hem sol hem sağ taraf) çözüm durumu nedir?",
          options: ["Tek çözüm", "Sonsuz çözüm", "Çözüm yok", "Belirlenemez"],
          correctIndex: 1,
          explanation: "İki denklem aynı doğruyu tarif eder (çakışık doğrular); bu nedenle doğru üzerindeki tüm noktalar çözümdür (sonsuz çözüm)."
        }
      ]
    },
    {
      id: "h12-b2",
      number: "Bölüm 2",
      title: "Gauss Eliminasyonu ve Temel Satır İşlemleri",
      summary:
        "3 temel satır işlemi, pivot seçimi, üst üçgen form elde etme, geriye doğru yerine koyma ve pivot=0, çözüm yok ($0=c$) ile sonsuz çözüm durumlarını tanımak.",
      blocks: [
        {
          type: "eli5",
          title: "En Basit Haliyle (5 Yaşındaki Biri İçin): Lego Kulesinden Merdiven Yapmak",
          content:
            "Elinde karmaşık bir bulmaca var: 3 katlı bir Lego evi gibi her değişken birbiriyle karışmış. **Gauss Eliminasyonu** demek, bulmacayı bozmadan satırların sol alt köşesini **tek tek silip sıfırlayarak bir merdiven (üçgen)** yapmaktır!\n\nMerdivenin en alt basamağında sadece **tek bir gizemli sayı** (örneğin $z$) kalır ve cevabı hemen pat diye çıkar! Sonra o cevabı bir üst basamağa koyarsın, $y$ çıkar! Sonra en üste koyarsın, $x$ çıkar! Buna **geriye doğru yerine koyma** denir.\n\n**Altın kural:** İki fişi yer değiştirebilirsin, bir fişi komple 2 ile çarpabilirsin ya da bir fişten diğerini çıkarabilirsin — fiyatlar ASLA değişmez!"
        },
        {
          type: "concept",
          title: "3 Temel Satır İşlemi (Elementary Row Operations)",
          content:
            "Aşağıdaki 3 işlemden hangisini yaparsan yap, denklem sisteminin **çözüm kümesi ASLA değişmez** — sadece sistemi daha kolay okunur bir şekle sokarsın:\n\n1. **Satır Yer Değiştirme ($R_i \\leftrightarrow R_j$):** İki denklemin sırasını değiştir. (Örn. ilk satırda $0$ varsa, altında $0$ olmayan satırla yer değiştir!)\n2. **Ölçekleme ($c R_i \\to R_i$, $c \\neq 0$):** Bir satırın **tamamını** (sağ taraf $b$ dahil!) sıfırdan farklı bir sayıyla çarp veya böl.\n3. **Yerine Koyma / Yok Etme ($R_i + c R_j \\to R_i$):** Bir satırın belirli bir katını başka bir satıra ekle (veya çıkar). En çok kullandığımız \"sıfırlama\" silahı budur!"
        },
        {
          type: "warning",
          title: "Ölçeklemede $c = 0$ Yasak!",
          content:
            "Bir satırı $0$ ile çarpmak tüm bilgiyi yok eder ve çözüm kümesini değiştirir. Bu yüzden ölçekleme işleminde **her zaman $c \\neq 0$** olmalıdır. Ayrıca bir satırı bir sayıyla çarparken **dikey çizginin sağındaki $b$ sayısını çarpmayı sakın unutma!**"
        },
        {
          type: "concept",
          title: "Gauss Eliminasyonu Algoritması (6 Adım — PDF Slayt 13)",
          content:
            "1. **Genişletilmiş matrisi** $[A|b]$ yaz.\n2. **İlk sütunda sıfırdan farklı bir pivot** seç. (Sol üstteki eleman $0$ ise alttaki uygun satırla yer değiştir!)\n3. **Pivotun altındaki tüm elemanları sıfır yap** (satır işlemleriyle).\n4. Bir sonraki sütuna ve bir alt satıra geç; aynı işlemi tekrarla.\n5. **Üst üçgen (eşelon) form** elde edilene kadar devam et (köşegenin altı tamamen $0$!).\n6. **Geriye doğru yerine koyma (back-substitution)** ile en alttaki bilinmeyenden başlayarak tüm bilinmeyenleri bul."
        },
        {
          type: "tip",
          title: "Özel Durumları Anında Yakala!",
          content:
            "Eliminasyon bittiğinde en alt satırlara bak:\n• **$[0 \\; 0 \\; \\cdots \\; 0 \\mid c]$ ($c \\neq 0$):** Bu \"$0 = c$\" demektir — **İMKÂNSIZ / ÇELİŞKİ!** Sistemin **çözümü yoktur** (tutarsız sistem).\n• **$[0 \\; 0 \\; \\cdots \\; 0 \\mid 0]$:** Bu \"$0 = 0$\" demektir — bilgi kaybı yok, bir denklem gereksizmiş. Eğer kalan denklem sayısı bilinmeyen sayısından azsa **sonsuz çözüm** vardır!\n• **Pivot yerinde $0$ çıkarsa:** Sakın bölme yapmaya çalışma! Alt satırlardan o sütunda sıfırdan farklı bir eleman varsa $R_i \\leftrightarrow R_j$ ile **yer değiştir**."
        },
        {
          type: "example",
          title: "Gauss Eliminasyonu ile Adım Adım 2×2 Çözüm (Slayt 14)",
          question:
            "$\\begin{cases} x + 2y = 8 \\\\ 3x + 4y = 20 \\end{cases}$ sistemini Gauss eliminasyonu ile çözünüz.",
          steps: [
            "Genişletilmiş matrisi yaz: $\\left[\\begin{array}{cc|c} 1 & 2 & 8 \\\\ 3 & 4 & 20 \\end{array}\\right]$. Pivot $1$'dir.",
            "Pivotun altındaki $3$'ü sıfırla: $R_2 \\leftarrow R_2 - 3R_1$. Yeni 2. satır: $[3-3, \\; 4-6 \\mid 20-24] = [0, -2 \\mid -4]$.",
            "Üst üçgen form hazır: $\\left[\\begin{array}{cc|c} 1 & 2 & 8 \\\\ 0 & -2 & -4 \\end{array}\\right]$.",
            "Geri yerine koyma: $-2y = -4 \\implies y = 2$. Sonra 1. satırda: $x + 2(2) = 8 \\implies x = 4$."
          ],
          answer: "$(x, y) = (4, 2)$"
        },
        {
          type: "visual",
          visualId: "gauss-stepper-lab",
          title: "Adım Adım Gauss-Jordan (RREF) Laboratuvarı",
          description:
            "PDF'teki örnek sistemleri seç ve \"Sonraki Adım\" düğmesiyle her satır işlemini ($R_i \\leftarrow R_i + cR_j$, satır takası, ölçekleme) renkli pivot vurgusuyla canlı izle!"
        }
      ],
      quiz: [
        {
          id: "h12-q2-1",
          question: "Gauss eliminasyonunda ilk satırın ilk elemanı (pivot konumu) **$0$** ise ne yapılır?",
          options: ["$0$'a bölünür", "Soru çözülemez denir", "Aynı sütunda sıfır olmayan bir alt satırla yer değiştirilir", "Tüm sütun silinir"],
          correctIndex: 2,
          explanation: "Pivot sıfır olamaz; $R_1 \\leftrightarrow R_j$ satır değiştirme işlemiyle sıfırdan farklı bir eleman pivot konumuna taşınır."
        },
        {
          id: "h12-q2-2",
          question: "Eliminasyon sonucunda bir satır $[0 \\; 0 \\; 0 \\mid 5]$ çıkarsa bu ne anlama gelir?",
          options: ["$x_3 = 5$ tek çözüm", "Sonsuz çözüm var", "Çelişki ($0=5$), çözüm yok", "Rank 1 artırılır"],
          correctIndex: 2,
          explanation: "Sol taraf $0$, sağ taraf $5$ olan denklem ($0 = 5$) hiçbir değer için sağlanmaz; sistem tutarsızdır ve çözümü yoktur."
        },
        {
          id: "h12-q2-3",
          question: "Aşağıdakilerden hangisi çözüm kümesini **koruyan** temel satır işlemlerinden biri **değildir**?",
          options: ["$R_1 \\leftrightarrow R_2$", "$R_2 \\leftarrow 3R_2$", "$R_2 \\leftarrow R_2 - 2R_1$", "$R_2 \\leftarrow 0 \\cdot R_2$"],
          correctIndex: 3,
          explanation: "Bir satırı $0$ ile çarpmak denklemi siler ve çözüm kümesini değiştirir."
        },
        {
          id: "h12-q2-4",
          question: "Gauss eliminasyonu ile elde edilen $\\left[\\begin{array}{cc|c} 1 & 2 & 8 \\\\ 0 & -2 & -4 \\end{array}\\right]$ matrisinde geriye doğru yerine koyma ile $x$ kaçtır?",
          options: ["$2$", "$3$", "$4$", "$6$"],
          correctIndex: 2,
          explanation: "$-2y = -4 \\implies y = 2$. Birinci denklemden $x + 2(2) = 8 \\implies x = 4$."
        }
      ]
    },
    {
      id: "h12-b3",
      number: "Bölüm 3",
      title: "Gauss-Jordan, RREF, Pivot, Rank ve Çözüm Durumları",
      summary:
        "İndirgenmiş satır eşelon formu (RREF), pivot ve serbest değişkenler, matrisin rankı (mertebesi) ve Rouché–Capelli çözüm durumları tablosu.",
      blocks: [
        {
          type: "eli5",
          title: "En Basit Haliyle (5 Yaşındaki Biri İçin): Süper Temiz Oda ve Özgür Oyuncaklar",
          content:
            "Gauss eliminasyonunda sadece merdivenin **altını** temizlemiştik, sonra biraz kâğıt kalemle geri yerine koymuştuk. **Gauss-Jordan** ise \"Madem temizlik yapıyoruz, tam yapalım!\" der: her basamağın hem **altını hem üstünü** sıfırlar ve basamakların başını **tam $1$** yapar! Sonunda matris o kadar tertemiz (RREF) olur ki $x = 4, y = 2$ cevabı doğrudan gözüne bakar!\n\n• **Pivot:** Her satırın \"lider\" $1$ sayısıdır.\n• **Serbest Değişken:** Lideri olmayan sütundur! Ona \"kardeşim sen istediğin sayı olabilirsin ($t$), ben diğerlerini sana göre ayarlarım\" deriz.\n• **Rank:** Masadaki \"gerçekten işe yarar, birbirini kopyalamayan\" ipucu (pivot) sayısıdır!"
        },
        {
          type: "concept",
          title: "Gauss-Jordan Eliminasyonu ve RREF'in 3 Özelliği (PDF Slayt 20)",
          content:
            "Gauss eliminasyonunda üst üçgen form elde edilir; **Gauss-Jordan** eliminasyonunda ise pivotların **hem altındaki hem üstündeki** tüm elemanlar sıfırlanıp pivotlar **$1$** yapılır. Elde edilen eşsiz forma **İndirgenmiş Satır Eşelon Formu (RREF)** denir.\n\n**Bir matrisin RREF olması için 3 şart:**\n1. Sıfırdan farklı her satırın ilk sıfırdan farklı elemanı **$1$'dir** (**pivot = 1**).\n2. Her pivot, **kendi sütunundaki tek sıfırdan farklı elemandır** (üstünde ve altında sadece $0$ vardır).\n3. Tamamı sıfır olan satırlar (**sıfır satırları**) **en alttadır**.\n\n*(Ek eşelon düzeni: her alt satırın pivotu, bir üst satırın pivotunun kesinlikle sağındadır.)*"
        },
        {
          type: "concept",
          title: "Pivot Değişken ve Serbest Değişken (PDF Slayt 22)",
          content:
            "RREF formuna baktığında değişkenler iki gruba ayrılır:\n• **Pivot Değişkenler:** Pivot ($1$) içeren sütunlara karşılık gelen değişkenler. Değerleri serbest değişkenlere bağlı olarak tek biçimde belirlenir.\n• **Serbest Değişkenler (Free Variables):** İçinde pivot **olmayan** sütunlara karşılık gelen değişkenler. Her serbest değişkene $t, s \\in \\mathbb{R}$ gibi bir parametre verilir!\n\nÖrneğin $\\left[\\begin{array}{ccc|c} 1 & 0 & 2 & 4 \\\\ 0 & 1 & 3 & 5 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right]$ matrisinde:\n• 1. ve 2. sütunlarda pivot var $\\implies$ **Pivot değişkenler: $x_1, x_2$**.\n• 3. sütunda pivot yok $\\implies$ **Serbest değişken: $x_3 = t$**.\n• Genel çözüm: $x_1 = 4 - 2t$, $\\; x_2 = 5 - 3t$, $\\; x_3 = t$ ($t \\in \\mathbb{R}$)."
        },
        {
          type: "concept",
          title: "Rank (Mertebe) Tanımı ve 3 Temel Özelliği (PDF Slayt 23)",
          content:
            "Bir $A$ matrisinin **rankı**, RREF (veya üst üçgen eşelon) formundaki **pivot sayısına** (eşdeğer olarak lineer bağımsız satır veya sütun sayısına) eşittir ve $\\operatorname{rank}(A)$ ile gösterilir.\n\n**Rankın 3 Temel Özelliği:**\n1. **Boyut Sınırı:** $m \\times n$ boyutlu bir $A$ matrisi için $\\operatorname{rank}(A) \\le \\min(m, n)$.\n2. **Transpoz Değişmezliği:** $\\operatorname{rank}(A) = \\operatorname{rank}(A^T)$ (satır rankı = sütun rankı!).\n3. **Terslenebilirlik Köprüsü:** $A$ bir **$n \\times n$ kare matris** ve $\\operatorname{rank}(A) = n$ (tam rank!) ise **$A$ terslenebilirdir**! (Hafta 13'te çok kullanacağız!)"
        },
        {
          type: "formula",
          title: "Çözüm Durumları ve Rank İlişkisi (Slayt 25 — Rouché–Capelli)",
          latex:
            "\\begin{array}{|l|l|l|l|} \\hline \\textbf{Durum} & \\textbf{Katsayı Matrisi } A & \\textbf{Genişletilmiş } [A|b] & \\textbf{Anlamı} \\\\ \\hline \\text{Tek Çözüm} & \\operatorname{rank}(A) = n & \\operatorname{rank}(A) = \\operatorname{rank}([A|b]) & \\text{Serbest değişken yok} \\\\ \\hline \\text{Sonsuz Çözüm} & \\operatorname{rank}(A) < n & \\operatorname{rank}(A) = \\operatorname{rank}([A|b]) & n - \\operatorname{rank}(A) \\text{ serbest değişken} \\\\ \\hline \\text{Çözüm Yok} & \\text{---} & \\operatorname{rank}(A) < \\operatorname{rank}([A|b]) & [0\\cdots 0 \\mid c] \\text{ çelişkisi var} \\\\ \\hline \\end{array}",
          explanation:
            "Burada **$n$ bilinmeyen sayısıdır** (katsayı matrisi $A$'nın sütun sayısı). Önce tutarlılığa bak: $\\operatorname{rank}(A) < \\operatorname{rank}([A|b])$ ise **hiç uğraşma, çözüm yok!** Eşitlerse $\\operatorname{rank}(A)$ ile $n$'yi kıyasla: eşitse **tek**, küçükse **sonsuz** çözüm!"
        },
        {
          type: "example",
          title: "Rank ile Çözüm Durumu Belirleme (Slayt 26)",
          question:
            "$\\begin{cases} x + 2y + z = 3 \\\\ 2x + 4y + 2z = 6 \\end{cases}$ sisteminin çözüm durumunu rank ile belirleyiniz.",
          steps: [
            "Genişletilmiş matrisi yaz: $\\left[\\begin{array}{ccc|c} 1 & 2 & 1 & 3 \\\\ 2 & 4 & 2 & 6 \\end{array}\\right]$. Bilinmeyen sayısı $n = 3$.",
            "$R_2 \\leftarrow R_2 - 2R_1$ uygula: $\\left[\\begin{array}{ccc|c} 1 & 2 & 1 & 3 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right]$.",
            "Pivot say: $A$ içinde $1$ pivot var ($\\operatorname{rank}(A) = 1$). Genişletilmiş $[A|b]$ içinde de $1$ pivot var ($\\operatorname{rank}([A|b]) = 1$).",
            "Karşılaştır: $\\operatorname{rank}(A) = \\operatorname{rank}([A|b]) = 1 < 3 = n$.",
            "Sonuç: **Sonsuz çözüm** vardır! $n - r = 3 - 1 = 2$ tane serbest değişken ($y = s, z = t$) vardır: $x = 3 - 2s - t$."
          ],
          answer: "Sonsuz çözüm ($\\operatorname{rank}(A) = \\operatorname{rank}([A|b]) = 1 < 3$)"
        }
      ],
      quiz: [
        {
          id: "h12-q3-1",
          question: "Bir $4 \\times 7$ matrisin rankı en fazla kaç olabilir?",
          options: ["$4$", "$7$", "$11$", "$28$"],
          correctIndex: 0,
          explanation: "$\\operatorname{rank}(A) \\le \\min(m, n) = \\min(4, 7) = 4$."
        },
        {
          id: "h12-q3-2",
          question: "3 bilinmeyenli bir sistemde $\\operatorname{rank}(A) = 2$ ve $\\operatorname{rank}([A|b]) = 3$ ise çözüm durumu nedir?",
          options: ["Tek çözüm", "Sonsuz çözüm", "Çözüm yok", "2 çözüm"],
          correctIndex: 2,
          explanation: "$\\operatorname{rank}(A) < \\operatorname{rank}([A|b])$ olduğu için sağ sütunda pivot oluşmuştur ($0 = c$ çelişkisi). Çözüm yoktur!"
        },
        {
          id: "h12-q3-3",
          question: "4 bilinmeyenli tutarlı bir sistemde $\\operatorname{rank}(A) = \\operatorname{rank}([A|b]) = 2$ ise kaç serbest değişken vardır?",
          options: ["$0$", "$1$", "$2$", "$4$"],
          correctIndex: 2,
          explanation: "Serbest değişken sayısı = $n - \\operatorname{rank}(A) = 4 - 2 = 2$'dir."
        },
        {
          id: "h12-q3-4",
          question: "Aşağıdaki matrislerden hangisi **RREF** formundadır?",
          options: [
            "$\\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix}$",
            "$\\begin{bmatrix} 2 & 0 \\\\ 0 & 1 \\end{bmatrix}$",
            "$\\begin{bmatrix} 1 & 0 & 3 \\\\ 0 & 1 & -2 \\\\ 0 & 0 & 0 \\end{bmatrix}$",
            "$\\begin{bmatrix} 0 & 0 \\\\ 1 & 0 \\end{bmatrix}$"
          ],
          correctIndex: 2,
          explanation: "3. matriste her pivot $1$'dir, kendi sütunundaki tek sıfır olmayan elemandır ve sıfır satırı en alttadır."
        }
      ]
    },
    {
      id: "h12-b4",
      number: "Bölüm 4",
      title: "Lineer Bağımsızlık ve Veri Bilimi Bağlantısı",
      summary:
        "Vektörlerin birbirinin kopyası/karışımı olup olmadığını anlamak: lineer bağımsızlık tanımı, 3 adımlı rank testi ve çoklu doğrusal bağlantı (multicollinearity), PCA ve özellik seçimi.",
      blocks: [
        {
          type: "eli5",
          title: "En Basit Haliyle (5 Yaşındaki Biri İçin): Renk Paletinde Kopya Boya Var mı?",
          content:
            "Resim yapacaksın. Elinde **kırmızı**, **mavi** ve **sarı** boya var. Bu 3 boyadan hiçbirini diğer ikisini karıştırarak elde edemezsin — hepsi **yepyeni bilgi** getirir! İşte bunlara **lineer bağımsız** denir.\n\nAma elinde **kırmızı**, **mavi** ve bir de **mor** varsa? Mor zaten kırmızı + mavidir, fazlalıktır! Yani \"kopya boya\" vardır — buna **lineer bağımlı** denir!\n\nAynı şey veri biliminde de olur: Bir tabloda bir sütun \"Boy (cm)\" ve diğer sütun \"Boy (metre)\" ise, ikinci sütun sadece ilkinin $0.01$ katıdır — yeni bilgi vermez, **lineer bağımlıdır**!"
        },
        {
          type: "formula",
          title: "Lineer Bağımsızlık Tanımı (PDF Slayt 28)",
          latex:
            "c_1 \\vec{v}_1 + c_2 \\vec{v}_2 + \\dots + c_k \\vec{v}_k = \\vec{0}",
          explanation:
            "Bu denklemin **TEK çözümü $c_1 = c_2 = \\dots = c_k = 0$** (trivial/önemsiz çözüm) ise $\\{\\vec{v}_1, \\dots, \\vec{v}_k\\}$ kümesi **lineer bağımsızdır**. Eğer $c$'lerden en az biri sıfırdan farklı bir çözüm çıkıyorsa (yani bir vektör diğerlerinin lineer kombinasyonu olarak yazılabiliyorsa) küme **lineer bağımlıdır**."
        },
        {
          type: "concept",
          title: "Lineer Bağımsızlık Kontrol Yöntemi (3 Adım — PDF Slayt 29)",
          content:
            "1. Verilen $k$ adet vektörü bir matrisin **sütunları** olarak yaz.\n2. Matrisin **rankını** hesapla (RREF veya Gauss eliminasyonu yap).\n3. Karar ver:\n   • **$\\operatorname{rank} = k$** (tüm sütunlarda pivot var!) $\\implies$ **Lineer BAĞIMSIZ**\n   • **$\\operatorname{rank} < k$** (en az bir serbest değişken var!) $\\implies$ **Lineer BAĞIMLI**\n\n*(Kısayol ipucu: $\\mathbb{R}^n$ uzayında $n$'den fazla vektör varsa — örneğin $\\mathbb{R}^2$'de $3$ vektör — **kesinlikle lineer bağımlıdırlar!** İçinde $\\vec{0}$ vektörü olan her küme de kesinlikle bağımlıdır!)*"
        },
        {
          type: "example",
          title: "İki Vektörün Lineer Bağımlılık Testi (Slayt 29)",
          question:
            "$\\vec{v}_1 = (1, 2)$ ve $\\vec{v}_2 = (2, 4)$ vektörleri lineer bağımsız mıdır?",
          steps: [
            "Sütun olarak yaz: $A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$. Burada $k = 2$ vektör var.",
            "$R_2 \\leftarrow R_2 - 2R_1$: $\\begin{bmatrix} 1 & 2 \\\\ 0 & 0 \\end{bmatrix}$.",
            "Sadece $1$ pivot var: $\\operatorname{rank}(A) = 1 < 2 = k$.",
            "Açık ilişki: $\\vec{v}_2 = 2\\vec{v}_1$, yani $2\\vec{v}_1 - \\vec{v}_2 = \\vec{0}$ ($c_1 = 2, c_2 = -1 \\neq 0$)."
          ],
          answer: "Hayır, **lineer bağımlıdır** ($\\operatorname{rank} = 1 < 2$)."
        },
        {
          type: "concept",
          title: "Veri Biliminde Lineer Bağımsızlık (PDF Slayt 32)",
          content:
            "• **Çoklu Doğrusal Bağlantı (Multicollinearity):** Regresyon modellerinde bağımsız değişkenler (sütunlar) lineer bağımlıysa katsayılar güvenilir olmaz ve $w = (X^TX)^{-1}X^Ty$ formülündeki $X^TX$ matrisi terslenemez hale gelir! (Örn: hem `yas` hem `dogum_yili` sütununu modele vermek.)\n• **Boyut İndirgeme (PCA):** Lineer bağımlı veya birbirine çok benzeyen yüzlerce özellik, daha az sayıda birbirinden bağımsız (hatta dik!) yeni bileşene indirgenir.\n• **Özellik Seçimi (Feature Selection):** Gereksiz/tekrarlayan sütunları atıp lineer bağımsız özellikleri tutmak modelin hızını ve genelleme yeteneğini artırır."
        },
        {
          type: "diagram",
          diagramId: "h12-concept-map",
          title: "Hafta 12 Kavram Haritası (Slayt 59)",
          description: "Lineer sistemden başlayıp Gauss eliminasyonu, RREF, Pivot, Rank, Çözüm Durumu ve Lineer Bağımsızlık arasındaki büyük resim."
        }
      ],
      quiz: [
        {
          id: "h12-q4-1",
          question: "3 vektörden oluşan bir kümenin oluşturduğu sütun matrisinin rankı $2$ ise bu vektörler nasıldır?",
          options: ["Lineer bağımsız", "Lineer bağımlı", "Birim vektör", "Ortogonaldır"],
          correctIndex: 1,
          explanation: "$\\operatorname{rank} = 2 < 3 = k$ olduğundan en az bir vektör diğerlerinin lineer kombinasyonudur; küme **lineer bağımlıdır**."
        },
        {
          id: "h12-q4-2",
          question: "$\\mathbb{R}^2$ uzayındaki **3 farklı vektör** hakkında aşağıdakilerden hangisi HER ZAMAN doğrudur?",
          options: ["Kesinlikle bağımsızdır", "Kesinlikle bağımlıdır", "Hepsi birbirine diktir", "Determinantları 1'dir"],
          correctIndex: 1,
          explanation: "$\\mathbb{R}^2$'de en fazla $2$ satır vardır; dolayısıyla $\\operatorname{rank} \\le 2 < 3 = k$. Bu yüzden kesinlikle lineer bağımlıdırlar!"
        },
        {
          id: "h12-q4-3",
          question: "Regresyon modelinde bir sütunun diğer bir sütunun tam katı olması hangi soruna yol açar?",
          options: ["Overfitting imkânsız olur", "Çoklu doğrusal bağlantı (Multicollinearity)", "Rank artar", "Veri sayısı sıfırlanır"],
          correctIndex: 1,
          explanation: "Lineer bağımlı özellikler regresyonda çoklu doğrusal bağlantıya yol açarak katsayı tahminlerini kararsız ve güvenilmez hale getirir."
        },
        {
          id: "h12-q4-4",
          question: "$\\vec{v}_1 = (1, 0, 0), \\vec{v}_2 = (0, 1, 0), \\vec{v}_3 = (0, 0, 1)$ standart baz vektörleri için hangisi doğrudur?",
          options: ["Lineer bağımlıdır", "$\\operatorname{rank} = 2$'dir", "Lineer bağımsızdır ve $\\operatorname{rank} = 3$'tür", "Çözüm yoktur"],
          correctIndex: 2,
          explanation: "Bu vektörlerin sütun matrisi $I_3$ birim matrisidir; $3$ pivot vardır ($\\operatorname{rank} = 3 = k$), yani lineer bağımsızdır."
        }
      ]
    }
  ],
  mistakes: [
    {
      title: "1. Satır işlemlerinde işaret hatası yapmak",
      wrong: "$R_2 - 3R_1$ yaparken $[3, 4 \\mid 20]$ satırındaki $4$'ten $+6$ çıkarırken $-2$ yerine $+2$ ya da $20$'den $24$ çıkarırken $+4$ yazmak.",
      right: "Her elemanı tek tek yaz: $4 - 3(2) = -2$ ve $20 - 3(8) = -4$. Dikey çizginin sağındaki **$b$ sütununu** da her zaman güncelle!"
    },
    {
      title: "2. Pivot seçerken sıfır olmayan bir eleman seçmemek",
      wrong: "Pivot yerinde $0$ dururken o sütundaki diğer elemanları bölmeye veya yok etmeye çalışmak.",
      right: "Önce $R_i \\leftrightarrow R_j$ ile aynı sütunda **sıfır olmayan** bir elemanı pivot konumuna taşı, sonra sıfırlamaya başla."
    },
    {
      title: "3. Rank hesaplarken sıfır satırlarını saymak",
      wrong: "$3 \\times 3$ matris RREF'e geldikten sonra $[0, 0, 0]$ satırını da sayıp ranka $3$ demek.",
      right: "Rank yalnızca **sıfırdan farklı satır (pivot) sayısıdır**! $[0, 0, 0]$ satırı ranka dahil edilmez."
    },
    {
      title: "4. Lineer bağımsızlıkta vektör sayısını ($k$) yanlış almak",
      wrong: "$\\mathbb{R}^3$'teki $2$ vektörü kontrol ederken rankı $3$'le (boyutla) karşılaştırıp bağımlı sanmak.",
      right: "Rank her zaman **vektör sayısı ($k$)** ile karşılaştırılır: $\\operatorname{rank} = k \\implies$ bağımsız, $\\operatorname{rank} < k \\implies$ bağımlı."
    },
    {
      title: "5. Çözüm yok durumunu gözden kaçırmak ($0 = c$ çelişkisi)",
      wrong: "En alt satır $[0, 0, 0 \\mid 5]$ çıktığında bunu \"sıfır satırı\" sanıp sonsuz çözüm yazmak.",
      right: "Çizginin solunda hep $0$ varken **sağda sıfırdan farklı bir $c$ sayısı** varsa ($0 = c$), bu bir çelişkidir: **çözüm yoktur!**"
    }
  ],
  cheatSheet: [
    { name: "Genişletilmiş Matris", formula: "[A \\mid b]", note: "Katsayılar $A$, dikey çizgi $=$, sağ taraf $b$" },
    { name: "3 Temel Satır İşlemi", formula: "R_i \\leftrightarrow R_j, \\quad cR_i \\to R_i\\;(c\\neq 0), \\quad R_i + cR_j \\to R_i", note: "Çözüm kümesini asla değiştirmez" },
    { name: "Rank Sınırı ve Transpoz", formula: "\\operatorname{rank}(A) \\le \\min(m, n), \\quad \\operatorname{rank}(A) = \\operatorname{rank}(A^T)", note: "Pivot sayısı = bağımsız satır/sütun sayısı" },
    { name: "Serbest Değişken Sayısı", formula: "\\text{Serbest} = n - \\operatorname{rank}(A)", note: "$n$ = bilinmeyen (sütun) sayısı" },
    { name: "Çözüm Kuralı (Rouché–Capelli)", formula: "\\begin{cases} \\operatorname{rank}(A) < \\operatorname{rank}([A|b]) & \\text{Çözüm yok} \\\\ \\operatorname{rank}(A) = \\operatorname{rank}([A|b]) = n & \\text{Tek çözüm} \\\\ \\operatorname{rank}(A) = \\operatorname{rank}([A|b]) < n & \\text{Sonsuz çözüm} \\end{cases}", note: "En hızlı sınav kontrol formülü" },
    { name: "Lineer Bağımsızlık Testi", formula: "c_1\\vec{v}_1 + \\dots + c_k\\vec{v}_k = \\vec{0} \\iff \\operatorname{rank} = k", note: "Tek çözüm tüm $c_i=0$ ise bağımsız" }
  ],
  resources: [
    "Strang, G. (2016). *Introduction to Linear Algebra*, 5th ed. Wellesley-Cambridge Press — Bölüm 2.1: Vektör Uzayları ve Alt Uzaylar (s. 77–86)",
    "Strang, G. (2016) — Bölüm 2.2: $Ax = 0$ ve $Ax = b$ Çözümü (s. 86–103)",
    "Strang, G. (2016) — Bölüm 2.3: Lineer Bağımsızlık, Baz ve Boyut (s. 103–115)",
    "Strang, G. (2016) — Bölüm 2.4: Dört Temel Alt Uzay (s. 115–129)"
  ],
  nextWeek: {
    title: "Hafta 13: Ters Matris ve Determinant",
    bullets: ["Ters matris kavramı ($AA^{-1} = I$)", "$2\\times 2$ ve $3\\times 3$ determinant", "Determinant özellikleri", "Terslenebilirlik koşulu ($\\det \\neq 0$)", "Kofaktör açılımı ve uygulamalar"]
  }
};
