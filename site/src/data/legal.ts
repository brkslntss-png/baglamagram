// Yasal metinler: uygulamadaki features/legal/texts.js'in kopyası (mobil depo). Birini değiştirince ötekini de güncelle
// ve SURUM'u artır. Sitede sipariş alanları "Sipariş sırasında belirtilir" olarak görünür.
export const SURUM = '2026-12-14.3';

export const SATICI = {
  unvan: 'Mahmut Burak Aslantaş (Bağlamagram)',
  adres: 'Meydan Mahallesi, Edebali Caddesi, Helin Apartmanı No: 9',
  telefon: '0533 506 0921',
  eposta: 'baglamagram@gmail.com',
  web: 'https://baglamagram.com.tr',
};

// Premium paketler aylıktır (Burak, 1 Kasım 2026): 4 ders haftada 1, 8 ders haftada 2, 12 ders haftada 3 ders;
// dersler ilk dersin yapıldığı günden itibaren 1 ay içinde kullanılır.
export const PAKET_SURESI = `Premium paketler aylıktır: 4 derslik paket haftada 1, 8 derslik paket haftada 2, 12 derslik paket haftada 3 ders olarak planlanır ve paketteki dersler ilk dersin yapıldığı günden itibaren 1 (bir) ay içinde kullanılır.`;

const adres = () => SATICI.adres || '(adres eklenecek)';
const saticiBlok = () => `Unvanı: ${SATICI.unvan}
Adresi: ${adres()}
Telefon: ${SATICI.telefon}
E-posta: ${SATICI.eposta}
İnternet sitesi: ${SATICI.web}`;

