// Yasal sayfaların Türkçe ASIL metni. Diğer diller bu metnin çevirisidir; metin değişirse onlar da güncellenmelidir.
import { LEGAL_ADDRESS, LEGAL_EMAIL, LEGAL_PHONE, type LegalTexts } from './types';

const legalTr: LegalTexts = {
  privacy: [
    { h: '1. Veri Sorumlusu', p: ['Bu gizlilik politikası, CSC-TR Ecza Deposu ve CSC-AZ Pharmaceutical Warehouse (bundan sonra "CSC" olarak anılacaktır) tarafından yönetilmektedir. Kişisel verilerinizin korunması bizim için en üst düzey önceliktir. Bu politika, web sitemizi ziyaret ettiğinizde ve hizmetlerimizi kullandığınızda kişisel verilerinizin nasıl toplandığını, kullanıldığını ve korunduğunu açıklar.'] },
    { h: '2. Toplanan Veriler', p: ['Web sitemiz aracılığıyla aşağıdaki kişisel veriler toplanabilir:'], items: [
      'İletişim bilgileri (ad, soyad, e-posta adresi, telefon numarası)',
      'Şirket/kurum bilgileri',
      'IP adresi, tarayıcı türü, işletim sistemi',
      'Site kullanım istatistikleri ve tercihleri',
      'Çerezler aracılığıyla toplanan teknik veriler',
    ] },
    { h: '3. Veri Kullanım Amaçları', p: ['Kişisel verileriniz aşağıdaki amaçlarla kullanılmaktadır:'], items: [
      'Hizmet taleplerinizin karşılanması',
      'Siparişlerinizin işlenmesi ve takibi',
      'Yasal yükümlülüklerin yerine getirilmesi (Sağlık Bakanlığı, GDP)',
      'Site performansının iyileştirilmesi',
      'Güvenlik ve dolandırıcılık önleme',
    ] },
    { h: '4. Veri Saklama Süresi', p: ['Kişisel verileriniz, yasal yükümlülüklerimiz gereği en az 10 yıl boyunca saklanır. İletişim formu verileri 2 yıl, çerez verileri ise 1 yıl saklanmaktadır. Yasal sürelerin dolmasının ardından verileriniz güvenli bir şekilde silinir veya anonimleştirilir.'] },
    { h: '5. Veri Güvenliği', p: ['Verilerinizin güvenliği için endüstri standardı SSL şifreleme, güvenlik duvarları ve erişim kontrol mekanizmaları kullanmaktayız. Düzenli güvenlik denetimleri yapılmakta ve personelimize veri koruma eğitimleri verilmektedir.'] },
    { h: '6. Haklarınız', p: ['KVKK ve GDPR kapsamında aşağıdaki haklara sahipsiniz:'], items: [
      'Verilerinize erişim hakkı',
      'Düzeltme hakkı',
      'Silinme hakkı ("unutulma hakkı")',
      'İşleme sınırlama hakkı',
      'Veri taşınabilirliği hakkı',
      'İtiraz hakkı',
    ] },
    { h: '7. İletişim', p: ['Gizlilik politikamız hakkında sorularınız veya talepleriniz için bizimle iletişime geçebilirsiniz:'], contact: ['mail', 'address'] },
  ],

  terms: [
    { h: '1. Kabul', p: ['Bu web sitesini kullanarak, aşağıdaki kullanım şartlarını ve koşullarını kabul etmiş sayılırsınız. Bu şartları kabul etmiyorsanız, lütfen sitemizi kullanmayınız. CSC-TR ve CSC-AZ (bundan sonra "CSC" olarak anılacaktır) bu şartları önceden haber vermeksizin değiştirme hakkını saklı tutar.'] },
    { h: '2. Hizmet Kapsamı', p: ['CSC, Sağlık Bakanlığı onaylı ecza depoları aracılığıyla ilaç depolama, lojistik, soğuk zincir yönetimi ve dijital tedarik platformu hizmetleri sunmaktadır. Tüm hizmetler Good Distribution Practice (GDP) standartlarına uygun olarak yürütülmektedir. Hizmetler yalnızca yetkili sağlık kuruluşları ve lisanslı eczaneler için sunulmaktadır.'] },
    { h: '3. Sağlık Çalışanı Onayı', p: ['İlaç ürünleri bölümü yalnızca doktor, eczacı, hemşire ve diğer yetkili sağlık çalışanlarına yöneliktir. Bu bölüme erişim, sağlık çalışanı olduğunuzu beyan etmenizi gerektirir. CSC, bu beyanın doğruluğunu doğrulama hakkını saklı tutar.'] },
    { h: '4. Fikri Mülkiyet', p: ['Bu web sitesindeki tüm içerik (metin, grafik, logo, simge, görüntü, ses klipleri, dijital indirmeler ve yazılım dahil) CSC\'nin mülkiyetindedir ve Türkiye Cumhuriyeti ve uluslararası telif hakkı yasaları ile korunmaktadır. İçeriğin izinsiz çoğaltılması, dağıtılması veya değiştirilmesi kesinlikle yasaktır.'] },
    { h: '5. Sorumluluk Sınırlaması', p: ['CSC, web sitesindeki bilgilerin doğruluğu ve güncelliği konusunda makul özen göstermektedir. Ancak, bu bilgilerin eksiksiz veya hatasız olduğunu garanti etmez. Site kullanımından doğabilecek doğrudan veya dolaylı zararlardan CSC sorumlu tutulamaz.'] },
    { h: '6. Yasaklı Kullanımlar', p: ['Sitemizi kullanırken yasa dışı faaliyetlerde bulunamaz, zararlı yazılım yayamaz, hizmetlerimizi aksatacak davranışlarda bulunamaz veya başkalarının haklarını ihlal edemezsiniz. Bu tür kullanımlar tespit edildiğinde, ilgili hesaplar derhal sonlandırılır ve yasal işlem başlatılır.'] },
    { h: '7. Bağlantılar', p: ['Web sitemiz üçüncü taraf web sitelerine bağlantılar içerebilir. Bu sitelerin içeriği üzerinde kontrolümüz yoktur ve içeriklerinden sorumlu değiliz. Bağlantı verilen sitelerin gizlilik politikalarını ve kullanım şartlarını incelemenizi öneririz.'] },
    { h: '8. Uygulanacak Hukuk', p: ['Bu kullanım şartları Türkiye Cumhuriyeti yasalarına tabidir ve bu yasalara göre yorumlanacaktır. Doğabilecek herhangi bir anlaşmazlık, İstanbul mahkemelerinin yetkisine tabidir.'] },
    { h: '9. İletişim', contact: ['mail'] },
  ],

  cookie: [
    { h: '1. Çerez Nedir?', p: ['Çerezler, web sitemizi ziyaret ettiğinizde tarayıcınız aracılığıyla cihazınıza kaydedilen küçük metin dosyalarıdır. Bu dosyalar, sitemizin düzgün çalışmasını sağlamak, kullanıcı deneyimini iyileştirmek ve site trafiğini analiz etmek için kullanılır.'] },
    { h: '2. Kullandığımız Çerez Türleri', boxes: [
      { h: 'Zorunlu Çerezler', p: 'Bu çerezler, web sitemizin temel işlevleri için gereklidir ve devre dışı bırakılamaz. Oturum yönetimi, güvenlik ve dil tercihleri bu kapsamdadır.' },
      { h: 'Analitik Çerezler', p: 'Sitemizin nasıl kullanıldığını anlamamıza yardımcı olan istatistiksel çerezlerdir. Bu çerezler, ziyaretçi sayısı, trafik kaynakları ve en çok ziyaret edilen sayfalar gibi bilgileri anonim olarak toplar.' },
      { h: 'Tercih Çerezleri', p: 'Dil tercihlerinizi, tema ayarlarınızı ve diğer kişiselleştirilmiş seçimlerinizi hatırlamak için kullanılır.' },
    ] },
    { h: '3. Çerez Yönetimi', p: ['Tarayıcı ayarlarınızdan çerezleri kabul etmemeyi veya mevcut çerezleri silmeyi seçebilirsiniz. Ancak, bazı çerezleri devre dışı bırakmak sitemizin bazı özelliklerinin düzgün çalışmamasına neden olabilir. Tarayıcınızın ayarlar bölümünden çerez tercihlerinizi yönetebilirsiniz.'] },
    { h: '4. Üçüncü Taraf Çerezleri', p: ['Web sitemiz, analitik hizmetleri için Google Analytics gibi güvenilir üçüncü taraf hizmetler kullanabilir. Bu hizmetler, kendi çerez politikalarına tabidir.'] },
    { h: '5. İletişim', contact: ['mail'] },
  ],

  kvkk: [
    { h: '1. Veri Sorumlusu ve Temsilcisi', p: ['6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca, kişisel verileriniz; veri sorumlusu olarak CSC-TR Ecza Deposu tarafından aşağıda açıklanan kapsamda işlenmektedir.'], facts: [
      ['Ünvan', 'CSC-TR Ecza Deposu'],
      ['Adres', LEGAL_ADDRESS],
      ['Telefon', LEGAL_PHONE],
      ['E-posta', LEGAL_EMAIL],
    ] },
    { h: '2. Kişisel Verilerin İşlenme Amaçları', p: ['Kişisel verileriniz aşağıdaki amaçlarla ve hukuki sebeplerle işlenmektedir:'], items: [
      'Hizmet taleplerinizin alınması ve değerlendirilmesi (sözleşme ilişkisi)',
      'Sağlık Bakanlığı mevzuatına uygun kayıt tutma (hukuki yükümlülük)',
      'GDP (İyi Dağıtım Uygulamaları) kapsamında izlenebilirlik',
      'Sipariş ve lojistik süreçlerinin yürütülmesi',
      'Bilgi güvenliği ve yetkisiz erişim önleme',
    ] },
    { h: '3. İşlenen Kişisel Veriler', p: ['Tarafınıza ait aşağıdaki kişisel veriler işlenebilmektedir:'], items: [
      'Kimlik bilgileri (ad, soyad)',
      'İletişim bilgileri (e-posta, telefon)',
      'Meslek bilgileri (sağlık çalışanı beyanı)',
      'İşlem bilgileri (sipariş geçmişi)',
      'Çevrimiçi tanımlayıcılar (IP adresi, çerez verileri)',
    ] },
    { h: '4. Veri Aktarımı', p: ['Kişisel verileriniz, yasal yükümlülüklerimiz çerçevesinde Sağlık Bakanlığı, gümrük yetkilileri ve yasal mercilere aktarılabilir. Ayrıca, lojistik hizmet sağlayıcılarımıza ve iş ortaklarımıza, hizmet sunumu amacıyla sınırlı olarak aktarılabilir. Verileriniz yurt dışına aktarılmamaktadır.'] },
    { h: '5. Veri Güvenliği', p: ['KVKK\'nın 12. maddesi uyarınca, kişisel verilerinizin güvenliğini sağlamak amacıyla uygun teknik ve idari tedbirler alınmaktadır. Verileriniz şifreleme, erişim kontrolü, güvenlik duvarı ve düzenli denetim mekanizmaları ile korunmaktadır.'] },
    { h: '6. Haklarınız (KVKK Md. 11)', p: ['KVKK kapsamında aşağıdaki haklara sahipsiniz:'], items: [
      'Kişisel verilerinizin işlenip işlenmediğini öğrenme',
      'Kişisel verileriniz işlenmişse buna ilişkin bilgi talep etme',
      'İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme',
      'Yurt içinde / yurt dışında aktarıldığı üçüncü kişileri bilme',
      'Eksik veya yanlış işlenmişse düzeltilmesini isteme',
      'KVKK\'nın 7. maddesinde öngörülen şartlar çerçevesinde silinmesini / yok edilmesini isteme',
      'Düzeltme, silme yok etme işlemlerinin aktarım yapılan üçüncü kişilere bildirilmesini isteme',
      'İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi nedeniyle aleyhinize bir sonuç doğmasına itiraz etme',
      'Kanuna aykırı olarak işlenmesi sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme',
    ] },
    { h: '7. Başvuru Yöntemi', p: ['Yukarıda belirtilen haklarınızı kullanmak için, aşağıdaki iletişim kanallarından bize ulaşabilirsiniz. Başvurunuz en geç 30 gün içinde yanıtlanacaktır.'], contact: ['mail', 'phone', 'address'] },
  ],
};

export default legalTr;
