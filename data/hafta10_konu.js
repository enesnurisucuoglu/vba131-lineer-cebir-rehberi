window.VBA131_DATA = window.VBA131_DATA || {};
window.VBA131_DATA.hafta10Konu = {
  id: "hafta10",
  title: "Hafta 10: Vektörler ve Matrislere Giriş",
  subtitle: "Prof. Dr. Atila GÖKTAŞ — Ostim Teknik Üniversitesi, VBA 131 Matematik I",
  intro:
    "Lineer cebir kulağa korkutucu gelebilir ama aslında dünyayı sayılarla düzenli bir şekilde anlatmanın en sade dilidir. Bu haftada sıfırdan başlayarak önce tek bir ok ve sayı listesi olan vektörleri, ardından bu okları birleştirip uzayı nasıl ördüğümüzü (Span), sonra da sayı tabloları olan matrisleri ve yapay zekâdan görüntü işlemeye kadar veri biliminde nasıl kullanıldıklarını adım adım keşfedeceğiz.",
  objectives: [
    "Vektör kavramını hem geometrik (yönlü ok) hem cebirsel (sayı listesi) olarak anlamak ve temel vektör işlemlerini yapmak",
    "Norm (uzunluk), birim vektör, iki vektör arası mesafe, iç çarpım, açı ve diklik (ortogonallik) hesaplarını yapabilmek",
    "Lineer kombinasyon ve Span (germe) kavramlarının $\\mathbb{R}^2$ ve $\\mathbb{R}^3$'teki geometrik anlamını kavramak",
    "Matris boyutlarını ($m \\times n$), özel matris türlerini, matris işlemlerini ve transpozun 4 temel özelliğini uygulayabilmek",
    "Görüntü işleme, doğal dil işleme, tavsiye sistemleri ve makine öğrenmesinde verilerin matris olarak nasıl temsil edildiğini yorumlamak"
  ],
  sections: [
    {
      id: "h10-b1",
      number: "Bölüm 1",
      title: "Vektörlerin Dünyası",
      summary:
        "Vektör nedir, neden lineer cebir öğreniyoruz? Vektör toplama, skalerle çarpma, norm (uzunluk), birim vektör, mesafe, iç çarpım, açı ve diklik (ortogonallik) kavramlarını sezgisel örneklerle öğreniyoruz.",
      blocks: [
        {
          type: "eli5",
          title: "En Basit Haliyle (5 Yaşındaki Biri İçin): Hazine Haritasındaki Ok!",
          content: "Bir hazine haritasına bakıyorsun: **\"3 adım sağa git, 2 adım yukarı çık!\"** İşte bu tek bir tarif **vektördür**!\n• **Toplama:** İki tarifi art arda yürü!\n• **Skaler çarpım:** Aynı tarifi 2 kat uzun yap (eksi ise arkana dönüp yürü!).\n• **Norm:** Başlangıçtan hazineye kuş uçuşu kaç adım var?\n• **İç çarpım:** İki arkadaşın yürüdüğü oklar ne kadar aynı tarafa bakıyor? $0$ çıkarsa **tam dik ($90^\\circ$) köşe** yapıyorlar!"
        },
        {
          type: "story",
          title: "Neden Lineer Cebir Öğreniyoruz?",
          content:
            "Bir anlığına telefonunda kullandığın uygulamaları düşün: Netflix sana tam zevkine göre film öneriyor, bir 3B oyunda karakterin kameraya göre dönüp zıplıyor, mühendisler bir köprünün rüzgâra dayanıklılığını hesaplıyor, ekonomistler binlerce hissenin riskini modelliyor ve fizikçiler bir roketin yörüngesini çiziyor. Tüm bu farklı alanların arka planındaki ortak motor **Lineer Cebir**dir! Lineer cebir, tek bir sayıyla değil, aynı anda yüzlerce hatta milyonlarca sayıyla düzenli ve hızlı işlem yapmamızı sağlayan matematik dilidir."
        },
        {
          type: "concept",
          title: "Vektör Nedir? (Taşıyıcıdan Veri Profiline)",
          content:
            "\"Vektör\" kelimesi Latince **\"taşıyıcı\"** anlamına gelen *vector* sözcüğünden gelir; 19. yüzyılda William Rowan Hamilton ve Hermann Grassmann tarafından modern matematik diline kazandırılmıştır. Günlük hayatta tek bir sayı (skaler) bazen yetmez:\n\n• **Fizikte:** \"Araba saatte 80 km gidiyor\" demek sadece sürati (skaler) verir; \"Kuzeydoğuya saatte 80 km\" dediğinde yön de eklenir ve bir **vektör** elde edersin.\n• **Veri Biliminde:** Bir müşteriyi tek bir sayıyla tanımlayamazsın. Onu bir özellik listesiyle taşırsın: $\\vec{v} = [\\text{yaş}=25,\\; \\text{gelir}=50000,\\; \\text{harcama}=15000]$.\n• **Bilgisayar Grafiklerinde:** 3 boyutlu bir oyunda karakterin sahnedeki yeri $(x, y, z)$ üçlüsüyle temsil edilir.\n\nÖzetle vektör, hem geometride **yönü ve uzunluğu olan bir ok**, hem de veri biliminde **sıralı bir sayı listesi**dir."
        },
        {
          type: "formula",
          title: "Vektörün Matematiksel Tanımı ($\\mathbb{R}^n$)",
          latex:
            "\\vec{v} = (v_1, v_2, \\dots, v_n) \\in \\mathbb{R}^n \\qquad \\text{veya} \\qquad \\vec{v} = \\begin{bmatrix} v_1 \\\\ v_2 \\\\ \\vdots \\\\ v_n \\end{bmatrix}",
          explanation:
            "$n$ adet reel sayının belirli bir sırayla yazılmasıyla oluşan nesneye $n$-boyutlu vektör denir ve $\\mathbb{R}^n$ uzayının bir elemanıdır. Buradaki $v_1, v_2, \\dots, v_n$ sayılarına vektörün **bileşenleri** denir. Örneğin 2 boyutlu düzlemde ($\\mathbb{R}^2$) $\\vec{v} = (3, 2)$ vektörü, orijinden $(0,0)$ başlayıp sağa $3$ birim, yukarı $2$ birim gidilerek çizilen oktur."
        },
        {
          type: "concept",
          title: "Vektör Toplamı, Skalerle Çarpım ve Çıkarma",
          content:
            "Vektör işlemlerini bir hazine haritasında yürümek gibi düşünebilirsin:\n\n• **Vektör Toplamı ($\\vec{u} + \\vec{v}$):** Önce $\\vec{u}$ oku kadar yürü, sonra geldiğin ucun ucuna $\\vec{v}$ okunu ekleyip yürümeye devam et (buna uç uca ekleme veya **paralelkenar kuralı** denir). Cebirsel olarak aynı sıradaki bileşenleri toplarsın.\n• **Skaler ile Çarpım ($c\\vec{v}$):** Bir vektörü bir reel sayıyla ($c$) çarpmak onun boyunu ölçeklendirir. $c > 1$ ise ok uzar, $0 < c < 1$ ise kısalır. Eğer **$c < 0$** ise okun **yönü tamamen tersine döner** ($180^\\circ$ ters tarafa bakar)!\n• **Vektör Çıkarma ($\\vec{u} - \\vec{v}$):** Aslında yeni bir işlem değildir; $\\vec{v}$'yi $-1$ ile çarpıp yönünü ters çevirdikten sonra $\\vec{u}$ ile toplamaktır: $\\vec{u} - \\vec{v} = \\vec{u} + (-1)\\vec{v}$."
        },
        {
          type: "formula",
          title: "Temel Vektör İşlemleri",
          latex:
            "\\vec{u} + \\vec{v} = (u_1+v_1, \\dots, u_n+v_n), \\quad c\\vec{v} = (cv_1, \\dots, cv_n), \\quad \\vec{u} - \\vec{v} = (u_1-v_1, \\dots, u_n-v_n)",
          explanation:
            "Tüm temel işlemler bileşen bileşen yapılır. Toplama ve çıkarma yapabilmek için iki vektörün mutlaka **aynı boyutta** (ikisi de $\\mathbb{R}^n$'de) olması gerekir."
        },
        {
          type: "example",
          title: "İlk Vektör İşlemlerimiz",
          question:
            "$\\vec{u} = (3, 2)$ ve $\\vec{v} = (1, -4)$ vektörleri için $\\vec{u} + \\vec{v}$, $-2\\vec{u}$ ve $\\vec{u} - \\vec{v}$ vektörlerini bulunuz.",
          steps: [
            "Toplama için aynı sıradaki bileşenleri topla: $\\vec{u} + \\vec{v} = (3 + 1,\\; 2 + (-4)) = (4, -2)$.",
            "Skaler çarpım için her bileşeni $-2$ ile çarp: $-2\\vec{u} = (-2 \\cdot 3,\\; -2 \\cdot 2) = (-6, -4)$. Negatif skaler olduğu için yön tersine döndü ve boyu $2$ katına çıktı.",
            "Çıkarma için karşılıklı bileşenleri çıkar: $\\vec{u} - \\vec{v} = (3 - 1,\\; 2 - (-4)) = (2, 6)$."
          ],
          answer:
            "$\\vec{u} + \\vec{v} = (4, -2)$, $\\; -2\\vec{u} = (-6, -4)$, $\\; \\vec{u} - \\vec{v} = (2, 6)$."
        },
        {
          type: "visual",
          visualId: "vector-lab",
          title: "İnteraktif Vektör Laboratuvarı",
          description:
            "2B düzlemde iki vektörü sürükleyerek paralelkenar kuralıyla toplamlarını, skaler katlarını, normlarını, iç çarpımlarını ve aralarındaki açıyı canlı olarak gözlemle."
        },
        {
          type: "concept",
          title: "Norm (Uzunluk), Birim Vektör ve Mesafe",
          content:
            "Ortaokuldan hatırladığın Pisagor teoremini düşün: dik kenarları $3$ ve $4$ olan dik üçgenin hipotenüsü $\\sqrt{3^2 + 4^2} = 5$'tir. İşte **Norm** ($\\|\\vec{v}\\|$), Pisagor teoreminin $n$ boyuta genellenmiş halidir ve vektörün uzunluğunu verir.\n\n**Normun 3 Temel Özelliği:**\n1. **Negatif olamaz:** $\\|\\vec{v}\\| \\ge 0$ ve ancak $\\vec{v} = \\vec{0}$ ise $\\|\\vec{v}\\| = 0$ olur.\n2. **Ölçekleme (Homojenlik):** $\\|c\\vec{v}\\| = |c|\\|\\vec{v}\\|$ (dikkat: $c$ negatif bile olsa dışarı mutlak değerle pozitif çıkar!).\n3. **Üçgen Eşitsizliği:** $\\|\\vec{u} + \\vec{v}\\| \\le \\|\\vec{u}\\| + \\|\\vec{v}\\|$ (iki nokta arasındaki en kısa yol her zaman düz çizgidir).\n\n• **Birim Vektör ($\\hat{v}$):** Uzunluğu tam $1$ olan vektördür; sadece \"yön\" gösteren bir pusula ibresi gibidir. Sıfır olmayan herhangi bir vektörü kendi normuna bölerek elde edilir.\n• **İki Vektör Arası Mesafe:** İki nokta veya iki müşteri profili arasındaki Öklid uzaklığı, fark vektörünün normudur: $d(\\vec{u}, \\vec{v}) = \\|\\vec{u} - \\vec{v}\\|$."
        },
        {
          type: "formula",
          title: "Norm, Birim Vektör ve Mesafe Formülleri",
          latex:
            "\\|\\vec{v}\\| = \\sqrt{v_1^2 + v_2^2 + \\dots + v_n^2}, \\qquad \\hat{v} = \\frac{\\vec{v}}{\\|\\vec{v}\\|}, \\qquad d(\\vec{u}, \\vec{v}) = \\|\\vec{u} - \\vec{v}\\|",
          explanation:
            "Bir vektörü kendi uzunluğuna bölme işlemine **normalizasyon** denir. Elde edilen $\\hat{v}$ vektörü $\\vec{v}$ ile aynı yöndedir ve uzunluğu kesinlikle $\\|\\hat{v}\\| = 1$ olur."
        },
        {
          type: "example",
          title: "Norm, Birim Vektör ve Mesafe Hesabı",
          question:
            "$\\vec{v} = (3, 4)$ vektörünün normunu ve aynı yöndeki birim vektörü bulunuz. Ayrıca $\\vec{a} = (1, 2)$ ile $\\vec{b} = (4, 6)$ arasındaki mesafeyi hesaplayınız.",
          steps: [
            "Norm: $\\|\\vec{v}\\| = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$.",
            "Birim vektör: $\\hat{v} = \\frac{1}{5}(3, 4) = \\left(\\frac{3}{5}, \\frac{4}{5}\\right) = (0.6, 0.8)$. Kontrol: $\\sqrt{0.6^2 + 0.8^2} = \\sqrt{0.36 + 0.64} = 1$.",
            "Mesafe için önce farkı bul: $\\vec{a} - \\vec{b} = (1 - 4, 2 - 6) = (-3, -4)$.",
            "Farkın normunu al: $d(\\vec{a}, \\vec{b}) = \\sqrt{(-3)^2 + (-4)^2} = \\sqrt{9 + 16} = 5$."
          ],
          answer:
            "$\\|\\vec{v}\\| = 5$, $\\; \\hat{v} = (0.6, 0.8)$, $\\; d(\\vec{a}, \\vec{b}) = 5$."
        },
        {
          type: "concept",
          title: "İç Çarpım (Dot Product), Açı ve Diklik (Ortogonallik)",
          content:
            "İki vektörün birbirine ne kadar \"aynı yönde\" baktığını ölçmek için **İç Çarpım** (Dot Product) kullanırız. Karşılıklı bileşenleri çarpıp hepsini toplarız.\n\n**Çok kritik nokta:** İki vektörün iç çarpımı yeni bir vektör DEĞİL, tek bir **SKALER (gerçel sayı)** üretir!\n\nGeometrik olarak iç çarpım, aradaki açı $\\theta$ ile doğrudan bağlantılıdır: $\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\|\\|\\vec{v}\\|\\cos\\theta$.\n• $\\vec{u} \\cdot \\vec{v} > 0 \\implies$ Aradaki açı **dar** ($< 90^\\circ$), iki vektör benzer yönde.\n• $\\vec{u} \\cdot \\vec{v} = 0 \\implies$ Aradaki açı tam **$90^\\circ$**! Yani iki vektör birbirine **dik (ortogonal)**.\n• $\\vec{u} \\cdot \\vec{v} < 0 \\implies$ Aradaki açı **geniş** ($> 90^\\circ$), iki vektör zıt yönelimli."
        },
        {
          type: "formula",
          title: "İç Çarpım, Açı ve Diklik (Ortogonallik)",
          latex:
            "\\vec{u} \\cdot \\vec{v} = u_1v_1 + u_2v_2 + \\dots + u_nv_n = \\|\\vec{u}\\|\\|\\vec{v}\\|\\cos\\theta \\quad \\Longrightarrow \\quad \\cos\\theta = \\frac{\\vec{u} \\cdot \\vec{v}}{\\|\\vec{u}\\|\\|\\vec{v}\\|}",
          explanation:
            "Sıfır olmayan iki vektörün birbirine dik (ortogonal) olmasının gerek ve yeter şartı iç çarpımlarının sıfır olmasıdır: $\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0$."
        },
        {
          type: "warning",
          title: "İç Çarpım Sonucu Vektör Değildir!",
          content:
            "En sık yapılan hatalardan biri $(2, 3) \\cdot (4, 5)$ işlemini $(8, 15)$ şeklinde vektör olarak bırakmaktır. Unutma: Çarpımları mutlaka toplayıp **tek bir sayı** elde etmelisin! Doğrusu $2 \\cdot 4 + 3 \\cdot 5 = 8 + 15 = 23$'tür."
        },
        {
          type: "example",
          title: "Diklik Kontrolü ve İki Vektör Arasındaki Açı",
          question:
            "a) $\\vec{u} = (2, 3)$ ve $\\vec{v} = (-6, 4)$ vektörleri birbirine dik midir?\nb) $\\vec{a} = (1, 0)$ ve $\\vec{b} = (1, 1)$ vektörleri arasındaki $\\theta$ açısını bulunuz.",
          steps: [
            "a) İç çarpımı hesapla: $\\vec{u} \\cdot \\vec{v} = (2)(-6) + (3)(4) = -12 + 12 = 0$. Sonuç $0$ olduğu için $\\vec{u} \\perp \\vec{v}$ (evet, diktirler!).",
            "b) Önce iç çarpım: $\\vec{a} \\cdot \\vec{b} = (1)(1) + (0)(1) = 1$.",
            "Normları bul: $\\|\\vec{a}\\| = \\sqrt{1^2 + 0^2} = 1$ ve $\\|\\vec{b}\\| = \\sqrt{1^2 + 1^2} = \\sqrt{2}$.",
            "Açı formülüne yerleştir: $\\cos\\theta = \\frac{1}{1 \\cdot \\sqrt{2}} = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\implies \\theta = 45^\\circ$."
          ],
          answer:
            "a) Evet, $\\vec{u} \\cdot \\vec{v} = 0$ olduğundan diktirler. b) Aradaki açı $\\theta = 45^\\circ$'dir."
        },
        {
          type: "tip",
          title: "Veri Biliminde Kosinüs Benzerliği",
          content:
            "Arama motorları ve öneri sistemleri, iki dokümanın ya da iki kullanıcının birbirine ne kadar benzediğini tam olarak $\\cos\\theta = \\frac{\\vec{u} \\cdot \\vec{v}}{\\|\\vec{u}\\|\\|\\vec{v}\\|}$ formülüyle ölçer. $\\cos\\theta$ değeri $1$'e ne kadar yakınsa iki profil o kadar benzerdir!"
        }
      ],
      quiz: [
        {
          id: "q-h10-b1-1",
          question:
            "$\\vec{u} = (2, -1)$ ve $\\vec{v} = (-3, 4)$ vektörleri için $2\\vec{u} - \\vec{v}$ vektörü aşağıdakilerden hangisidir?",
          options: ["$(7, -6)$", "$(1, 2)$", "$(7, 2)$", "$(-1, -6)$"],
          correctIndex: 0,
          explanation:
            "Önce $2\\vec{u} = (4, -2)$ bulunur. Ardından $2\\vec{u} - \\vec{v} = (4 - (-3),\\; -2 - 4) = (7, -6)$ elde edilir."
        },
        {
          id: "q-h10-b1-2",
          question:
            "$\\vec{v} = (6, -8)$ vektörünün normu $\\|\\vec{v}\\|$ ve aynı yöndeki birim vektörü $\\hat{v}$ aşağıdakilerden hangisidir?",
          options: [
            "$\\|\\vec{v}\\| = 10$ ve $\\hat{v} = (0.6, -0.8)$",
            "$\\|\\vec{v}\\| = 14$ ve $\\hat{v} = (6/14, -8/14)$",
            "$\\|\\vec{v}\\| = 100$ ve $\\hat{v} = (0.06, -0.08)$",
            "$\\|\\vec{v}\\| = 10$ ve $\\hat{v} = (0.6, 0.8)$"
          ],
          correctIndex: 0,
          explanation:
            "$\\|\\vec{v}\\| = \\sqrt{6^2 + (-8)^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$. Birim vektör $\\hat{v} = \\frac{1}{10}(6, -8) = (0.6, -0.8)$ olur."
        },
        {
          id: "q-h10-b1-3",
          question:
            "$\\vec{u} = (1, -2, 3)$ ve $\\vec{v} = (4, 5, -1)$ vektörlerinin iç çarpımı $\\vec{u} \\cdot \\vec{v}$ kaçtır?",
          options: ["$(4, -10, -3)$", "$-9$", "$17$", "$-3$"],
          correctIndex: 1,
          explanation:
            "İç çarpım skaler bir sayı verir: $(1)(4) + (-2)(5) + (3)(-1) = 4 - 10 - 3 = -9$."
        },
        {
          id: "q-h10-b1-4",
          question:
            "$\\vec{a} = (3, k)$ ve $\\vec{b} = (4, -6)$ vektörlerinin birbirine dik (ortogonal) olması için $k$ kaç olmalıdır?",
          options: ["$-2$", "$2$", "$0$", "$4$"],
          correctIndex: 1,
          explanation:
            "Diklik şartı $\\vec{a} \\cdot \\vec{b} = 0$'dır. $3(4) + k(-6) = 0 \\implies 12 - 6k = 0 \\implies k = 2$."
        },
        {
          id: "q-h10-b1-5",
          question:
            "Normun ölçekleme özelliğine göre $\\|\\vec{v}\\| = 5$ ise $\\|-3\\vec{v}\\|$ değeri kaçtır?",
          options: ["$-15$", "$15$", "$2$", "$45$"],
          correctIndex: 1,
          explanation:
            "$\\|c\\vec{v}\\| = |c|\\|\\vec{v}\\|$ özelliğinden $\\|-3\\vec{v}\\| = |-3| \\cdot 5 = 3 \\cdot 5 = 15$. Uzunluk asla negatif olamaz!"
        }
      ]
    },
    {
      id: "h10-b2",
      number: "Bölüm 2",
      title: "Lineer Kombinasyon ve Span (Germe)",
      summary:
        "Eldeki vektörleri farklı sayılarla çarpıp toplayarak yeni vektörler üretmeyi (lineer kombinasyon) ve bu şekilde ulaşılabilen tüm noktaların kümesini (Span / Germe) geometrik olarak keşfediyoruz.",
      blocks: [
        {
          type: "eli5",
          title: "En Basit Haliyle (5 Yaşındaki Biri İçin): Elindeki Oklarla Nereye Ulaşabilirsin?",
          content: "Sadece **doğu** ve **kuzey** yönünde yürüyebildiğini düşün. \"3 adım doğuya + 2 adım kuzeye\" yürümek bir **lineer kombinasyondur**! Peki yürüyerek **haritanın nerelerine** ulaşabilirsin? İşte ulaşabildiğin tüm yerlerin kümesine **Span (germe)** denir!\n• Sadece ileri–geri gidebiliyorsan (1 ok) → **tek bir çizgide** kalırsın.\n• Hem sağa–sola hem ileri–geri (paralel olmayan 2 ok) → **tüm odayı (düzlemi)** gezersin!"
        },
        {
          type: "story",
          title: "Yemek Tarifi ve Renk Karıştırma Benzetmesi",
          content:
            "Elinde sadece iki ana boya rengi (sarı ve mavi) olduğunu düşün. 2 ölçek sarı + 1 ölçek mavi karıştırırsan fıstık yeşili, 1 ölçek sarı + 3 ölçek mavi karıştırırsan koyu deniz yeşili elde edersin. Aynı şekilde bir yemek tarifinde malzemelerin miktarlarını (katsayılarını) değiştirerek bambaşka tatlar yaratırsın. İşte lineer cebirde elindeki vektörleri farklı reel sayılarla çarpıp toplayarak yeni bir vektör elde etmeye **Lineer Kombinasyon** denir!"
        },
        {
          type: "formula",
          title: "Lineer Kombinasyon Tanımı",
          latex:
            "\\vec{w} = c_1\\vec{v}_1 + c_2\\vec{v}_2 + \\dots + c_k\\vec{v}_k, \\qquad c_1, c_2, \\dots, c_k \\in \\mathbb{R}",
          explanation:
            "Buradaki $c_1, c_2, \\dots, c_k$ sayılarına **skaler katsayılar** (ağırlıklar) denir. Katsayılar pozitif, negatif veya sıfır olabilir."
        },
        {
          type: "example",
          title: "Lineer Kombinasyon Hesaplama ve Oluşturma",
          question:
            "$\\vec{v}_1 = (1, 2)$ ve $\\vec{v}_2 = (3, -1)$ vektörleri için $c_1 = 2$ ve $c_2 = -1$ katsayılarıyla oluşan $\\vec{w} = c_1\\vec{v}_1 + c_2\\vec{v}_2$ lineer kombinasyonunu bulunuz.",
          steps: [
            "Önce her vektörü kendi katsayısıyla çarp: $2\\vec{v}_1 = 2(1, 2) = (2, 4)$ ve $(-1)\\vec{v}_2 = -1(3, -1) = (-3, 1)$.",
            "Elde edilen vektörleri topla: $\\vec{w} = (2, 4) + (-3, 1) = (2 - 3,\\; 4 + 1) = (-1, 5)$."
          ],
          answer: "$\\vec{w} = (-1, 5)$ vektörü, $\\vec{v}_1$ ve $\\vec{v}_2$'nin bir lineer kombinasyonudur."
        },
        {
          type: "concept",
          title: "Span (Germe) Nedir? — Ulaşabileceğin Tüm Evren",
          content:
            "Katsayılara ($c_1, c_2, \\dots, c_k$) aklına gelebilecek **tüm reel sayıları** verdiğinde elde edebileceğin **bütün** lineer kombinasyonların kümesine **Span (Germe)** denir.\n\nGeometrik olarak elindeki vektörlerle uzayda nerelere ulaşabileceğini gösterir:\n• **$\\mathbb{R}^2$'de tek bir sıfır olmayan vektör ($\\vec{v}_1$):** Sadece o vektörün doğrultusunda ileri-geri gidebilirsin $\\implies$ Orijinden geçen bir **doğru**.\n• **$\\mathbb{R}^2$'de paralel olmayan 2 vektör:** İki bağımsız yönün var $\\implies$ Tüm 2B düzlemi (**$\\mathbb{R}^2$**) gerersin!\n• **$\\mathbb{R}^2$'de paralel (aynı doğrultuda) 2 vektör:** Örneğin $\\vec{v}_1 = (1, 1)$ ve $\\vec{v}_2 = (2, 2)$. İkinci vektör birincinin $2$ katıdır, yani sana yeni bir yön kazandırmaz! Hâlâ aynı **doğru** üzerinde hapissin.\n• **$\\mathbb{R}^3$'te paralel olmayan 2 vektör:** Orijinden geçen sonsuz bir **düzlem** gerer.\n• **$\\mathbb{R}^3$'te aynı düzlemde olmayan (düzlemsel olmayan) 3 vektör:** Tüm 3B uzayı (**$\\mathbb{R}^3$**) gerer!"
        },
        {
          type: "formula",
          title: "Span (Germe) Kümesi",
          latex:
            "\\text{Span}\\{\\vec{v}_1, \\vec{v}_2, \\dots, \\vec{v}_k\\} = \\{ c_1\\vec{v}_1 + c_2\\vec{v}_2 + \\dots + c_k\\vec{v}_k \\mid c_1, \\dots, c_k \\in \\mathbb{R} \\}",
          explanation:
            "Orijin ($\\vec{0}$) her zaman Span kümesinin içindedir çünkü tüm katsayıları $c_1 = c_2 = \\dots = c_k = 0$ seçebiliriz."
        },
        {
          type: "visual",
          visualId: "span-lab",
          title: "İnteraktif Span (Germe) Laboratuvarı",
          description:
            "İki vektörü değiştirerek $c_1\\vec{v}_1 + c_2\\vec{v}_2$ kombinasyonlarının tüm 2B düzlemi mi kapladığını, yoksa iki vektör paralel olduğunda tek bir doğruya mı çöktüğünü canlı olarak keşfet."
        },
        {
          type: "warning",
          title: "2 Vektör Her Zaman Düzlemi Germez!",
          content:
            "$\\mathbb{R}^2$'de iki vektörün olması tüm düzlemi germeye yetmez! Eğer bir vektör diğerinin skaler katıysa — örneğin $(1, 1)$ ve $(2, 2)$ veya $(2, -4)$ ve $(-1, 2)$ — bu iki vektör **paraleldir** ve Span'ları tüm düzlem değil, yalnızca orijinden geçen bir **doğrudur**."
        },
        {
          type: "example",
          title: "Bir Vektör Span Kümesinin İçinde mi?",
          question:
            "$S = \\text{Span}\\{(1, 1), (2, 2)\\}$ kümesini düşünelim. $\\vec{a} = (-5, -5)$ ve $\\vec{b} = (3, 4)$ vektörleri $S$ kümesinin içinde midir?",
          steps: [
            "Önce $(2, 2) = 2(1, 1)$ olduğuna dikkat et. Yani her lineer kombinasyon $c_1(1, 1) + c_2(2, 2) = (c_1 + 2c_2)(1, 1)$ biçimindedir; iki bileşeni daima birbirine eşit olan $(t, t)$ noktaları elde edilir ($y = x$ doğrusu).",
            "$\\vec{a} = (-5, -5)$ için iki bileşen eşittir: $(-5)(1, 1) + 0(2, 2) = (-5, -5)$. Yani $\\vec{a} \\in S$.",
            "$\\vec{b} = (3, 4)$ için birinci bileşen $3$, ikinci bileşen $4$'tür ($3 \\neq 4$). Hiçbir $c_1, c_2$ seçimiyle $(3, 4)$ elde edilemez. Yani $\\vec{b} \\notin S$."
          ],
          answer: "$\\vec{a} = (-5, -5)$ Span içindedir, ancak $\\vec{b} = (3, 4)$ Span içinde değildir."
        }
      ],
      quiz: [
        {
          id: "q-h10-b2-1",
          question:
            "$\\vec{v}_1 = (2, 0)$ ve $\\vec{v}_2 = (0, 3)$ vektörleri için $3\\vec{v}_1 - 2\\vec{v}_2$ lineer kombinasyonu hangisidir?",
          options: ["$(6, -6)$", "$(6, 6)$", "$(5, 1)$", "$(-6, 6)$"],
          correctIndex: 0,
          explanation:
            "$3(2, 0) - 2(0, 3) = (6, 0) - (0, 6) = (6, -6)$."
        },
        {
          id: "q-h10-b2-2",
          question:
            "$\\mathbb{R}^2$ uzayında $\\vec{v}_1 = (1, 1)$ ve $\\vec{v}_2 = (2, 2)$ vektörlerinin Span'ı (germesi) geometrik olarak nedir?",
          options: [
            "Tüm $\\mathbb{R}^2$ düzlemi",
            "Orijinden geçen bir doğru",
            "Sadece iki nokta",
            "Bir kare bölge"
          ],
          correctIndex: 1,
          explanation:
            "$\\vec{v}_2 = 2\\vec{v}_1$ olduğundan iki vektör paraleldir ve yeni bir yön eklemezler. Bu yüzden Span'ları yalnızca orijinden geçen $y = x$ doğrusudur."
        },
        {
          id: "q-h10-b2-3",
          question:
            "$\\mathbb{R}^3$ uzayında sıfır olmayan ve birbirine paralel olmayan 2 vektörün Span'ı geometrik olarak ne oluşturur?",
          options: [
            "Tüm $\\mathbb{R}^3$ uzayı",
            "Orijinden geçen bir doğru",
            "Orijinden geçen bir düzlem",
            "Sadece orijin noktası"
          ],
          correctIndex: 2,
          explanation:
            "3B uzayda paralel olmayan 2 vektör, orijinden geçen 2 boyutlu bir düzlem gerer. Tüm $\\mathbb{R}^3$'ü germek için aynı düzlemde olmayan 3 vektör gerekir."
        },
        {
          id: "q-h10-b2-4",
          question:
            "Aşağıdaki vektörlerden hangisi $\\text{Span}\\{(1, 3)\\}$ kümesinin bir elemanıdır?",
          options: ["$(2, 5)$", "$(-3, -9)$", "$(3, 1)$", "$(1, -3)$"],
          correctIndex: 1,
          explanation:
            "$\\text{Span}\\{(1, 3)\\}$, $(1, 3)$ vektörünün tüm skaler katlarından oluşur. $(-3) \\cdot (1, 3) = (-3, -9)$ olduğundan $(-3, -9)$ bu kümededir."
        }
      ]
    },
    {
      id: "h10-b3",
      number: "Bölüm 3",
      title: "Matrislerin Dünyası",
      summary:
        "Sayıların dikdörtgen tabloları olan matrisleri, boyut kuralını ($m \\times n$), özel matris türlerini, matris işlemlerini ve transpoz (devrik) matrisin 4 altın özelliğini öğreniyoruz.",
      blocks: [
        {
          type: "eli5",
          title: "En Basit Haliyle (5 Yaşındaki Biri İçin): Düzenli Yumurta Kutusu!",
          content: "Bir **matris**, sayıların düzenli raflara (satırlara ve sütunlara) konduğu bir **yumurta kutusu veya Excel tablosudur**!\n• Yatay sıralar **satır**, dikey sıralar **sütun**dur. Önce satır, sonra sütun söylenir ($2 \\times 3$ = 2 satır, 3 sütun).\n• **Birim matris ($I$):** Normal sayılardaki **1** gibidir — çarpsan da değişmez.\n• **Transpoz ($A^T$):** Kutuyu yan çevirmektir — yatay satırlar dikey sütun olur!"
        },
        {
          type: "story",
          title: "Excel Tablosundan Matrise",
          content:
            "Bir sınıftaki öğrencilerin vize, final ve proje notlarını tuttuğun bir Excel tablosu düşün. Her yatay satır bir öğrenciyi, her dikey sütun bir not türünü gösterir. Tablonun başlıklarını kaldırıp sadece o düzenli dikdörtgen sayı ızgarasını köşeli parantez içine aldığında elde ettiğin matematiksel yapıya **Matris** denir!"
        },
        {
          type: "formula",
          title: "Matris Tanımı, Boyutu ($m \\times n$) ve Eleman Gösterimi ($a_{ij}$)",
          latex:
            "A = \\begin{bmatrix} a_{11} & a_{12} & \\cdots & a_{1n} \\\\ a_{21} & a_{22} & \\cdots & a_{2n} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ a_{m1} & a_{m2} & \\cdots & a_{mn} \\end{bmatrix}_{m \\times n}",
          explanation:
            "$m$ tane satır ve $n$ tane sütundan oluşan matrisin boyutu **$m \\times n$** (\"$m$'ye $n$'lik\") olarak yazılır. $a_{ij}$ gösterimi matrisin **$i$. satır, $j$. sütunundaki** elemanı ifade eder."
        },
        {
          type: "tip",
          title: "Boyut Okuma Kuralı: Önce SATIR, Sonra SÜTUN!",
          content:
            "Matrislerde en temel kural her zaman **Önce Satır, Sonra Sütun**dur (kısaca **Sa-Sü** veya İngilizce *Row × Column* — **RC**). Örneğin $2 \\times 3$ boyutlu bir matrisin **2 satırı** ve **3 sütunu** vardır; $a_{23}$ elemanı 2. satır, 3. sütundadır."
        },
        {
          type: "concept",
          title: "7 Temel Özel Matris Türü",
          content:
            "Lineer cebirde karşına sıkça çıkacak özel karakterli matrisler:\n\n• **Kare Matris ($n \\times n$):** Satır sayısı sütun sayısına eşittir ($2\\times 2$, $3\\times 3$ gibi). Sol üstten sağ alta inen $a_{11}, a_{22}, \\dots, a_{nn}$ elemanlarına **ana köşegen** denir.\n• **Köşegen (Diyagonal) Matris:** Ana köşegen dışındaki tüm elemanları $0$ olan kare matristir.\n• **Birim Matris ($I$ veya $I_n$):** Ana köşegeninde sadece $1$, diğer her yerde $0$ bulunan köşegen matristir. Sayılardaki $1$ gibidir — matris çarpımında **etkisiz elemandır** ($AI = IA = A$).\n• **Sıfır Matris ($0$):** Tüm elemanları $0$ olan matristir. Sayılardaki $0$ gibidir — toplamada **etkisiz elemandır** ($A + 0 = A$).\n• **Simetrik Matris:** Ana köşegene göre ayna görüntüsü olan kare matristir: $A^T = A$, yani her $i, j$ için $a_{ij} = a_{ji}$.\n• **Üst Üçgen Matris:** Ana köşegenin **altındaki** tüm elemanları $0$ olan kare matristir.\n• **Alt Üçgen Matris:** Ana köşegenin **üstündeki** tüm elemanları $0$ olan kare matristir."
        },
        {
          type: "formula",
          title: "Özel Matris Örnekleri",
          latex:
            "I_3 = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}, \\quad D = \\begin{bmatrix} 5 & 0 \\\\ 0 & -3 \\end{bmatrix}, \\quad S = \\begin{bmatrix} 2 & 7 \\\\ 7 & 4 \\end{bmatrix}, \\quad U = \\begin{bmatrix} 1 & 4 & 2 \\\\ 0 & 3 & 5 \\\\ 0 & 0 & 6 \\end{bmatrix}",
          explanation:
            "Soldan sağa: $3 \\times 3$ Birim Matris ($I_3$), $2 \\times 2$ Köşegen Matris ($D$), $2 \\times 2$ Simetrik Matris ($S$, çünkü $a_{12} = a_{21} = 7$) ve $3 \\times 3$ Üst Üçgen Matris ($U$)."
        },
        {
          type: "concept",
          title: "Matris İşlemleri: Toplama, Çıkarma ve Skaler Çarpım",
          content:
            "• **Toplama ve Çıkarma ($A \\pm B$):** İki matrisi toplayabilmek veya çıkarabilmek için **boyutlarının birebir aynı olması** ($m \\times n$ ve $m \\times n$) şarttır! Aynı konumdaki elemanlar toplanır veya çıkarılır: $(A \\pm B)_{ij} = a_{ij} \\pm b_{ij}$.\n• **Skaler ile Çarpım ($cA$):** Bir matrisi $c$ reel sayısıyla çarpmak, matrisin **her bir elemanını** tek tek $c$ ile çarpmaktır: $(cA)_{ij} = c \\cdot a_{ij}$."
        },
        {
          type: "example",
          title: "Matris Toplama ve Skaler Çarpım",
          question:
            "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 5 & -1 \\\\ 0 & 2 \\end{bmatrix}$ matrisleri için $A + B$ ve $2A - B$ matrislerini bulunuz.",
          steps: [
            "İki matris de $2 \\times 2$ boyutunda olduğu için toplama ve çıkarma yapılabilir.",
            "$A + B = \\begin{bmatrix} 1+5 & 2+(-1) \\\\ 3+0 & 4+2 \\end{bmatrix} = \\begin{bmatrix} 6 & 1 \\\\ 3 & 6 \\end{bmatrix}$.",
            "Önce $2A = \\begin{bmatrix} 2 & 4 \\\\ 6 & 8 \\end{bmatrix}$ hesaplanır.",
            "Sonra $2A - B = \\begin{bmatrix} 2-5 & 4-(-1) \\\\ 6-0 & 8-2 \\end{bmatrix} = \\begin{bmatrix} -3 & 5 \\\\ 6 & 6 \\end{bmatrix}$."
          ],
          answer:
            "$A + B = \\begin{bmatrix} 6 & 1 \\\\ 3 & 6 \\end{bmatrix}$ ve $2A - B = \\begin{bmatrix} -3 & 5 \\\\ 6 & 6 \\end{bmatrix}$."
        },
        {
          type: "concept",
          title: "Transpoz (Devrik) Matris ($A^T$)",
          content:
            "Bir matrisin **satırlarını sütun, sütunlarını satır** haline getirme işlemine **Transpoz (Devrik)** alma denir ve $A^T$ ile gösterilir. Yani 1. satır artık 1. sütun, 2. satır artık 2. sütun olur.\n\nEğer $A$ matrisi $m \\times n$ boyutundaysa, $A^T$ matrisi **$n \\times m$** boyutunda olur ve her eleman için $(A^T)_{ij} = a_{ji}$ eşitliği sağlanır."
        },
        {
          type: "formula",
          title: "Transpozun 4 Temel Özelliği",
          latex:
            "(A^T)^T = A, \\qquad (A + B)^T = A^T + B^T, \\qquad (cA)^T = cA^T, \\qquad (AB)^T = B^T A^T",
          explanation:
            "1) İki kez devrik almak matrisi kendine döndürür. 2) Toplamın devriği devriklerin toplamıdır. 3) Skaler dışarı aynen çıkar. 4) **Çarpımın devriği alınırken matrislerin sırası tersine döner!** (Önce çorap sonra ayakkabı giyersin, çıkarırken önce ayakkabı sonra çorap çıkarırsın!)"
        },
        {
          type: "warning",
          title: "$(AB)^T$ Tuzağına Dikkat!",
          content:
            "Çarpımın transpozu kesinlikle $A^T B^T$ DEĞİLDİR! Doğrusu her zaman **$(AB)^T = B^T A^T$** şeklindedir. Sınavlarda en sık sorulan ve puan kaybettiren özellik budur."
        },
        {
          type: "visual",
          visualId: "matrix-transpose-lab",
          title: "İnteraktif Matris Transpoz Laboratuvarı",
          description:
            "Matrisin boyutunu ve elemanlarını değiştirerek satırların nasıl sütunlara dönüştüğünü ve $(A^T)_{ij} = a_{ji}$ eşleşmesini canlı olarak incele."
        },
        {
          type: "example",
          title: "Transpoz Alma ve Simetri Testi",
          question:
            "$A = \\begin{bmatrix} 1 & 4 & -2 \\\\ 0 & 5 & 3 \\end{bmatrix}$ matrisinin transpozunu ($A^T$) bulunuz ve boyutunu belirtiniz.",
          steps: [
            "$A$ matrisi $2$ satır ve $3$ sütundan oluştuğu için $2 \\times 3$ boyutundadır. Dolayısıyla $A^T$ matrisi $3 \\times 2$ boyutunda olacaktır.",
            "$A$'nın 1. satırı $[1,\\; 4,\\; -2]$, $A^T$'nin 1. sütunu olur.",
            "$A$'nın 2. satırı $[0,\\; 5,\\; 3]$, $A^T$'nin 2. sütunu olur."
          ],
          answer:
            "$A^T = \\begin{bmatrix} 1 & 0 \\\\ 4 & 5 \\\\ -2 & 3 \\end{bmatrix}_{3 \\times 2}$."
        }
      ],
      quiz: [
        {
          id: "q-h10-b3-1",
          question:
            "$A = \\begin{bmatrix} 2 & -1 & 7 \\\\ 4 & 0 & 9 \\end{bmatrix}$ matrisinin boyutu ve $a_{23}$ elemanı sırasıyla nedir?",
          options: [
            "$2 \\times 3$ ve $9$",
            "$3 \\times 2$ ve $9$",
            "$2 \\times 3$ ve $-1$",
            "$3 \\times 2$ ve $4$"
          ],
          correctIndex: 0,
          explanation:
            "Önce satır sonra sütun! Matrisin 2 satırı ve 3 sütunu vardır ($2 \\times 3$). $a_{23}$ ise 2. satır, 3. sütundaki elemandır, yani $9$."
        },
        {
          id: "q-h10-b3-2",
          question:
            "Aşağıdaki matrislerden hangisi **simetrik** bir matristir?",
          options: [
            "$\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$",
            "$\\begin{bmatrix} 5 & -3 \\\\ -3 & 8 \\end{bmatrix}$",
            "$\\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{bmatrix}$",
            "$\\begin{bmatrix} 0 & 4 \\\\ -4 & 0 \\end{bmatrix}$"
          ],
          correctIndex: 1,
          explanation:
            "Simetrik matris kare olmalı ve $A^T = A$ ($a_{ij} = a_{ji}$) koşulunu sağlamalıdır. $\\begin{bmatrix} 5 & -3 \\\\ -3 & 8 \\end{bmatrix}$ matrisinde $a_{12} = a_{21} = -3$ olduğu için simetriktir."
        },
        {
          id: "q-h10-b3-3",
          question:
            "$A$ matrisi $2 \\times 3$, $B$ matrisi $3 \\times 2$ boyutundadır. $A + B$ işlemi hakkında ne söylenebilir?",
          options: [
            "Sonuç $2 \\times 2$ boyutunda bir matristir.",
            "Sonuç $3 \\times 3$ boyutunda bir matristir.",
            "Tanımsızdır, çünkü boyutları eşit değildir.",
            "Sonuç $5 \\times 5$ boyutunda bir matristir."
          ],
          correctIndex: 2,
          explanation:
            "Matris toplaması yapılabilmesi için iki matrisin satır ve sütun sayıları birebir aynı olmalıdır. $2 \\times 3$ ile $3 \\times 2$ toplanamaz (ama $A + B^T$ toplanabilir!)."
        },
        {
          id: "q-h10-b3-4",
          question:
            "Çarpımları tanımlı iki $A$ ve $B$ matrisi için $(AB)^T$ ifadesi aşağıdakilerden hangisine her zaman eşittir?",
          options: ["$A^T B^T$", "$B^T A^T$", "$(BA)^T$", "$A B^T$"],
          correctIndex: 1,
          explanation:
            "Transpozun 4. özelliğine göre çarpımın transpozu alınırken sıra tersine döner: $(AB)^T = B^T A^T$."
        },
        {
          id: "q-h10-b3-5",
          question:
            "Ana köşegeninin **altındaki** tüm elemanları sıfır olan kare matrise ne ad verilir?",
          options: [
            "Alt üçgen matris",
            "Üst üçgen matris",
            "Sıfır matris",
            "Simetrik matris"
          ],
          correctIndex: 1,
          explanation:
            "Ana köşegenin altındaki tüm elemanlar $0$ ise sıfır olmayan elemanlar üst üçgende toplanmıştır; bu matrise **üst üçgen matris** denir."
        }
      ]
    },
    {
      id: "h10-b4",
      number: "Bölüm 4",
      title: "Veri Biliminde Matrisler",
      summary:
        "Gerçek dünya verilerinin matris olarak nasıl saklandığını; görüntü işleme, doğal dil işleme, tavsiye sistemleri ve makine öğrenmesindeki matris modellerini keşfediyoruz.",
      blocks: [
        {
          type: "eli5",
          title: "En Basit Haliyle (5 Yaşındaki Biri İçin): Fotoğraf da Bir Sayı Tablosudur!",
          content: "Telefondaki siyah–beyaz bir fotoğrafı büyüteçle çok yaklaştırırsan minik kareler (pikseller) görürsün. Her karede **0 (simsiyah)** ile **255 (bembeyaz)** arasında tek bir sayı yazar! Yani kedi fotoğrafı da, Netflix'teki film puan tablosu da, yapay zekâya verdiğin müşteri tablosu da aslında kocaman bir **matristir**."
        },
        {
          type: "story",
          title: "Her Veri Seti Aslında Bir Matristir",
          content:
            "Telefonunun fotoğraf galerisini açtığında, Spotify'da yeni bir şarkı keşfettiğinde ya da bir yapay zekâ modeline soru sorduğunda arka planda çalışan şey hep aynıdır: dev boyutlu **matrisler**! Veri biliminde bir problemi bilgisayara anlatmanın ilk adımı, veriyi düzenli bir matrise dönüştürmektir."
        },
        {
          type: "concept",
          title: "Veri Tablosu Kuralı: Satırlar ve Sütunlar",
          content:
            "Veri biliminde evrensel bir sözleşme vardır:\n• **Satırlar = Gözlemler (Örnekler):** Her satır bir öğrenciyi, bir müşteriyi, bir hastayı veya bir evi temsil eder.\n• **Sütunlar = Özellikler (Değişkenler):** Her sütun yaş, gelir, vize notu, metrekare gibi ölçülen bir niteliği gösterir.\n\nÖrneğin $1000$ müşterinin $8$ farklı özelliğini (yaş, gelir, aylık harcama vb.) tutan bir veri tabanı, tam olarak $1000 \\times 8$ boyutunda bir matristir."
        },
        {
          type: "concept",
          title: "Veri Biliminde Matrislerin 4 Büyük Uygulaması",
          content:
            "• **1. Görüntü İşleme (Piksel Matrisi):** Gri tonlamalı (siyah-beyaz) bir dijital fotoğraf, her hücresinde **$0$ (tam siyah)** ile **$255$ (tam beyaz)** arasında parlaklık değeri tutan bir matristir. $1080 \\times 1920$ çözünürlüklü bir görüntüde 2 milyondan fazla piksel sayısı vardır. (Renkli görüntülerde Kırmızı, Yeşil ve Mavi kanallar için 3 ayrı matris kullanılır.)\n• **2. Doğal Dil İşleme (Kelime-Doküman Matrisi):** Bilgisayarlar kelimeleri doğrudan anlamaz. Satırların dokümanları (e-postalar, yorumlar), sütunların ise sözlükteki kelimeleri temsil ettiği bir matris kurulur; her hücrede o kelimenin o dokümanda kaç kez geçtiği yazar.\n• **3. Tavsiye Sistemleri (Kullanıcı-Ürün Puan Matrisi):** Netflix, Spotify veya e-ticaret sitelerinde satırlar kullanıcıları, sütunlar filmleri/ürünleri gösterir. Hücrelerde $1$–$5$ arası puanlar vardır; kullanıcının henüz izlemediği filmlerdeki boş hücreler lineer cebir yöntemleriyle tahmin edilir.\n• **4. Makine Öğrenmesi ($X$ ve $\\vec{y}$):** Gözetimli öğrenmede girdiler **$X$ özellik matrisi** ($n \\times p$), tahmin edilmek istenen sonuçlar ise **$\\vec{y}$ hedef vektörü** ($n \\times 1$) olarak saklanır."
        },
        {
          type: "formula",
          title: "Makine Öğrenmesinde Özellik Matrisi ($X$) ve Hedef Vektörü ($\\vec{y}$)",
          latex:
            "X = \\begin{bmatrix} x_{11} & x_{12} & \\cdots & x_{1p} \\\\ x_{21} & x_{22} & \\cdots & x_{2p} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ x_{n1} & x_{n2} & \\cdots & x_{np} \\end{bmatrix}_{n \\times p}, \\qquad \\vec{y} = \\begin{bmatrix} y_1 \\\\ y_2 \\\\ \\vdots \\\\ y_n \\end{bmatrix}_{n \\times 1}",
          explanation:
            "Burada $n$ toplam gözlem (örnek) sayısını, $p$ ise özellik (değişken) sayısını gösterir. Örneğin $500$ evin $3$ özelliğine (metrekare, oda sayısı, bina yaşı) bakarak fiyatını tahmin ediyorsak $X$ matrisi $500 \\times 3$, ev fiyatları $\\vec{y}$ vektörü ise $500 \\times 1$ boyutundadır."
        },
        {
          type: "visual",
          visualId: "pixel-matrix-lab",
          title: "İnteraktif Piksel Matrisi Laboratuvarı",
          description:
            "0 (siyah) ile 255 (beyaz) arasındaki matris hücrelerini değiştirerek sayıların nasıl bir dijital görüntüye dönüştüğünü, parlaklık (+skaler), kontrast (×skaler) ve transpoz işlemlerinin görüntüyü nasıl etkilediğini dene!"
        },
        {
          type: "example",
          title: "Öğrenci Veri Matrisini Okuma",
          question:
            "3 öğrencinin sırasıyla [Vize, Final, Proje] notlarını gösteren $X = \\begin{bmatrix} 70 & 85 & 90 \\\\ 60 & 75 & 80 \\\\ 95 & 90 & 100 \\end{bmatrix}$ matrisinde boyut nedir, $x_{23}$ neyi ifade eder ve 1. sütun neyi temsil eder?",
          steps: [
            "Matrisin 3 satırı (3 öğrenci) ve 3 sütunu (3 not türü) vardır; boyutu $3 \\times 3$'tür.",
            "$x_{23}$ elemanı 2. satır, 3. sütundadır: 2. öğrencinin Proje notudur ve değeri $80$'dir.",
            "1. sütun $\\begin{bmatrix} 70 \\\\ 60 \\\\ 95 \\end{bmatrix}$ tüm öğrencilerin Vize notlarını temsil eden vektördür."
          ],
          answer:
            "Boyut $3 \\times 3$; $x_{23} = 80$ (2. öğrencinin proje notu); 1. sütun sınıfın vize notlarıdır."
        },
        {
          type: "tip",
          title: "Fotoğraf Filtreleri = Matris İşlemleri!",
          content:
            "Bir fotoğrafın parlaklığını artırmak piksel matrisinin her elemanına sabit bir sayı eklemek, negatifini almak $255 - M$ işlemini uygulamak, fotoğrafı yan çevirmek ise matrisin transpozunu ($M^T$) almakla doğrudan ilişkilidir!"
        }
      ],
      quiz: [
        {
          id: "q-h10-b4-1",
          question:
            "Bir hastanede $250$ hastanın $6$ farklı kan tahlili sonucu standart veri bilimi matrisi $X$ olarak kaydediliyor. $X$ matrisinin boyutu ne olur?",
          options: ["$6 \\times 250$", "$250 \\times 6$", "$250 \\times 250$", "$6 \\times 6$"],
          correctIndex: 1,
          explanation:
            "Veri biliminde satırlar gözlemleri (250 hasta), sütunlar özellikleri (6 tahlil) temsil eder. Önce satır sonra sütun kuralıyla boyut $250 \\times 6$ olur."
        },
        {
          id: "q-h10-b4-2",
          question:
            "8-bit gri tonlamalı bir dijital görüntü matrisinde $0$ ve $255$ değerleri sırasıyla neyi temsil eder?",
          options: [
            "$0$ = tam beyaz, $255$ = tam siyah",
            "$0$ = tam siyah, $255$ = tam beyaz",
            "$0$ = kırmızı, $255$ = mavi",
            "$0$ = şeffaf, $255$ = gri"
          ],
          correctIndex: 1,
          explanation:
            "Gri tonlamalı piksel matrislerinde $0$ hiç ışık olmadığını (tam siyah), $255$ ise maksimum parlaklığı (tam beyaz) gösterir."
        },
        {
          id: "q-h10-b4-3",
          question:
            "Bir makine öğrenmesi probleminde $400$ evin $5$ özelliğine göre satış fiyatı tahmin edilecektir. Özellik matrisi $X$ ve hedef vektörü $\\vec{y}$ boyutları sırasıyla nedir?",
          options: [
            "$X: 400 \\times 5$, $\\; \\vec{y}: 400 \\times 1$",
            "$X: 5 \\times 400$, $\\; \\vec{y}: 5 \\times 1$",
            "$X: 400 \\times 5$, $\\; \\vec{y}: 5 \\times 1$",
            "$X: 400 \\times 1$, $\\; \\vec{y}: 400 \\times 5$"
          ],
          correctIndex: 0,
          explanation:
            "Her ev bir satırdır ($n = 400$). 5 özellik olduğundan $X$ matrisi $400 \\times 5$, her evin 1 hedef fiyatı olduğundan $\\vec{y}$ vektörü $400 \\times 1$ boyutundadır."
        },
        {
          id: "q-h10-b4-4",
          question:
            "Netflix gibi bir tavsiye sistemindeki Kullanıcı-Film puan matrisinde satırlar ve sütunlar genellikle neleri temsil eder?",
          options: [
            "Satırlar = kullanıcılar, Sütunlar = filmler",
            "Satırlar = pikseller, Sütunlar = renkler",
            "Satırlar = kelimeler, Sütunlar = harfler",
            "Satırlar = tarihler, Sütunlar = saatler"
          ],
          correctIndex: 0,
          explanation:
            "Tavsiye sistemlerinde satırlar kullanıcıları, sütunlar ise ürünleri/filmleri temsil eder; hücrelerde kullanıcıların verdiği puanlar yer alır."
        }
      ]
    }
  ],
  mistakes: [
    {
      title: "1. Farklı Boyutlu Vektör veya Matrisleri Toplamaya Çalışmak",
      wrong:
        "$(1, 2) + (3, 4, 5)$ işlemini yapmaya çalışmak veya $2 \\times 3$'lük bir matrisle $3 \\times 2$'lik bir matrisi toplamak.",
      right:
        "Toplama ve çıkarma yalnızca birebir aynı boyuttaki vektörler ($\\mathbb{R}^n$) veya aynı boyutlu matrisler ($m \\times n$) arasında tanımlıdır."
    },
    {
      title: "2. İç Çarpım (Dot Product) Sonucunu Vektör Olarak Bırakmak",
      wrong:
        "$(2, 3) \\cdot (4, 5) = (8, 15)$ şeklinde yeni bir vektör yazmak.",
      right:
        "İç çarpım her zaman tek bir **skaler (sayı)** üretir: $(2, 3) \\cdot (4, 5) = 2 \\cdot 4 + 3 \\cdot 5 = 8 + 15 = 23$."
    },
    {
      title: "3. Satır ve Sütun Sırasını Karıştırmak ($m \\times n$ ve $a_{ij}$)",
      wrong:
        "$2 \\times 3$ matrisi 2 sütun 3 satır sanmak ya da $a_{23}$ elemanı için 3. satır, 2. sütuna bakmak.",
      right:
        "Her zaman **önce satır, sonra sütun**! $2 \\times 3$ matris 2 satır ve 3 sütundan oluşur; $a_{23}$ elemanı 2. satır, 3. sütundadır."
    },
    {
      title: "4. Çarpımın Transpozunda Sırayı Tersine Çevirmeyi Unutmak",
      wrong:
        "$(AB)^T = A^T B^T$ yazmak.",
      right:
        "Çarpımın transpozu alınırken matrislerin sırası mutlaka tersine döner: **$(AB)^T = B^T A^T$**."
    },
    {
      title: "5. Normda Mutlak Değeri veya Paralel Vektörlerin Span'ını Unutmak",
      wrong:
        "$\\|-3\\vec{v}\\| = -3\\|\\vec{v}\\|$ yazmak veya paralel $(1, 1)$ ve $(2, 2)$ vektörlerinin tüm $\\mathbb{R}^2$'yi gerdiğini düşünmek.",
      right:
        "Norm asla negatif olamaz: $\\|c\\vec{v}\\| = |c|\\|\\vec{v}\\|$ (yani $\\|-3\\vec{v}\\| = 3\\|\\vec{v}\\|$). Paralel iki vektörün Span'ı ise düzlem değil, yalnızca bir doğrudur."
    }
  ],
  cheatSheet: [
    {
      name: "Vektör Toplamı ve Çıkarma",
      formula: "$\\vec{u} \\pm \\vec{v} = (u_1 \\pm v_1, \\dots, u_n \\pm v_n)$",
      note: "Aynı boyutta ($\\mathbb{R}^n$) olmalılar; bileşen bileşen yapılır."
    },
    {
      name: "Skaler ile Çarpım",
      formula: "$c\\vec{v} = (cv_1, \\dots, cv_n)$",
      note: "$c > 0$ aynı yön, $c < 0$ zıt yön ($180^\\circ$ döner)."
    },
    {
      name: "Norm (Vektör Uzunluğu)",
      formula: "$\\|\\vec{v}\\| = \\sqrt{v_1^2 + v_2^2 + \\dots + v_n^2}$",
      note: "$\\|\\vec{v}\\| \\ge 0$, $\\|c\\vec{v}\\| = |c|\\|\\vec{v}\\|$, $\\|\\vec{u}+\\vec{v}\\| \\le \\|\\vec{u}\\| + \\|\\vec{v}\\|$."
    },
    {
      name: "Birim Vektör (Normalizasyon)",
      formula: "$\\hat{v} = \\frac{\\vec{v}}{\\|\\vec{v}\\|}$",
      note: "$\\vec{v} \\neq \\vec{0}$ için aynı yönde ve uzunluğu $1$ olan vektör."
    },
    {
      name: "İki Vektör Arası Mesafe",
      formula: "$d(\\vec{u}, \\vec{v}) = \\|\\vec{u} - \\vec{v}\\| = \\sqrt{\\sum_{i=1}^{n}(u_i - v_i)^2}$",
      note: "Öklid uzaklığı — fark vektörünün normu."
    },
    {
      name: "İç Çarpım (Dot Product)",
      formula: "$\\vec{u} \\cdot \\vec{v} = \\sum_{i=1}^{n} u_i v_i = \\|\\vec{u}\\|\\|\\vec{v}\\|\\cos\\theta$",
      note: "Sonuç vektör değil, daima bir **skaler (sayı)**dır."
    },
    {
      name: "İki Vektör Arasındaki Açı",
      formula: "$\\cos\\theta = \\frac{\\vec{u} \\cdot \\vec{v}}{\\|\\vec{u}\\|\\|\\vec{v}\\|}$",
      note: "Veri biliminde Kosinüs Benzerliği olarak da kullanılır."
    },
    {
      name: "Diklik (Ortogonallik)",
      formula: "$\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0$",
      note: "Sıfır olmayan iki vektör arasındaki açı $90^\\circ$ ise iç çarpım $0$'dır."
    },
    {
      name: "Lineer Kombinasyon",
      formula: "$\\vec{w} = c_1\\vec{v}_1 + c_2\\vec{v}_2 + \\dots + c_k\\vec{v}_k$",
      note: "$c_i \\in \\mathbb{R}$ katsayılarıyla vektörleri ölçekleyip toplama."
    },
    {
      name: "Span (Germe)",
      formula: "$\\text{Span}\\{\\vec{v}_1, \\dots, \\vec{v}_k\\} = \\{\\sum c_i\\vec{v}_i \\mid c_i \\in \\mathbb{R}\\}$",
      note: "Tüm olası lineer kombinasyonların kümesi (doğru, düzlem veya uzay)."
    },
    {
      name: "Matris Boyutu ve Elemanı",
      formula: "$A = [a_{ij}]_{m \\times n}$",
      note: "Önce satır ($m$, $i$), sonra sütun ($n$, $j$)."
    },
    {
      name: "Matris Toplama ve Skaler Çarpım",
      formula: "$(A \\pm B)_{ij} = a_{ij} \\pm b_{ij}, \\quad (cA)_{ij} = c \\cdot a_{ij}$",
      note: "Toplama/çıkarma için $A$ ve $B$ aynı boyutta ($m \\times n$) olmalıdır."
    },
    {
      name: "Transpoz (Devrik) Matris",
      formula: "$(A^T)_{ij} = a_{ji}$",
      note: "$A$ boyutu $m \\times n$ ise $A^T$ boyutu $n \\times m$ olur."
    },
    {
      name: "Transpozun 4 Özelliği",
      formula: "$(A^T)^T=A,\\; (A+B)^T=A^T+B^T,\\; (cA)^T=cA^T,\\; (AB)^T=B^T A^T$",
      note: "Çarpımın transpozunda sıra tersine döner!"
    },
    {
      name: "Simetrik ve Birim Matris",
      formula: "$A^T = A \\; (\\text{Simetrik}), \\qquad AI = IA = A \\; (\\text{Birim } I_n)$",
      note: "Her ikisi de kare ($n \\times n$) matristir."
    }
  ],
  resources: [
  "Strang, G. (2016). Introduction to Linear Algebra, 5th ed. Wellesley-Cambridge Press — Bölüm 1.1: Vektörler ve Lineer Kombinasyonlar (s. 1–10)",
  "Strang, G. (2016) — Bölüm 1.2: İç Çarpım ve Uzunluk (s. 11–20)",
  "Strang, G. (2016) — Bölüm 1.3: Matrisler ve İşlemler (s. 21–35)",
  "Hass, J., Heil, C., Weir, M. D. (2018). Thomas' Calculus, 14th ed. Pearson — Bölüm 12.1–12.3: Vektörler ve Uzay Geometrisi"
],
  nextWeek: {
  "title": "Hafta 11: Matris Çarpımı ve Lineer Sistemler",
  "bullets": [
    "Matris çarpımı ($satır \\times sütun$)",
    "Matris çarpımının özellikleri",
    "Birim matrisin rolü",
    "$Ax = b$ gösterimi",
    "Lineer denklem sistemleri",
    "Gauss eliminasyonuna hazırlık"
  ]
}
};
