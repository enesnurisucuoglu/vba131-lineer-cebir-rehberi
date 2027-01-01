window.VBA131_DATA = window.VBA131_DATA || {};
window.VBA131_DATA.hafta11Konu = {
  id: "hafta11",
  title: "Hafta 11: Matris Çarpımı ve Lineer Sistemler",
  subtitle: "Prof. Dr. Atila GÖKTAŞ — Ostim Teknik Üniversitesi, VBA 131 Matematik I",
  intro:
    "Hoş geldin! Geçen hafta matrislerin ne olduğunu, nasıl toplandığını ve bir sayıyla nasıl ölçeklendiğini öğrendin. Bu hafta ise lineer cebirin gerçek kalbine giriyoruz: Matris Çarpımı! İlk bakışta biraz garip görünebilir; çünkü iki matrisi basitçe karşılıklı elemanları çarparak çarpmıyoruz. Ama bunun çok derin ve harika bir sebebi var: Matris çarpımı, yüzlerce denklemi tek satıra sığdırmanın, şekilleri uzayda döndürmenin ve yapay zeka modellerini çalıştırmanın evrensel dilidir. Hiç ön bilgin yokmuş gibi, günlük hayat örnekleriyle adım adım ilerleyeceğiz.",
  objectives: [
    "Matris çarpımının neden var olduğunu ve boyut uyumluluk kuralını ($m \\times n$ ve $n \\times p$) hatasız uygulayabilmek.",
    "Matris çarpımını 3 farklı bakış açısıyla (Satır-Sütun, Sütun-Satır ve Lineer Kombinasyon) yorumlayabilmek.",
    "Matris çarpımının birleşme, dağılma, birim matris özelliklerini ve değişme/sıfır çarpım tuzaklarını ayırt edebilmek.",
    "Bir lineer denklem sistemini $Ax = b$ matris formunda yazıp sütun uzayı (Column Space) gözüyle çözüm varlığını yorumlayabilmek.",
    "2B döndürme matrisiyle ($R$) matris çarpımının geometrik anlamını kavrayabilmek.",
    "Transpoz kurallarını (özellikle $(AB)^T = B^T A^T$), simetrik matrisleri, $A^T A$ Gram matrisini ve veri bilimindeki ($y = Wx + b$, $\\hat{y} = Xw$) kullanımlarını anlayabilmek."
  ],
  sections: [
    {
      id: "h11-b1",
      number: "Bölüm 1",
      title: "Matris Çarpımı (Lineer Cebirin Kalbi)",
      summary:
        "İki matris ne zaman çarpılabilir, nasıl çarpılır ve bu işlemin 3 farklı anlamı nedir?",
      blocks: [
        {
          type: "eli5",
          title: "En Basit Haliyle (5 Yaşındaki Biri İçin): Alışveriş Fişi Çarpmak!",
          content: "Bir fırında 1 ekmek 10 TL, 1 simit 15 TL. Sen **2 ekmek ve 3 simit** alırsan hesabı nasıl yaparsın? $(2 \\times 10) + (3 \\times 15) = 65$ TL!\nİşte **Matris Çarpımı**, yüzlerce müşterinin fişini tek seferde hesaplamaktır: **soldaki satır** ile **sağdaki sütunu** eşleştirip çarpıp toplarsın. Ama unutma: yan yana gelen iki kutunun **iç sayıları eşit** olmalıdır ($(m \\times n) \\cdot (n \\times p)$)!"
        },
        {
          type: "story",
          title: "Kafede Sipariş ve Maliyet Hesabı",
          content:
            "Bir kahve zincirinin **2 şubesi** (A ve B) olduğunu düşünelim. Her şubede gün boyunca satılan Espresso, Latte ve Kruvasan adetlerini bir tabloya ($A$ matrisi) yazalım. Başka bir tabloda ise ($B$ matrisi) her bir ürünün **Satış Fiyatı** ve **Maliyeti** olsun.\n\nA şubesinin toplam cirosunu bulmak için ne yaparsın? A şubesindeki Espresso adedini Espresso fiyatıyla, Latte adedini Latte fiyatıyla, Kruvasan adedini Kruvasan fiyatıyla çarpıp **toplarsın**! İşte bu 'satırla sütunu eşleştirip çarp ve topla' işlemi, tam olarak **matris çarpımının** ta kendisidir. Tek bir $AB$ çarpımıyla tüm şubelerin hem cirosunu hem maliyetini tek hamlede bulursun."
        },
        {
          type: "concept",
          title: "Neden Matris Çarpımı Bu Kadar Önemli?",
          content:
            "Matris çarpımı sadece okulda sınav sorusu çözmek için uydurulmuş bir kural değildir; modern teknolojinin motorudur:\n- **Geometrik Dönüşümler:** Bilgisayar oyunlarında ve 3B animasyonlarda bir karakteri döndürmek, büyütmek veya yansıtmak matris çarpımıyla yapılır.\n- **Lineer Denklem Sistemleri:** 1000 bilinmeyenli bir mühendislik sistemini tek satırda $Ax = b$ olarak yazmamızı sağlar.\n- **Yapay Sinir Ağları:** Derin öğrenme modellerinde her katman, gelen veriyi dev bir ağırlık matrisiyle çarpar.\n- **Graf Teorisi ve Sosyal Ağlar:** Bir ağın komşuluk matrisini kendisiyle çarptığında ($A^2, A^3$), iki kişi arasında 2 veya 3 adımda kaç farklı yol olduğunu bulursun.\n- **Kuantum Mekaniği:** Kuantum bilgisayarlarda kapılar (matrisler), kübit durumlarını matris çarpımıyla dönüştürür."
        },
        {
          type: "concept",
          title: "Boyut Kuralı: Domino Taşı Benzetmesi",
          content:
            "Her iki matrisi birbiriyle çarpamazsın! Tıpkı domino taşlarının sadece **birbirine değen uçlarındaki sayılar eşitse** birleşebilmesi gibi, $A$ ve $B$ matrislerinin çarpılabilmesi için **$A$'nın sütun sayısı, $B$'nin satır sayısına eşit olmalıdır.**\n\nKısaca kuralımız şu: **İç boyutlar eşit olmalı, dış boyutlar sonucun boyutunu verir!**\nEğer $A$ matrisi $2 \\times 3$ ve $B$ matrisi $3 \\times 4$ ise, içteki $3$'ler tutar (domino birleşir!) ve sonuç $AB$ matrisi dıştaki sayılar olan $2 \\times 4$ boyutunda olur. Ama $B \\cdot A$ yapmaya kalkarsan $(3 \\times 4) \\cdot (2 \\times 3)$ olur; içteki $4$ ve $2$ tutmadığı için **$BA$ tanımsızdır!**"
        },
        {
          type: "formula",
          title: "Matris Çarpımı Boyut Kuralı",
          latex: "A_{m \\times n} \\cdot B_{n \\times p} = (AB)_{m \\times p}",
          explanation:
            "İç boyutlar ($n$ ve $n$) mutlaka eşit olmalıdır. Ortaya çıkan çarpım matrisi $AB$'nin boyutu, dıştaki boyutlar olan $m \\times p$ olur."
        },
        {
          type: "warning",
          title: "Sakın Karıştırma: Eleman Eleman Çarpım DEĞİLDİR!",
          content:
            "Matris toplamada aynı konumdaki elemanları topluyorduk. Yeni başlayanların en sık düştüğü hata, çarpımda da sadece $a_{11} \\cdot b_{11}$ yapıp geçmektir. **Hayır!** Standart matris çarpımı eleman eleman yapılmaz (eleman eleman çarpım 'Hadamard çarpımı' denen bambaşka bir işlemdir)."
        },
        {
          type: "concept",
          title: "Matris Çarpımına 3 Farklı Bakış Açısı",
          content:
            "Aynı $AB$ çarpımını 3 farklı gözlükle görebilirsin. Üçü de **birebir aynı sonucu** verir ama farklı problemlerde farklı gözlükler hayat kurtarır:\n\n1. **Satır-Sütun Yöntemi (Klasik / İç Çarpım):** Sonuç matrisinin $(i, j)$ konumundaki elemanını bulmak için $A$'nın $i$. satırı ile $B$'nin $j$. sütununun **iç çarpımını (nokta çarpım)** alırsın. Elle hesap yaparken en çok bunu kullanırız.\n2. **Sütun-Satır Yöntemi (Dış Çarpım):** $A$'nın $k$. sütununu ($m \\times 1$) alıp $B$'nin $k$. satırıyla ($1 \\times p$) çarparsın; bu sana $m \\times p$ boyutunda bir katman matrisi verir. Tüm $k=1,\\dots,n$ için bu katmanları topladığında $AB$'yi elde edersin. (Veri sıkıştırma ve yapay zekada çok değerlidir.)\n3. **Lineer Kombinasyon Yorumu ($Ax$):** Bir $A$ matrisini bir $x$ sütun vektörüyle çarptığında ($Ax$), aslında $A$'nın sütun vektörlerini ($v_1, v_2, \\dots, v_n$) alıp $x$'in elemanlarıyla ($x_1, x_2, \\dots, x_n$) ağırlıklandırarak topluyorsun!"
        },
        {
          type: "formula",
          title: "1. Bakış: Satır-Sütun (İç Çarpım) Formülü",
          latex: "(AB)_{ij} = \\sum_{k=1}^{n} a_{ik} b_{kj} = a_{i1}b_{1j} + a_{i2}b_{2j} + \\dots + a_{in}b_{nj}",
          explanation:
            "Sonuç matrisinin $i$. satır, $j$. sütunundaki sayı; $A$'nın $i$. satırı ile $B$'nin $j$. sütununun karşılıklı çarpımlarının toplamıdır."
        },
        {
          type: "formula",
          title: "2. Bakış: Sütun-Satır (Dış Çarpım) Formülü",
          latex: "AB = \\sum_{k=1}^{n} (A\\text{'nın } k.\\text{ sütunu}) \\cdot (B\\text{'nin } k.\\text{ satırı})",
          explanation:
            "Her $k$ adımı bir sütun vektörü ($m \\times 1$) ile bir satır vektörünün ($1 \\times p$) çarpımıdır ve $m \\times p$ boyutunda bir matris üretir. Bunların toplamı $AB$'yi verir."
        },
        {
          type: "formula",
          title: "3. Bakış: Lineer Kombinasyon Yorumu (Ax)",
          latex: "Ax = x_1 v_1 + x_2 v_2 + \\dots + x_n v_n",
          explanation:
            "Burada $v_1, v_2, \\dots, v_n$ vektörleri $A$ matrisinin sütunlarıdır. $Ax$ çarpımı, $A$'nın sütunlarının $x$ ağırlıklarıyla oluşturulmuş lineer kombinasyonudur."
        },
        {
          type: "example",
          title: "Adım Adım Matris Çarpımı (Hem Satır-Sütun Hem Sütun-Satır)",
          question:
            "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 2 & 0 \\\\ 1 & 5 \\end{bmatrix}$ matrisleri için $AB$ çarpımını hesaplayalım ve $x = \\begin{bmatrix} 2 \\\\ -1 \\end{bmatrix}$ için $Ax$'i lineer kombinasyon olarak bulalım.",
          steps: [
            "**Boyut kontrolü:** $A$ ($2 \\times 2$) ve $B$ ($2 \\times 2$). İç boyutlar eşit ($2 = 2$), sonuç $2 \\times 2$ olacak.",
            "**Satır-Sütun (Klasik) Yöntem:**\n- $(AB)_{11}$ (1. satır $\\cdot$ 1. sütun): $1 \\cdot 2 + 2 \\cdot 1 = 2 + 2 = 4$\n- $(AB)_{12}$ (1. satır $\\cdot$ 2. sütun): $1 \\cdot 0 + 2 \\cdot 5 = 0 + 10 = 10$\n- $(AB)_{21}$ (2. satır $\\cdot$ 1. sütun): $3 \\cdot 2 + 4 \\cdot 1 = 6 + 4 = 10$\n- $(AB)_{22}$ (2. satır $\\cdot$ 2. sütun): $3 \\cdot 0 + 4 \\cdot 5 = 0 + 20 = 20$",
            "**Sütun-Satır (Dış Çarpım) Kontrolü:**\n- $k=1$: $\\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix} \\begin{bmatrix} 2 & 0 \\end{bmatrix} = \\begin{bmatrix} 2 & 0 \\\\ 6 & 0 \\end{bmatrix}$\n- $k=2$: $\\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix} \\begin{bmatrix} 1 & 5 \\end{bmatrix} = \\begin{bmatrix} 2 & 10 \\\\ 4 & 20 \\end{bmatrix}$\n- Toplam: $\\begin{bmatrix} 2+2 & 0+10 \\\\ 6+4 & 0+20 \\end{bmatrix} = \\begin{bmatrix} 4 & 10 \\\\ 10 & 20 \\end{bmatrix}$. Birebir aynı!",
            "**Lineer Kombinasyon ($Ax$):** $A$'nın sütunları $v_1 = \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix}$ ve $v_2 = \\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix}$ olsun. O halde:\n$Ax = 2 \\begin{bmatrix} 1 \\\\ 3 \\end{bmatrix} + (-1) \\begin{bmatrix} 2 \\\\ 4 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 6 \\end{bmatrix} + \\begin{bmatrix} -2 \\\\ -4 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 2 \\end{bmatrix}$."
          ],
          answer:
            "$AB = \\begin{bmatrix} 4 & 10 \\\\ 10 & 20 \\end{bmatrix}$ ve $Ax = \\begin{bmatrix} 0 \\\\ 2 \\end{bmatrix}$"
        },
        {
          type: "visual",
          visualId: "matmul-lab",
          title: "İnteraktif Matris Çarpımı Laboratuvarı",
          description:
            "Sayıları değiştir ve sonuç matrisindeki herhangi bir hücreye tıklayarak $A$'nın ilgili satırı ile $B$'nin ilgili sütununun nasıl iç çarpım yaptığını adım adım canlı izle!"
        },
        {
          type: "tip",
          title: "Sınavda Hata Yapmamak İçin Altın Taktik",
          content:
            "Çarpma işlemine başlamadan önce mutlaka matrislerin altına boyutlarını yaz: $(m \\times n)(n \\times p)$. Önce içteki sayıların eşit olduğunu onayla, sonra sonuç için boş bir $m \\times p$ iskelet çiz. Her hücreyi doldururken sol elinin parmağını $A$'nın satırında, sağ elinin parmağını $B$'nin sütununda gezdirmek işlem hatasını sıfıra indirir!"
        }
      ],
      quiz: [
        {
          id: "q-h11-b1-1",
          question:
            "$A$ matrisi $3 \\times 5$ ve $B$ matrisi $5 \\times 2$ boyutunda ise, $AB$ çarpımı tanımlı mıdır ve boyutu nedir?",
          options: [
            "Tanımlıdır, boyutu $3 \\times 2$ olur.",
            "Tanımlıdır, boyutu $5 \\times 5$ olur.",
            "Tanımlıdır, boyutu $2 \\times 3$ olur.",
            "Tanımsızdır, çünkü boyutlar aynı değildir."
          ],
          correctIndex: 0,
          explanation:
            "Domino kuralı: $(3 \\times 5) \\cdot (5 \\times 2)$ işleminde iç boyutlar eşittir ($5 = 5$), bu yüzden çarpım tanımlıdır. Dış boyutlar sonucun boyutunu verir: $3 \\times 2$."
        },
        {
          id: "q-h11-b1-2",
          question:
            "$A = \\begin{bmatrix} 2 & 1 \\\\ 0 & 3 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 4 & -1 \\\\ 2 & 5 \\end{bmatrix}$ için $AB$ matrisinin $(2, 1)$ konumundaki elemanı $(AB)_{21}$ kaçtır?",
          options: ["$6$", "$10$", "$15$", "$0$"],
          correctIndex: 0,
          explanation:
            "$(AB)_{21}$ elemanı, $A$'nın 2. satırı $[0, 3]$ ile $B$'nin 1. sütunu $[4, 2]^T$'nin iç çarpımıdır: $0 \\cdot 4 + 3 \\cdot 2 = 0 + 6 = 6$."
        },
        {
          id: "q-h11-b1-3",
          question:
            "Lineer kombinasyon yorumuna göre $Ax$ çarpımı aşağıdakilerden hangisine eşittir?",
          options: [
            "$A$'nın sütun vektörlerinin $x$ elemanlarıyla ağırlıklandırılmış toplamına",
            "$A$'nın satırlarının $x$ ile eleman eleman çarpımına",
            "$A$'nın köşegen elemanlarının $x$ ile toplamına",
            "$x$'in elemanlarının karelerinin toplamına"
          ],
          correctIndex: 0,
          explanation:
            "$Ax = x_1 v_1 + x_2 v_2 + \\dots + x_n v_n$ formülü gereği $Ax$, $A$'nın sütun vektörlerinin $x$'in bileşenleriyle oluşturulmuş lineer kombinasyonudur."
        },
        {
          id: "q-h11-b1-4",
          question:
            "$A$ ($4 \\times 2$) ve $B$ ($3 \\times 4$) matrisleri verildiğinde aşağıdakilerden hangisi doğrudur?",
          options: [
            "$BA$ tanımlıdır ve boyutu $3 \\times 2$'dir; $AB$ tanımsızdır.",
            "$AB$ tanımlıdır ve boyutu $4 \\times 4$'tür; $BA$ tanımsızdır.",
            "Hem $AB$ hem $BA$ tanımlıdır.",
            "İkisi de tanımsızdır."
          ],
          correctIndex: 0,
          explanation:
            "$AB$ için $(4 \\times 2)(3 \\times 4)$ iç boyutları tutmaz ($2 \\neq 3$), yani $AB$ tanımsızdır. $BA$ için $(3 \\times 4)(4 \\times 2)$ iç boyutlar tutar ($4 = 4$) ve sonuç $3 \\times 2$ olur."
        }
      ]
    },
    {
      id: "h11-b2",
      number: "Bölüm 2",
      title: "Matris Çarpımının Özellikleri (ve Tuzakları!)",
      summary:
        "Sayılarla alışık olduğumuz hangi kurallar matrislerde hâlâ geçerli, hangileri tamamen bozuluyor?",
      blocks: [
        {
          type: "eli5",
          title: "En Basit Haliyle (5 Yaşındaki Biri İçin): Önce Çorap Sonra Ayakkabı!",
          content: "Normal sayılarda $2 \\times 3 = 3 \\times 2$ aynıdır. Ama **matrislerde sıra ÇOK ÖNEMLİDİR ($AB \\neq BA$)!** Sabah **önce çorap, sonra ayakkabı** giymekle **önce ayakkabı, sonra çorap** giymek hiç aynı şey değildir!\nÜstelik iki sıfırdan farklı matris çarpıldığında **sıfır matrisi** çıkabilir — sayılarda olmayan sihirli bir sürpriz!"
        },
        {
          type: "story",
          title: "Çorap ve Ayakkabı Giymek: Sıra Neden Her Şeydir?",
          content:
            "Normal sayılarda $3 \\times 5 = 5 \\times 3$ olduğu için beynimiz çarpma işleminde sıranın önemsiz olduğuna alışmıştır. Ama matrisler sadece sayı değil, birer **işlemdir (eylemdir)**.\n\nSabah evden çıkarken yaptığın iki eylemi düşün: $A$ = 'çorap giy', $B$ = 'ayakkabı giy'. Önce çorap sonra ayakkabı giymekle, önce ayakkabı sonra ayakkabının üstüne çorap giymek aynı sonucu verir mi? Tabii ki hayır! İşte matris çarpımında da **sıra her şeydir**; genel olarak $AB \\neq BA$!"
        },
        {
          type: "concept",
          title: "Matris Çarpımında GEÇERLİ Olan Güvenli Özellikler",
          content:
            "Boyutların uyumlu olduğu her durumda şu 4 temel özellik her zaman geçerlidir:\n- **Birleşme Özelliği (Associativity):** $(AB)C = A(BC)$. Çarpma sırasını **bozmadığın sürece** parantezleri istediğin yere kaydırabilirsin! Önce $AB$'yi çarpıp sonra $C$ ile çarpmakla, önce $BC$'yi çarpıp soldan $A$ ile çarpmak aynı sonucu verir.\n- **Dağılma Özelliği (Distributivity):** $A(B + C) = AB + AC$ (soldan dağılma) ve $(A + B)C = AC + BC$ (sağdan dağılma). Dikkat: $A$ soldaysa dağılınca da **solda**, $C$ sağdaysa dağılınca da **sağda** kalmalıdır!\n- **Birim Matrisin Rolü ($I$):** $AI = IA = A$. Birim matris $I$ (köşegeni $1$, diğer yerleri $0$), sayılardaki **$1$** gibidir; hangi matrisi çarparsa çarpsın onu hiç değiştirmez.\n- **Sıfır Matrisinin Rolü ($0$):** $A0 = 0A = 0$. Sıfır matrisi, sayılardaki **$0$** gibi yutan elemandır."
        },
        {
          type: "formula",
          title: "Matris Çarpımının Temel Cebirsel Özellikleri",
          latex: "(AB)C = A(BC), \\qquad A(B+C) = AB + AC, \\qquad (A+B)C = AC + BC, \\qquad AI = IA = A",
          explanation:
            "Parantezlerin yeri değişebilir (birleşme) ve toplama üzerine soldan/sağdan dağılma yapılabilir; ancak matrislerin soldan sağa sırası asla kafaya göre değiştirilemez."
        },
        {
          type: "warning",
          title: "1. Büyük Tuzak: Değişme Özelliği YOKTUR (AB ≠ BA)",
          content:
            "İki matris kare ve aynı boyutta olsa bile, çoğu zaman $AB \\neq BA$ olur! Hatta bazen $AB$ tanımlı olduğu halde $BA$ hiç tanımlı olmayabilir (örneğin $A$ $2 \\times 3$, $B$ $3 \\times 4$ ise). $AB = BA$ olması çok özel bir durumdur (bu durumda $A$ ve $B$ 'değişmeli / commuting' matrislerdir)."
        },
        {
          type: "example",
          title: "Karşı Örnek: AB ≠ BA Olduğunu Gözünle Gör",
          question:
            "$A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$ için $AB$ ile $BA$'yı karşılaştıralım.",
          steps: [
            "**$AB$'yi hesaplayalım:**\n$AB = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix} = \\begin{bmatrix} 1(0)+2(1) & 1(1)+2(0) \\\\ 3(0)+4(1) & 3(1)+4(0) \\end{bmatrix} = \\begin{bmatrix} 2 & 1 \\\\ 4 & 3 \\end{bmatrix}$ (Dikkat et: $A$'nın **sütunları** yer değiştirdi!)",
            "**$BA$'yı hesaplayalım:**\n$BA = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix} \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} = \\begin{bmatrix} 0(1)+1(3) & 0(2)+1(4) \\\\ 1(1)+0(3) & 1(2)+0(4) \\end{bmatrix} = \\begin{bmatrix} 3 & 4 \\\\ 1 & 2 \\end{bmatrix}$ (Bu kez $A$'nın **satırları** yer değiştirdi!)",
            "**Karşılaştırma:** $\\begin{bmatrix} 2 & 1 \\\\ 4 & 3 \\end{bmatrix} \\neq \\begin{bmatrix} 3 & 4 \\\\ 1 & 2 \\end{bmatrix}$ olduğundan $AB \\neq BA$."
          ],
          answer: "$AB = \\begin{bmatrix} 2 & 1 \\\\ 4 & 3 \\end{bmatrix} \\neq \\begin{bmatrix} 3 & 4 \\\\ 1 & 2 \\end{bmatrix} = BA$"
        },
        {
          type: "warning",
          title: "2. Büyük Tuzak: AB = 0 Olması A = 0 veya B = 0 Gerektirmez!",
          content:
            "Gerçek sayılarda $a \\cdot b = 0$ ise mutlaka ya $a = 0$ ya da $b = 0$'dır. **Matrislerde bu kural BOZULUR!** İki tane sıfırdan tamamen farklı (sıfır olmayan) matrisi çarpıp sonuç olarak koskoca bir **Sıfır Matrisi** ($0$) elde edebilirsin.\n\nBenzer şekilde, **sadeleştirme kuralı da genel olarak çalışmaz**: $AB = AC$ (ve $A \\neq 0$) olması, $B = C$ olmasını garantilemez!"
        },
        {
          type: "example",
          title: "Sıfır Olmayan İki Matrisin Çarpımı Nasıl Sıfır Olur?",
          question:
            "$A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 0 & 0 \\\\ 0 & 1 \\end{bmatrix}$ matrislerinin çarpımını bulalım.",
          steps: [
            "Açıkça $A \\neq 0$ (çünkü $(1,1)$ elemanı $1$) ve $B \\neq 0$ (çünkü $(2,2)$ elemanı $1$).",
            "Şimdi $AB$'yi çarpalım:\n- $(AB)_{11} = 1 \\cdot 0 + 0 \\cdot 0 = 0$\n- $(AB)_{12} = 1 \\cdot 0 + 0 \\cdot 1 = 0$\n- $(AB)_{21} = 0 \\cdot 0 + 0 \\cdot 0 = 0$\n- $(AB)_{22} = 0 \\cdot 0 + 0 \\cdot 1 = 0$",
            "Sonuç olarak $AB = \\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix} = 0$ çıktı! Çünkü $A$'nın sıfır olmayan tek elemanı 1. sütunda, $B$'nin sıfır olmayan tek elemanı ise 2. satırda; iç çarpımlarda hiç karşılaşmıyorlar!"
          ],
          answer: "$A \\neq 0$ ve $B \\neq 0$ olduğu halde $AB = 0$."
        },
        {
          type: "tip",
          title: "Klasik Sınav Sorusu: (A + B)² Nasıl Açılır?",
          content:
            "Sakın $(A + B)^2 = A^2 + 2AB + B^2$ yazma! Matrislerde değişme özelliği olmadığı için dağılma kuralını adım adım uygula:\n$$(A + B)^2 = (A + B)(A + B) = A^2 + AB + BA + B^2$$\nBurada $AB$ ile $BA$ birbirine eşit olmak zorunda olmadığı için onları $2AB$ diye birleştiremezsin! (Sadece $AB = BA$ olduğu özel durumda $2AB$ yazılabilir.)"
        }
      ],
      quiz: [
        {
          id: "q-h11-b2-1",
          question:
            "Aynı boyutlu iki kare matris $A$ ve $B$ için $(A + B)^2$ ifadesinin her zaman doğru açılımı hangisidir?",
          options: [
            "$A^2 + AB + BA + B^2$",
            "$A^2 + 2AB + B^2$",
            "$A^2 + B^2$",
            "$A^2 + 2BA + B^2$"
          ],
          correctIndex: 0,
          explanation:
            "Matris çarpımında değişme özelliği olmadığı için ($AB \\neq BA$), $(A+B)(A+B) = A^2 + AB + BA + B^2$ şeklinde bırakılmalıdır."
        },
        {
          id: "q-h11-b2-2",
          question:
            "Aşağıdaki ifadelerden hangisi matris çarpımı için HER ZAMAN doğrudur (boyutlar uyumlu varsayıldığında)?",
          options: [
            "$(AB)C = A(BC)$",
            "$AB = BA$",
            "$AB = 0 \\implies A = 0 \\text{ veya } B = 0$",
            "$AB = AC \\text{ ve } A \\neq 0 \\implies B = C$"
          ],
          correctIndex: 0,
          explanation:
            "Matris çarpımı birleşme özelliğine sahiptir: $(AB)C = A(BC)$. Diğer üç seçenek (değişme, sıfır çarpım ve genel sadeleştirme) matrislerde her zaman doğru değildir."
        },
        {
          id: "q-h11-b2-3",
          question:
            "$A$ bir $3 \\times 3$ matris ve $I_3$ aynı boyutta birim matris ise $AI_3$ ve $I_3 A$ için ne söylenebilir?",
          options: [
            "$AI_3 = I_3 A = A$",
            "$AI_3 = I_3$ ve $I_3 A = A$",
            "$AI_3 = 0$",
            "Birim matris sadece soldan çarpılabilir."
          ],
          correctIndex: 0,
          explanation:
            "Birim matris $I$, çarpma işleminde etkisiz elemandır (sayılardaki $1$ gibi). Hem soldan hem sağdan çarpıldığında matrisi değiştirmez: $AI = IA = A$."
        },
        {
          id: "q-h11-b2-4",
          question:
            "$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}$ ve $B = \\begin{bmatrix} 2 & -4 \\\\ -1 & 2 \\end{bmatrix}$ için $AB$ çarpımı nedir?",
          options: [
            "$\\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix}$ (Sıfır matrisi)",
            "$\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$ (Birim matris)",
            "$\\begin{bmatrix} 2 & -8 \\\\ -2 & 8 \\end{bmatrix}$",
            "$\\begin{bmatrix} 4 & 0 \\\\ 0 & 4 \\end{bmatrix}$"
          ],
          correctIndex: 0,
          explanation:
            "Her hücreyi hesaplayalım: $1(2)+2(-1)=0$, $1(-4)+2(2)=0$, $2(2)+4(-1)=0$, $2(-4)+4(2)=0$. Sıfır olmayan iki matrisin çarpımı yine sıfır matrisi verdi!"
        }
      ]
    },
    {
      id: "h11-b3",
      number: "Bölüm 3",
      title: "Ax = b ve Lineer Denklem Sistemleri",
      summary:
        "Denklem sistemlerini kompakt $Ax = b$ formuna sıkıştırmak, sütun uzayı yorumu ve 2B döndürme matrisi.",
      blocks: [
        {
          type: "eli5",
          title: "En Basit Haliyle (5 Yaşındaki Biri İçin): Tüm Bulmacaları Tek Kutuya Sığdırmak!",
          content: "Uzun uzun $2x + y = 5$ ve $x - 3y = 6$ yazmak yerine sayıları **$A$** kutusuna, bilinmeyenleri **$x$** listesine, sonuçları **$b$** listesine koyarız ve tek bir cümle yazarız: **$Ax = b$**! Bu aslında şu sorudur: *\"$A$'nın sütun oklarını kaçar kaçar karıştırırsam tam $b$ hedefine varırım?\"*"
        },
        {
          type: "story",
          title: "Dağınık Denklemleri Tek Bir Bavula Sığdırmak",
          content:
            "Lisede 2 bilinmeyenli, 2 denklemli sistemler çözerdik. Peki ya bir köprünün statiğini veya bir yapay zeka modelini hesaplarken karşına **10.000 denklem ve 10.000 bilinmeyen** çıkarsa? Onları alt alta yazmak bile imkansızdır! Matris çarpımı, kaç tane denklem olursa olsun tüm sistemi sadece **3 harflik** tertemiz bir denkleme sıkıştırmamızı sağlar: $Ax = b$."
        },
        {
          type: "concept",
          title: "Denklem Sistemini Ax = b Olarak Yazmak",
          content:
            "Bir lineer denklem sistemini $Ax = b$ biçiminde yazdığımızda her harfin çok net bir görevi vardır:\n- **$A$ (Katsayılar Matrisi):** Bilinmeyenlerin önündeki sayıları düzenli bir tabloya dizer ($m$ denklem, $n$ bilinmeyen varsa $A$ boyutu $m \\times n$ olur).\n- **$x$ (Bilinmeyenler Vektörü):** Bulmak istediğimiz $x_1, x_2, \\dots, x_n$ değerlerini içeren $n \\times 1$ boyutunda sütun vektörüdür.\n- **$b$ (Sağ Taraf / Hedef Vektörü):** Denklemlerin eşittir işaretinin sağındaki sabit sayıları içeren $m \\times 1$ boyutunda sütun vektörüdür."
        },
        {
          type: "formula",
          title: "Lineer Sistemin Kompakt Matris Formu",
          latex: "\\begin{cases} a_{11}x_1 + a_{12}x_2 = b_1 \\\\ a_{21}x_1 + a_{22}x_2 = b_2 \\end{cases} \\iff \\begin{bmatrix} a_{11} & a_{12} \\\\ a_{21} & a_{22} \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix} = \\begin{bmatrix} b_1 \\\\ b_2 \\end{bmatrix} \\iff Ax = b",
          explanation:
            "Soldaki matris çarpımını yaptığında birebir yukarıdaki denklem sistemini geri elde edersin."
        },
        {
          type: "concept",
          title: "Ax = b'nin Sütun Uzayı (Column Space) Yorumu",
          content:
            "Bölüm 1'deki 3. bakış açısını hatırla: $Ax$ aslında $A$'nın sütun vektörlerinin ($v_1, v_2, \\dots, v_n$) $x$ ağırlıklarıyla oluşturulan lineer kombinasyonudur:\n$$x_1 v_1 + x_2 v_2 + \\dots + x_n v_n = b$$\nBu bize $Ax = b$ denklemine bambaşka, müthiş bir gözle bakma şansı verir:\n**Soru:** '$A$'nın sütun vektörlerini belli sayılarla ($x_1, x_2, \\dots$) çarpıp toplayarak hedef $b$ vektörüne ulaşabilir miyiz?'\n\n- $A$'nın sütun vektörlerinin tüm olası lineer kombinasyonlarının oluşturduğu bölgeye **$A$'nın Sütun Uzayı (Column Space)** denir ve $\\text{Col}(A)$ ile gösterilir.\n- Eğer $b$ vektörü $\\text{Col}(A)$ içindeyse (yani $A$'nın sütunlarının germe/span uzayındaysa) sistemin **çözümü VARDIR**.\n- Eğer $b$ vektörü $\\text{Col}(A)$ dışında kalıyorsa, ne kadar uğraşırsan uğraş $A$'nın sütunlarıyla $b$'yi üretemezsin; yani sistemin **çözümü YOKTUR**!"
        },
        {
          type: "example",
          title: "Bir Sistemi Ax = b Formuna Çevirmek ve Sütun Uzayıyla Doğrulamak",
          question:
            "$2x_1 + x_2 = 5$ ve $x_1 - 3x_2 = -1$ sistemini $Ax = b$ biçiminde yazalım ve $x = \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix}$ çözümünü sütun kombinasyonu olarak doğrulayalım.",
          steps: [
            "**Katsayıları, bilinmeyenleri ve sağ tarafı ayıralım:**\n$A = \\begin{bmatrix} 2 & 1 \\\\ 1 & -3 \\end{bmatrix}, \\quad x = \\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix}, \\quad b = \\begin{bmatrix} 5 \\\\ -1 \\end{bmatrix}$",
            "**Sütun kombinasyonu biçiminde yazalım:**\n$x_1 \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} + x_2 \\begin{bmatrix} 1 \\\\ -3 \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ -1 \\end{bmatrix}$",
            "**$x_1 = 2, x_2 = 1$ değerlerini yerine koyalım:**\n$2 \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} + 1 \\begin{bmatrix} 1 \\\\ -3 \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 2 \\end{bmatrix} + \\begin{bmatrix} 1 \\\\ -3 \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ -1 \\end{bmatrix} = b$. Hedef vektöre tam isabetle ulaştık! Demek ki $b$, $A$'nın sütun uzayındadır."
          ],
          answer:
            "$\\begin{bmatrix} 2 & 1 \\\\ 1 & -3 \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ -1 \\end{bmatrix}$ ve $x = \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix}$ geçerli çözümdür."
        },
        {
          type: "concept",
          title: "Geometrik Sezgi: Matris Bir Dönüşüm Makinesidir (2B Döndürme)",
          content:
            "Bir $A$ matrisini bir $x$ vektörüyle çarpmak ($Ax$), sadece cebirsel bir işlem değil; **uzayda bir vektörü hareket ettiren bir dönüşüm makinesidir**.\n\nEn güzel örneği **2B Döndürme Matrisi**dir. $R = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}$ matrisini düzlemdeki herhangi bir $\\begin{bmatrix} x \\\\ y \\end{bmatrix}$ vektörüyle çarptığında:\n$$R\\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} 0 \\cdot x + (-1) \\cdot y \\\\ 1 \\cdot x + 0 \\cdot y \\end{bmatrix} = \\begin{bmatrix} -y \\\\ x \\end{bmatrix}$$\nÖrneğin sağa bakan $\\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix}$ vektörü yukarı bakan $\\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix}$ vektörüne dönüşür! Bu matris, düzlemdeki **her vektörü saat yönünün tersine tam $90^\\circ$ döndürür** (ve uzunluğunu hiç değiştirmez)."
        },
        {
          type: "formula",
          title: "2B Döndürme Matrisi (90° ve Genel θ Açısı)",
          latex: "R_{90^\\circ} = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}, \\qquad R(\\theta) = \\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix}",
          explanation:
            "$\\theta = 90^\\circ$ koyduğunda $\\cos 90^\\circ = 0$ ve $\\sin 90^\\circ = 1$ olduğundan genel formül tam olarak $R_{90^\\circ}$ matrisini verir."
        },
        {
          type: "visual",
          visualId: "rotation-lab",
          title: "İnteraktif 2B Döndürme Laboratuvarı",
          description:
            "Döndürme açısını ($\\theta$) ve başlangıç vektörünü değiştirerek $R(\\theta)v$ çarpımının vektörü 2 boyutlu düzlemde nasıl döndürdüğünü canlı izle!"
        },
        {
          type: "tip",
          title: "Dönüşüm Matrisini Tek Bakışta Okumanın Sırrı",
          content:
            "Bir dönüşüm matrisinin **1. sütunu**, $(1, 0)$ birim vektörünün dönüşüm sonrası gittiği yerdir; **2. sütunu** ise $(0, 1)$ birim vektörünün gittiği yerdir! $R = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}$ matrisine bak: $(1,0)$ yukarı $(0,1)$'e, $(0,1)$ ise sola $(-1,0)$'a gitmiş. Yani tüm düzlem $90^\\circ$ sola dönmüş!"
        }
      ],
      quiz: [
        {
          id: "q-h11-b3-1",
          question:
            "$3x_1 - 2x_2 = 7$ ve $x_1 + 4x_2 = -5$ sisteminin $Ax = b$ formundaki katsayılar matrisi $A$ hangisidir?",
          options: [
            "$\\begin{bmatrix} 3 & -2 \\\\ 1 & 4 \\end{bmatrix}$",
            "$\\begin{bmatrix} 3 & 1 \\\\ -2 & 4 \\end{bmatrix}$",
            "$\\begin{bmatrix} 3 & -2 & 7 \\\\ 1 & 4 & -5 \\end{bmatrix}$",
            "$\\begin{bmatrix} 7 \\\\ -5 \\end{bmatrix}$"
          ],
          correctIndex: 0,
          explanation:
            "1. denklemin katsayıları ($3, -2$) 1. satıra, 2. denklemin katsayıları ($1, 4$) 2. satıra yazılır."
        },
        {
          id: "q-h11-b3-2",
          question:
            "Sütun uzayı (Column Space) yorumuna göre $Ax = b$ sisteminin çözümünün OLMAMASI ne anlama gelir?",
          options: [
            "$b$ vektörü, $A$'nın sütunlarının lineer kombinasyonlarıyla (germe uzayıyla) oluşturulamıyor demektir.",
            "$A$ matrisi kare matris değildir demektir.",
            "$b$ vektörü sıfır vektörüdür demektir.",
            "$x$ vektörünün tüm elemanları negatiftir demektir."
          ],
          correctIndex: 0,
          explanation:
            "$Ax = b$ çözümü, $b$'nin $A$'nın sütun uzayında ($\\text{Col}(A)$) yer almasına bağlıdır. Eğer $b \\notin \\text{Col}(A)$ ise çözüm yoktur."
        },
        {
          id: "q-h11-b3-3",
          question:
            "$R = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}$ döndürme matrisi $v = \\begin{bmatrix} 3 \\\\ 2 \\end{bmatrix}$ vektörüne uygulandığında ($Rv$) sonuç ne olur?",
          options: [
            "$\\begin{bmatrix} -2 \\\\ 3 \\end{bmatrix}$",
            "$\\begin{bmatrix} 2 \\\\ -3 \\end{bmatrix}$",
            "$\\begin{bmatrix} -3 \\\\ -2 \\end{bmatrix}$",
            "$\\begin{bmatrix} 3 \\\\ -2 \\end{bmatrix}$"
          ],
          correctIndex: 0,
          explanation:
            "$R\\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} -y \\\\ x \\end{bmatrix}$ olduğundan, $x=3, y=2$ için sonuç $\\begin{bmatrix} -2 \\\\ 3 \\end{bmatrix}$ olur."
        }
      ]
    },
    {
      id: "h11-b4",
      number: "Bölüm 4",
      title: "Transpoz, Simetri ve Veri Bilimi Uygulamaları",
      summary:
        "Çarpımın transpozu neden ters döner, $A^T A$ neden hep simetriktir ve matris çarpımı yapay zekayı nasıl çalıştırır?",
      blocks: [
        {
          type: "eli5",
          title: "En Basit Haliyle (5 Yaşındaki Biri İçin): Aynaya Bakan Tablolar ve Yapay Zekâ!",
          content: "Satırları sütun yapınca ($A^T$) tablo **aynı kalıyorsa** ona **simetrik matris** denir (kelebeğin iki kanadı gibi!). Yapay zekâdaki **sinir ağları** her katmanda sadece **$y = Wx + b$** matris çarpımı yapar; **Google PageRank** ise milyonlarca web sitesini dev bir geçiş matrisiyle sıralar!"
        },
        {
          type: "story",
          title: "Ayakkabı-Çorap Çıkarma Kuralı: (AB)ᵀ Neden BᵀAᵀ Olur?",
          content:
            "Bölüm 2'deki çorap-ayakkabı hikayemize geri dönelim. Sabah önce çorap ($B$), sonra ayakkabı ($A$) giydin. Akşam eve gelince bunları **tersine çevirmek (çıkarmak)** istiyorsun. Hangisini önce çıkarırsın? Önce ayakkabıyı ($A^T$), sonra çorabı ($B^T$)! İşte çarpımın transpozunu alırken de sıra **tersine döner**: $(AB)^T = B^T A^T$."
        },
        {
          type: "concept",
          title: "Transpoz (Aᵀ) Özellikleri Derinlemesine",
          content:
            "Bir matrisin transpozu $A^T$, satırlarıyla sütunlarının yer değiştirmesidir: $(A^T)_{ij} = a_{ji}$. Eğer $A$ boyutu $m \\times n$ ise, $A^T$ boyutu $n \\times m$ olur. İşte her yerde karşına çıkacak 4 temel transpoz kuralı:\n1. **Çift Transpoz:** $(A^T)^T = A$ (Bir tabloyu iki kez yan çevirirsen başladığın hale dönersin).\n2. **Toplamın Transpozu:** $(A + B)^T = A^T + B^T$.\n3. **Skaler Çarpanın Transpozu:** $(cA)^T = cA^T$ ($c$ bir gerçek sayı).\n4. **Çarpımın Transpozu (En Kritik!):** $(AB)^T = B^T A^T$ (Sıra tersine döner!)."
        },
        {
          type: "formula",
          title: "Çarpımın Transpozu Kuralı",
          latex: "(AB)^T = B^T A^T",
          explanation:
            "Üç matris olsaydı da aynı mantık işlerdi: $(ABC)^T = C^T B^T A^T$. Her zaman en sağdaki en sola geçer!"
        },
        {
          type: "warning",
          title: "(AB)ᵀ = AᵀBᵀ Yazmak En Büyük Transpoz Hatasıdır!",
          content:
            "Bunun neden yanlış olduğunu boyutlardan anında ispatlayabilirsin: Diyelim ki $A$ boyutu $2 \\times 3$ ve $B$ boyutu $3 \\times 4$. Bu durumda $AB$ boyutu $2 \\times 4$, dolayısıyla $(AB)^T$ boyutu **$4 \\times 2$** olur.\n- Doğru taraf $B^T A^T$: $(4 \\times 3) \\cdot (3 \\times 2) \\to 4 \\times 2$ (Boyutlar mükemmel uyuştu!)\n- Yanlış taraf $A^T B^T$: $(3 \\times 2) \\cdot (4 \\times 3) \\to$ **TANIMSIZ!** ($2 \\neq 4$)."
        },
        {
          type: "concept",
          title: "Simetrik Matrisler ve Gram Matrisi (AᵀA)",
          content:
            "Bir kare matris kendi transpozuna eşitse ($A^T = A$, yani her $i, j$ için $a_{ij} = a_{ji}$) bu matrise **Simetrik Matris** denir. Ana köşegen bir ayna gibidir; üst taraf ile alt taraf birbirinin yansımasıdır.\n\n**Harika Özellik — Gram Matrisi ($A^T A$):**\n$A$ matrisi kare olmasa bile (örneğin $1000 \\times 5$ boyutunda dev bir veri tablosu olsa bile!), **$A^T A$ çarpımı HER ZAMAN kare ve simetrik bir matristir!**\nİspatı sadece tek satır:\n$$(A^T A)^T = A^T (A^T)^T = A^T A$$\nİstatistikteki kovaryans/korelasyon matrisleri ve makine öğrenmesindeki En Küçük Kareler (Least Squares) regresyonu bu simetri mucizesine dayanır!"
        },
        {
          type: "example",
          title: "Dikdörtgen Bir Matristen Simetrik AᵀA Üretmek",
          question:
            "$A = \\begin{bmatrix} 1 & 2 \\\\ 0 & 3 \\\\ 1 & 1 \\end{bmatrix}$ ($3 \\times 2$) matrisi için $A^T A$ Gram matrisini hesaplayıp simetrik olduğunu gösterelim.",
          steps: [
            "**Transpozu alalım:** $A^T = \\begin{bmatrix} 1 & 0 & 1 \\\\ 2 & 3 & 1 \\end{bmatrix}$ ($2 \\times 3$).",
            "**$A^T A$ çarpımını yapalım** ($(2 \\times 3)(3 \\times 2) \\to 2 \\times 2$):\n- $(1,1)$: $1(1) + 0(0) + 1(1) = 2$\n- $(1,2)$: $1(2) + 0(3) + 1(1) = 3$\n- $(2,1)$: $2(1) + 3(0) + 1(1) = 3$\n- $(2,2)$: $2(2) + 3(3) + 1(1) = 4 + 9 + 1 = 14$",
            "**Simetri kontrolü:** $A^T A = \\begin{bmatrix} 2 & 3 \\\\ 3 & 14 \\end{bmatrix}$. Köşegen dışı elemanlar eşit ($3 = 3$), yani $(A^T A)^T = A^T A$ — tam simetrik!"
          ],
          answer: "$A^T A = \\begin{bmatrix} 2 & 3 \\\\ 3 & 14 \\end{bmatrix}$ (Simetrik matris)"
        },
        {
          type: "concept",
          title: "Veri Bilimi ve Yapay Zekada Matris Çarpımı (4 Dev Uygulama)",
          content:
            "VBA 131'de öğrendiğin bu matris çarpımı, bugünün veri bilimi ve yapay zeka dünyasının tam merkezindedir:\n1. **Yapay Sinir Ağları (Neural Networks):** Bir katmandaki çıktı $y = Wx + b$ formülüyle hesaplanır. Burada $x$ girdi vektörü, $W$ öğrenilen ağırlıklar matrisi, $b$ ise sapma (bias) vektörüdür. Modern dil modelleri saniyede milyarlarca kez bu işlemi yapar!\n2. **Doğrusal Regresyon (Linear Regression):** $\\hat{y} = Xw$. Her satırı bir gözlem (örneğin bir ev), her sütunu bir özellik (metrekare, oda sayısı, bina yaşı) olan $X$ veri matrisini ağırlık vektörü $w$ ile çarptığında tüm evlerin fiyat tahminlerini ($\\hat{y}$) tek seferde alırsın.\n3. **Görüntü İşleme (Konvolüsyon / Filtreleme):** Dijital fotoğraflar aslında piksel parlaklıklarından oluşan matrislerdir. Bulanıklaştırma, keskinleştirme veya kenar algılama filtreleri, küçük filtre matrislerinin piksel bloklarıyla çarpılıp toplanmasıyla çalışır.\n4. **Google PageRank (Geçiş Matrisi):** İnternetteki sayfaların birbirine verdiği bağlantılar dev bir geçiş matrisi $M$ olarak modellenir. Sayfa önem puanları vektörü $r$, tekrar tekrar $M$ ile çarpılarak ($r_{\\text{yeni}} = Mr$) en değerli sayfalar sıralanır."
        },
        {
          type: "formula",
          title: "Yapay Zeka ve Veri Biliminin İki Temel Denklemi",
          latex: "y = Wx + b \\qquad \\text{ve} \\qquad \\hat{y} = Xw",
          explanation:
            "Soldaki denklem yapay sinir ağlarındaki bir doğrusal katmanı, sağdaki denklem ise doğrusal regresyondaki toplu tahmin vektörünü ifade eder."
        },
        {
          type: "visual",
          visualId: "nn-lab",
          title: "İnteraktif Yapay Sinir Ağı Katmanı (y = Wx + b)",
          description:
            "Girdileri ($x$), ağırlık matrisini ($W$) ve sapmayı ($b$) değiştirerek bir yapay sinir ağı katmanının matris çarpımıyla nasıl çıktı ($y$) ürettiğini canlı deneyimle!"
        }
      ],
      quiz: [
        {
          id: "q-h11-b4-1",
          question:
            "Boyutları uyumlu $A$ ve $B$ matrisleri için $(AB)^T$ aşağıdakilerden hangisine eşittir?",
          options: ["$B^T A^T$", "$A^T B^T$", "$AB^T$", "$A^T B$"],
          correctIndex: 0,
          explanation:
            "Çarpımın transpozu alınırken sıra tersine döner ('ayakkabı-çorap çıkarma kuralı'): $(AB)^T = B^T A^T$."
        },
        {
          id: "q-h11-b4-2",
          question:
            "$A$ matrisi $5 \\times 3$ boyutunda bir veri matrisi olsun. $A^T A$ Gram matrisi hakkında hangisi doğrudur?",
          options: [
            "$3 \\times 3$ boyutunda ve her zaman simetriktir.",
            "$5 \\times 5$ boyutunda ve simetrik değildir.",
            "$5 \\times 3$ boyutunda ve simetriktir.",
            "Tanımsızdır, çünkü $A$ kare matris değildir."
          ],
          correctIndex: 0,
          explanation:
            "$A^T$ ($3 \\times 5$) ile $A$ ($5 \\times 3$) çarpılınca $3 \\times 3$ kare matris elde edilir. Ayrıca $(A^T A)^T = A^T (A^T)^T = A^T A$ olduğundan her zaman simetriktir."
        },
        {
          id: "q-h11-b4-3",
          question:
            "Bir yapay sinir ağı katmanında girdi vektörü $x$ ($4 \\times 1$) ve çıktı vektörü $y$ ($3 \\times 1$) ise, $y = Wx + b$ denklemindeki $W$ ağırlık matrisinin boyutu ne olmalıdır?",
          options: ["$3 \\times 4$", "$4 \\times 3$", "$4 \\times 4$", "$3 \\times 3$"],
          correctIndex: 0,
          explanation:
            "$Wx$ çarpımının tanımlı olup $3 \\times 1$ boyutunda bir çıktı vermesi için $W$'nin boyutu $3 \\times 4$ olmalıdır: $(3 \\times 4)(4 \\times 1) = (3 \\times 1)$."
        }
      ]
    }
  ],
  mistakes: [
    {
      title: "Değişme Özelliği Varmış Gibi AB = BA Yazmak",
      wrong: "Matris çarpımında sırayı değiştirmek sonucu etkilemez: $AB = BA$ ve $(A+B)^2 = A^2 + 2AB + B^2$.",
      right: "Matris çarpımında sıra kritiktir! Genel olarak $AB \\neq BA$ ve $(A+B)^2 = A^2 + AB + BA + B^2$."
    },
    {
      title: "Boyut Uyumluluk Kuralını Kontrol Etmemek",
      wrong: "$2 \\times 3$ bir matris ile $2 \\times 3$ başka bir matrisi doğrudan çarpmaya çalışmak.",
      right: "Çarpma için iç boyutlar eşit olmalıdır: $(m \\times n)(n \\times p) = (m \\times p)$. $(2 \\times 3)(2 \\times 3)$ tanımsızdır!"
    },
    {
      title: "AB = 0 İse A = 0 veya B = 0 Sanmak",
      wrong: "İki matrisin çarpımı sıfır matrisi çıktıysa, kesinlikle matrislerden en az biri sıfır matrisidir.",
      right: "Sıfırdan farklı iki matrisin çarpımı sıfır matrisi verebilir! (Örn: $\\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}\\begin{bmatrix} 0 & 0 \\\\ 0 & 1 \\end{bmatrix} = 0$)."
    },
    {
      title: "Çarpımın Transpozunda Sırayı Ters Çevirmeyi Unutmak",
      wrong: "$(AB)^T = A^T B^T$",
      right: "Sıra mutlaka tersine döner (ayakkabı-çorap çıkarma kuralı): $(AB)^T = B^T A^T$."
    },
    {
      title: "Matris Çarpımını Eleman Eleman (Hadamard) Çarpım Sanmak",
      wrong: "$\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}\\begin{bmatrix} e & f \\\\ g & h \\end{bmatrix} = \\begin{bmatrix} ae & bf \\\\ cg & dh \\end{bmatrix}$",
      right: "Her hücre, satır ile sütunun iç çarpımıdır: $(AB)_{ij} = \\sum_{k=1}^n a_{ik} b_{kj}$."
    }
  ],
  cheatSheet: [
    {
      name: "Boyut Kuralı (Domino)",
      formula: "$A_{m \\times n} \\cdot B_{n \\times p} = (AB)_{m \\times p}$",
      note: "İç boyutlar ($n$) eşit olmalı; dış boyutlar ($m \\times p$) sonucun boyutunu verir."
    },
    {
      name: "Satır-Sütun (İç Çarpım) Kuralı",
      formula: "$(AB)_{ij} = \\sum_{k=1}^{n} a_{ik} b_{kj}$",
      note: "$A$'nın $i$. satırı ile $B$'nin $j$. sütununun nokta çarpımı."
    },
    {
      name: "Sütun-Satır (Dış Çarpım) Kuralı",
      formula: "$AB = \\sum_{k=1}^{n} (\\text{sütun}_k(A))(\\text{satır}_k(B))$",
      note: "Her terim $m \\times p$ boyutunda bir katman matrisi üretir; toplamları $AB$'dir."
    },
    {
      name: "Lineer Kombinasyon (Ax)",
      formula: "$Ax = x_1 v_1 + x_2 v_2 + \\dots + x_n v_n$",
      note: "$Ax$, $A$'nın sütun vektörlerinin $x$ ağırlıklarıyla kombinasyonudur."
    },
    {
      name: "Birleşme ve Dağılma",
      formula: "$(AB)C = A(BC), \\; A(B+C) = AB + AC$",
      note: "Parantez yeri değişebilir ama matris sırası korunmalıdır."
    },
    {
      name: "Değişme ve Sıfır Tuzağı",
      formula: "$AB \\neq BA \\quad \\text{ve} \\quad AB = 0 \\not\\Rightarrow A=0 \\lor B=0$",
      note: "Genel olarak değişme özelliği ve sıfır çarpım kuralı yoktur."
    },
    {
      name: "Birim Matris (I)",
      formula: "$AI = IA = A$",
      note: "Köşegeni $1$, diğer elemanları $0$ olan etkisiz matris."
    },
    {
      name: "Lineer Sistem & Sütun Uzayı",
      formula: "$Ax = b$",
      note: "Çözüm yalnızca $b \\in \\text{Col}(A)$ ($A$'nın sütunlarının germe uzayında) ise vardır."
    },
    {
      name: "2B Döndürme Matrisi",
      formula: "$R(\\theta) = \\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix}, \\; R_{90^\\circ} = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}$",
      note: "Vektörü saat yönünün tersine $\\theta$ açısı kadar döndürür."
    },
    {
      name: "Transpoz Kuralları",
      formula: "$(A^T)^T = A, \\; (A+B)^T = A^T+B^T, \\; (AB)^T = B^T A^T$",
      note: "Çarpımın transpozunda sıra tersine döner!"
    },
    {
      name: "Simetri ve Gram Matrisi",
      formula: "$A^T = A \\quad \\text{ve} \\quad (A^T A)^T = A^T A$",
      note: "Herhangi bir $A$ için $A^T A$ her zaman kare ve simetriktir."
    },
    {
      name: "Veri Bilimi Uygulamaları",
      formula: "$y = Wx + b \\; (\\text{Sinir Ağı}), \\quad \\hat{y} = Xw \\; (\\text{Regresyon})$",
      note: "Yapay zeka, regresyon, görüntü filtreleme ve PageRank'in temeli."
    }
  ],
  resources: [
  "Strang, G. (2016). Introduction to Linear Algebra, 5th ed. Wellesley-Cambridge Press — Bölüm 1.4: Matris Çarpımı (s. 36–50)",
  "Strang, G. (2016) — Bölüm 2.1: Vektör Uzayları ve Alt Uzaylar (s. 77–86)",
  "Strang, G. (2016) — Bölüm 2.2: Ax = 0 ve Ax = b Çözümü (s. 86–103)"
],
  nextWeek: {
  "title": "Hafta 12: Lineer Denklem Sistemleri ve Eliminasyon",
  "bullets": [
    "Genişletilmiş matris $[A|b]$",
    "Gauss eliminasyonu",
    "Gauss-Jordan (RREF)",
    "Pivot, serbest değişken ve Rank",
    "Çözüm durumları (tek, sonsuz, yok)",
    "Lineer bağımsızlık"
  ]
}
};
