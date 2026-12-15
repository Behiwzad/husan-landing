import type { ProductTexts } from "./types";

const featLead = "Güçlü ve verimli temel alt sistemlerimizle sistem süreçlerinizi en iyi şekilde yönetebilir ve daha iyi kontrol edebilirsiniz.";

export const tr4: ProductTexts = {
  khodgho: {
    name: "Khodgoo",
    subtitle: "Akıllı Bilgilendirme ve Tahsilat Sistemi",
    description: [
      "Khodgoo, sistemdeki VOIP ve IVR yetenekleriyle sistem ile kullanıcılar arasında tek ve çift yönlü iletişim kuran eksiksiz bir sistemdir. Gerekli ve kişiselleştirilmiş bilgileri akıllıca hazırlayıp kullanıcılara mümkün olan en kısa sürede sunar. Amacı; bilgilendirme, tahsilatı kolaylaştırma, kullanıcılara kişiselleştirilmiş bilgi sağlama ve VOIP ile IVR üzerinden yapay zekâyla iletişim kurmaktır. Bir diğer amacı ise yeni yapay zekâ tekniklerinin geliştirilmesi ve uygulanmasıyla kurum-müşteri etkileşimlerini daha akıllı hâle getirmek için konuşma işleme, tanıma ve kullanıcıların ihtiyaç duyduğu bilgilerin çıkarılmasına yönelik kapsamlı bir platform kurmaktır.",
    ],
    intro: [
      "Ses, görüntü ve video işleme; farklı alanlarda çeşitli uygulamaları ve faydaları olan dijital sinyal işlemenin alt dallarıdır ve yapay zekâ ile makine öğrenmesiyle uygulanabilir. Adından da anlaşılacağı gibi ses ve görüntü işleme, dijital sesleri ve görüntüleri işler ve önceden tanımlanmış eğitime dayanarak belirli çıktılar ve bunlardan çıkarılan bilgiler üretir. Bu teknolojiler bugün teknik, endüstriyel, bilimsel, güvenlik, tıbbi, kentsel ve diğer alanlarda yaygın olarak kullanılıyor. Bu uygulamalar arasında metinden konuşmaya dönüştürme giderek daha faydalı hâle geldi; dijital pazarlamanın akıllandırılması buna bir örnektir.",
      "Bu sistemde, yeni derin öğrenme algoritmalarıyla metni konuşmaya dönüştürmek için ses işlemeye odaklanıyoruz. Bu teknoloji, sistemdeki VOIP ve IVR yetenekleriyle sistem ile kullanıcılar arasında tek ve çift yönlü iletişim kurmamızı sağlar. Sistem, gerekli ve kişiselleştirilmiş bilgileri en kısa sürede akıllıca hazırlayıp sunabilir. Amacı; bilgilendirme, tahsilat ve kullanıcılara yapay zekâya dayalı kişiselleştirilmiş bilgi sağlamak için akıllı VOIP ve IVR uygulamaktır.",
    ],
    about: {
      title: "Khodgoo Sistemine Giriş",
      paragraphs: [
        "Khodgoo, sistemdeki VOIP ve IVR yetenekleriyle sistem ile kullanıcılar arasında tek ve çift yönlü iletişim kuran eksiksiz bir sistemdir. Gerekli ve kişiselleştirilmiş bilgileri akıllıca hazırlayıp kullanıcılara mümkün olan en kısa sürede sunar.",
        "Sistem şu üç alt sistemden oluşur:",
        "1. TTS Sistemi: Metni alıp konuşmaya dönüştüren, yaygın olarak TTS diye bilinen bir konuşma işleme ve tanıma sistemidir. Mümkün olan en yüksek doğruluk ve hızla konuşma üretmek için en yeni makine öğrenmesi teknikleri kullanılır. Geliştirilen sistem otoregresif değildir ve konuşmayı metinden en kısa sürede tahmin edip üretir; bunun için yeni derin öğrenme algoritmaları ve transformer'lar tasarlanmıştır. Sistem farklı lehçelerde konuşma üretebilir.",
        "2. VOIP Sistemi: Hedef kitlenin telefon numaralarını ve TTS ile üretilen sesi alır, müşterileri arayarak ad ve soyadlarıyla birlikte istenen mesajı iletir. Kullanıcı bilgilerine göre aramaları kişiselleştirebilir. Dakika başına arama sayısı, mevcut telekomünikasyon kanalı sayısına göre ayarlanabilir.",
        "3. IVR Alt Sistemi: Bir kurum ile kullanıcıları arasında etkileşimli arama senaryolarının kodlama yapmadan tanımlanmasını sağlar. Kullanıcı belirlenen numarayı aradığında sistemle etkileşim başlar; kullanıcıdan bilgi alındıktan sonra ilgili bilgiler sistemin ürettiği sesle anında iletilir.",
      ],
    },
    goals: {
      title: "Khodgoo'nun Hedefleri",
      lead: [
        "Bu sistemin amacı; bilgilendirme, tahsilatı kolaylaştırma ve VOIP ile IVR üzerinden yapay zekâyla kullanıcılarla iletişim kurmaktır. Birincil odak noktası, bilgilendirmeyi kişiselleştirmek ve kullanıcı-sistem iletişimini etkileşimli kılmak için metnin doğru biçimde konuşmaya dönüştürülmesidir. Çok sayıda kullanıcı, gönderilen mesajların çeşitliliği ve mesaj iletimindeki insan hatası nedeniyle geleneksel sistemler bugünün akıllı dijital dünyasında etkinliğini yitirmiştir. Genel olarak sistemin amacı, kurum-müşteri etkileşimlerini daha akıllı hâle getirmek için konuşma işleme, tanıma ve bilgi çıkarmaya yönelik kapsamlı bir platform kurmaktır.",
      ],
      items: [
        { title: "Hedef Kitlenin Belirlenmesi", text: "Hedef kullanıcıları doğru belirlemek ve ihtiyaç ile özelliklerine göre sınıflandırmak için veri analizi." },
        { title: "Bilgilendirme, Tahsilat ve Hedef Gruplarla İletişim", text: "Bilgilendirme ve tahsilat takibi için hedef kullanıcı gruplarına mesaj gönderme ve akıllı aramalar yapma." },
        { title: "Bilgilendirme ve Müşteri Desteğinde İnsan Hatasının Azaltılması", text: "Manuel işlemlerden kaynaklanan hataları azaltmak için bilgilendirme ve müşteri destek süreçlerinin otomasyonu." },
        { title: "Bilgilendirme ve Tahsilat Etkinliğinin İzlenmesi", text: "Sistem performansını iyileştirmek için bilgilendirme ve tahsilat süreçlerinin sonuçlarını değerlendirme ve analiz etme." },
        { title: "Yönetim Raporlaması", text: "Kurum içinde daha iyi kararları desteklemek için analitik ve yönetsel raporlar." },
        { title: "Kurum ile Müşteri Arasında Yapay Zekâ Destekli Çift Yönlü İletişim", text: "Yapay zekâ tabanlı sistemlerle kurumlar ve müşteriler arasında çift yönlü etkileşim." },
        { title: "Sürekli ve İzlenebilir Müşteri Hizmetleri", text: "Müşterilerin her zaman hizmet alabilmesi ve taleplerini takip edebilmesi." },
        { title: "Akıllı ve Etkileşimli Müşteri Hizmetleri", text: "Kullanıcı deneyimini iyileştirmek için geleneksel hizmetlerin etkileşimli ve akıllı hizmetlere dönüştürülmesi." },
        { title: "Akıllı ve Doğru Müşteri Desteği", text: "Yapay zekâyla müşteri soru ve taleplerine doğru ve hızlı yanıtlar." },
        { title: "Yapay Zekâyla Anlık Bilgilendirme", text: "Mesaj ve bildirimlerin anında ve en kısa sürede gönderilmesi." },
        { title: "Kişiselleştirilmiş Bilgilendirme", text: "Mesajların her kullanıcının özellik ve ihtiyaçlarına göre özelleştirilip gönderilmesi." },
        { title: "Hızlı Toplu Bilgilendirme", text: "Çok sayıda kullanıcıya en kısa sürede eş zamanlı mesaj ve arama." },
      ],
    },
    features: {
      title: "Sistemin Temel Özellikleri",
      lead: [featLead],
      items: [
        { title: "En Yeni Yapay Zekâ Algoritmalarıyla Çok Lehçeli Metinden Konuşmaya", text: "Girilen metni, ileri yapay zekâ algoritmalarıyla farklı lehçe ve tonları destekleyen doğal konuşmaya dönüştürün." },
        { title: "Mevcut Kanallara Göre Otomatik ve Eş Zamanlı Aramalar", text: "Telekomünikasyon kanallarının kapasitesini gözeterek çok sayıda kullanıcıyı aynı anda otomatik arayın." },
        { title: "Her Metin ve Değişkenin Akıllıca Konuşmaya Dönüştürülmesi", text: "Farklı metin türlerini ve dinamik değişkenleri alıp akıllıca sesli mesajlara dönüştürün." },
        { title: "Yüksek SMS Maliyetlerinin ve Borçlulardaki Düşük Etkinliğinin Azaltılması", text: "SMS gibi yöntemlere kıyasla bilgilendirme maliyetini düşürürken, özellikle tahsilat takibinde iletişim etkinliğini artırın." },
        { title: "Otomatik Veri Alımı ve Abone Güncellemesi için Yalda Sistemiyle Entegrasyon", text: "Abone bilgilerini otomatik almak ve verileri güncellemek için Yalda sistemine doğrudan bağlanın." },
        { title: "Diğer Abone Yönetim Sistemleriyle Entegrasyona Hazır", text: "Diğer abone yönetim sistemleri ve kurumsal platformlarla entegrasyon ve bilgi alışverişi." },
        { title: "Hızlı Metinden Konuşmaya için Otoregresif Olmayan Modeller", text: "Konuşma üretim hızını ve arama işleme performansını artırmak için hızlı modellerden yararlanın." },
        { title: "Kişiye Özel Aramalar için Metinde Değişken Tanımlama", text: "Mesaj metninde farklı değişkenler tanımlayarak her kullanıcının bilgisine uygun arama ve sesli mesajlar oluşturun." },
        { title: "Olası Hatalardan Öğrenme", text: "Hataları analiz ederek ve geri bildirimle model doğruluğunu artırarak sistem performansını iyileştirin." },
        { title: "Otomatik Model Güncellemeleri", text: "Sistem kalitesini ve doğruluğunu korumak için yapay zekâ modellerini otomatik güncelleyin ve geliştirin." },
        { title: "Kullanıcı Yönetimi için Sistem Yönetimi", text: "Kullanıcıları, erişim düzeylerini ve sistem ayarlarını yönetmek için bir yönetim paneli." },
        { title: "Başarılı, Başarısız ve Diğer Aramaların Raporlanması", text: "Başarılı ve başarısız aramalar ile diğer performans göstergeleri dahil arama durumuna ilişkin ayrıntılı raporlar." },
        { title: "Kodlama Gerektirmeyen Dinamik Kurumsal IVR", text: "Etkileşimli sesli yanıt (IVR) sistemini programlama gerektirmeden dinamik olarak oluşturun ve yönetin." },
        { title: "Çoklu Kullanıcı Panelleri", text: "Kurumsal rollere ve kullanıcı ihtiyaçlarına uygun farklı kullanıcı panelleri." },
        { title: "Sistem Raporu Yönetimi", text: "Analiz ve yönetim kararları için sistem performans raporlarını kaydedin, saklayın ve yönetin." },
      ],
    },
  },
  fenjan: {
    name: "Fanjan",
    subtitle: "Kapsamlı İçerik Yönetim Sistemi",
    description: [
      "Fanjan; kullanıcıları öğrenme süreci boyunca güçlendirmek, dijital eğitimin kalitesini artırmak, eğitim içeriğini yönetip sunmak ve eğitmenler ile öğrenciler arasındaki iletişimi kolaylaştırmak için tasarlanmış kapsamlı ve entegre bir eğitim platformudur. Modern eğitim ihtiyaçları gözetilerek tasarlanan sistem; bilgiye erişimi kolaylaştırmak, kursları yönetmek ve öğrencileri değerlendirmek için geniş bir hizmet yelpazesi sunar. Web sürümü, Android uygulaması ve iOS sürümü olmak üzere üç ayrı platformda geliştirilmiştir; kullanıcılar cihaz veya işletim sisteminden bağımsız olarak hizmet ve içeriklere her zaman, her yerden erişebilir.",
    ],
    intro: [
      "Teknolojideki dikkat çekici ilerleme ve bilgi teknolojileri alanındaki dönüşümle birlikte geleneksel eğitim ve öğrenme yaklaşımları köklü biçimde değişti. Teknoloji; iletişim, iş dünyası, sağlık ve eğitim gibi insan yaşamının pek çok yönünü benzeri görülmemiş ölçüde dönüştürdü. Bu alanlar arasında eğitim, bu gelişmelerden en çok yararlananlardan biri oldu ve giderek e-öğrenmeye ve dijital platformlara yöneldi.",
      "Öğrenme artık fiziksel sınıflarla ve geleneksel ortamlarla sınırlı değil. Bugün akıllı eğitim sistemleri sayesinde öğrenciler ve eğitmenler zaman ve mekân kısıtlaması olmadan öğrenme ve değerlendirme sürecine katılabiliyor. Bu modern platformlar yalnızca eğitim içeriği ve uzmanlık kursları sunmayı kolaylaştırmakla kalmadı; kaynak yönetimini, performans değerlendirmesini ve eğitmen-öğrenci iletişimini de daha hedefli ve düzenli hâle getirdi.",
    ],
    about: {
      title: "Fanjan Sistemine Giriş",
      paragraphs: [
        "Fanjan İçerik Yönetim Sistemi, eğitim içeriğini yönetmek için kapsamlı ve güçlü bir platform oluşturmak amacıyla tasarlandı. Modern teknolojilerden yararlanan sistem; kurs sunmak, farklı rollere sahip kullanıcıları yönetmek ve standart sınavlar düzenlemek için esnek bir ortam sağlar. Projenin vizyonu, dijital ortamda eğitim içeriği oluşturma, dağıtma ve değerlendirme için verimli araçlar sunarak eğitim kurumlarını, eğitmenleri ve öğrencileri güçlendirmektir. Fanjan; kurs içeriği, kullanıcılar, ücretsiz ve ücretli kurslar ile sınav ve değerlendirme süreçleri için entegre bir çerçeve sunar. Yönetici, eğitmen, asistan ve öğrenci gibi ayrı roller tanımlanarak her kullanıcının sorumluluklarını net yetkilerle düzenli biçimde yerine getirebileceği bir ortam oluşturulur.",
        "Fanjan; konu oluşturma, ücretsiz veya ücretli kurs ekleme, video ve ders notları gibi çoklu ortam içerikleri yükleme ile çevrim içi çoktan seçmeli ve yazılı sınavlar düzenleme imkânı sunarak eğitimin akıllanmasında etkili bir adım atar. Ücretli kurslar için erişim kodu ve QR Code tanımlama, otomatik sınav yönetimi ve asistanlara rol atama da sistemin temel özellikleri arasındadır.",
        "Sistem; web sürümü, Android uygulaması ve iOS sürümü olmak üzere üç ayrı platformda geliştirildi; kullanıcılar cihaz veya işletim sisteminden bağımsız olarak hizmet ve içeriklere her zaman, her yerden erişebilir. Bu özellik Fanjan'ı eğitim camiasının tüm üyeleri için kapsamlı, dinamik ve erişilebilir bir platform yapar.",
        "Fanjan İçerik Yönetim Sistemi, dijital eğitimin kalitesini artırmak ve eğitmenler, öğrenciler ve eğitim yöneticileri arasındaki iletişimi kolaylaştırmak için geliştirildi; teknoloji ve iletişim çağında eğitim camiasının artan ihtiyaçlarına etkili bir yanıttır.",
      ],
    },
    goals: {
      title: "Fanjan'ın Hedefleri",
      lead: [
        "Fanjan İçerik Yönetim Sistemi, kullanıcıları öğrenme sürecinde ve eğitim içeriği yönetiminde güçlendirmek için tasarlanmış kapsamlı ve entegre bir eğitim platformudur. Modern eğitim ihtiyaçlarını gözeterek bilgiye erişimi kolaylaştırmak, kursları yönetmek ve öğrencileri değerlendirmek için geniş bir hizmet yelpazesi sunar. Birincil amacı, eğitim içeriğini farklı düzeylerde (ücretsiz ve ücretli) yönetmek ve sunmak için akıllı bir platform sağlamaktır; içeriği etkili biçimde düzenlerken eğitmenler, öğrenciler ve yöneticiler için akıcı ve verimli bir deneyim hedefler.",
      ],
      items: [
        { title: "Kapsamlı Kullanıcı ve Rol Yönetimi", text: "Farklı rollere (yönetici, eğitmen, asistan ve öğrenci) sahip kullanıcıları oluşturma, sınıflandırma ve yönetme; her rol için ayrı erişim düzeyleri." },
        { title: "Konu ve Kurs Oluşturma ve Yönetimi", text: "Konu oluşturma, ücretsiz ve ücretli kurslar tanımlama ve her kursun içeriğini düzenleme." },
        { title: "Eğitim İçeriği Yönetimi", text: "Eğitim videoları, ders notları ve diğer kaynaklar dahil çeşitli içerikleri yükleme; erişim düzeyi (ücretsiz/ücretli) ve yayın takvimi ayarlama." },
        { title: "Gelişmiş Sınav Yönetim Sistemi", text: "Süre sınırı, başlangıç-bitiş saatleri ve tekrar hakkı ayarlanabilen çoktan seçmeli ve yazılı çevrim içi sınavlar tasarlama ve uygulama." },
        { title: "Otomatik ve Manuel Değerlendirme", text: "Çoktan seçmeli sınavların sistemce otomatik, yazılı sınavların eğitmen veya asistanlarca manuel değerlendirilmesi; sonuçlar sınav biter bitmez gösterilir." },
        { title: "Ücretli Kurs Erişim Yönetimi", text: "Ücretli kurslar için manuel veya QR Code ile erişim kodları oluşturma ve sağlama." },
        { title: "Çoklu Platform Desteği", text: "Kapsamlı kullanıcı erişimi için web sürümü, Android uygulaması ve iOS sürümüyle hizmet." },
        { title: "Gelişmiş Eğitim İçeriği Koruması", text: "Fikrî mülkiyet haklarını korumanın ve içeriğin izinsiz dağıtımını önlemenin önemi nedeniyle Fanjan, sınavları korumak için gelişmiş mekanizmalar içerir." },
        { title: "Eğitim Videolarının Kısıtlanması ve Korunması", text: "Bu özellik, değerli kurs içeriğinin yetkisiz erişime ve yasa dışı indirmeye karşı korunmasını sağlar." },
      ],
    },
    features: {
      title: "Sistemin Temel Özellikleri",
      lead: [featLead],
      items: [
        { title: "Kurs ve Eğitim Programı Yönetimi", text: "Konu ve kursları hiyerarşik bir yapıda, çoklu ortam içeriğiyle oluşturun, düzenleyin ve organize edin." },
        { title: "Eğitim İçeriğine Planlı Erişim", text: "Kurslar için yayın zamanları belirleyin ve kullanıcı erişimini eğitim takvimine göre sınırlayın." },
        { title: "Sınav Yönetimi", text: "Öğrenci ilerlemesini değerlendirmek için çevrim içi sınavları tasarlayın, planlayın, otomatik puanlayın ve sonuçlarını sunun." },
        { title: "Web, Android ve iOS Sürümleri", text: "Duyarlı tasarım ve tutarlı kullanıcı deneyimiyle sistemi tüm platformlarda kullanın." },
        { title: "Kullanıcı Yönetimi", text: "Erişim düzeylerini, kaydı, girişi, sınıflandırmayı ve kurslardaki kullanıcı etkinliklerinin takibini kontrol edin." },
        { title: "Kapsamlı Raporlama", text: "Eğitim performansı, katılım oranları, notlar ve genel öğrenci ilerlemesi hakkında analitik raporlar oluşturun." },
      ],
    },
  },
  rahjouyan: {
    name: "Rahjooian Giti (Nur el-Kalem)",
    subtitle: "Öğrenci Kabul Yönetimi için Kapsamlı Çok Dilli Platform",
    description: [
      "Rahjooian Giti (Nur el-Kalem), eğitim kurumları ve üniversitelerde öğrenci kabul süreçlerini yönetmek için kapsamlı ve çok dilli bir platformdur. Başvuru, dosya oluşturma, belge inceleme, finansal belge yönetimi ve kabul durumu takibi gibi tüm aşamalar için entegre bir ortam sunar. Sistemin amacı süreç verimliliğini artırmak, insan hatalarını azaltmak ve iş akışlarında şeffaflık sağlamaktır. Modern yazılım teknolojilerinden yararlanarak güvenilir ve verimli bir platform sunar.",
    ],
    intro: [
      "Son yıllarda yükseköğretimin uluslararasılaşması ve farklı ülkelerden öğrenci kabulü, üniversiteler ve eğitim kurumları için önemli hedefler hâline geldi. Uluslararası öğrenci kabulü, belge doğrulama, başvuru durumu takibi ve bunlarla ilişkili finansal işlemlerin yönetimi entegre ve verimli bir sistem gerektirir. Birçok kurumda bu süreçler farklı araçlarla ayrı ayrı yürütülür; bu da karmaşıklığa, insan hatalarına ve işlem hızının düşmesine yol açar.",
      "Bu bağlamda; kabulün tüm aşamalarını, başvuru yönetimini, finansal belgelerin sunulması ve doğrulanmasını ve farklı kullanıcılar arasındaki etkileşimi merkezî olarak yönetebilen kapsamlı bir sisteme sahip olmak özellikle önemlidir. Rahjooian Giti (Nur el-Kalem), bu süreçleri kolaylaştırmak ve uluslararası öğrencilerin kabulünü yönetmek için entegre bir platform sunmak üzere tasarlanıp hayata geçirildi.",
    ],
    about: {
      title: "Rahjooian Giti (Nur el-Kalem) Sistemine Giriş",
      paragraphs: [
        "Rahjooian Giti (Nur el-Kalem), eğitim kurumları ve üniversitelerde öğrenci kabul süreçlerini yönetmek için kapsamlı ve çok dilli bir platformdur. Farsça, Arapça, Türkçe ve İngilizce desteğiyle farklı ülkelerden kullanıcıların ve adayların platformu kullanmasını sağlar.",
        "Başvuru, dosya oluşturma, belge doğrulama, finansal belge yönetimi ve kabul durumu takibiyle ilgili tüm aşamalar entegre bir platform üzerinden yürütülür. Sistem yöneticisi, mali muhasebeci, temsilci, personel ve öğrenci gibi farklı roller tanımlanarak her kullanıcı kendisine atanan erişim düzeyine göre belirli işlemleri gerçekleştirebilir.",
        "Sistemin diğer yetenekleri arasında üniversite ve akademik program bilgilerinin yönetimi ile belgelerin ve dosyaların hiyerarşik bir süreçle incelenip onaylanması yer alır. Bu yetenekler operasyonel süreçlerde doğruluğu, şeffaflığı ve verimliliği artırır. Modern yazılım teknolojilerinden yararlanan sistem, kabul süreçleri ve ilgili finansal işlemler için güvenilir ve verimli bir platform sunar.",
      ],
    },
    goals: {
      title: "Rahjooian Giti'nin Hedefleri",
      lead: [
        "Rahjooian Giti'nin (Nur el-Kalem) birincil amacı, eğitim kurumlarındaki öğrencilerin kabulü, belge doğrulaması ve finansal işlemleri için entegre bir platform sunmaktır. Sistem; süreç verimliliğini artırmak, insan hatalarını azaltmak ve iş akışlarında şeffaflık sağlamak için tasarlanmıştır.",
      ],
      items: [
        { title: "Öğrenci Kabulü ve Başvuru Süreçlerinin Bütünleştirilmesi", text: "Kayıt, belge doğrulama ve başvuru yönetiminin tüm aşamaları tek bir sistemde yürütülür; bilgiler farklı platformlara dağılmaz." },
        { title: "Operasyonel ve Mali Birimler Arasında İletişim ve İş Birliği", text: "Ortak erişim ve tanımlı iş akışlarıyla operasyonel, eğitim ve mali birimler arasında daha hızlı ve koordineli etkileşim." },
        { title: "Finansal Belge ve Ödemelerin Doğru Yönetimi", text: "Tüm ödemeler, makbuzlar ve finansal belgeler doğruluk, şeffaflık ve izlenebilirlik için sistematik olarak kaydedilir ve yönetilir." },
        { title: "Uluslararası Adaylar için Çok Dilli Platform", text: "Çok dil desteği, uluslararası adayların dil engeli olmadan kayıt olmasına, belge sunmasına ve başvurularını takip etmesine yardımcı olur." },
        { title: "Şeffaflık ve Başvuru İnceleme Takibi", text: "Adaylar ve yöneticiler başvurunun her aşamadaki durumunu görebilir, inceleme ve karar sürecini şeffaf biçimde takip edebilir." },
      ],
    },
    features: {
      title: "Sistemin Temel Özellikleri",
      lead: [featLead],
      items: [
        { title: "Çok Dilli Sistem", text: "Farklı ülkelerden kullanıcı ve adayların kolay erişimi için Farsça, Arapça, Türkçe ve İngilizce desteği." },
        { title: "Rol ve Kullanıcı Erişim Yönetimi", text: "Sistem yöneticisi, mali muhasebeci, temsilci, personel ve öğrenci gibi farklı rollerin farklı erişim düzeyleriyle tanımlanması." },
        { title: "Kabul Başvurusu Yönetimi", text: "Üniversite ve eğitim kurumlarına yapılan kabul başvurularının kaydı, incelenmesi ve takibi." },
        { title: "Üniversite ve Akademik Program Yönetimi", text: "Üniversiteler, akademik ve eğitim programlarına ilişkin bilgilerin sistemde kaydı ve yönetimi." },
        { title: "Finansal Belge ve Bilgi Yönetimi", text: "Kabul süreci ve ödemelerle ilgili finansal belgelerin kaydı, incelenmesi ve yönetimi." },
        { title: "Hiyerarşik Belge Onay Süreci", text: "Başvuruların ve finansal belgelerin tanımlı bir iş akışına göre, birden çok yönetim kademesinde incelenip onaylanması." },
        { title: "Adaylara Özel Portal", text: "Öğrencilerin başvuru durumunu görmesi, belge yüklemesi ve kabul aşamalarını takip etmesi." },
        { title: "Merkezî Bilgi Yönetimi", text: "Başvuru bilgilerine, belgelere ve kullanıcı etkinliklerine merkezî bir sistem üzerinden entegre erişim." },
      ],
    },
  },
};
