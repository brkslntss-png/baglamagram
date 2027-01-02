// Yasal metinler: uygulamadaki features/legal/texts.js'in kopyası (mobil depo). Birini değiştirince ötekini de güncelle
// ve SURUM'u artır. Sitede sipariş alanları "Sipariş sırasında belirtilir" olarak görünür.
export const SURUM = '2027-01-02';

export const SATICI = {
  unvan: 'Mahmut Burak Aslantaş (Bağlamagram)',
  adres: 'Meydan Mahallesi, Edebali Caddesi, Helin Apartmanı No: 9, Birecik / Şanlıurfa',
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
Bu Kullanım Şartları ("Şartlar"), Bağlamagram mobil uygulaması, web portalı ve baglamagram.com.tr ("Platform") üzerinden hizmet sunan ${SATICI.unvan} ("Bağlamagram") ile Platformu kullanan kişiler ("Kullanıcı") arasındaki ilişkiyi düzenler. "Öğrenci" ders veya üyelik satın alan ya da Platformu öğrenci olarak kullanan kişiyi, "Veli" 18 yaşından küçük öğrencinin velisini veya vasisini, "Hoca" Bağlamagram adına ders veren kişiyi, "Premium Üyelik" hocayla canlı online ders, mesajlaşma ve Platformun tamamını, "Bronz Üyelik", "Silver Üyelik" ve "Gold Üyelik" Platformun uygulama içeriklerini 4. maddedeki kapsamlarla, "Paket" belirli sayıda dersten oluşan Premium ders paketini ifade eder.

2. Kabul ve Değişiklikler
Kullanıcı, hesap açarken veya Platformu kullanmaya başladığında bu Şartları, Kişisel Verilerin Korunması Aydınlatma Metni'ni ve satın alma sırasında Ön Bilgilendirme Formu ile Mesafeli Satış Sözleşmesi'ni okuduğunu ve kabul ettiğini beyan eder. Bağlamagram bu Şartları güncelleyebilir; güncel metin Platformda yayımlandığı anda yürürlüğe girer. Ücretli hizmetleri etkileyen önemli değişiklikler Kullanıcıya Platform üzerinden duyurulur; daha önce ödemesi yapılmış paketlerin fiyatı ve ders sayısı değişmez.

3. Hesap, Yaş ve Güvenlik
Kullanıcı, kayıt sırasında doğru, güncel ve eksiksiz bilgi vermekle yükümlüdür. Hesap kişiseldir; başkasına devredilemez, kiralanamaz, satılamaz ve birden fazla kişi tarafından kullanılamaz. E-posta, şifre ve diğer erişim bilgilerinin korunmasından ve hesap üzerinden yapılan işlemlerden hesap sahibi sorumludur. Hesabın birden fazla kişi tarafından kullanıldığının veya paylaşıldığının tespiti hâlinde Bağlamagram hesabı askıya alabilir. 18 yaşından küçük Kullanıcılar Platformu yalnız veli veya vasilerinin bilgisi ve onayıyla kullanır; bu durumda satın alma işlemini veli veya vasi yapmış sayılır ve sözleşmenin tarafı odur. Yaş sınırı belirtilen içerikler (ör. 16+) bu yaşın altındaki kullanıcılar için uygun değildir.

4. Hizmetin Kapsamı
Platformda dört üyelik vardır. Premium Üyelik; satın alınan paketteki ders sayısı kadar hocayla birebir canlı online ders, derslerin kayıtlarına erişim, ödevlere geri bildirim, mesajlaşma ve Platformun tüm içeriklerini kapsar. Gold Üyelik; hocayla canlı ders, ödevler ve hocalarla ve arkadaşlarla mesajlaşma dışında Platformun tüm içeriklerini (oyunlar, ders içerikleri ve notları, Armoni Atölyesi ve kontrpuan, Batı müziği teorisinin bütün düzeyleri, etütler ve solfejler, Deşifre Çalma, Perde Ayarı, Nota Yazma ve öteki araçlar, yapay zekâ yardımcısı BurakAI Hoca, teori testleri, yetenek sınavı hazırlığı ve deneme sınavı) kapsar. Silver Üyelik; Gold Üyeliğin içeriklerini şu sınırlarla kapsar: kontrpuan (ilk ders dışında), Deşifre Çalma, Perde Ayarı, Nota Yazma, soprano ve bas armonizasyonu ile gelişim haritası kapalıdır; Modern armonide M7 ve M8, Klasik armonide K10, K11, K12 ve K13 bölümleri, denetimli ses, ezgi ve ritim tekrarında dört ses, makam ezgisi ve aksak usul seviyeleri ile pratik diktede 5. ve 6. seviyeler, bazı temalar ve avatar parçaları kapalıdır; Batı müziği teorisinde Minikler ve Başlangıç düzeyleri açıktır; deneme sınavı haftada bir kez yapılabilir; BurakAI Hoca'ya dakikada en çok bir soru sorulabilir. Bronz Üyelik; Silver Üyeliğin içeriklerini şu ek sınırlarla kapsar: makam dizilerinde on bir makam açıktır; usul vuruşu, Dizi Bulucu, sorularla halk müziği, pratik dikte, denetimli ses, ezgi ve ritim tekrarı, zor solfejler, etütlerde denetimli çalma ve BurakAI Hoca kapalıdır; Armoni Atölyesi'nde Modern armoninin yalnız M1 ve Klasik armoninin yalnız K1 bölümü açıktır, armoni araçları bütün araçlar için toplam haftada üç dakika kullanılabilir; Batı müziği teorisinde yalnız Minikler düzeyi açıktır. Haftalık sınırlar ilk kullanımdan itibaren yedi gün için geçerlidir. Bağlamagram, kapalı bölümleri kısa süreli ve ücretsiz denemeye açabilir; doğum tarihini giren Kullanıcıya doğum gününde bir haftalık, Gold ya da Premium üyenin verdiği misafir biletini kullanan kişiye bir kez olmak üzere üç günlük ücretsiz Gold erişimi verebilir. Bu ücretsiz erişimler satın alınmış üyeliğin süresini kısaltmaz, paraya çevrilemez ve Bağlamagram bunları ileriye dönük olarak değiştirebilir veya kaldırabilir. Gold Üye, Platformdaki mesajlaşma üzerinden yalnız Bağlamagram'ın kurucusuna, günde sınırlı sayıda mesaj yazabilir; bu yazışma ders yerine geçmez, belirli bir sürede cevap verileceği taahhüt edilmez. Bronz, Silver ve Gold Üyelik hocayla ders içermez; Bronz ve Silver Üyelikte Bağlamagram'a yalnız Platformdaki destek yolundan yazılabilir ve destek talebi Bağlamagram kapatana kadar açık kalır. Gold ve Premium üyelere sunulan aylık egzersiz ve türkü videoları ek içeriktir; sayısı ve yayın zamanı değişebilir. Bağlamagram, Gold ve Premium üyelerin çevrim içi bilgi yarışı puanlarıyla üç ayda bir yenilenen ücretsiz bir sıralama (Gold Kupası) düzenleyebilir; sıralama yalnız bilgi ve hıza dayanır, kurayla belirlenmez, katılmak için ek ücret alınmaz, dönemin en yüksek puanlı üyesine bir aylık Gold erişimi verilir (kurucu yarışabilir, ödül almaz), ödül paraya çevrilemez. Bağlamagram kupayı duyurarak durdurabilir, hileyle alınan puanları silebilir. Bağlamagram, yapay zekâ maliyetleri ve kötüye kullanımı önlemek için BurakAI Hoca'nın kullanımını bütün üyeliklerde makul ölçüde sınırlayabilir. BurakAI Hoca, kullandığı yapay zekâ hizmetinin koşulları gereği yalnız 18 yaşını doldurmuş Kullanıcılara açıktır; bunun için doğum tarihi bir kez istenir ve velisi bağlı öğrencilere kapalıdır. Üyelik satın alınmadan yalnız metronom, akort cihazı ve frekans jeneratörü kullanılabilir; oyunlara bir kereye mahsus olmak üzere toplam iki dakika göz atılabilir ve bu süre yenilenmez. Ücretsiz deneme dersi kişi başına bir kez verilir; Bağlamagram deneme dersi başvurusunu kabul etmeme hakkını saklı tutar. Platformdaki içerikler ve araçlar eğitim amacıyla "olduğu gibi" sunulur; Bağlamagram, içeriklerin her zaman eksiksiz ve hatasız olacağını, Platformun kesintisiz çalışacağını veya herhangi bir sınavda (yetenek sınavları dahil) belirli bir başarının elde edileceğini taahhüt etmez. Öğrencinin gelişimi, düzenli çalışmasına ve derslere katılımına bağlıdır.

5. Ücretler ve Ödeme
Güncel ücretler, satın alma ekranında ve internet sitesinde vergiler dahil olarak gösterilir. Her paket ve üyelik için tek fiyat uygulanır. Ödeme internet sitesinde ve sitedeki uygulamada banka havalesi/EFT ile yapılır; Bronz, Silver ve Gold Üyelik uygulamanın Google Play sürümünden Google Play aboneliğiyle alınabilir; oradaki güncel fiyat satın alma penceresinde gösterilir. Kredi veya banka kartıyla doğrudan ödeme alınmaz. Havale/EFT ile ödemede Kullanıcı, alıcı adını ve IBAN'ı kontrol etmekle yükümlüdür; yanlış hesaba yapılan ödemelerden Bağlamagram sorumlu değildir. "Ödeme yaptım" bildirimi yalnız bilgilendirmedir; paket veya üyelik, ödeme Bağlamagram'ın hesabına geçip doğrulandıktan sonra açılır. Bağlamagram ücretleri ileriye dönük olarak değiştirebilir; değişiklik, ödemesi yapılmış paketleri etkilemez. Havale/EFT ile alınan Bronz ve Silver Üyelik bir aylık, Gold Üyelik seçime göre bir aylık veya bir yıllıktır (yıllık ücret tek seferde ödenir) ve hiçbiri kendiliğinden yenilenmez; süresi bitince Kullanıcı dilerse yeniden satın alır. Üyeliği sürerken daha üst bir aylık üyeliği satın alan Kullanıcının kalan günleri, iki üyeliğin güncel aylık ücretlerinin oranıyla yeni üyeliğin gününe çevrilip süresine eklenir. Uygulamanın Google Play sürümünde üyelikler yalnız Google Play aboneliğiyle (aylık; Gold'da aylık veya yıllık) satın alınır; Premium Üyelik Google Play sürümünde sunulmaz, yalnız internet sitesinden alınır. Google Play aboneliğinde ödeme Kullanıcının Google Play hesabından alınır, abonelik iptal edilmedikçe her dönem (aylık abonelikte her ay, yıllık abonelikte her yıl) kendiliğinden yenilenir ve Kullanıcı aboneliğini dilediği zaman Google Play'deki Abonelikler bölümünden iptal edebilir; iptal edilen abonelikte üyelik, ödemesi yapılmış dönemin sonuna kadar açık kalır. Google Play'de ücretsiz deneme sunulursa, deneme başlarken ödeme yöntemi kaydedilir ve deneme süresi bitmeden iptal edilmezse ilk ücret deneme sonunda alınır ve abonelik kendiliğinden başlar. Google Play ile yapılan ödemelerde Google Play'in ödeme koşulları da geçerlidir.

6. Ders Planlama, Erteleme ve Katılım
Ders günü ve saati, öğrencinin tercihleri ve hocanın uygunluğuna göre birlikte belirlenir; belirlenen haftalık ders saati öğrenci adına ayrılır. Öğrenci, dersini en geç ders saatinden 4 (dört) saat önce Platform üzerinden erteleme isteği göndererek veya hocasına yazarak erteleyebilir. Ders saatine 4 saatten az kala yapılan iptaller ile haber verilmeden derse katılınmaması hâlinde o ders yapılmış sayılır ve paketteki ders hakkından düşülür. Öğrencinin 15 dakikadan fazla gecikmesi hâlinde ders yapılmış sayılabilir; geç başlayan ders, ders saatinin sonunda biter. Öğrencinin internet bağlantısı, cihazı, kamerası veya mikrofonundan kaynaklanan aksaklıklar nedeniyle yapılamayan dersler yapılmış sayılır. Hocanın iptal ettiği veya hocadan ya da Bağlamagram'dan kaynaklanan nedenlerle yapılamayan dersler için telafi dersi planlanır; telafi mümkün olmazsa o dersin bedeli iade edilir.

7. Paket Geçerlilik Süresi
${PAKET_SURESI} Bu süre içinde kullanılmayan ders hakları, hocadan kaynaklanan aksaklıklar dışında sona erer ve bedeli iade edilmez. Sağlık sorunu gibi belgelenen haklı nedenlerle Bağlamagram süreyi uzatabilir.

8. Cayma Hakkı ve İade
Cayma hakkı, Mesafeli Satış Sözleşmesi'nde ve 6502 sayılı Tüketicinin Korunması Hakkında Kanun ile Mesafeli Sözleşmeler Yönetmeliği'nde belirtildiği şekilde kullanılır. Premium paketlerde Öğrenci, ödeme tarihinden itibaren 14 gün içinde ve ilk ders yapılmadan önce gerekçe göstermeden cayabilir; bu durumda ödenen tutarın tamamı iade edilir. Öğrencinin onayıyla ilk dersin yapılmasıyla hizmetin ifasına başlanmış olur ve Mesafeli Sözleşmeler Yönetmeliği'nin 15. maddesinin (h) bendi uyarınca cayma hakkı sona erer. Bronz, Silver ve Gold Üyelik, elektronik ortamda anında ifa edilen hizmetler olduğundan, Kullanıcının onayıyla erişim açıldığı anda aynı maddenin (ğ) bendi uyarınca cayma hakkı kullanılamaz. İadeler, cayma bildiriminin ulaşmasından itibaren 14 gün içinde ödemenin yapıldığı yöntemle yapılır. Google Play aboneliğiyle yapılan ödemelerin iadesi Google Play'in iade kuralları ve Google Play üzerinden yürütülür.

9. Canlı Dersler, Ders Kayıtları ve Üçüncü Taraf Hizmetler
Canlı dersler, ders kayıtları, veri saklama, ödeme ve bildirimler üçüncü taraf hizmetlerle (ör. Whereby, Google Firebase, Google Drive, YouTube, Google Play) sağlanır; bu hizmetlerin kendi koşulları geçerlidir ve Bağlamagram bu hizmetlerdeki kesinti veya hatalardan sorumlu değildir. Canlı derslere katılmak için kamera ve mikrofon izni gerekir. Öğrenci, derslerin, kendisinin daha sonra tekrar izleyebilmesi amacıyla Bağlamagram tarafından kaydedilebileceğini ve bu kayıtların yalnız kendisine, velisine ve hocasına açık tutulacağını kabul eder. Öğrencinin dersleri kendisi kaydetmesi, ders kayıtlarını indirmesi veya üçüncü kişilerle paylaşması yasaktır.

10. Kullanıcı İçerikleri
Ödev kayıtları ve videoları, profil fotoğrafı, mesajlar ve Kullanıcının yüklediği diğer içeriklerin hukuki sorumluluğu Kullanıcıya aittir. Kullanıcı, bu içeriklerin eğitim hizmetinin sunulması amacıyla saklanmasına ve hocası tarafından dinlenip değerlendirilmesine izin verir. Ödev kayıtları ve videoları, depolama alanını yönetmek amacıyla yüklendikten 7 gün sonra kendiliğinden silinir; hoca bunları daha önce de silebilir. Yazılı geri bildirimler ve puanlar saklı kalır. Hukuka veya bu Şartlara aykırı içerikler bildirimsiz kaldırılabilir.

11. Fikri Mülkiyet
Platformdaki yazılım, tasarım, oyunlar, karakterler, görseller, notalar, ders içerikleri, ders kayıtları ve yöntemler Bağlamagram'a veya lisans verenlerine aittir ve 5846 sayılı Fikir ve Sanat Eserleri Kanunu başta olmak üzere ilgili mevzuatla korunur. Kullanıcıya yalnız kişisel eğitimi için, devredilemez ve münhasır olmayan bir kullanım izni verilir. İçeriklerin izinsiz kopyalanması, indirilmesi, ekran görüntüsü veya ekran kaydı alınması, çoğaltılması, satılması, başka platformlarda paylaşılması veya ticari amaçla kullanılması yasaktır. Eğitim amacıyla yer verilen üçüncü kişilere ait eser ve kayıtların hakları sahiplerine aittir.
Telif ve hukuka aykırı içerik bildirimi: Platformda (kullanıcıların ve hocaların yüklediği notalar, kayıtlar, fotoğraflar, mesajlar, blog yorumları dahil) hakkınızı ihlal ettiğini ya da hukuka aykırı olduğunu düşündüğünüz bir içerik varsa ${SATICI.eposta} adresine "Telif / içerik bildirimi" konusuyla; adınızı ve iletişim bilginizi, hak sahibi olduğunuzu gösteren bilgiyi, içeriğin ne olduğunu ve nerede bulunduğunu (sayfa, ekran, başlık) yazarak bildirebilirsiniz. Bildirim alındıktan sonra içerik en geç 2 iş günü içinde erişime kapatılır, incelenir ve haklı bulunursa kalıcı olarak kaldırılır; içeriği yükleyen kullanıcıya bilgi verilir. Uygulamada sohbetler için "Bildir" seçeneği de kullanılabilir. Kullanıcı, hakkı olmayan içeriği yüklememeyi kabul eder; tekrar eden ihlallerde hesap askıya alınabilir.

Künye ve iletişim (5651 sayılı Kanun): Platformun içerik sağlayıcısı ve kullanıcı içerikleri bakımından yer sağlayıcısı ${SATICI.unvan}; adres: ${adres()}; e-posta: ${SATICI.eposta}; telefon: ${SATICI.telefon}; internet sitesi: ${SATICI.web}.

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
  return `Hizmet: ${siparisAlani(s, 'paket', 'Satın alma ekranında seçilen Premium ders paketi ya da Bronz, Silver veya Gold Üyelik')}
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
Gold Üyelik: Satın alırken seçilen süreyle (bir ay veya bir yıl), hocayla canlı ders, ödevler ve mesajlaşma dışında Platformun bütün içeriklerine erişim ve kurucuya günde sınırlı sayıda mesaj.
Silver Üyelik ve Bronz Üyelik: Bir ay süreyle Platformun içeriklerine Kullanım Şartları'nın 4. maddesindeki sınırlarla erişim.
Bronz, Silver ve Gold Üyelik hocayla ders içermez; havale/EFT ile alındığında kendiliğinden yenilenmez (uygulamanın Google Play sürümündeki abonelik, Kullanım Şartları'nın 5. maddesinde anlatıldığı gibi her dönem yenilenir).`;

const IFA = `Hizmet elektronik ortamda sunulur; fiziksel teslimat yoktur. Google Play aboneliğinde üyelik, Google Play ödemeyi (ücretsiz denemede deneme başlangıcını) onayladığı anda açılır. Ödeme havale/EFT ile yapıldığında, ödeme Satıcının hesabına geçip doğrulandığında paket veya üyelik Alıcının hesabında açılır (en geç 2 iş günü). Premium pakette ilk ders, ödemenin onaylanmasından sonra Alıcı ile birlikte belirlenen ilk uygun gün ve saatte yapılır.`;

const CAYMA = `Alıcı, ödeme tarihinden itibaren 14 (on dört) gün içinde, herhangi bir gerekçe göstermeden ve cezai şart ödemeden sözleşmeden cayabilir. Cayma bildirimi bu süre içinde ${SATICI.eposta} adresine e-posta ile veya ${SATICI.telefon} numarasına WhatsApp üzerinden yazılı olarak yapılır.
Cayma hakkının kullanılamayacağı hâller (Mesafeli Sözleşmeler Yönetmeliği md. 15):
a) Premium pakette, Alıcının onayıyla cayma süresi içinde ilk dersin yapılmasıyla hizmetin ifasına başlanmış olur; bu andan itibaren cayma hakkı kullanılamaz (md. 15/1-h).
b) Bronz, Silver ve Gold Üyelik, elektronik ortamda anında ifa edilen hizmetlerdir; Alıcının onayıyla erişim açıldığı anda cayma hakkı kullanılamaz (md. 15/1-ğ).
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
Fiyatlar vergiler dahildir ve her paket için tek fiyattır. Ödeme banka havalesi/EFT ile yapılır; uygulamanın Google Play sürümünde üyelikler Google Play üzerinden, Alıcının Google Play hesabına tanımlı ödeme yöntemiyle alınır (Satıcı kart bilgilerini görmez). Ek ücret, kargo veya teslimat bedeli yoktur.
Google Play aboneliği: Abonelik aylık ya da (Gold'da) yıllıktır ve iptal edilmedikçe her dönem aynı gün, o günkü abonelik fiyatıyla kendiliğinden yenilenir. Ücretsiz deneme sunulduysa deneme süresince ücret alınmaz; deneme bitmeden iptal edilmezse deneme bittiği gün ilk dönemin ücreti alınır. Alıcı aboneliğini dilediği zaman Google Play → Profil → Ödemeler ve abonelikler → Abonelikler bölümünden iptal edebilir; iptal edilen abonelik ödemesi yapılmış dönemin sonuna kadar açık kalır.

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
Fiyatlar vergiler dahildir ve her paket için tek fiyattır. Ödeme banka havalesi/EFT ile yapılır; uygulamanın Google Play sürümünde üyelikler Google Play üzerinden, Alıcının Google Play hesabına tanımlı ödeme yöntemiyle alınır (Satıcı kart bilgilerini görmez). Ek ücret, kargo veya teslimat bedeli yoktur.
Google Play aboneliği: Abonelik aylık ya da (Gold'da) yıllıktır ve iptal edilmedikçe her dönem aynı gün, o günkü abonelik fiyatıyla kendiliğinden yenilenir. Ücretsiz deneme sunulduysa deneme süresince ücret alınmaz; deneme bitmeden iptal edilmezse deneme bittiği gün ilk dönemin ücreti alınır. Alıcı aboneliğini dilediği zaman Google Play → Profil → Ödemeler ve abonelikler → Abonelikler bölümünden iptal edebilir; iptal edilen abonelik ödemesi yapılmış dönemin sonuna kadar açık kalır.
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
Kimlik ve iletişim: ad, soyad, e-posta, telefon, profil fotoğrafı. Deneme dersi başvurusunda formda yazılan ad, telefon ve not. Sitedeki blog yazılarına yorum yazarsan yorumda yazdığın ad ve yorum (onaylandıktan sonra herkese açık yayımlanır).
Eğitim: ders, paket ve devam bilgileri; ders saati tercihleri; ödevler, ödev ses ve video kayıtları; alıştırma ödevlerinin sonuçları ve cevapların ayrıntısı (ör. söylenen notaların sapması, yazılan dikte); canlı ders kayıtlarının bağlantıları; pratik, oyun ve test sonuçları; saz ilerlemesi; hocanın notları, geri bildirimleri ve gönderdiği notalar; aylık gelişim raporları; sertifika sınavlarının sonuçları ve hocanın puanlaması; verilen sertifikalar (ad, program, tarih, sertifika numarası).
Mesajlaşma: mesaj içerikleri ve mesajlarda gönderilen fotoğraflar, kiminle ve ne zaman yazışıldığı, okundu ve yazıyor bilgisi, arkadaşlık istekleri, engelleme kayıtları ve bildirilen (şikâyet edilen) sohbetler.

Saz evi (avatarla gezilen oda): eve çağırdığın kişilerin e-posta adresleri, davetler, evde bulunduğun sırada avatarın, adın, odadaki yerin ve hazır sözlerin (evdekiler görür), evde yazılan yazılar, engelleme ve bildirim kayıtları. Serbest yazı yalnız evdekilerin hepsi 18 yaş ve üstüyse açılır; bunun için kayıtlı doğum tarihine bakılır, yaş kimseye gösterilmez. Evdeki yazılar ve yer bilgisi 1 gün, davetler 24 saat saklanır; bir kişi bildirilirse evdeki son 30 yazı 3 ay boyunca Bağlamagram'ca incelenmek üzere saklanır.
Yapay zekâ hoca: BurakAI Hoca'ya yazılan sorular ve gönderilen görseller; BurakAI yalnız 18 yaş ve üstüne açık olduğundan bunu açmak isteyenin doğum tarihi. Doğum günü hediyesi almak isteyen de doğum tarihini kendi isteğiyle ekleyebilir. Misafir biletinde: biletin kodu, veren ve kullanan kişi, bileti verenin yazdığı arkadaşının e-posta adresi (kullanılmayan bilet ay bitince silinir).
Ödeme: ödeme bildirimleri, tutar, ödeme yöntemi, sipariş numaraları ve sözleşme onay kayıtları. Kart bilgileri Bağlamagram tarafından işlenmez; Google Play aboneliğinde ödeme Google Play'de yapılır. Daha önce Shopier ile yapılmış kartlı ödemelerin kayıtları yasal süre boyunca saklanır.
Veli bilgileri: 18 yaşından küçük öğrencilerde velinin adı ve e-postası.
Hesap güvenliği: iki adımlı doğrulama yöntemi, doğrulama kodları ve doğrulayıcı uygulama anahtarı, doğrulanmış oturumların giriş zamanları, uygulamanın son açıldığı zaman.
Cihaz ve kullanım: cihaz modeli, işletim sistemi, uygulama sürümü, bildirim anahtarları, cihazın ve uygulamanın bütünlüğünün doğrulanması için Google'ın ürettiği sonuç (Android'de Play Integrity, web portalında reCAPTCHA), uygulama hata kayıtları, hata bildirimlerinde eklenen ekran görüntüleri, uygulamayı günde kaç kez ve hangi sürümle (web portalı, Android) açtığınız ile son açılış zamanınız ve kişiyi doğrudan tanımlamayan kullanım istatistikleri. Günlük açılış kayıtları hizmetin kapasitesini planlamak için tutulur ve 40 gün sonra silinir.

Mikrofon ve kamera: akort, solfej, entonasyon, ses tekrarı ve benzeri araçlarda mikrofon sesi yalnız cihazda, anında işlenir; ses kaydedilmez ve sunucuya gönderilmez. Sunucuya yalnız öğrencinin kendisinin gönderdiği ödev kayıtları ve alıştırma ödevi sonuçları gider. Canlı derste kamera ve mikrofon Whereby üzerinden kullanılır. Ses alanı ve oyun ilerlemesinin ayrıntısı cihazda tutulur; oyun ilerlemesinin kısa özeti hocanın görebilmesi için hesaba yazılır.

2. İşleme amaçları
Üyelik ve hesabın oluşturulması ve yönetilmesi; derslerin planlanması ve verilmesi; ders kayıtlarının ve eğitim içeriklerinin öğrenciye sunulması; ödevlerin ve alıştırmaların değerlendirilmesi; sertifika sınavlarının yapılması, sertifikaların düzenlenmesi ve doğrulanabilmesi; ödemelerin alınması ve doğrulanması; ders, ödeme ve paket bildirimlerinin gönderilmesi; talep ve şikâyetlerin yanıtlanması; öğrencinin hocasıyla, Bağlamagram'la ve kabul ettiği arkadaşlarıyla mesajlaşmasının sağlanması ve bildirilen sohbetlerin güvenlik amacıyla incelenmesi; yapay zekâ hocanın sorulara cevap vermesi; aylık gelişim raporlarının öğrenciye ve velisine gönderilmesi; hocanın öğrencinin çalışmasını takip edebilmesi; hesapların ve Platformun güvenliğinin sağlanması (iki adımlı doğrulama, isteklerin gerçek uygulamadan geldiğinin doğrulanması, kötüye kullanımın önlenmesi); hataların giderilmesi ve hizmetin iyileştirilmesi; hukuki yükümlülüklerin yerine getirilmesi.

3. Hukuki sebepler
Kişisel veriler, KVKK'nın 5. maddesinin 2. fıkrası uyarınca; sözleşmenin kurulması ve ifası için gerekli olması (c), hukuki yükümlülüğün yerine getirilmesi (ç), bir hakkın tesisi, kullanılması veya korunması (e) ve temel hak ve özgürlüklere zarar vermemek kaydıyla meşru menfaat (f) hukuki sebeplerine dayanılarak işlenir. Hesap güvenliği, hata kayıtları ve kullanım istatistikleri meşru menfaate; ders, ödev, ödeme ve mesajlaşma verileri sözleşmenin ifasına dayanır.

4. Toplama yöntemi
Kişisel veriler; mobil uygulama, web portalı, internet sitesindeki formlar, canlı ders, ödev ve alıştırma araçları, mesajlaşma, yapay zekâ hoca ve ödeme altyapısı üzerinden, otomatik ya da kısmen otomatik yollarla elektronik ortamda toplanır.

5. Kimler görebilir ve aktarım
Öğrencinin eğitim, ödev, devam, ödeme ve son açılış bilgilerini hocası ve Bağlamagram görür; 18 yaşından küçük öğrencilerde velisi ders, devam, ödev, ödeme ve rapor bilgilerini, ayrıca öğrencinin mesajlaşma yazışmalarını (salt okunur) görür. Sertifika sınavlarının sonuçlarını yalnız hoca ve Bağlamagram görür. Mesajlar yazışmanın taraflarına ve 18 yaşından küçük tarafın velisine açıktır; bir sohbet bildirildiğinde son 30 mesajı yalnız güvenlik amacıyla Bağlamagram tarafından incelenir. Profil fotoğrafının küçük bir kopyası, kişinin hocası ve yazıştığı kişilerce görülür. Oyun sıralamalarında öteki kullanıcılar adın ve soyadın yalnız ilk harflerini (ör. "Mah… As…") ve puanı görür; e-posta görünmez. Sertifika numarasıyla yapılan doğrulamada sitede yalnız adın ve soyadın ilk iki harfi, program ve tarih görünür.

Kişisel veriler, hizmetin sunulması için aşağıdaki hizmet sağlayıcılarla ve yetkili kamu kurum ve kuruluşlarıyla, KVKK'nın 8. ve 9. maddelerine uygun olarak paylaşılabilir:
- Google LLC (ABD) ve bağlı şirketleri: barındırma, veritabanı, dosya saklama, kimlik doğrulama, bildirimler ve sunucu işlevleri (Firebase, Google Cloud); doğrulama kodu e-postaları (Gmail); canlı ders kayıtlarının saklandığı Google Drive; uygulama ve cihaz bütünlüğünün doğrulanması (Play Integrity, reCAPTCHA); yapay zekâ hocanın cevapları (Gemini).
- Vercel Inc. (ABD): yapay zekâ hocaya sorulan soruların Google'a iletildiği sunucu.
- Upstash Inc. (ABD): yapay zekâ hocanın kullanım sınırının tutulması (yalnız kullanıcı kimliği ve sayaç).
- Formspree Inc. (ABD): deneme dersi başvuru formunun e-postayla iletilmesi (ad, e-posta, telefon, yaş, mesaj).
- 650 Industries Inc. (Expo, ABD): mobil uygulama bildirimlerinin iletilmesi.
- Whereby AS (Norveç): canlı ders görüntülü görüşmesi.
- Shopier (Türkiye): 14 Aralık 2026'ya kadar yapılmış kartlı ödemelerin kayıtları.
- GitHub Inc. (ABD): internet sitesinin ve web portalının yayınlanması ile oyun seslerinin sunulması (bu isteklerde IP adresi GitHub'a ulaşır).
- YouTube (Google, ABD): sitedeki ve uygulamadaki videolar yalnız oynatma düğmesine basıldığında YouTube'dan yüklenir.

Bu sağlayıcıların sunucuları yurt dışında bulunabildiğinden, kişisel veriler KVKK'nın 9. maddesinde öngörülen usul ve şartlara uygun olarak yurt dışına aktarılabilir. BurakAI Hoca'ya ve mesajlara kimlik numarası, sağlık bilgisi gibi özel nitelikli veriler yazmamanızı rica ederiz.

6. Saklama süresi
Kişisel veriler, işleme amacının gerektirdiği süre boyunca ve ilgili mevzuatta öngörülen saklama süreleri kadar saklanır; süre sonunda silinir, yok edilir veya anonim hâle getirilir. Ödev kayıtları ve videoları yüklendikten 7 gün sonra kendiliğinden silinir; ödevin puanı ve yazılı geri bildirimi kalır. Mesajlar gönderildikten 3 ay, mesajlarda gönderilen fotoğraflar 1 gün, kabul edilmeyen arkadaşlık istekleri 30 gün ve incelenmek üzere ayrılan bildirilmiş sohbetler 3 ay sonra kendiliğinden silinir; taraflardan biri sohbeti silerse sohbet iki taraftan da silinir. Çocukların güvenliği için hoca ve arkadaş sohbetlerinde geri alınan mesajların ve silinen sohbetlerin yazıları (fotoğraflar hariç) 30 gün kimsenin göremeyeceği biçimde saklanır; yalnız sohbet bize bildirilirse ya da bir şikâyet iletilirse incelenir, süre sonunda kendiliğinden silinir. Doğrulama kodları 10 dakika geçerlidir. BurakAI Hoca'ya sorulan sorular Bağlamagram tarafından saklanmaz. Sertifika kayıtları, sertifikanın doğrulanabilmesi için süresiz saklanır; iptal edilen sertifika doğrulamada geçersiz görünür. Ödeme ve sözleşme kayıtları vergi ve ticaret mevzuatının öngördüğü süre boyunca saklanır. Kayıt olup hiç üyelik başlatmayan (ödeme yapmayan) hesaplar kayıttan 30 gün sonra kendiliğinden silinir. Misafir biletiyle giriş yapıp süresi bittikten sonra üyelik başlatmayan hesaplar, haber verildikten sonra, bitişten en erken 3 gün sonra bütün verileriyle silinir (ödemesi onay bekleyenler hariç). Hesap silindiğinde hesaba bağlı eğitim, mesajlaşma, profil fotoğrafı ve ödeme bildirimi kayıtları silinir; mevzuat gereği saklanması gerekenler bu süre boyunca saklanır.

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
Hesabını silmek Google Play'deki aboneliğini kendiliğinden bitirmez. Yeniden ücret alınmaması için aboneliği önce Google Play → Ödemeler ve abonelikler → Abonelikler'den iptal et.

6. Paketler
Premium paketinde kalan dersler hesapla birlikte silinir. Cayma ve iade hakların Kullanım Şartları'nda ve Mesafeli Satış Sözleşmesi'nde anlatıldığı gibidir; silmeden önce hocanla görüşmeni öneririz.

7. İletişim
Soruların için: ${SATICI.eposta}`;

/** Belge listesi: anahtar → { baslik, metin(siparis) } */
// Gizlilik Politikası (Burak, 14 Aralık 2026; Google Play mağaza kaydı için: uygulamada Profil → Yasal, sitede gizlilik-politikasi.html)
export const GIZLILIK = `GİZLİLİK POLİTİKASI
Sürüm: ${SURUM}

Bu politika; Bağlamagram Android uygulamasını (Google Play'deki com.baglamagram.app ve internet sitemizden indirilen APK), web portalını (baglamagram.com.tr/portal) ve baglamagram.com.tr internet sitesini ("Platform") kullanırken hangi bilgilerinin toplandığını, ne için kullanıldığını, kimlerle paylaşıldığını, ne kadar saklandığını ve bu bilgiler üzerindeki haklarını anlatır. Kişisel verilerinin 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamındaki işleme şartları ve hukuki sebepleri KVKK Aydınlatma Metni'ndedir: ${SATICI.web}/kvkk.html

Veri sorumlusu: ${SATICI.unvan}
Adres: ${adres()}
E-posta: ${SATICI.eposta} · Telefon: ${SATICI.telefon}

1. Topladığımız bilgiler
Platformu sunabilmek için yalnız aşağıdaki bilgileri topluyoruz:
• Hesap bilgileri: ad, soyad, e-posta, telefon, şifre ve isteğe bağlı profil fotoğrafı. Şifren Google Firebase Authentication tarafından şifrelenmiş olarak saklanır; biz göremeyiz. Hesap açarken doğum tarihin sorulmaz; yalnız BurakAI'yi açmak (BurakAI 18 yaş ve üstü içindir) ya da doğum günü hediyesi almak istersen doğum tarihini bir kez girersin; bu yalnız yaşını anlamak ve doğum gününü kutlamak için kullanılır.
• Deneme dersi başvurusu: başvuru formunu doldurursan ad soyad, telefon, yaş, meslek, müzik seviyen ve yazdığın mesaj.
• Blog yorumları: sitedeki bir yazıya yorum yazarsan yorumda kullandığın ad ve yorumun. Yorumlar Bağlamagram onayladıktan sonra yazının altında herkese açık görünür; e-posta istenmez. Yorumunun kaldırılmasını istersen e-postayla yazman yeterli.
• Veli bilgileri: 18 yaşından küçük öğrencilerde hoca, velinin e-posta adresini ekler ve veliye ayrı bir giriş hesabı açılır; velinin adı ve e-posta adresi tutulur.
• Eğitim bilgileri: dersler ve devam, ödevler, yüklediğin ses ve video kayıtları, alıştırma ve test sonuçları, oyun ilerlemesi, sıralama ve kupa puanı, saz ilerlemesi, hocanın notları ve geri bildirimleri, gönderilen notalar, aylık raporlar, sertifika sınavları ve sertifikalar.
• Canlı ders kayıtları: canlı dersler Whereby üzerinden görüntülü yapılır. Hoca bazı dersleri kaydedebilir; kayıt başlamadan önce derste kayıt yapıldığını söyler. Kayıtlar Google Drive'da saklanır ve uygulamada yalnız sana, hocana ve Bağlamagram'a açıktır.
• Mesajlar: hocanla, Bağlamagram'la ve kabul ettiğin arkadaşlarınla yazışmaların ve mesajlarda gönderdiğin fotoğraflar. Arkadaş eklemek için onun e-posta adresini yazıp istek gönderirsin; istek kabul edilince yazışma başlar.
• Saz evi: evine çağırdığın kişilerin e-posta adresleri ve davetler, evde avatarının yeri ve hazır sözlerin, evde yazdıkların (1 gün), engellediklerin ve bildirdiklerin. Çağrılan kişi, adını ancak evine gelirse sana gösterir. Yazışma yalnız evdekilerin hepsi 18 yaş ve üstüyse açılır.
• Yapay zekâ hoca (BurakAI): yalnız 18 yaşını doldurmuş kullanıcılara açıktır (velisi bağlı öğrencilere kapalıdır). Yazdığın sorular ve isteğe bağlı gönderdiğin görseller, cevap üretilmesi için Vercel'deki sunucumuz üzerinden Google'ın Gemini API hizmetine iletilir. Bağlamagram bunları saklamaz. Gemini API'nin ücretsiz katmanını kullandığımız için Google, Gemini API koşulları gereği bu içerikleri kendi ürünlerini geliştirmek amacıyla kullanabilir ve inceleme ekipleri okuyabilir. Bu yüzden BurakAI'ye adını, kimlik numaranı, şifreni, kart bilgini ya da başka kişisel bilgini yazma. Kötüye kullanımı önlemek için kaç soru sorduğun, hesap kimliğinle en çok 10 dakika sayılır (Upstash); sorunun kendisi oraya gitmez.
• Ödeme bilgileri: üyeliğin ve paketin, havale/EFT ile yaptığın ödemede uygulamadan gönderdiğin "Ödeme yaptım" bildirimi (paket, tutar, tarih). Dekont istemiyoruz. Google Play aboneliğinde ödemeyi Google alır; bize yalnız aboneliğin türü, durumu, bitiş tarihi ve aboneliği hesabına bağlayan satın alma kodu gelir, kart bilgin hiçbir zaman ulaşmaz. 14 Aralık 2026'dan önce Shopier ile kartla yapılmış ödemelerin kayıtları yalnız yasal süre boyunca tutulur.
• Cihaz ve güvenlik bilgileri: cihaz modeli, işletim sistemi, uygulama sürümü, dil ve görünüm tercihin, bildirim anahtarı, uygulamanın son açıldığı zaman, günde kaç kez ve hangi sürümle açıldığı (kapasite planlaması için, 40 gün saklanır), otomatik hata kayıtları, iki adımlı doğrulama bilgileri (doğrulayıcı uygulama anahtarı, e-posta kodları) ve uygulamanın gerçek olduğunu doğrulayan Google Play Integrity / reCAPTCHA sonucu.
• İnternet sitesi ve web portalı: reklam, analitik ya da kullanıcı izleme aracı kullanmıyoruz ve kendimiz çerez yerleştirmiyoruz. Oturumunu ve tercihlerini korumak için tarayıcının yerel depolama alanı (localStorage) kullanılır. Web portalında sahte ve otomatik istekleri ayırmak için Google reCAPTCHA çalışır; reCAPTCHA bu iş için Google alan adında güvenlik çerezi kullanabilir ve tarayıcı bilgilerini Google'a gönderir. Videolar yalnız oynatmaya bastığında YouTube'dan (çerezsiz oynatıcıyla) yüklenir. Site GitHub Pages'te barınır; GitHub teknik işletim ve güvenlik için erişim kayıtları (IP adresi, zaman gibi) tutabilir; bizim sunucularımız IP adresini ayrıca kaydetmez.

Reklam kimliği toplamıyoruz, konumunu almıyoruz, rehberine erişmiyoruz ve bilgilerini reklam ya da pazarlama amacıyla kimseye satmıyoruz.

2. Uygulama izinleri
Uygulama izinleri yalnız ilgili özelliği kullandığında ister:
• Mikrofon: akort cihazı, solfej, entonasyon, ses tekrarı, deşifre çalma, Dizi Bulucu gibi araçlar, ödev ses kaydı ve canlı ders için. Araçlarda ses yalnız cihazında, anında işlenir; kaydedilmez ve sunucuya gönderilmez. Sunucuya yalnız kendi gönderdiğin ödev kayıtları gider.
• Kamera: ödev videosu, profil ve mesaj fotoğrafı çekmek ve canlı ders için.
• Fotoğraflar / galeri: profil fotoğrafı ve mesaj fotoğrafı seçmek, galeriden ödev videosu ya da hocanın nota dosyasını yüklemek için. Yalnız seçtiğin dosya okunur.
• Bildirimler: ders, ödev, mesaj ve ödeme bildirimleri için.
İzinleri cihazının ayarlarından istediğin zaman kapatabilirsin; yalnız o izni isteyen özellik çalışmaz, öteki özellikler etkilenmez.

3. Bilgilerini ne için kullanıyoruz
• Hesabını açmak, yönetmek ve girişini doğrulamak;
• Derslerini planlamak, canlı dersleri ve ders kayıtlarını sunmak;
• Ödevlerini, kayıtlarını ve alıştırma sonuçlarını hocana iletmek; ilerlemeni, aylık raporunu ve sertifikalarını göstermek;
• Mesajlaşmayı sağlamak ve bildirilen sohbetleri güvenlik için incelemek;
• BurakAI ile müzik sorularına cevap üretmek;
• Üyeliğini, aboneliğini ve ödemelerini doğrulamak;
• Sana ders, ödev, mesaj ve ödeme bildirimleri göndermek;
• Hesabını korumak (iki adımlı doğrulama, sahte ve otomatik isteklerin engellenmesi);
• Hataları gidermek ve Platformu geliştirmek;
• Vergi, ticaret ve kişisel verilerin korunması mevzuatından doğan yükümlülükleri yerine getirmek.
Bilgilerini reklam için kullanmıyoruz ve senin hakkında yalnız otomatik sistemlerle hukuki sonuç doğuran bir karar vermiyoruz.

4. Bilgilerini kimler görebilir
• Hocan ve Bağlamagram eğitim, devam, ödev, ödeme ve son açılış bilgilerini görür.
• 18 yaşından küçüksen hesabına bağlanan velin ders, devam, ödev, ödeme, saz ilerlemesi ve rapor bilgilerini görür; ayrıca hocanla ve arkadaşlarınla yazışmalarını (fotoğraflar dahil) yalnız okuyabilir. Sohbet ekranında bu yazar.
• Mesajlarını yazıştığın kişi görür; 18 yaşından küçük bir öğrenciyle yazışıyorsan o öğrencinin velisi de bu sohbeti okuyabilir. Bir sohbet bildirilirse yalnız son 30 mesajı güvenlik incelemesi için Bağlamagram'ın kurucusu görür.
• Kabul ettiğin arkadaşların adını ve küçük profil fotoğrafını görür.
• Avatar oluşturduysan mesajlaşabildiğin kişiler, hocan ve Bağlamagram avatarınla hazırlanan çıkartma ve tepki resimlerini görür; bu resimler gerçek fotoğrafını içermez, hesabın silinince silinir.
• Oyun sıralamasında öteki kullanıcılar adının ve soyadının yalnız ilk harflerini ve oluşturduysan avatarını görür; profil fotoğrafın ve e-postan sıralamada görünmez.
• Sertifika doğrulama sayfasında sertifika numarasını bilen kişi adının ve soyadının yalnız ilk iki harfini, programı ve tarihi görür.

Platformu çalıştırmak için şu hizmet sağlayıcıları kullanıyoruz:
• Google: Firebase (hesap, veritabanı, dosyalar, sunucu işlevleri, bildirimler), Google Cloud, Google Drive (ders kayıtları), Gmail (doğrulama kodu e-postaları), Gemini API (BurakAI), Google Play (abonelik, Play Integrity), reCAPTCHA. ABD.
• Vercel (BurakAI sunucusu) ve Upstash (BurakAI kullanım sınırı). ABD.
• Expo / 650 Industries (uygulama bildirimleri). ABD.
• Formspree (deneme dersi başvuru formunun e-postayla iletilmesi). ABD.
• Whereby (canlı ders görüşmesi). Norveç.
• GitHub (internet sitesi, web portalı ve oyun sesleri). ABD.
• YouTube (videolar, yalnız oynatınca). ABD.
• Shopier (yalnız 14 Aralık 2026 öncesi kartlı ödeme kayıtları). Türkiye.
Bu sağlayıcılar bilgilerini yalnız bizim adımıza ve ilgili hizmeti sunmak için işler. Yurt dışındaki sağlayıcılara aktarım KVKK'nın 9. maddesinde öngörülen yollarla (uygun güvenceler, standart sözleşmeler ya da kanundaki istisnai hâller) yapılır; ayrıntılar KVKK Aydınlatma Metni'ndedir. Bilgilerin bunların dışında yalnız kanunen zorunlu olduğunda ve usulüne uygun talep üzerine yetkili kamu kurumlarıyla paylaşılır.

5. Güvenlik
Platformla cihazın arasındaki bütün bağlantılar şifrelidir (HTTPS/TLS). Veritabanına erişim kurallarla sınırlıdır: her kullanıcı yalnız kendi bilgilerini, hoca yalnız kendi öğrencilerinin, veli yalnız bağlı olduğu öğrencinin bilgilerini görebilir. Hoca hesaplarında iki adımlı doğrulama varsayılan olarak açıktır; öğrenciler ve veliler dilerse Profil → İki adımlı doğrulama'dan açabilir; Play Integrity ve reCAPTCHA sahte istekleri ayırmaya yardım eder. Hiçbir sistem kusursuz değildir; bir güvenlik sorunu ya da hesabında şüpheli bir durum fark edersen hemen ${SATICI.eposta} adresine yaz.

6. Saklama süreleri
• Ödev ses ve video kayıtları: yüklendikten 7 gün sonra kendiliğinden silinir (puan ve yazılı geri bildirim kalır).
• Mesajlar 3 ay, mesajlardaki fotoğraflar 1 gün, kabul edilmeyen arkadaşlık istekleri 30 gün, bildirilen sohbet kayıtları 3 ay sonra silinir. Hoca ve arkadaş sohbetlerinde geri alınan ya da silinen mesajların yazıları, yalnız bir bildirim ya da şikâyette incelenmek üzere 30 gün gizli saklanır.
• E-postayla gelen doğrulama kodu 10 dakika geçerlidir.
• BurakAI soruları ve görselleri Bağlamagram tarafından saklanmaz.
• Canlı ders kayıtları: hoca ya da Bağlamagram kaldırana kadar uygulamada izlenebilir. Hesabın silinince uygulamadaki ders kaydı bağlantıları hemen, Google Drive'daki dosyalar en geç 30 gün içinde silinir.
• Otomatik hata kayıtları ve kullanıcıların gönderdiği hata bildirimleri 1 yıl sonra silinir.
• Deneme dersi başvuruları en geç 1 yıl saklanır.
• Onaylanmayan blog yorumları 30 gün içinde silinir; onaylanan yorumlar yazı yayında kaldıkça ya da silinmesi istenene kadar durur.
• Hesap ve eğitim bilgileri: hesabın açık kaldığı sürece saklanır; uzun süre girmesen de üyelik almış bir hesap kendiliğinden silinmez, dilediğin zaman sen silebilirsin. Kayıt olup hiç üyelik başlatmayan (ödeme yapmayan) hesaplar kayıttan 30 gün sonra kendiliğinden silinir; silinmeden 3 gün önce e-posta ve bildirimle haber verilir. Misafir biletiyle giriş yapıp süresi bittikten sonra üyelik başlatmayan hesaplar, haber verildikten sonra, bitişten en erken 3 gün sonra bütün verileriyle silinir (ödemesi onay bekleyenler hariç).
• Ödeme kayıtları: vergi ve ticaret mevzuatının öngördüğü süre boyunca saklanır.
• Sertifikalar: sertifikanın sahte olmadığı sonradan da doğrulanabilsin diye sertifika numarası, adının ve soyadının ilk iki harfi, program ve tarih hesabın silinse de saklanır. Bunların da silinmesini istersen ${SATICI.eposta} adresine yaz; o zaman sertifika artık doğrulanamaz.

7. Hesabını ve bilgilerini silmek
Hesabını uygulamadan istediğin zaman silebilirsin: Profil → Hesabımı sil. Silme anında yapılır. Uygulamaya giremiyorsan kayıtlı e-posta adresinden ${SATICI.eposta} adresine "hesabımı silin" diye yazman yeterli; hesabın en geç 30 gün içinde silinir ve sana haber verilir. Ayrıntılar: ${SATICI.web}/hesap-silme.html
Hesap silinince giriş hesabın, profilin, eğitim kayıtların, mesajların, profil fotoğrafın, oyun sıralaman ve ödeme bildirimlerin silinir; yalnız mevzuat gereği saklanması gereken kayıtlar ve 6. maddedeki sertifika doğrulama bilgileri saklanır. Google Play aboneliğin hesabını silince kendiliğinden bitmez; yeniden ücret alınmaması için Google Play'den iptal etmelisin.

8. Çocukların gizliliği
Bağlamagram'da 6 yaşından itibaren çocuklara yönelik müzik içerikleri vardır. 18 yaşından küçük öğrencinin hesabı velisinin bilgisi ve onayıyla açılmalıdır; 13 yaşından küçük çocuklar Platformu yalnız velisinin ya da hocasının gözetiminde kullanır ve kendi başına hesap açmamalıdır. KVKK'ya göre 18 yaşından küçük herkes çocuktur; Google Play'in kuralları ise 13 yaşından küçükler için ek koruma ister, bu metin ikisine de uyacak biçimde yazılmıştır. Velisinin bilgisi olmadan bir çocuğa ait bilgi topladığımızı fark edersen ${SATICI.eposta} adresine yaz; bu bilgileri gecikmeden sileriz.

9. Hakların ve başvuru
KVKK'nın 11. maddesine göre bilgilerinin işlenip işlenmediğini öğrenme, işlenmişse bilgi isteme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde ya da yurt dışında aktarıldığı kişileri bilme, eksik ya da yanlışsa düzeltilmesini, şartları varsa silinmesini ya da yok edilmesini isteme, bu işlemlerin aktarıldığı kişilere bildirilmesini isteme, yalnız otomatik sistemlerle analiz edilmesi sonucu aleyhine bir sonuca itiraz etme ve kanuna aykırı işleme yüzünden zarara uğrarsan zararının giderilmesini isteme hakların vardır.
Başvurunu Platformda kayıtlı e-posta adresinden ${SATICI.eposta} adresine ya da yukarıdaki adrese yazılı olarak yapabilirsin; kimliğini doğrulayabilmemiz için kayıtlı e-postandan yazman yeterlidir. Başvurun en geç 30 gün içinde ücretsiz sonuçlandırılır; işlem ayrıca bir maliyet gerektirirse Kişisel Verileri Koruma Kurulu'nun belirlediği tarifedeki ücret alınabilir. Cevabımızdan memnun kalmazsan Kişisel Verileri Koruma Kurulu'na şikâyette bulunabilirsin.

10. Değişiklikler
Hizmetlerimiz ya da mevzuat değiştikçe bu politikayı güncelleyebiliriz. Önemli bir değişikliği uygulama içinden duyururuz. Güncel sürüm her zaman uygulamada (Profil → Gizlilik Politikası) ve ${SATICI.web}/gizlilik-politikasi.html adresindedir; üstteki sürüm tarihi son güncellemenin tarihidir.`;

export const BELGELER = {
  kullanim: { baslik: 'Kullanım Şartları', metin: () => KULLANIM_SARTLARI },
  onbilgi: { baslik: 'Ön Bilgilendirme Formu', metin: (s?: Siparis) => onBilgilendirme(s) },
  mesafeli: { baslik: 'Mesafeli Satış Sözleşmesi', metin: (s?: Siparis) => mesafeliSatis(s) },
  kvkk: { baslik: 'KVKK Aydınlatma Metni', metin: () => KVKK_AYDINLATMA },
  gizlilik: { baslik: 'Gizlilik Politikası', metin: () => GIZLILIK },
  silme: { baslik: 'Hesap silme', metin: () => HESAP_SILME },
};