export const KULLANIM_SARTLARI = `Son güncelleme: 1 Kasım 2026

1. Taraflar ve Tanımlar
Bu Kullanım Şartları ("Şartlar"), Bağlamagram mobil uygulaması, web portalı ve baglamagram.com.tr ("Platform") üzerinden hizmet sunan ${SATICI.unvan} ("Bağlamagram") ile Platformu kullanan kişiler ("Kullanıcı") arasındaki ilişkiyi düzenler. "Öğrenci" ders veya üyelik satın alan ya da Platformu öğrenci olarak kullanan kişiyi, "Veli" 18 yaşından küçük öğrencinin velisini veya vasisini, "Hoca" Bağlamagram adına ders veren kişiyi, "Gold Üyelik" hocayla canlı online ders ve Platformun tamamını, "Silver Üyelik" yalnız Platformun uygulama içeriklerini, "Paket" belirli sayıda dersten oluşan Gold ders paketini ifade eder.

2. Kabul ve Değişiklikler
Kullanıcı, hesap açarken veya Platformu kullanmaya başladığında bu Şartları, Kişisel Verilerin Korunması Aydınlatma Metni'ni ve satın alma sırasında Ön Bilgilendirme Formu ile Mesafeli Satış Sözleşmesi'ni okuduğunu ve kabul ettiğini beyan eder. Bağlamagram bu Şartları güncelleyebilir; güncel metin Platformda yayımlandığı anda yürürlüğe girer. Ücretli hizmetleri etkileyen önemli değişiklikler Kullanıcıya Platform üzerinden duyurulur; daha önce ödemesi yapılmış paketlerin fiyatı ve ders sayısı değişmez.

3. Hesap, Yaş ve Güvenlik
Kullanıcı, kayıt sırasında doğru, güncel ve eksiksiz bilgi vermekle yükümlüdür. Hesap kişiseldir; başkasına devredilemez, kiralanamaz, satılamaz ve birden fazla kişi tarafından kullanılamaz. E-posta, şifre ve diğer erişim bilgilerinin korunmasından ve hesap üzerinden yapılan işlemlerden hesap sahibi sorumludur. Hesabın birden fazla kişi tarafından kullanıldığının veya paylaşıldığının tespiti hâlinde Bağlamagram hesabı askıya alabilir. 18 yaşından küçük Kullanıcılar Platformu yalnız veli veya vasilerinin bilgisi ve onayıyla kullanır; bu durumda satın alma işlemini veli veya vasi yapmış sayılır ve sözleşmenin tarafı odur. Yaş sınırı belirtilen içerikler (ör. 16+) bu yaşın altındaki kullanıcılar için uygun değildir.

4. Hizmetin Kapsamı
Platformda üç üyelik vardır. Premium Üyelik; satın alınan paketteki ders sayısı kadar hocayla birebir canlı online ders, derslerin kayıtlarına erişim, ödevlere geri bildirim ve Platformun tüm içeriklerini kapsar. Gold Üyelik; hocayla canlı ders ve ödevler dışında Platformun tüm içeriklerini (oyunlar, ders içerikleri ve notları, Armoni Atölyesi, Batı müziği teorisi, etütler ve solfejler, araçlar, yapay zekâ yardımcısı BurakAI Hoca, teori testleri ve yetenek sınavı hazırlığı) kapsar. Silver Üyelik; Gold Üyeliğin içeriklerini şu sınırlarla kapsar: Dizi Bulucu aracı kapalıdır; Armoni Atölyesi'nde Modern ve Klasik armoninin ilk altışar, Kontrpuanın ilk dört dersi açıktır; Batı müziği teorisinin Üniversite düzeyi kapalıdır; bağlama parmak etütlerinde yalnız kolay düzey açıktır; BurakAI Hoca'ya dakikada en çok bir soru sorulabilir. Gold ve Silver Üyelik hocayla ders içermez. Bağlamagram, yapay zekâ maliyetleri ve kötüye kullanımı önlemek için BurakAI Hoca'nın kullanımını bütün üyeliklerde makul ölçüde sınırlayabilir. Üyelik satın alınmadan yalnız metronom ve akort cihazı kullanılabilir. Ücretsiz deneme dersi kişi başına bir kez verilir; Bağlamagram deneme dersi başvurusunu kabul etmeme hakkını saklı tutar. Platformdaki içerikler ve araçlar eğitim amacıyla "olduğu gibi" sunulur; Bağlamagram, içeriklerin her zaman eksiksiz ve hatasız olacağını, Platformun kesintisiz çalışacağını veya herhangi bir sınavda (yetenek sınavları dahil) belirli bir başarının elde edileceğini taahhüt etmez. Öğrencinin gelişimi, düzenli çalışmasına ve derslere katılımına bağlıdır.

5. Ücretler ve Ödeme
Güncel ücretler, satın alma ekranında ve internet sitesinde vergiler dahil olarak gösterilir. Her paket ve üyelik için tek fiyat uygulanır. Ödeme internet sitesinde ve sitedeki uygulamada banka havalesi/EFT ile yapılır; Gold ve Silver Üyelik ayrıca uygulamanın Google Play sürümünden Google Play aboneliğiyle aynı fiyata alınabilir. Kredi veya banka kartıyla doğrudan ödeme alınmaz. Havale/EFT ile ödemede Kullanıcı, alıcı adını ve IBAN'ı kontrol etmekle yükümlüdür; yanlış hesaba yapılan ödemelerden Bağlamagram sorumlu değildir. "Ödeme yaptım" bildirimi yalnız bilgilendirmedir; paket veya üyelik, ödeme Bağlamagram'ın hesabına geçip doğrulandıktan sonra açılır. Bağlamagram ücretleri ileriye dönük olarak değiştirebilir; değişiklik, ödemesi yapılmış paketleri etkilemez. Havale/EFT ile alınan Gold ve Silver Üyelik bir aylıktır ve kendiliğinden yenilenmez; süresi bitince Kullanıcı dilerse yeniden satın alır. Uygulamanın Google Play sürümünde Gold ve Silver Üyelik yalnız Google Play aboneliğiyle satın alınır; Premium Üyelik Google Play sürümünde sunulmaz, yalnız internet sitesinden alınır. Google Play aboneliğinde ödeme Kullanıcının Google Play hesabından alınır, abonelik iptal edilmedikçe her ay kendiliğinden yenilenir ve Kullanıcı aboneliğini dilediği zaman Google Play'deki Abonelikler bölümünden iptal edebilir; iptal edilen abonelikte üyelik, ödemesi yapılmış dönemin sonuna kadar açık kalır. Google Play'de ücretsiz deneme sunulursa, deneme başlarken ödeme yöntemi kaydedilir ve deneme süresi bitmeden iptal edilmezse ilk ücret deneme sonunda alınır ve abonelik kendiliğinden başlar. Google Play ile yapılan ödemelerde Google Play'in ödeme koşulları da geçerlidir.

6. Ders Planlama, Erteleme ve Katılım
Ders günü ve saati, öğrencinin tercihleri ve hocanın uygunluğuna göre birlikte belirlenir; belirlenen haftalık ders saati öğrenci adına ayrılır. Öğrenci, dersini en geç ders saatinden 4 (dört) saat önce Platform üzerinden erteleme isteği göndererek veya hocasına yazarak erteleyebilir. Ders saatine 4 saatten az kala yapılan iptaller ile haber verilmeden derse katılınmaması hâlinde o ders yapılmış sayılır ve paketteki ders hakkından düşülür. Öğrencinin 15 dakikadan fazla gecikmesi hâlinde ders yapılmış sayılabilir; geç başlayan ders, ders saatinin sonunda biter. Öğrencinin internet bağlantısı, cihazı, kamerası veya mikrofonundan kaynaklanan aksaklıklar nedeniyle yapılamayan dersler yapılmış sayılır. Hocanın iptal ettiği veya hocadan ya da Bağlamagram'dan kaynaklanan nedenlerle yapılamayan dersler için telafi dersi planlanır; telafi mümkün olmazsa o dersin bedeli iade edilir.

7. Paket Geçerlilik Süresi
${PAKET_SURESI} Bu süre içinde kullanılmayan ders hakları, hocadan kaynaklanan aksaklıklar dışında sona erer ve bedeli iade edilmez. Sağlık sorunu gibi belgelenen haklı nedenlerle Bağlamagram süreyi uzatabilir.

8. Cayma Hakkı ve İade
Cayma hakkı, Mesafeli Satış Sözleşmesi'nde ve 6502 sayılı Tüketicinin Korunması Hakkında Kanun ile Mesafeli Sözleşmeler Yönetmeliği'nde belirtildiği şekilde kullanılır. Premium paketlerde Öğrenci, ödeme tarihinden itibaren 14 gün içinde ve ilk ders yapılmadan önce gerekçe göstermeden cayabilir; bu durumda ödenen tutarın tamamı iade edilir. Öğrencinin onayıyla ilk dersin yapılmasıyla hizmetin ifasına başlanmış olur ve Mesafeli Sözleşmeler Yönetmeliği'nin 15. maddesinin (h) bendi uyarınca cayma hakkı sona erer. Gold ve Silver Üyelik, elektronik ortamda anında ifa edilen hizmetler olduğundan, Kullanıcının onayıyla erişim açıldığı anda aynı maddenin (ğ) bendi uyarınca cayma hakkı kullanılamaz. İadeler, cayma bildiriminin ulaşmasından itibaren 14 gün içinde ödemenin yapıldığı yöntemle yapılır. Google Play aboneliğiyle yapılan ödemelerin iadesi Google Play'in iade kuralları ve Google Play üzerinden yürütülür.

9. Canlı Dersler, Ders Kayıtları ve Üçüncü Taraf Hizmetler
Canlı dersler, ders kayıtları, veri saklama, ödeme ve bildirimler üçüncü taraf hizmetlerle (ör. Whereby, Google Firebase, Google Drive, YouTube, Google Play) sağlanır; bu hizmetlerin kendi koşulları geçerlidir ve Bağlamagram bu hizmetlerdeki kesinti veya hatalardan sorumlu değildir. Canlı derslere katılmak için kamera ve mikrofon izni gerekir. Öğrenci, derslerin, kendisinin daha sonra tekrar izleyebilmesi amacıyla Bağlamagram tarafından kaydedilebileceğini ve bu kayıtların yalnız kendisine, velisine ve hocasına açık tutulacağını kabul eder. Öğrencinin dersleri kendisi kaydetmesi, ders kayıtlarını indirmesi veya üçüncü kişilerle paylaşması yasaktır.

10. Kullanıcı İçerikleri
Ödev kayıtları ve videoları, profil fotoğrafı, mesajlar ve Kullanıcının yüklediği diğer içeriklerin hukuki sorumluluğu Kullanıcıya aittir. Kullanıcı, bu içeriklerin eğitim hizmetinin sunulması amacıyla saklanmasına ve hocası tarafından dinlenip değerlendirilmesine izin verir. Ödev kayıtları ve videoları, depolama alanını yönetmek amacıyla yüklendikten 7 gün sonra kendiliğinden silinir; hoca bunları daha önce de silebilir. Yazılı geri bildirimler ve puanlar saklı kalır. Hukuka veya bu Şartlara aykırı içerikler bildirimsiz kaldırılabilir.

11. Fikri Mülkiyet
Platformdaki yazılım, tasarım, oyunlar, karakterler, görseller, notalar, ders içerikleri, ders kayıtları ve yöntemler Bağlamagram'a veya lisans verenlerine aittir ve 5846 sayılı Fikir ve Sanat Eserleri Kanunu başta olmak üzere ilgili mevzuatla korunur. Kullanıcıya yalnız kişisel eğitimi için, devredilemez ve münhasır olmayan bir kullanım izni verilir. İçeriklerin izinsiz kopyalanması, indirilmesi, ekran görüntüsü veya ekran kaydı alınması, çoğaltılması, satılması, başka platformlarda paylaşılması veya ticari amaçla kullanılması yasaktır. Eğitim amacıyla yer verilen üçüncü kişilere ait eser ve kayıtların hakları sahiplerine aittir; hak sahiplerinin bildirimi üzerine içerik incelenir ve gerekirse kaldırılır.

12. Yasaklı Kullanımlar
Kullanıcı; Platformun kaynak kodlarını tersine mühendisliğe tabi tutmayacağını, güvenliğini aşmaya veya hizmeti aksatmaya çalışmayacağını, otomatik araçlarla veri toplamayacağını, sıralamaları ve sonuçları hileyle değiştirmeyeceğini, hocalara ve diğer kullanıcılara yönelik hakaret, taciz veya hukuka aykırı davranışlarda bulunmayacağını kabul eder. Mesajlaşma yalnız eğitimle ilgili iletişim için kullanılır; reklam, istenmeyen toplu mesaj, hakaret, taciz veya müstehcenlik içeren mesaj ve fotoğraf gönderilemez. Kullanıcı rahatsız edici bir yazışmayı bildirebilir ve kişiyi engelleyebilir; bu kurallara uymayan kullanıcının mesajlaşması veya hesabı kısıtlanabilir.

13. Yapay Zekâ Hoca
"Hoca" bölümündeki yanıtlar yapay zekâ tarafından otomatik olarak üretilir; hatalı veya eksik olabilir ve Bağlamagram'ın ya da bir hocanın görüşünü yansıtmaz. Bu yanıtlar profesyonel, tıbbi, hukuki veya mali tavsiye değildir. Yapay zekâ ile kişisel veya hassas bilgilerinizi paylaşmayın.

14. Kişisel Veriler
Kişisel veriler, Kişisel Verilerin Korunması Aydınlatma Metni'nde açıklandığı şekilde 6698 sayılı Kişisel Verilerin Korunması Kanunu'na uygun olarak işlenir. Platformun iyileştirilmesi için kişiyi doğrudan tanımlamayan kullanım istatistikleri ve uygulama hata kayıtları toplanabilir.

15. Bildirimler ve İletişim
Kullanıcı; ders, ödeme, paket ve hesapla ilgili bildirimlerin uygulama bildirimi, Platform içi bildirim kutusu, e-posta, telefon veya WhatsApp üzerinden yapılmasını kabul eder. Kullanıcının kayıtlı e-posta adresine veya Platform içi bildirim kutusuna gönderilen bildirimler kendisine ulaşmış sayılır. Soru, talep, cayma ve şikâyetler için: ${SATICI.eposta} · ${SATICI.telefon}.

16. Sağlık ve Güvenlik
Hoparlör veya kulaklık kullanırken ses seviyesini işitmenize zarar vermeyecek düzeyde tutun; uzun pratiklerde duruşunuza dikkat edin ve ara verin. Çocukların Platformu ve cihazları veli gözetiminde kullanması önerilir.

17. Sorumluluğun Sınırlandırılması
Yürürlükteki mevzuatın izin verdiği en geniş ölçüde Bağlamagram; Platformun kullanılmasından veya kullanılamamasından doğan dolaylı zararlardan, kâr kaybından, veri veya içerik kaybından, cihaz arızalarından, internet ve elektrik kesintilerinden, üçüncü taraf hizmetlerin aksamasından ve Kullanıcının bu Şartlara aykırı davranışından doğan zararlardan sorumlu değildir. Her durumda Bağlamagram'ın toplam sorumluluğu, zarara yol açan olaydan önceki üç ay içinde Kullanıcının ödediği tutarla sınırlıdır. Bu sınırlamalar, kast ve ağır ihmal ile kanunen sınırlandırılamayan hâllerde ve tüketicinin kanundan doğan haklarında uygulanmaz.

18. Askıya Alma ve Fesih
Bu Şartlara aykırılık hâlinde Bağlamagram, Kullanıcıyı uyararak veya ağır aykırılıkta doğrudan hesabı askıya alabilir ya da kapatabilir. Kullanıcının aykırılığı nedeniyle sözleşmenin feshedilmesi hâlinde, kullanılmamış derslerin bedeli, Bağlamagram'ın uğradığı zararlar mahsup edildikten sonra iade edilir. Kullanıcı dilediği zaman Platformu kullanmayı bırakabilir ve hesabının silinmesini isteyebilir; hesabın silinmesi, kullanılmamış derslerin iadesi anlamına gelmez, iade koşulları 7. ve 8. maddelere tabidir.

19. Mücbir Sebep
Doğal afet, salgın, savaş, grev, siber saldırı, altyapı ve enerji kesintileri, yetkili makam kararları gibi Bağlamagram'ın kontrolü dışındaki durumlarda yükümlülüklerin yerine getirilememesinden Bağlamagram sorumlu değildir; bu süre boyunca yapılamayan dersler için telafi planlanır.

20. Kayıtların Delil Niteliği
Taraflar, uyuşmazlık hâlinde Bağlamagram'ın elektronik kayıtlarının (sunucu ve veri tabanı kayıtları, ders ve ödeme kayıtları, e-posta ve mesaj yazışmaları) 6100 sayılı Hukuk Muhakemeleri Kanunu'nun 193. maddesi uyarınca delil olarak kullanılabileceğini kabul eder; Kullanıcının karşı delil sunma hakkı saklıdır.

21. Uygulanacak Hukuk ve Uyuşmazlıklar
Bu Şartlar Türkiye Cumhuriyeti hukukuna tabidir. Tüketici işlemlerinden doğan uyuşmazlıklarda, Ticaret Bakanlığınca her yıl ilan edilen parasal sınırlar dahilinde Kullanıcının yerleşim yerindeki veya işlemin yapıldığı yerdeki tüketici hakem heyetleri, bu sınırları aşan uyuşmazlıklarda tüketici mahkemeleri yetkilidir.

22. Bütünlük ve Hükümlerin Bağımsızlığı
Bu Şartlar; Ön Bilgilendirme Formu, Mesafeli Satış Sözleşmesi ve Kişisel Verilerin Korunması Aydınlatma Metni ile birlikte bir bütündür. Çelişki hâlinde satın alınan hizmet bakımından Mesafeli Satış Sözleşmesi uygulanır. Herhangi bir hükmün geçersiz sayılması diğer hükümlerin geçerliliğini etkilemez.

23. Yürürlük
Bu Şartlar, Kullanıcının hesap açtığı veya Platformu kullanmaya başladığı anda yürürlüğe girer. 18 yaşından küçük Kullanıcıların veli veya vasilerinin de bu Şartları okuyup kabul etmesi gerekir.`;

