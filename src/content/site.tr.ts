// Turkish content — translated from the English site.
import type { Site } from "./site";
import { siteEn } from "./site.en";

export const siteTr: Site = {
  company: {
    ...siteEn.company,
    tagline: "Takin Yazılım Öncüleri",
    address: "Gelişim Merkezi, Tebriz Üniversitesi, 29 Bahman Caddesi, Tebriz, İran",
    support: "Müşterilerimize 7/24 hizmet vermeye hazırız!",
    copyright: "Bu sitedeki ürün ve içeriklerin tüm hakları Husan'a aittir; site içeriğinin ve ürünlerin iznimiz olmadan kopyalanması yasaktır.",
  },
  nav: [
    { href: "/", label: "Ana Sayfa" },
    { href: "/services", label: "Hizmetlerimiz" },
    { href: "/products", label: "Ürünlerimiz" },
    { href: "/contact-us", label: "Bize Ulaşın" },
  ],
  home: {
    ...siteEn.home,
    hero:
      "Husan; büyük yazılım projelerinin yürütülmesi, yazılım özelleştirme, altyapı ve yazılım danışmanlığı, BT hizmetleri satışı, akıllı sistemlerin uygulanması ve devreye alınması, ileri yazılım ve akıllı teknolojilerde araştırma-geliştirme alanlarında faaliyet gösterir; müşterilerinin verimliliğini artırmak ve maliyetlerini düşürmek için yenilikçi otomasyon ve nesnelerin interneti (IoT) çözümleri sunar.",
    servicesIntro:
      "Husan, üst düzey yöneticilerinin yazılım ve yapay zekâ alanlarındaki deneyim ve bilgisine dayanarak kurumlara, kuruluşlara, kamu ve özel şirketlere çeşitli danışmanlık hizmetleri sunar: RFP hazırlığı, sistem analizi ve tasarımı, yazılım sistemlerinin devreye alınmasına destek, süreç otomasyonu ve IoT tabanlı sistem tasarımı. Şirket ayrıca kurum ve şirketlerle iş birliği içinde çeşitli akıllı yazılım sistemleri geliştirmiştir. Bu sistemleri paylaşmaya, farklı yazılım ve akıllı sistemleri özelleştirmeye ve ürün geliştirmek için şirket ve kurumlarla ortak yatırım yapmaya hazırdır.",
    services: [
      { icon: "brain", title: "Otomasyon Hizmetleri", text: "Kurumlarda yapay zekâ kullanımının giderek artan önemi göz önünde bulundurularak, kurumların gelecekteki durumunu öngörmek için akıllı sistemler tasarlamaya hazırız." },
      { icon: "consult", title: "Danışmanlık Hizmetleri", text: "İhtiyaçlarınıza odaklanan uzman ve kişiye özel danışmanlık: RFP hazırlığı, yeni sistemlerin devreye alınması, sistem otomasyonu danışmanlığı ve iş performansınızın iyileştirilmesi." },
      { icon: "code", title: "Özel Yazılım Hizmetleri", text: "En iyi kullanıcı deneyimini sunmak için ihtiyaçlarınıza göre çeşitli yeteneklere sahip, yüksek kaliteli özel yazılımlar tasarlıyor ve geliştiriyoruz." },
      { icon: "data", title: "Büyük Veri Hizmetleri", text: "Deneyimli uzmanlar tarafından uygulanan, ileri yapay zekâ teknolojileriyle büyük veri çözümleri ve veri analizi; performansınızı ve verimliliğinizi artırmak için." },
    ],
    productsLead: "En gelişmiş ürünlerimiz",
    productBlurbs: {
      satak:
        "Bu sistem, mekanik ve dijital sayaçların görüntülerini alarak abonelerin tüketim değerlerini tespit eder. Sistem önce en yüksek doğruluğu sağlamak için toplanan görüntülerden öğrenir; ardından şirketimizin geliştirdiği derin sinir ağları gibi yeni makine öğrenmesi teknikleriyle eğitilir. Ortaya çıkan model, mekanik sayacın fotoğrafı çekildikten sonra abone tüketimini tespit etmek üzere bir mobil uygulamaya yerleştirilir.",
      robov:
        "Uzaktan tıp sistemi «RoboV», hastalara, doktorlara, sağlık merkezlerine ve kliniklere çeşitli tıbbi hizmetler sunan kapsamlı bir sistemdir. Klinik ve hastane yönetimi için farklı yetkiler ve kullanıcı panelleri içerir. Başlıca özellikleri: tıbbi kayıt yönetimi, hasta geçmişi yönetimi, çevrim içi ve yüz yüze randevular, tahlil yönetimi, finans yönetimi, mesaj ve bildirim yönetimi ile cüzdan yönetimi. Doktorlar çevrim içi ve yüz yüze muayeneleri planlayabilir, hastalar muayene türüne göre randevu alabilir. Sistem ayrıca takip ve sevk için bildirimler gönderir; çeşitli tıbbi cihazlardan gelen sonuçları alarak hasta dosyasına kaydeder.",
      yadina:
        "«E-öğrenme»; ses, görüntü, bilgisayar, ağ ve sanal ortamlar gibi elektronik araçlarla yürütülen eğitim faaliyetlerinin bütünüdür. Başka bir deyişle, bilgisayar ağları ve özellikle internet üzerinden öğrenmeyi sağlayan tüm programlara e-öğrenme denir. Bu kavram; web tabanlı eğitim, bilgisayar destekli eğitim, sanal sınıflar ve elektronik iş birlikleri gibi geniş bir uygulama yelpazesini kapsar. E-öğrenme, uzaktan eğitimin pratik bir örneğidir...",
      sap:
        "Kapsamlı kullanıcı portalı platformu (SAP), kullanıcıların araştırma çalışmalarını farklı depolardan otomatik olarak toplayan, kullanıcı panelinde gösteren ve kullanıcının onayıyla profilinde yayımlayan akıllı bir platformdur. Veri aktarımı için ilgili sistemlere bağlanabilir, farklı yetkiler ve paneller içerir ve birden çok dilde hizmet verir. Portal tüm kullanıcıları için profil oluşturur ve çok dilli dış sayfalar sunar; iç paneller doğrulama ve veri girişi için kullanılır. Kullanıcılar dosyalar dahil sunmak istedikleri tüm bilgileri müşterileriyle paylaşabilir. Mesajlaşma ve bildirim sistemleri de entegredir.",
      decov:
        "DecoV, kullanıcıların sanal ve artırılmış gerçeklik ile yapay zekâ sayesinde evlerinin iç dekorasyonunu görselleştirmesini sağlayan akıllı bir iç dekorasyon sistemidir. Mekânın fotoğrafları ve önerilen ürünler üzerinden iç mekânlar görselleştirilir. Fayans, parke, taş ve boya üreticileri ürünlerini sistemde sergileyebilir; müşteriler evlerindeki alanları fotoğraflayarak ürünleri çevrim içi seçip yerleştirebilir ve renk ile tasarım konusunda isabetli karar verebilir. Sistem, kullanıcı ihtiyaçlarını kolayca karşılamak için mobil cihazlarda da kullanılabilir.",
      "yadina-portal":
        "Yadina Platformu, eğitim ve uzmanlık içeriklerini yöneten, pazarlayan ve sunan kapsamlı bir içerik portalı sistemidir. Temel hedefleri arasında özel sektörün verimliliğini artırmak ve çevrim içi kitleler aracılığıyla mesleki eğitimin seviyesini yükseltmek yer alır.",
      samab:
        "Bu sistemde odak noktamız, kapsamlı su dağıtımı için akıllı bir izleme sistemi tasarlamaktır. Bu teknoloji, nesnelerin interneti ve yapay zekâ kullanarak su dağıtım şebekesini izlememizi ve verimli biçimde yönetmemizi sağlar. Amaç; şebekenin akıllı kontrolü ve izlenmesi, acil durumlarda otomatik müdahale ve bildirimdir. Sistem, şebeke yönetimi için farklı yetkiler ve paneller; yöneticilere dağıtım eğilimini gösteren çeşitli rapor ve grafikler içerir. Ayrıca şirket uzmanlarınca tasarlanıp üretilen akıllı bir kart da sistemin parçasıdır.",
      robomed:
        "RoboMed Uzaktan Tıp Sistemi, hastalara uzaktan tıbbi hizmet sunan kapsamlı bir sistemdir. Uzaktan kontrol edilebilen tıbbi cihazlar ve kameralar barındıran robotlar kullanır; bu robotlar yaşamsal bulgular ve çeşitli tıbbi görüntüler dahil tahlil sonuçlarını anlık olarak ilgili hekime iletebilir.",
    },
    about:
      "Şirketimiz bilgi teknolojileri, yapay zekâ ve yazılım mühendisliği alanındaki faaliyetlerine 2020 yılında resmî olarak başladı. Bilgi tabanlı bir şirket olmaktan gurur duyuyoruz. Temel hedeflerimiz; büyük ölçekli yazılım projelerine katılmak, altyapı ve yazılım danışmanlığı, BT hizmetleri satışı, akıllı sistemlerin uygulanması, büyük veri analitiği, veriye dayalı iş modelleri sunmak, mikroservis mimarisi danışmanlığı ve çeşitli danışmanlık ve uygulama hizmetleridir. Bilgi ve uzmanlığımızdan yararlanarak, müşterilerimizin verimliliğini ve işlerini geliştirmelerine yardımcı olacak yenilikçi ve ileri çözümler sunmak için tüm gücümüzle çalışıyoruz.",
    certificates:
      "Uzman ekiplerimizin çabaları ve şirket ve kurumlarla kurduğumuz başarılı iş birlikleri sayesinde, son birkaç yılda bilgi teknolojileri ve yapay zekâ alanlarında çeşitli ürünler geliştirip hayata geçirmekten mutluluk duyuyoruz. Ürünlerimiz arasında e-öğrenme, sanal sınıflar, uzaktan tıp, enerji yönetimi, kullanıcı profili yönetimi, akıllı izleme, tıbbi robot tasarımı, akıllı dekorasyon tasarımı ve akıllı sayaç okuma yer alıyor. Son olarak birçok kurum ve şirketle akıllı sistem ve yazılım tasarımında iş birliği için önemli anlaşmalara vardık. Yakın gelecekte değerli müşterilerimize daha fazla hizmet sunmayı umuyoruz.",
  },
  customers: [
    {
      name: "Asia Watt Tahran Şirketi",
      short: "Asia Watt Tahran",
      period: "2021",
      project: "Baseline",
      text: "Husan, Asia Watt Tahran için geliştirdiği Baseline projesini portföyünde bulundurmaktan gurur duyar. 2021'de başlayan ve aynı yıl tamamlanan projede müşteriye bir web sistemi ve bir mobil sistem teslim edildi. Bu, elektrik tüketim örüntülerini belirlemek ve ölçmek için yapay zekâ tabanlı akıllı bir sistemdir; elektrik enerjisi yönetim sistemlerinde örüntü eşleştirme ve tanıma için tasarlanmıştır. Sistem verileri 5 saniyenin altındaki yanıt süresiyle anlık olarak izler ve analiz eder; bir sanayi tesisinde pilot olarak uygulanıp değerlendirilmiştir.",
    },
    {
      name: "Akademik Yayın Merkezi (Bilim, Araştırma ve Teknoloji Bakanlığı)",
      short: "Akademik Yayın Merkezi",
      period: "2021 – 2022",
      project: "Yadina içerik portalı",
      text: "Akademik Yayın Merkezi ile Yadina içerik portalı ortak projesi 2021'de başladı ve 2022'de tamamlanarak merkeze teslim edildi. Projenin amacı, ulusal ölçekte çeşitli eğitim, mesleki ve uzmanlık içeriklerinden oluşan bir depo oluşturmak, yönetmek, pazarlamak ve sunmaktı. Sistem mesleki, uzmanlık ve akademik içeriklere odaklandı. Özellikleri arasında içerik yükleme, kullanıcı hesabı oluşturma, alışveriş sepeti, kullanıcı yorumlarına göre içerik sıralama ve çeşitli kullanıcı panelleri bulunur.",
    },
    {
      name: "Tebriz Elektrik Dağıtım Şirketi",
      short: "Tebriz Elektrik Dağıtım",
      period: "2022 – günümüz",
      project: "SATAK",
      text: "Husan, 2022'den bu yana Tebriz Elektrik Dağıtım Şirketi ile iş birliği yapmaktan gurur duyar. Bu iş birliğinin ürünü olan SATAK sistemi bilgi tabanlı bir ürüne dönüştü. Sistem, bir mobil uygulama ve kullanıcı yönetimi için bir web sistemi içerir. Amacı, mekanik elektrik sayaçlarının değerlerini görüntülerden tespit etmektir: sayaç değerini çıkarır, sonuçları müşteri faturalaması için diğer sistemlere aktarır ve rakamları internete ihtiyaç duymadan, yalnızca telefonun kendi kaynaklarıyla tanır.",
    },
    {
      name: "Doğu Azerbaycan Eyaleti Su ve Kanalizasyon Şirketi",
      short: "Doğu Azerbaycan Su ve Kanalizasyon",
      period: "2023 – 2024",
      project: "Akıllı su iletimi",
      text: "Husan, Doğu Azerbaycan Eyaleti Su ve Kanalizasyon Şirketi ile akıllı su iletimi projesini başlatıp tamamladığını gururla duyurur. Projenin amacı, su dağıtımı için kapsamlı ve akıllı bir izleme sistemi tasarlamaktı. Bu teknoloji, nesnelerin interneti (IoT) ve yapay zekâ ile su dağıtım şebekesinin hassas ve verimli biçimde izlenmesini sağlar. Sistemde şebekenin akıllı kontrolü ve izlenmesi, gerektiğinde otomatik müdahale ve bildirim hedeflenir.",
    },
    {
      name: "Tebriz Tıp Bilimleri Üniversitesi",
      short: "Tebriz Tıp Bilimleri Üniversitesi",
      period: "",
      project: "Uzaktan muayene",
      text: "Uzaktan muayene projesi, şirketimiz ile Tebriz Tıp Bilimleri Üniversitesi arasındaki iş birliğinin ürünüdür. Sistem; görüntülü muayene, e-posta, akıllı telefonlar, kablosuz araçlar ve diğer uzaktan iletişim teknolojilerini bir arada kullanarak hastaların istedikleri hekime uzaktan ulaşmasını ve muayene olmasını sağlar. Hasta ve hekim farklı coğrafi konumlardadır; bilgi ve iletişim teknolojileri bu etkileşimi mümkün kılar. Teletıp genel olarak, bu teknolojilerle hastalara uzaktan gerçek klinik hizmet sunmaktır.",
    },
    {
      name: "GAT Şirketi, Türkiye",
      short: "GAT · Türkiye",
      period: "2021 – 2022",
      project: "Madrich",
      text: "Uluslararası iş birlikleri kapsamında şirketimiz, Madrich projesi çerçevesinde klinik robotları ve ilgili web sistemlerini geliştirmek için GAT ile ortaklığından gurur duyar. Projede, hekim muayenehanelerinde kullanılmak üzere çeşitli tıbbi cihazlarla donatılmış bir klinik robotu üretildi. Amaç, muayene sırasında tüm yaşamsal bulguların ve gerekli tahlillerin bir hemşirenin yardımıyla robot tarafından yapıldığı, hekimin ise sonuçları anlık inceleyip tanıyı sisteme kaydettiği uzaktan hasta muayeneleridir. Proje 2021'de başladı ve 2022'de teslim edildi.",
    },
    {
      name: "LINES Global, Türkiye",
      short: "LINES Global · Türkiye",
      period: "2022 – 2023",
      project: "Bakım merkezleri için tıbbi robotlar",
      text: "Teletıbbın geliştirilmesi ve tıbbi robotların kullanımı doğrultusunda şirketimiz, 2022'de LINES Global Türkiye ile ortak bir iş birliği başlattı ve 2023'te tamamladı. Bu projede sağlık merkezleri ve şubeleri, merkezin gerekli tüm unsurlarıyla birlikte sisteme kaydolabilir. Tıbbi robotla donatılmış her sağlık merkezi, hastalara bir hekime erişim imkânıyla hizmet sunabilir. Birden çok kullanıcı paneli içeren bu başarılı proje Türkiye ve BAE'de devreye alınmıştır.",
    },
  ],
  faq: [
    { q: "Yazılım projeleri için RFP gerekli mi?", a: "Yöneticilerinin deneyimine dayanarak şirketimiz, her projenin gereksinimlerinin başlamadan önce eksiksiz ve açık biçimde ortaya konmasını önerir; böylece proje kapsamı hem müşteri hem yüklenici için şeffaf olur." },
    { q: "Yazılım projelerinde belirli bir metodoloji kullanmak zorunlu mu?", a: "Bir yazılım sisteminin tasarımında çevik (Agile) bir metodoloji kullanmak, profesyonel bir ekip tarafından uygulanmasının gereğidir. Ayrıca analiz ve tasarım dokümantasyonu, yazılımın müşteriye teslimi için temel bir gereklilik olarak görülmelidir." },
    { q: "Bir yazılım projesinde danışmanlık ekibiyle çalışmak faydalı mı?", a: "Yazılım ve yapay zekâ projelerinde danışmanlık ekibi, sistemin canlı ortamda devreye alınmasının teminatıdır. Bu nedenle orta ve büyük ölçekli projelerde uzman danışmanlık ekipleriyle çalışılması önerilir." },
    { q: "Bir şirket veya kurumda kullanılan sistemin desteği, yazılımı geliştiren firma dışında başka bir şirkete devredilebilir mi?", a: "Genel olarak mümkündür ancak çok yüksek risk taşır. Yine de acil durumlarda, mevcut yazılımın yeterli dokümantasyonu varsa, belirli bir risk göze alınarak uygulanabilir." },
  ],
  servicesPage: {
    intro:
      "Husan, üst düzey yöneticilerinin yazılım ve yapay zekâ alanlarındaki deneyim ve bilgisine dayanarak, kurumların, kuruluşların, kamu ve özel şirketlerin teknoloji ve dijital dönüşüm hedeflerine ulaşmalarına yardımcı olmak için çeşitli danışmanlık hizmetleri sunar. Bu hizmetler RFP hazırlığı, sistem analizi ve tasarımı, yazılım sistemlerinin devreye alınmasına destek, yazılım özelleştirme, süreç ve sistem otomasyonu, akıllı sistemlerin tasarımı ve uygulanması ile IoT tabanlı sistem tasarımını kapsar.",
    groups: [
      {
        id: "consulting",
        kicker: "Danışmanlık",
        title: "Hizmetleri",
        lead: "Kurumun ihtiyaçlarına, sorunlarına ve süreçlerine uygun teknik ve uzman danışmanlık.",
        items: [
          { icon: "file", title: "Gereksinim Analizi Danışmanlığı", text: "Bugün çoğu kurum ve şirketin en önemli ihtiyaçlarından biri, mevcut durumlarını geliştirmek için RFP hazırlamaktır. RFP hazırlamak; pratik deneyim, teknik uzmanlık, güçlü bir sistem bakışı ve gerekli bilimsel ve teknik bilgiye sahip uzmanlar gerektirir. Bu ihtiyacı karşılamak için şirketimiz, ülkenin ve Avrupa'nın önde gelen üniversitelerinin seçkin öğretim üyeleri ve mezunlarının desteğiyle yazılım sistemleri ve süreç otomasyonu için çeşitli kurumsal RFP'ler hazırlamaya hazırdır." },
          { icon: "layout", title: "Sistem Analizi ve Tasarımı Danışmanlığı", text: "Yazılım şirketleri ile kurumlar arasındaki sorunlardan biri, sözleşme tanımlanırken proje kapsamının net olmamasıdır; bu belirsizlik çoğu zaman yazılım tesliminde sorunlara yol açar. Şirketimiz, yönetici ve uzmanlarının deneyiminden yararlanarak standart analiz ve tasarım için gerekli dokümanları hazırlamaya hazırdır; böylece kurumlar süreçlerinin belgelendiğinden emin olur, uygulayıcı firma da uygulama boyunca gerçek proje kapsamını ve müşteri beklentilerini göz önünde tutar." },
          { icon: "rocket", title: "Yazılım Devreye Alma Danışmanlığı", text: "Yeni sistemlerin kurumlara teslimi ve devreye alınması, çoğu zaman güçlü bir dirençle karşılaşan ve birçok durumda projenin başarısız olmasına yol açan kalıcı bir sorundur. Yılların deneyimiyle şirketimiz, yeni sistemin kararlılığını sağlamak için çeşitli yazılım ve altyapı testleri geliştirmiştir. Ardından kurumlarla birlikte net aşamalar tanımlıyor ve bu geçiş için gerekli danışmanlığı sağlıyoruz." },
        ],
      },
      {
        id: "software",
        kicker: "Yazılım",
        title: "Hizmetleri",
        lead: "Husan, kurumlarla iş birliği içinde çeşitli sistemler geliştirmiştir. Şirket bu sistemleri şirket ve kurumlarla paylaşmaya ve yazılım özelleştirmeye hazırdır. Ortak hizmet sunumuna hazır en önemli sistemler şunlardır:",
        items: [
          { icon: "school", title: "Uzmanlık Odaklı Çevrim İçi Kurslar", text: "Şirketimiz, çevrim içi ve çevrim dışı uzmanlık eğitimleri düzenlemek için kapsamlı bir sistem geliştirmiştir. Bu sistem, şirket ve kurumların yazılım lisansı satın almadan uzmanlık eğitimleri düzenlemesine yardımcı olur. Eğitim yönetimi, içerik yönetimi, sınav yönetimi, çevrim içi sınıflar ve kurs sertifikası alt sistemlerini içerir. Kurum yöneticisi ve ilgili kurs tanımlandığında sistem, yöneticiye katılımcı ve eğitmen kaydı için gerekli yetkileri verir. Farklı eğitim senaryolarını desteklemesi sistemin avantajları arasındadır." },
          { icon: "health", title: "Klinik ve Hastane Yönetimi", text: "Bu hizmet; tıbbi kayıtların yönetimi, ilaç reçetesi, tahlillerin yapılması ve yüz yüze ve çevrim içi randevuların planlanması için geliştirilmiştir. Şirket bu hizmeti hekimler ve hastanelerle paylaşmaya hazırdır. Hasta, klinik ve hastaneyle ilgili tüm yönleri kapsayan çeşitli kullanıcı panelleri içerir." },
          { icon: "puzzle", title: "Ürün Özelleştirme", text: "Kurum ve şirketlerle etkileşim doğrultusunda şirketimiz, ürünlerini ve istenen her türlü özel yazılımı kurum ve şirketler için özelleştirmeye hazırdır. Ayrıca diğer kurum ve şirketlerle her türlü yazılımı geliştirmek için ortak yatırım yapmaya da hazırdır." },
        ],
      },
      {
        id: "smart",
        kicker: "Akıllı",
        title: "Hizmetler",
        lead: "",
        items: [
          { icon: "data", title: "Büyük Veri Hizmetleri", text: "Husan'ın yeteneklerinden biri veri ve büyük veri analizidir. Tebriz Üniversitesi'nin lisansüstü öğrencileri ve öğretim üyelerinden oluşan bir grup ile kendi Ar-Ge ekibinden yararlanarak şirket bir büyük veri analiz merkezi kurmuştur. Merkez, akıllı veri analizi için çeşitli platformlar üzerinde araştırma-geliştirme yapar; Farsça, İngilizce ve görüntü verileri için ön işleme platformları bu merkezin çıktıları arasındadır. Merkez ayrıca kurumlarda karar desteği için yönetim panelleri geliştirmek amacıyla kurumsal verileri analiz etmeye hazırdır; bu analiz kurumsal süreçlerin iyileştirilmesinde de büyük fayda sağlar." },
          { icon: "flow", title: "Süreç Otomasyonu", text: "Kurumlarda yapay zekâ kullanımının giderek artan önemi göz önünde bulundurularak şirketimiz, kurum ve şirketlerin gelecekteki durumunu öngörmek için akıllı sistemler tasarlamaya hazırdır. Mevcut kurumsal veriler gizli bir zenginliktir; bu verilerden öğrenmek kurum için parlak bir geleceğin yolunu açabilir." },
          { icon: "brain", title: "Yapay Zekâ Tabanlı Hizmetler", text: "Şirketimiz yapay zekâya dayalı birçok ürün geliştirmiştir; en önemlileri mekanik elektrik, gaz ve su sayaçları için akıllı okuma sistemi SATAK ve akıllı ev dekorasyon sistemi DecoV'dir. Bu ürünlere dayalı her türlü hizmeti kurum ve şirketlere sunmaya hazırız. Bu ürünler üretim hatları ve diğer sektörler için çeşitli akıllı izleme çözümlerine güç verebilir; şirket bu tür projelere katılmaya hazırdır." },
        ],
      },
    ],
    other: {
      title: "Diğer Hizmetler",
      text: "Şirket ve kurumlara hizmet doğrultusunda şirketimiz, kurumların mevcut sistemlerinin bakımı için destek ve danışmanlık sağlamaya hazırdır. Bu kapsamdaki hizmetler sunucu bakımı, sistem yük dengelemesine destek ve mevcut sistemlerin hizmet sunumunu iyileştirmeye yönelik danışmanlığı içerir.",
    },
  },
  productsPage: {
    intro:
      "Husan'ın ürünler sayfası sizi güzel ve verimli bir dünyaya davet ediyor. Husan ile hayatı daha kolay ve keyifli hâle getiren akıllı ve yenilikçi ürünlerin dünyasına adım atarsınız. İleri teknolojilerden çekici tasarımlara kadar Husan size benzersiz bir deneyim sunar. Geniş ürün yelpazesiyle Husan, modern ve optimum bir yaşam tarzına ulaşmanızı hedefler.",
    brochureLead: "Verinin gücünü keşfedin, işinizi bir üst seviyeye taşıyın",
  },
  contactPage: {
    intro:
      "Görüş ve önerilerinizi her zaman dinliyor, hizmetlerimizin kalitesini artırmaya çalışıyoruz. Bu nedenle soru, yorum veya öneriniz varsa lütfen bizimle iletişime geçin. Sizinle çalışmayı ve sizden güzel haberler almayı dört gözle bekliyoruz.",
    formTitle: "İletişim Formunu Gönderin",
    formLead: "Şirketimize gösterdiğiniz ilgi için teşekkür ederiz. Lütfen aşağıdaki formu dikkatle doldurup bize gönderin. Ekibimiz mesajınıza en kısa sürede yanıt verecektir.",
  },
};
