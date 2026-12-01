// Yasal sayfaların Azerbaycanca çevirisi. Asıl metin tr.ts'dir; tr.ts değişirse bu dosya da güncellenmelidir.
import { LEGAL_ADDRESS, LEGAL_EMAIL, LEGAL_PHONE, type LegalTexts } from './types';

const legalAz: LegalTexts = {
  note: 'Bu mətn türk dilindəki orijinal mətnin tərcüməsidir; hər hansı uyğunsuzluq olduqda türk dilindəki mətn əsas götürülür.',

  privacy: [
    { h: '1. Məlumat Nəzarətçisi', p: ['Bu məxfilik siyasəti CSC-TR Ecza Deposu və CSC-AZ Pharmaceutical Warehouse (bundan sonra "CSC" adlandırılacaq) tərəfindən idarə olunur. Fərdi məlumatlarınızın qorunması bizim üçün ən yüksək prioritetdir. Bu siyasət veb-saytımıza daxil olduğunuz və xidmətlərimizdən istifadə etdiyiniz zaman fərdi məlumatlarınızın necə toplandığını, istifadə edildiyini və qorunduğunu izah edir.'] },
    { h: '2. Toplanan Məlumatlar', p: ['Veb-saytımız vasitəsilə aşağıdakı fərdi məlumatlar toplana bilər:'], items: [
      'Əlaqə məlumatları (ad, soyad, e-poçt ünvanı, telefon nömrəsi)',
      'Şirkət/təşkilat məlumatları',
      'IP ünvanı, brauzer növü, əməliyyat sistemi',
      'Saytdan istifadə statistikası və seçimləriniz',
      'Kukilər vasitəsilə toplanan texniki məlumatlar',
    ] },
    { h: '3. Məlumatlardan İstifadə Məqsədləri', p: ['Fərdi məlumatlarınız aşağıdakı məqsədlərlə istifadə olunur:'], items: [
      'Xidmət sorğularınızın yerinə yetirilməsi',
      'Sifarişlərinizin emalı və izlənilməsi',
      'Qanuni öhdəliklərin yerinə yetirilməsi (Səhiyyə Nazirliyi, GDP)',
      'Sayt performansının yaxşılaşdırılması',
      'Təhlükəsizliyin təmin edilməsi və fırıldaqçılığın qarşısının alınması',
    ] },
    { h: '4. Məlumatların Saxlanma Müddəti', p: ['Fərdi məlumatlarınız qanuni öhdəliklərimizə əsasən ən azı 10 il müddətində saxlanılır. Əlaqə forması məlumatları 2 il, kuki məlumatları isə 1 il saxlanılır. Qanuni müddətlər başa çatdıqdan sonra məlumatlarınız təhlükəsiz şəkildə silinir və ya anonimləşdirilir.'] },
    { h: '5. Məlumatların Təhlükəsizliyi', p: ['Məlumatlarınızın təhlükəsizliyi üçün sənaye standartlarına uyğun SSL şifrələməsindən, təhlükəsizlik divarlarından (firewall) və girişə nəzarət mexanizmlərindən istifadə edirik. Mütəmadi olaraq təhlükəsizlik yoxlamaları aparılır və əməkdaşlarımıza məlumatların qorunması üzrə təlimlər keçirilir.'] },
    { h: '6. Hüquqlarınız', p: ['KVKK və GDPR çərçivəsində aşağıdakı hüquqlara maliksiniz:'], items: [
      'Məlumatlarınıza çıxış hüququ',
      'Düzəldilmə hüququ',
      'Silinmə hüququ ("unudulmaq hüququ")',
      'Emalın məhdudlaşdırılması hüququ',
      'Məlumatların daşınması hüququ',
      'Etiraz hüququ',
    ] },
    { h: '7. Əlaqə', p: ['Məxfilik siyasətimizlə bağlı sual və ya müraciətləriniz üçün bizimlə əlaqə saxlaya bilərsiniz:'], contact: ['mail', 'address'] },
  ],

  terms: [
    { h: '1. Qəbul', p: ['Bu veb-saytdan istifadə etməklə aşağıdakı istifadə şərtlərini və qaydalarını qəbul etmiş sayılırsınız. Bu şərtləri qəbul etmirsinizsə, xahiş edirik, saytımızdan istifadə etməyin. CSC-TR və CSC-AZ (bundan sonra "CSC" adlandırılacaq) bu şərtləri əvvəlcədən xəbərdarlıq etmədən dəyişdirmək hüququnu özündə saxlayır.'] },
    { h: '2. Xidmətlərin Əhatə Dairəsi', p: ['CSC Səhiyyə Nazirliyi tərəfindən təsdiq edilmiş dərman anbarları vasitəsilə dərmanların saxlanması, logistika, soyuq zəncirin idarə edilməsi və rəqəmsal təchizat platforması xidmətləri göstərir. Bütün xidmətlər Yaxşı Paylama Təcrübəsi (GDP) standartlarına uyğun olaraq həyata keçirilir. Xidmətlər yalnız səlahiyyətli səhiyyə müəssisələri və lisenziyalı apteklər üçün təqdim olunur.'] },
    { h: '3. Tibb İşçisi Təsdiqi', p: ['Dərman məhsulları bölməsi yalnız həkimlər, əczaçılar, tibb bacıları və digər səlahiyyətli tibb işçiləri üçün nəzərdə tutulub. Bu bölməyə daxil olmaq üçün tibb işçisi olduğunuzu bəyan etməyiniz tələb olunur. CSC bu bəyanatın doğruluğunu yoxlamaq hüququnu özündə saxlayır.'] },
    { h: '4. Əqli Mülkiyyət', p: ['Bu veb-saytdakı bütün məzmun (mətn, qrafika, loqo, ikon, təsvir, səs klipləri, rəqəmsal yükləmələr və proqram təminatı daxil olmaqla) CSC-nin mülkiyyətidir və Türkiyə Respublikasının müəllif hüququ qanunvericiliyi, habelə beynəlxalq müəllif hüququ qanunları ilə qorunur. Məzmunun icazəsiz çoxaldılması, yayılması və ya dəyişdirilməsi qəti qadağandır.'] },
    { h: '5. Məsuliyyətin Məhdudlaşdırılması', p: ['CSC veb-saytdakı məlumatların düzgünlüyü və aktuallığı ilə bağlı ağlabatan ehtiyatlılıq göstərir. Lakin bu məlumatların tam və ya səhvsiz olmasına zəmanət vermir. Saytdan istifadə nəticəsində yarana biləcək birbaşa və ya dolayı zərərlərə görə CSC məsuliyyətə cəlb edilə bilməz.'] },
    { h: '6. Qadağan Olunmuş İstifadə Halları', p: ['Saytımızdan istifadə edərkən qanunsuz fəaliyyətlə məşğul ola, zərərli proqram təminatı yaya, xidmətlərimizin işini pozacaq hərəkətlərə yol verə və ya başqalarının hüquqlarını poza bilməzsiniz. Belə istifadə halları aşkar edildikdə müvafiq hesablar dərhal ləğv edilir və hüquqi tədbirlərə başlanılır.'] },
    { h: '7. Keçidlər', p: ['Veb-saytımızda üçüncü tərəflərin veb-saytlarına keçidlər ola bilər. Bu saytların məzmunu üzərində nəzarətimiz yoxdur və onların məzmununa görə məsuliyyət daşımırıq. Keçid verilmiş saytların məxfilik siyasətləri və istifadə şərtləri ilə tanış olmağınızı tövsiyə edirik.'] },
    { h: '8. Tətbiq Olunan Hüquq', p: ['Bu istifadə şərtləri Türkiyə Respublikasının qanunvericiliyinə tabedir və həmin qanunvericiliyə uyğun olaraq şərh olunur. Yarana biləcək hər hansı mübahisə İstanbul məhkəmələrinin yurisdiksiyasına aiddir.'] },
    { h: '9. Əlaqə', contact: ['mail'] },
  ],

  cookie: [
    { h: '1. Kuki Nədir?', p: ['Kukilər veb-saytımıza daxil olduğunuz zaman brauzeriniz vasitəsilə cihazınızda saxlanılan kiçik mətn fayllarıdır. Bu fayllar saytımızın düzgün işləməsini təmin etmək, istifadəçi təcrübəsini yaxşılaşdırmaq və sayt trafikini təhlil etmək üçün istifadə olunur.'] },
    { h: '2. İstifadə Etdiyimiz Kuki Növləri', boxes: [
      { h: 'Zəruri Kukilər', p: 'Bu kukilər veb-saytımızın əsas funksiyaları üçün zəruridir və deaktiv edilə bilməz. Sessiyanın idarə edilməsi, təhlükəsizlik və dil seçimləri bu kateqoriyaya daxildir.' },
      { h: 'Analitik Kukilər', p: 'Saytımızdan necə istifadə edildiyini anlamağımıza kömək edən statistik kukilərdir. Bu kukilər ziyarətçilərin sayı, trafik mənbələri və ən çox baxılan səhifələr kimi məlumatları anonim şəkildə toplayır.' },
      { h: 'Seçim Kukiləri', p: 'Dil seçimlərinizi, mövzu (tema) parametrlərinizi və digər fərdiləşdirilmiş seçimlərinizi yadda saxlamaq üçün istifadə olunur.' },
    ] },
    { h: '3. Kukilərin İdarə Edilməsi', p: ['Brauzerinizin parametrlərində kukiləri qəbul etməməyi və ya mövcud kukiləri silməyi seçə bilərsiniz. Lakin bəzi kukilərin deaktiv edilməsi saytımızın bəzi funksiyalarının düzgün işləməməsinə səbəb ola bilər. Kuki seçimlərinizi brauzerinizin parametrlər bölməsində idarə edə bilərsiniz.'] },
    { h: '4. Üçüncü Tərəf Kukiləri', p: ['Veb-saytımız analitik xidmətlər üçün Google Analytics kimi etibarlı üçüncü tərəf xidmətlərindən istifadə edə bilər. Bu xidmətlər öz kuki siyasətlərinə tabedir.'] },
    { h: '5. Əlaqə', contact: ['mail'] },
  ],

  kvkk: [
    { h: '1. Məlumat Nəzarətçisi və Onun Nümayəndəsi', p: ['6698 nömrəli Fərdi Məlumatların Qorunması Qanununa ("KVKK") əsasən fərdi məlumatlarınız məlumat nəzarətçisi qismində CSC-TR Ecza Deposu tərəfindən aşağıda izah edilən həcmdə emal olunur.'], facts: [
      ['Rəsmi adı', 'CSC-TR Ecza Deposu'],
      ['Ünvan', LEGAL_ADDRESS],
      ['Telefon', LEGAL_PHONE],
      ['E-poçt', LEGAL_EMAIL],
    ] },
    { h: '2. Fərdi Məlumatların Emal Məqsədləri', p: ['Fərdi məlumatlarınız aşağıdakı məqsədlərlə və hüquqi əsaslarla emal olunur:'], items: [
      'Xidmət müraciətlərinizin qəbul edilməsi və qiymətləndirilməsi (müqavilə münasibəti)',
      'Səhiyyə Nazirliyinin normativ aktlarına uyğun qeydiyyatın aparılması (hüquqi öhdəlik)',
      'GDP (Yaxşı Paylama Təcrübəsi) çərçivəsində izlənilmə imkanının təmin edilməsi',
      'Sifariş və logistika proseslərinin həyata keçirilməsi',
      'İnformasiya təhlükəsizliyi və icazəsiz girişin qarşısının alınması',
    ] },
    { h: '3. Emal Olunan Fərdi Məlumatlar', p: ['Sizə aid aşağıdakı fərdi məlumatlar emal oluna bilər:'], items: [
      'Şəxsiyyət məlumatları (ad, soyad)',
      'Əlaqə məlumatları (e-poçt, telefon)',
      'Peşə məlumatları (tibb işçisi olduğuna dair bəyanat)',
      'Əməliyyat məlumatları (sifariş tarixçəsi)',
      'Onlayn identifikatorlar (IP ünvanı, kuki məlumatları)',
    ] },
    { h: '4. Məlumatların Ötürülməsi', p: ['Fərdi məlumatlarınız qanuni öhdəliklərimiz çərçivəsində Səhiyyə Nazirliyinə, gömrük orqanlarına və səlahiyyətli dövlət orqanlarına ötürülə bilər. Bundan əlavə, xidmət göstərilməsi məqsədilə məhdud həcmdə logistika xidmətləri göstərən podratçılarımıza və biznes tərəfdaşlarımıza ötürülə bilər. Məlumatlarınız xaricə ötürülmür.'] },
    { h: '5. Məlumatların Təhlükəsizliyi', p: ['KVKK-nın 12-ci maddəsinə əsasən fərdi məlumatlarınızın təhlükəsizliyini təmin etmək məqsədilə müvafiq texniki və inzibati tədbirlər görülür. Məlumatlarınız şifrələmə, girişə nəzarət, təhlükəsizlik divarı (firewall) və mütəmadi yoxlama mexanizmləri ilə qorunur.'] },
    { h: '6. Hüquqlarınız (KVKK, 11-ci maddə)', p: ['KVKK çərçivəsində aşağıdakı hüquqlara maliksiniz:'], items: [
      'Fərdi məlumatlarınızın emal edilib-edilmədiyini öyrənmək',
      'Fərdi məlumatlarınız emal edilibsə, bununla bağlı məlumat tələb etmək',
      'Emal məqsədini və məlumatların bu məqsədə uyğun istifadə edilib-edilmədiyini öyrənmək',
      'Məlumatların ölkə daxilində / xaricdə ötürüldüyü üçüncü şəxsləri bilmək',
      'Məlumatlar natamam və ya yanlış emal edilibsə, onların düzəldilməsini tələb etmək',
      'KVKK-nın 7-ci maddəsində nəzərdə tutulmuş şərtlər çərçivəsində məlumatların silinməsini / məhv edilməsini tələb etmək',
      'Düzəltmə, silmə və məhvetmə əməliyyatları barədə məlumatların ötürüldüyü üçüncü şəxslərə bildiriş verilməsini tələb etmək',
      'Emal olunan məlumatların yalnız avtomatlaşdırılmış sistemlər vasitəsilə təhlil edilməsi nəticəsində əleyhinizə nəticə yaranmasına etiraz etmək',
      'Məlumatların qanuna zidd emal edilməsi səbəbindən zərər çəkdiyiniz halda zərərin ödənilməsini tələb etmək',
    ] },
    { h: '7. Müraciət Qaydası', p: ['Yuxarıda göstərilən hüquqlarınızdan istifadə etmək üçün aşağıdakı əlaqə kanalları vasitəsilə bizə müraciət edə bilərsiniz. Müraciətinizə ən geci 30 gün ərzində cavab veriləcək.'], contact: ['mail', 'phone', 'address'] },
  ],
};

export default legalAz;