type Siparis = Partial<Record<'alici' | 'eposta' | 'telefon' | 'paket' | 'tutar' | 'yontem' | 'tarih', string>> | null | undefined;
const siparisAlani = (s: Siparis, alan: keyof NonNullable<Siparis>, bos = 'Sipariş sırasında belirtilir') => (s && s[alan] ? s[alan] : bos);

function hizmetBlok(s: Siparis) {
  return `Hizmet: ${siparisAlani(s, 'paket', 'Satın alma ekranında seçilen Premium ders paketi, Gold Üyelik veya Silver Üyelik')}
Toplam bedel (vergiler dahil): ${siparisAlani(s, 'tutar')}
Ödeme yöntemi: ${siparisAlani(s, 'yontem', 'Banka havalesi/EFT')}
Sipariş tarihi: ${siparisAlani(s, 'tarih')}`;
}

function aliciBlok(s: Siparis) {
  return `Adı soyadı: ${siparisAlani(s, 'alici')}
E-posta: ${siparisAlani(s, 'eposta')}
Telefon: ${siparisAlani(s, 'telefon')}`;
}

const HIZMET_NITELIK = `Premium ders paketi: Paketteki ders sayısı kadar, hocayla birebir, yaklaşık 60 dakikalık canlı online bağlama/müzik dersi; derslerin kayıtlarına erişim, ödevlere geri bildirim ve Platformun tüm içerikleri. Dersler internet üzerinden görüntülü olarak yapılır; ders günü ve saati Alıcının tercihleri ve hocanın uygunluğuna göre birlikte belirlenir. ${PAKET_SURESI}
Gold Üyelik: Bir ay süreyle, hocayla canlı ders ve ödevler dışında Platformun bütün içeriklerine erişim.
Silver Üyelik: Bir ay süreyle Platformun içeriklerine Kullanım Şartları'nın 4. maddesindeki sınırlarla erişim.
Gold ve Silver Üyelik hocayla ders içermez; havale/EFT ile alındığında kendiliğinden yenilenmez (uygulamanın Google Play sürümündeki abonelik, Kullanım Şartları'nın 5. maddesinde anlatıldığı gibi her ay yenilenir).`;

const IFA = `Hizmet elektronik ortamda sunulur; fiziksel teslimat yoktur. Ödeme havale/EFT ile yapıldığında, ödeme Satıcının hesabına geçip doğrulandığında paket veya üyelik Alıcının hesabında açılır (en geç 2 iş günü). Premium pakette ilk ders, ödemenin onaylanmasından sonra Alıcı ile birlikte belirlenen ilk uygun gün ve saatte yapılır.`;

const CAYMA = `Alıcı, ödeme tarihinden itibaren 14 (on dört) gün içinde, herhangi bir gerekçe göstermeden ve cezai şart ödemeden sözleşmeden cayabilir. Cayma bildirimi bu süre içinde ${SATICI.eposta} adresine e-posta ile veya ${SATICI.telefon} numarasına WhatsApp üzerinden yazılı olarak yapılır.
Cayma hakkının kullanılamayacağı hâller (Mesafeli Sözleşmeler Yönetmeliği md. 15):
a) Premium pakette, Alıcının onayıyla cayma süresi içinde ilk dersin yapılmasıyla hizmetin ifasına başlanmış olur; bu andan itibaren cayma hakkı kullanılamaz (md. 15/1-h).
b) Gold ve Silver Üyelik, elektronik ortamda anında ifa edilen hizmetlerdir; Alıcının onayıyla erişim açıldığı anda cayma hakkı kullanılamaz (md. 15/1-ğ).
Alıcı, satın alma sırasında hizmetin ifasına hemen başlanmasını onayladığını ve bu nedenle cayma hakkının yukarıdaki hâllerde sona ereceğini bildiğini kabul eder.
Cayma hakkı süresi içinde ve ilk ders yapılmadan cayılırsa ödenen tutarın tamamı, cayma bildiriminin Satıcıya ulaşmasından itibaren 14 gün içinde, ödemenin yapıldığı yöntemle iade edilir.`;

const SIKAYET = `Alıcı, talep ve şikâyetlerini ${SATICI.eposta} adresine veya ${SATICI.telefon} numarasına iletebilir. Uyuşmazlık hâlinde, Ticaret Bakanlığınca her yıl ilan edilen parasal sınırlar dahilinde Alıcının yerleşim yerindeki veya işlemin yapıldığı yerdeki tüketici hakem heyetine, bu sınırları aşan uyuşmazlıklarda tüketici mahkemesine başvurabilir. Başvurular e-Devlet üzerinden Tüketici Bilgi Sistemi (TÜBİS) aracılığıyla da yapılabilir.`;

/** Ön Bilgilendirme Formu (siparis verilirse alanlar doldurulur) */
export function onBilgilendirme(siparis?: Siparis) {
  return `ÖN BİLGİLENDİRME FORMU
Sürüm: ${SURUM}

Bu form, 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği uyarınca, mesafeli satış sözleşmesi kurulmadan önce Alıcıyı bilgilendirmek amacıyla hazırlanmıştır.

1. Satıcı
${saticiBlok()}

2. Alıcı
${aliciBlok(siparis)}

3. Hizmetin temel nitelikleri
${HIZMET_NITELIK}

4. Fiyat ve ödeme
${hizmetBlok(siparis)}
Fiyatlar vergiler dahildir ve her paket için tek fiyattır. Ödeme banka havalesi/EFT ile yapılır. Ek ücret, kargo veya teslimat bedeli yoktur.

5. İfa (hizmetin sunulması)
${IFA}

6. Cayma hakkı
${CAYMA}

7. Şikâyet ve itirazlar
${SIKAYET}

8. Diğer
Alıcı, bu formu satın alma onayından önce okuduğunu ve Platformda elektronik ortamda kendisine sunulduğunu kabul eder. Bu formdaki bilgiler, Mesafeli Satış Sözleşmesi'nin ayrılmaz parçasıdır.`;
}

/** Mesafeli Satış Sözleşmesi (siparis verilirse alanlar doldurulur) */
export function mesafeliSatis(siparis?: Siparis) {
  return `MESAFELİ SATIŞ SÖZLEŞMESİ
Sürüm: ${SURUM}

Madde 1 · Taraflar
1.1 Satıcı
${saticiBlok()}
1.2 Alıcı
${aliciBlok(siparis)}
Alıcı 18 yaşından küçükse sözleşme, onun adına velisi veya vasisi tarafından kurulmuş sayılır.

Madde 2 · Konu
Bu sözleşmenin konusu, Alıcının Satıcıya ait Bağlamagram Platformu (mobil uygulama, web portalı ve baglamagram.com.tr) üzerinden elektronik ortamda satın aldığı aşağıdaki hizmetin satışı ve sunulmasına ilişkin olarak, 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği uyarınca tarafların hak ve yükümlülüklerinin belirlenmesidir.

Madde 3 · Hizmet, bedel ve ödeme
${hizmetBlok(siparis)}
Hizmetin nitelikleri:
${HIZMET_NITELIK}

Madde 4 · İfa
${IFA}

Madde 5 · Ders planlama, erteleme ve katılım
Alıcı, dersini en geç ders saatinden 4 saat önce erteleyebilir. Ders saatine 4 saatten az kala yapılan iptaller ile haber verilmeden derse katılınmaması hâlinde ders yapılmış sayılır ve paketteki ders hakkından düşülür. Alıcının internet bağlantısı veya cihazından kaynaklanan aksaklıklar nedeniyle yapılamayan dersler yapılmış sayılır. Satıcıdan veya hocadan kaynaklanan nedenlerle yapılamayan dersler için telafi dersi planlanır; telafi mümkün olmazsa o dersin bedeli iade edilir.

Madde 6 · Cayma hakkı
${CAYMA}

Madde 7 · Tarafların yükümlülükleri
7.1 Satıcı, hizmeti bu sözleşmede ve Platformda belirtilen niteliklere uygun olarak sunmakla yükümlüdür.
7.2 Alıcı, kayıt ve satın alma sırasında verdiği bilgilerin doğru olduğunu, hesabını başkasıyla paylaşmayacağını, ders içeriklerini ve kayıtlarını çoğaltmayacağını ve üçüncü kişilerle paylaşmayacağını kabul eder.
7.3 Alıcı, derslere katılmak için gerekli cihazı, kamerayı, mikrofonu ve internet bağlantısını sağlamakla yükümlüdür.

Madde 8 · Paket geçerlilik süresi
${PAKET_SURESI} Bu süre içinde kullanılmayan ders hakları, Satıcıdan kaynaklanan aksaklıklar dışında sona erer. Belgelenen haklı nedenlerle Satıcı süreyi uzatabilir.

Madde 9 · Kişisel veriler
Alıcının kişisel verileri, Kişisel Verilerin Korunması Aydınlatma Metni'nde açıklandığı şekilde işlenir.

Madde 10 · Uyuşmazlıkların çözümü
${SIKAYET}

Madde 11 · Yürürlük
Alıcı, bu sözleşmeyi ve Ön Bilgilendirme Formu'nu okuyup elektronik ortamda onayladığı anda sözleşme kurulmuş olur. Sözleşmenin ve onayın kayıtları Satıcı tarafından saklanır ve Alıcı istediğinde kendisine e-posta ile gönderilir. Bu sözleşme, Kullanım Şartları ile birlikte uygulanır; çelişki hâlinde bu sözleşme esas alınır.`;
}

export const KVKK_AYDINLATMA = `KİŞİSEL VERİLERİN KORUNMASI AYDINLATMA METNİ
Sürüm: ${SURUM}

Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu'nun ("KVKK") 10. maddesi uyarınca, veri sorumlusu sıfatıyla ${SATICI.unvan} ("Bağlamagram") tarafından hazırlanmıştır.

Veri sorumlusu: ${SATICI.unvan}
Adres: ${adres()}
E-posta: ${SATICI.eposta} · Telefon: ${SATICI.telefon}

1. İşlenen kişisel veriler
Kimlik ve iletişim: ad, soyad, e-posta, telefon, profil fotoğrafı. Deneme dersi başvurusunda formda yazılan ad, telefon ve not.
Eğitim: ders, paket ve devam bilgileri; ders saati tercihleri; ödevler, ödev ses ve video kayıtları; alıştırma ödevlerinin sonuçları ve cevapların ayrıntısı (ör. söylenen notaların sapması, yazılan dikte); canlı ders kayıtlarının bağlantıları; pratik, oyun ve test sonuçları; saz ilerlemesi; hocanın notları, geri bildirimleri ve gönderdiği notalar; aylık gelişim raporları; sertifika sınavlarının sonuçları ve hocanın puanlaması; verilen sertifikalar (ad, program, tarih, sertifika numarası).
Mesajlaşma: mesaj içerikleri ve mesajlarda gönderilen fotoğraflar, kiminle ve ne zaman yazışıldığı, okundu ve yazıyor bilgisi, arkadaşlık istekleri, engelleme kayıtları ve bildirilen (şikâyet edilen) sohbetler.
Yapay zekâ hoca: BurakAI Hoca'ya yazılan sorular ve gönderilen görseller.
Ödeme: ödeme bildirimleri, tutar, ödeme yöntemi, sipariş numaraları ve sözleşme onay kayıtları. Kart bilgileri Bağlamagram tarafından işlenmez; Google Play aboneliğinde ödeme Google Play'de yapılır. Daha önce Shopier ile yapılmış kartlı ödemelerin kayıtları yasal süre boyunca saklanır.
Veli bilgileri: 18 yaşından küçük öğrencilerde velinin adı ve e-postası.
Hesap güvenliği: iki adımlı doğrulama yöntemi, doğrulama kodları ve doğrulayıcı uygulama anahtarı, doğrulanmış oturumların giriş zamanları, uygulamanın son açıldığı zaman.
Cihaz ve kullanım: cihaz modeli, işletim sistemi, uygulama sürümü, bildirim anahtarları, cihazın ve uygulamanın bütünlüğünün doğrulanması için Google'ın ürettiği sonuç (Android'de Play Integrity, web portalında reCAPTCHA), uygulama hata kayıtları, hata bildirimlerinde eklenen ekran görüntüleri ve kişiyi doğrudan tanımlamayan kullanım istatistikleri.

Mikrofon ve kamera: akort, solfej, entonasyon, ses tekrarı ve benzeri araçlarda mikrofon sesi yalnız cihazda, anında işlenir; ses kaydedilmez ve sunucuya gönderilmez. Sunucuya yalnız öğrencinin kendisinin gönderdiği ödev kayıtları ve alıştırma ödevi sonuçları gider. Canlı derste kamera ve mikrofon Whereby üzerinden kullanılır. Ses alanı ve oyun ilerlemesinin ayrıntısı cihazda tutulur; oyun ilerlemesinin kısa özeti hocanın görebilmesi için hesaba yazılır.

2. İşleme amaçları
Üyelik ve hesabın oluşturulması ve yönetilmesi; derslerin planlanması ve verilmesi; ders kayıtlarının ve eğitim içeriklerinin öğrenciye sunulması; ödevlerin ve alıştırmaların değerlendirilmesi; sertifika sınavlarının yapılması, sertifikaların düzenlenmesi ve doğrulanabilmesi; ödemelerin alınması ve doğrulanması; ders, ödeme ve paket bildirimlerinin gönderilmesi; talep ve şikâyetlerin yanıtlanması; öğrencinin hocasıyla, Bağlamagram'la ve kabul ettiği arkadaşlarıyla mesajlaşmasının sağlanması ve bildirilen sohbetlerin güvenlik amacıyla incelenmesi; yapay zekâ hocanın sorulara cevap vermesi; aylık gelişim raporlarının öğrenciye ve velisine gönderilmesi; hocanın öğrencinin çalışmasını takip edebilmesi; hesapların ve Platformun güvenliğinin sağlanması (iki adımlı doğrulama, isteklerin gerçek uygulamadan geldiğinin doğrulanması, kötüye kullanımın önlenmesi); hataların giderilmesi ve hizmetin iyileştirilmesi; hukuki yükümlülüklerin yerine getirilmesi.

3. Hukuki sebepler
Kişisel veriler, KVKK'nın 5. maddesinin 2. fıkrası uyarınca; sözleşmenin kurulması ve ifası için gerekli olması (c), hukuki yükümlülüğün yerine getirilmesi (ç), bir hakkın tesisi, kullanılması veya korunması (e) ve temel hak ve özgürlüklere zarar vermemek kaydıyla meşru menfaat (f) hukuki sebeplerine dayanılarak işlenir. Hesap güvenliği, hata kayıtları ve kullanım istatistikleri meşru menfaate; ders, ödev, ödeme ve mesajlaşma verileri sözleşmenin ifasına dayanır.

4. Toplama yöntemi
Kişisel veriler; mobil uygulama, web portalı, internet sitesindeki formlar, canlı ders, ödev ve alıştırma araçları, mesajlaşma, yapay zekâ hoca ve ödeme altyapısı üzerinden, otomatik ya da kısmen otomatik yollarla elektronik ortamda toplanır.

5. Kimler görebilir ve aktarım
Öğrencinin eğitim, ödev, devam, ödeme ve son açılış bilgilerini hocası ve Bağlamagram görür; 18 yaşından küçük öğrencilerde velisi ders, devam, ödev, ödeme ve rapor bilgilerini görür. Sertifika sınavlarının sonuçlarını yalnız hoca ve Bağlamagram görür. Mesajlar yalnız yazışmanın taraflarına açıktır; bir sohbet bildirildiğinde son 30 mesajı yalnız güvenlik amacıyla Bağlamagram tarafından incelenir. Profil fotoğrafının küçük bir kopyası, kişinin hocası ve yazıştığı kişilerce görülür. Oyun sıralamalarında öteki kullanıcılar adın ve soyadın yalnız ilk harflerini (ör. "Mah… As…") ve puanı görür; e-posta görünmez. Sertifika numarasıyla yapılan doğrulamada sitede yalnız adın ve soyadın ilk iki harfi, program ve tarih görünür.

Kişisel veriler, hizmetin sunulması için aşağıdaki hizmet sağlayıcılarla ve yetkili kamu kurum ve kuruluşlarıyla, KVKK'nın 8. ve 9. maddelerine uygun olarak paylaşılabilir:
- Google LLC (ABD) ve bağlı şirketleri: barındırma, veritabanı, dosya saklama, kimlik doğrulama, bildirimler ve sunucu işlevleri (Firebase, Google Cloud); doğrulama kodu e-postaları (Gmail); canlı ders kayıtlarının saklandığı Google Drive; uygulama ve cihaz bütünlüğünün doğrulanması (Play Integrity, reCAPTCHA); yapay zekâ hocanın cevapları (Gemini).
- Vercel Inc. (ABD): yapay zekâ hocaya sorulan soruların Google'a iletildiği sunucu.
- 650 Industries Inc. (Expo, ABD): mobil uygulama bildirimlerinin iletilmesi.
- Whereby AS (Norveç): canlı ders görüntülü görüşmesi.
- Shopier (Türkiye): 14 Aralık 2026'ya kadar yapılmış kartlı ödemelerin kayıtları.
- GitHub Inc. (ABD): internet sitesinin ve web portalının yayınlanması.

Bu sağlayıcıların sunucuları yurt dışında bulunabildiğinden, kişisel veriler KVKK'nın 9. maddesinde öngörülen usul ve şartlara uygun olarak yurt dışına aktarılabilir. BurakAI Hoca'ya ve mesajlara kimlik numarası, sağlık bilgisi gibi özel nitelikli veriler yazmamanızı rica ederiz.

6. Saklama süresi
Kişisel veriler, işleme amacının gerektirdiği süre boyunca ve ilgili mevzuatta öngörülen saklama süreleri kadar saklanır; süre sonunda silinir, yok edilir veya anonim hâle getirilir. Ödev kayıtları ve videoları yüklendikten 7 gün sonra kendiliğinden silinir; ödevin puanı ve yazılı geri bildirimi kalır. Mesajlar gönderildikten 3 ay, mesajlarda gönderilen fotoğraflar 1 gün, kabul edilmeyen arkadaşlık istekleri 30 gün ve incelenmek üzere ayrılan bildirilmiş sohbetler 3 ay sonra kendiliğinden silinir; taraflardan biri sohbeti silerse sohbet iki taraftan da silinir. Doğrulama kodları 10 dakika geçerlidir. BurakAI Hoca'ya sorulan sorular Bağlamagram tarafından saklanmaz. Sertifika kayıtları, sertifikanın doğrulanabilmesi için süresiz saklanır; iptal edilen sertifika doğrulamada geçersiz görünür. Ödeme ve sözleşme kayıtları vergi ve ticaret mevzuatının öngördüğü süre boyunca saklanır. Hesap silindiğinde hesaba bağlı eğitim, mesajlaşma, profil fotoğrafı ve ödeme bildirimi kayıtları silinir; mevzuat gereği saklanması gerekenler bu süre boyunca saklanır.

7. Haklarınız
KVKK'nın 11. maddesi uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işleme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini, KVKK'nın 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme, bu işlemlerin aktarılan üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuç çıkmasına itiraz etme ve kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz. Başvurularınızı yazılı olarak ${adres()} adresine ya da Platformda kayıtlı e-posta adresinizden ${SATICI.eposta} adresine iletebilirsiniz; başvurular en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.`;

// Hesap silme (Google Play'in istediği, uygulama silinmiş olsa da açılabilen sayfa; uygulamada Profil → Hesabımı sil)
export const HESAP_SILME = `HESAP SİLME
Bağlamagram hesabını ve hesabına bağlı verileri istediğin zaman sildirebilirsin. Bu sayfa, Bağlamagram uygulaması (Google Play sürümü ve internet sitesindeki Android uygulaması) ile baglamagram.com.tr/portal web uygulamasındaki hesaplar için geçerlidir.

1. Uygulamadan silmek
Uygulamada Profil → Hesabımı sil'e dokun, onay için e-posta adresini yaz ve "Hesabımı kalıcı olarak sil"e bas. Hesabın ve verilerin hemen silinir, oturumun kapanır. Ödemesi beklenen yeni bir kayıtsan aynı seçenek "Ödemeniz bekleniyor" ekranının altında da bulunur.

2. Uygulama olmadan silmek
Uygulamaya erişemiyorsan, Platformda kayıtlı e-posta adresinden ${SATICI.eposta} adresine "Hesabımı silin" konulu bir e-posta gönder. Kimliğini doğrulamak için yalnız kayıtlı adresten gelen istekler işleme alınır. İstek en geç 30 gün içinde yerine getirilir ve sana e-postayla bilgi verilir.

3. Silinen veriler
Giriş hesabın; profil bilgilerin ve profil fotoğrafın; ders, ödev ve pratik kayıtların; ödevlere gönderdiğin ses kayıtları ve videolar; mesajların ve mesajlarda gönderdiğin fotoğraflar; oyun ve alıştırma ilerlemen, notların, aylık raporların; atanan ders kayıtları; ödeme bildirimlerin; iki adımlı doğrulama bilgilerin; varsa veli hesabıyla bağın.

4. Saklanan veriler ve süreleri
Mevzuat gereği saklanması gereken ödeme ve sözleşme kayıtları, vergi ve ticaret mevzuatının öngördüğü süre boyunca saklanır; ödeme kuruluşlarının (Google Play, banka, Shopier) kendi kayıtları onların koşullarına tabidir. Sana verilmiş bir sertifika varsa, doğrulanabilmesi için sertifika kaydı saklanır; doğrulama sayfasında yalnız adının kısaltması görünür. Kişiyle ilişkilendirilmeyen istatistikler (ör. günlük kayıt sayıları) silinmez.

5. Google Play aboneliği
Hesabını silmek Google Play'deki Silver ya da Gold aboneliğini kendiliğinden bitirmez. Yeniden ücret alınmaması için aboneliği önce Google Play → Ödemeler ve abonelikler → Abonelikler'den iptal et.

6. Paketler
Premium paketinde kalan dersler hesapla birlikte silinir. Cayma ve iade hakların Kullanım Şartları'nda ve Mesafeli Satış Sözleşmesi'nde anlatıldığı gibidir; silmeden önce hocanla görüşmeni öneririz.

7. İletişim
Soruların için: ${SATICI.eposta}`;

/** Belge listesi: anahtar → { baslik, metin(siparis) } */
// Gizlilik Politikası (Burak, 14 Aralık 2026; Google Play mağaza kaydı için: uygulamada Profil → Yasal, sitede gizlilik-politikasi.html)
export const GIZLILIK = `GİZLİLİK POLİTİKASI
Sürüm: ${SURUM}

Bu politika, Bağlamagram mobil uygulamasını (Google Play ve internet sitesinden indirilen Android uygulaması), web portalını ve baglamagram.com.tr internet sitesini ("Platform") kullanırken hangi bilgilerinin toplandığını, nasıl kullanıldığını, kimlerle paylaşıldığını ve bu bilgiler üzerindeki haklarını anlatır. Kişisel verilerin işlenmesine ilişkin yasal ayrıntılar KVKK Aydınlatma Metni'ndedir.

Platformu sunan: ${SATICI.unvan}
Adres: ${adres()}
E-posta: ${SATICI.eposta} · Telefon: ${SATICI.telefon}

1. Topladığımız bilgiler
Hesap bilgileri: ad, soyad, e-posta, telefon, şifre (şifre bizim tarafımızdan görülemez; Google Firebase Authentication tarafından şifrelenmiş olarak saklanır) ve isteğe bağlı profil fotoğrafı.
Eğitim bilgileri: dersler ve devam, ödevler ve yüklediğin ses/video kayıtları, alıştırma ve test sonuçları, oyun ilerlemesi, hocanın notları ve geri bildirimleri, sertifikalar.
Mesajlar: hocanla, Bağlamagram'la ve kabul ettiğin arkadaşlarınla yazıştığın mesajlar ve gönderdiğin fotoğraflar.
Yapay zekâ hoca: BurakAI Hoca'ya yazdığın sorular ve gönderdiğin görseller (cevap üretmek için iletilir, bizim tarafımızdan saklanmaz).
Ödeme bilgileri: üyelik ve paket bilgisi, ödeme bildirimleri ve tutarları. Kart bilgilerin bize ulaşmaz; Google Play aboneliğinde ödemeyi Google Play alır.
Cihaz bilgileri: cihaz modeli, işletim sistemi, uygulama sürümü, bildirim anahtarı, uygulamanın son açıldığı zaman, hata kayıtları ve uygulamanın gerçek olduğunu doğrulayan Google sonucu (Play Integrity, reCAPTCHA).

Reklam kimliği toplamıyoruz, konumunu almıyoruz, rehberine erişmiyoruz ve verilerini reklam ya da pazarlama amacıyla kimseye satmıyoruz.

2. İzinler
Mikrofon: akort cihazı, solfej, entonasyon, ses tekrarı, deşifre çalma, Dizi Bulucu ve ödev kaydı için. Araçlarda ses yalnız cihazında, anında işlenir; kaydedilmez ve sunucuya gönderilmez. Sunucuya yalnız kendi gönderdiğin ödev kayıtları gider.
Kamera: ödev videosu çekmek, profil ve mesaj fotoğrafı için ve canlı derste.
Bildirimler: ders, ödev, mesaj ve ödeme bildirimleri için.
İzinleri cihazının ayarlarından istediğin zaman kapatabilirsin; o izni isteyen özellik çalışmaz, öteki özellikler etkilenmez.

3. Bilgileri ne için kullanıyoruz
Hesabını açmak ve yönetmek; dersleri planlamak ve vermek; ödevlerini ve alıştırmalarını hocana iletmek; ilerlemeni ve aylık raporunu göstermek; mesajlaşmayı sağlamak; yapay zekâ hocanın sorularına cevap vermek; üyeliğini ve ödemelerini doğrulamak; sana bildirim göndermek; hesabını korumak (iki adımlı doğrulama, sahte isteklerin engellenmesi); hataları gidermek ve Platformu geliştirmek; yasal yükümlülükleri yerine getirmek.

4. Bilgilerini kimler görebilir
Hocan ve Bağlamagram eğitim, ödev, ödeme ve son açılış bilgilerini görür. 18 yaşından küçüksen velin ders, devam, ödev, ödeme ve rapor bilgilerini görür. Mesajlarını yalnız yazıştığın kişi görür; bir sohbet bildirilirse son 30 mesajı yalnız güvenlik amacıyla incelenir. Oyun sıralamasında öteki kullanıcılar adının ve soyadının yalnız ilk harflerini görür; e-postan kimseye görünmez.

Platformu çalıştırmak için şu hizmet sağlayıcıları kullanıyoruz: Google (Firebase, Google Cloud, Google Drive, Gmail, Gemini, Google Play), Vercel (yapay zekâ hoca sunucusu), Expo (uygulama bildirimleri), Whereby (canlı ders görüşmesi), GitHub (internet sitesi ve web portalı). Bu sağlayıcılar bilgilerini yalnız bizim adımıza ve hizmeti sunmak için işler; sunucuları yurt dışında bulunabilir. Bilgilerin bunların dışında yalnız yasal bir zorunluluk olduğunda yetkili kamu kurumlarıyla paylaşılır.

5. Güvenlik
Platformla cihazın arasındaki bütün bağlantılar şifrelidir (HTTPS/TLS). Veritabanına erişim kurallarla sınırlıdır: her kullanıcı yalnız kendi bilgilerini, hoca yalnız kendi öğrencilerinin bilgilerini görebilir. Hesaplarda iki adımlı doğrulama varsayılan olarak açıktır. Hiçbir sistem kusursuz değildir; bir güvenlik sorunu fark edersen lütfen bize hemen yaz.

6. Saklama süreleri
Ödev kayıtları ve videoları yüklendikten 7 gün sonra kendiliğinden silinir (puan ve yazılı geri bildirim kalır). Mesajlar 3 ay, mesajlardaki fotoğraflar 1 gün, kabul edilmeyen arkadaşlık istekleri 30 gün sonra silinir. Hesap bilgilerin hesabın açık kaldığı sürece saklanır. Sertifika kayıtları doğrulanabilmesi için süresiz, ödeme kayıtları vergi ve ticaret mevzuatının öngördüğü süre boyunca saklanır.

7. Hesabını ve bilgilerini silmek
Hesabını uygulamadan istediğin zaman silebilirsin: Profil → Hesabımı sil. Uygulamaya erişemiyorsan kayıtlı e-posta adresinden ${SATICI.eposta} adresine "hesabımı silin" diye yazman yeterli. Ayrıntılar: ${SATICI.web}/hesap-silme.html. Hesap silinince hesabına bağlı eğitim, mesaj, profil fotoğrafı ve ödeme bildirimi kayıtları silinir; yalnız mevzuat gereği saklanması gerekenler yasal süre boyunca saklanır. Google Play aboneliğin hesabı silince kendiliğinden bitmez; Google Play'den iptal etmelisin.

8. Çocuklar
Platform her yaştan öğrenciye açıktır. 18 yaşından küçük öğrencilerin hesabı velisinin bilgisiyle açılır; velisi hesaba bağlanarak öğrencinin eğitim bilgilerini görebilir. 13 yaşından küçük çocuklardan, velisinin onayı olmadan bilerek bilgi toplamayız; böyle bir durumu fark edersen bize yaz, bilgileri sileriz.

9. Hakların
Bilgilerine erişme, düzeltilmesini ya da silinmesini isteme, işlenmesine itiraz etme ve KVKK'nın 11. maddesindeki öteki haklarını kullanmak için ${SATICI.eposta} adresine yazabilirsin. Başvurular en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.

10. Değişiklikler
Bu politikayı güncelleyebiliriz. Önemli bir değişiklik olursa uygulamada ya da e-postayla haber veririz. Güncel sürüm her zaman uygulamada (Profil → Gizlilik Politikası) ve ${SATICI.web}/gizlilik-politikasi.html adresindedir.`;

export const BELGELER = {
  kullanim: { baslik: 'Kullanım Şartları', metin: () => KULLANIM_SARTLARI },
  onbilgi: { baslik: 'Ön Bilgilendirme Formu', metin: (s?: Siparis) => onBilgilendirme(s) },
  mesafeli: { baslik: 'Mesafeli Satış Sözleşmesi', metin: (s?: Siparis) => mesafeliSatis(s) },
  kvkk: { baslik: 'KVKK Aydınlatma Metni', metin: () => KVKK_AYDINLATMA },
  gizlilik: { baslik: 'Gizlilik Politikası', metin: () => GIZLILIK },
  silme: { baslik: 'Hesap silme', metin: () => HESAP_SILME },
};
