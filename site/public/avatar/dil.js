// Türkçe → [İngilizce, Almanca, Rusça]. Japonca ve Farsça arayüzde İngilizce görünür. Elle düzenlenebilir.
const S={
// Saz evi: sofra, oyunlar, televizyon, yeni düzen (2 Ocak 2027)
"Ardıç": ["Juniper", "Wacholder", "Можжевельник"],
"Beyaz": ["White", "Weiß", "Белый"],
"Ceviz": ["Walnut", "Nussbaum", "Орех"],
"Dut": ["Mulberry", "Maulbeere", "Шелковица"],
"Gri": ["Grey", "Grau", "Серый"],
"Kırmızı": ["Red", "Rot", "Красный"],
"Maun": ["Mahogany", "Mahagoni", "Красное дерево"],
"Mavi": ["Blue", "Blau", "Синий"],
"Normal": ["Normal", "Normal", "Обычный"],
"Pembe": ["Pink", "Rosa", "Розовый"],
"Oturup çal": ["Sit and play", "Hinsetzen und spielen", "Сесть и играть"],
"Etkinlik": ["Activities", "Aktivitäten", "Занятия"],
"Yazı yaz": ["Write", "Schreiben", "Написать"],
"Koltuk": ["Sofa", "Sofa", "Диван"],
"Minder": ["Floor cushion", "Sitzkissen", "Подушка"],
"Çiğköfte sofrası": ["Çiğköfte table", "Çiğköfte-Tafel", "Стол с чикёфте"],
"Çiğköfte yoğur": ["Knead çiğköfte", "Çiğköfte kneten", "Месить чикёфте"],
"Yoğurmayı bırak": ["Stop kneading", "Kneten beenden", "Хватит месить"],
"Çiğköfte tam kıvamında!": ["The çiğköfte is just right!", "Die Çiğköfte ist perfekt!", "Чикёфте готово!"],
"Sofraya al": ["Serve it", "Servieren", "Подать на стол"],
"Çiğköfte ye": ["Eat çiğköfte", "Çiğköfte essen", "Съесть чикёфте"],
"Ayran iç": ["Drink ayran", "Ayran trinken", "Выпить айран"],
"Tavla": ["Backgammon", "Backgammon", "Нарды"],
"Dama": ["Draughts", "Dame", "Шашки"],
"Televizyon": ["Television", "Fernseher", "Телевизор"],
"Sıra: {ad}": ["{ad}'s turn", "{ad} ist dran", "Ходит {ad}"],
"{ad} ile oyun bitti": ["The game with {ad} ended", "Das Spiel mit {ad} ist beendet", "Игра с {ad} окончена"],
"{ad} karşına oturdu": ["{ad} sat down opposite you", "{ad} hat sich dir gegenüber gesetzt", "{ad} напротив вас"],
"{ad} yeni oyun açtı": ["{ad} started a new game", "{ad} hat ein neues Spiel gestartet", "{ad} начинает новую игру"],
"Tavla masası": ["Backgammon table", "Backgammontisch", "Стол для нард"],
"Dama masası": ["Draughts table", "Dametisch", "Стол для шашек"],
"Kuşbakışı": ["Bird's-eye view", "Von oben", "Вид сверху"],
"Önüme bak": ["My own eyes", "Eigene Sicht", "Своими глазами"],
"Oyuna dön": ["Back to the game", "Zurück zum Spiel", "Вернуться к игре"],
"Oda müziği": ["Room music", "Musik im Zimmer", "Музыка в комнате"],
"Kapalı": ["Off", "Aus", "Выключена"],
"Açık": ["On", "An", "Включена"],
"Kapalı·tv": ["Off", "Aus", "Выключен"],
"Orkestrayı dinle": ["Listen to the orchestra", "Orchester anhören", "Слушать оркестр"],
"Bağlamagram": ["Bağlamagram", "Bağlamagram", "Bağlamagram"],
"Saz Orkestrası": ["Saz Orchestra", "Saz-Orchester", "Оркестр сазов"],
"Hayvanlar Âlemi": ["Animal World", "Tierwelt", "Мир животных"],
"Zar at": ["Roll the dice", "Würfeln", "Бросить кости"],
"Çırakla oyna": ["Play the apprentice", "Gegen den Lehrling", "Играть с учеником"],
"İki kişi oyna": ["Two players", "Zu zweit", "Вдвоём"],
"Yeni oyun": ["New game", "Neues Spiel", "Новая игра"],
"Koyu taşlar": ["Dark pieces", "Dunkle Steine", "Тёмные"],
"Açık taşlar": ["Light pieces", "Helle Steine", "Светлые"],
"Çırak": ["Apprentice", "Lehrling", "Ученик"],
"Sıra sende": ["Your turn", "Du bist dran", "Твой ход"],
"Çırak düşünüyor…": ["The apprentice is thinking…", "Der Lehrling denkt nach…", "Ученик думает…"],
"Oynayacak yer yok": ["No move available", "Kein Zug möglich", "Нет ходов"],
"Berabere!": ["A draw!", "Unentschieden!", "Ничья!"],
"{ad} kazandı!": ["{ad} won!", "{ad} gewinnt!", "Победа: {ad}!"],
"Çırak kazandı. Bir daha?": ["The apprentice won. Again?", "Der Lehrling gewinnt. Noch einmal?", "Ученик выиграл. Ещё раз?"],
"Kazandın! Eline sağlık.": ["You won! Well played.", "Gewonnen! Gut gespielt.", "Победа! Отличная игра."],
"Mars!": ["Gammon!", "Gammon!", "Марс!"],
"Işık rengi": ["Light colour", "Lichtfarbe", "Цвет света"],
"Işık gücü": ["Brightness", "Helligkeit", "Яркость"],
"Perde·kumaş": ["Curtains", "Vorhänge", "Шторы"],
"Döşeme": ["Floor", "Boden", "Пол"],
"Sazının ağacı": ["Your saz wood", "Holz deines Saz", "Дерево саза"],
"Tablolar": ["Pictures", "Bilder", "Картины"],
"Sessiz çal": ["Play silently", "Lautlos spielen", "Играть без звука"],
"Gözümden bak": ["My view", "Aus meinen Augen", "От первого лица"],
"Dışarıdan bak": ["Outside view", "Von außen", "Вид со стороны"],
"Hibrit": ["Mixed", "Gemischt", "Разные"],
"Çiçekler": ["Flowers", "Blumen", "Цветы"],
"Kehribar": ["Amber", "Bernstein", "Янтарный"],
"Loş": ["Dim", "Gedämpft", "Приглушённый"],
"Meşe": ["Oak", "Eiche", "Дуб"],
"Kilimle aynı": ["Same as the rug", "Wie der Teppich", "Как ковёр"],
"Bordo": ["Burgundy", "Bordeaux", "Бордовый"],
"Krem": ["Cream", "Creme", "Кремовый"],
"Manzara": ["Landscape", "Landschaft", "Пейзаж"],
"Sardunya": ["Geranium", "Geranie", "Герань"],
"Lale": ["Tulip", "Tulpe", "Тюльпан"],
"Sazını al. Sahne senin!": ["Grab your saz. The stage is yours!", "Nimm dein Saz. Die Bühne gehört dir!", "Бери саз. Сцена твоя!"],
"Akort mu? Teli çal, gerisini o söylesin.": ["Tuning? Pluck the string, it tells you the rest.", "Stimmen? Zupf die Saite, den Rest sagt sie dir.", "Настройка? Тронь струну, дальше подскажет."],
"Metronom hazır. Aksak ritimler bile!": ["Metronome ready. Even odd metres!", "Metronom bereit. Auch ungerade Takte!", "Метроном готов. Даже аксак!"],
"Temanı seç, uygulama sana benzesin.": ["Pick a theme, make the app yours.", "Wähle dein Thema, mach die App zu deiner.", "Выбери тему под себя."],
"Nota Yağmuru! Düşen notayı yakala.": ["Note Rain! Catch the falling note.", "Notenregen! Fang die Note.", "Дождь нот! Лови ноту."],
"Sapta Perde Bul! Bu nota nerede?": ["Find the Fret! Where is this note?", "Finde den Bund! Wo ist diese Note?", "Найди лад! Где эта нота?"],
"Çal, oyna, kendin ol.": ["Play, have fun, be yourself.", "Spiele, hab Spaß, sei du selbst.", "Играй и будь собой."],
"Koyunlar çitten atlıyor": ["Sheep jumping the fence", "Schafe springen über den Zaun", "Овцы прыгают через забор"],
"Kedi yumağın peşinde": ["The cat chases the yarn", "Die Katze jagt das Wollknäuel", "Кошка гонит клубок"],
"Kaplumbağa denizde": ["A turtle in the sea", "Schildkröte im Meer", "Черепаха в море"],
// Kendi saz evin (ev.js)
"Çık": ["Leave", "Verlassen", "Выйти"],
"Evden çık": ["Leave the house", "Haus verlassen", "Выйти из дома"],
"Sen": ["You", "Du", "Ты"],
"Misafir": ["Guest", "Gast", "Гость"],
"Saz evin": ["Your saz house", "Dein Saz-Haus", "Твой дом саза"],
"Evin": ["Your house", "Dein Haus", "Твой дом"],
"{ad} evi": ["{ad}'s house", "Haus von {ad}", "Дом: {ad}"],
"İnternet bağlantını kontrol edip tekrar dene.": ["Check your internet connection and try again.", "Prüfe deine Internetverbindung und versuche es erneut.", "Проверь интернет и попробуй ещё раз."],
"Burası dolu.": ["This seat is taken.", "Dieser Platz ist besetzt.", "Здесь занято."],
"Afiyet olsun!": ["Enjoy your tea!", "Lass ihn dir schmecken!", "Приятного чаепития!"],
"Ses açılamadı.": ["The sound could not be opened.", "Der Ton ließ sich nicht öffnen.", "Не удалось включить звук."],
"Evin kapandı.": ["Your house is closed.", "Dein Haus ist geschlossen.", "Твой дом закрыт."],
"Ev sahibi evi kapattı ya da evden çıktın.": ["The host closed the house or you left it.", "Das Haus wurde geschlossen oder du hast es verlassen.", "Хозяин закрыл дом или ты вышел из него."],
"{ad} eve geldi": ["{ad} came in", "{ad} ist da", "{ad} в доме"],
"{ad} evden ayrıldı": ["{ad} left", "{ad} ist gegangen", "{ad} уже не в доме"],
"Kapat": ["Close", "Schließen", "Закрыть"],
"Seni çağıranlar": ["Invitations", "Einladungen", "Приглашения"],
"{ad} evinde seni bekliyor": ["{ad} is waiting for you", "{ad} erwartet dich", "{ad} ждёт тебя в гости"],
"Şu an evde": ["At home now", "Gerade zu Hause", "Сейчас дома"],
"Şu an evde değil": ["Not at home now", "Gerade nicht zu Hause", "Сейчас не дома"],
"Gir": ["Go in", "Eintreten", "Войти"],
"Diğer": ["More", "Mehr", "Ещё"],
"Evime gir": ["Go into my house", "In mein Haus", "Войти в свой дом"],
"Yürümek için yere, oturmak için koltuğa ya da mindere dokun. Bakmak için sürükle.": ["Tap the floor to walk, tap a sofa or cushion to sit. Drag to look around.", "Tippe auf den Boden zum Gehen, auf Sofa oder Kissen zum Sitzen. Ziehe zum Umsehen.", "Коснись пола, чтобы идти, дивана или подушки, чтобы сесть. Веди пальцем, чтобы осмотреться."],
"Otur": ["Sit down", "Hinsetzen", "Сесть"],
"Odanda gez, sazını çal, çayını iç. Arkadaşlarını da çağırabilirsin.": ["Walk around, play your saz, drink your tea. You can invite your friends too.", "Geh umher, spiel deine Saz, trink deinen Tee. Du kannst auch Freunde einladen.", "Гуляй по комнате, играй на сазе, пей чай. Можно позвать и друзей."],
"Odanda gez, sazını çal, çayını iç. Arkadaşlarını çağırmak Gold ve Premium üyelerde.": ["Walk around, play your saz, drink your tea. Inviting friends is for Gold and Premium members.", "Geh umher, spiel deine Saz, trink deinen Tee. Freunde einladen können Gold- und Premium-Mitglieder.", "Гуляй по комнате, играй на сазе, пей чай. Звать друзей могут участники Gold и Premium."],
"Listeyi yenile": ["Refresh the list", "Liste aktualisieren", "Обновить список"],
"Uygulamaya dön": ["Back to the app", "Zurück zur App", "Назад в приложение"],
"Daveti geri çevir": ["Decline the invitation", "Einladung ablehnen", "Отклонить приглашение"],
"Engelle": ["Block", "Blockieren", "Заблокировать"],
"Geri": ["Back", "Zurück", "Назад"],
"Evden çıkar": ["Remove from the house", "Aus dem Haus entfernen", "Удалить из дома"],
"{ad} engellensin mi?": ["Block {ad}?", "{ad} blockieren?", "Заблокировать: {ad}?"],
"Evinden çıkar, bir daha çağrılamaz ve seni çağıramaz.": ["They leave your house, cannot be invited again and cannot invite you.", "Die Person verlässt dein Haus, kann nicht mehr eingeladen werden und dich nicht einladen.", "Этот человек покинет дом; больше вы не сможете приглашать друг друга."],
"Sen bu evden çıkarsın. Bu kişi seni bir daha çağıramaz.": ["You leave this house. This person can no longer invite you.", "Du verlässt dieses Haus. Diese Person kann dich nicht mehr einladen.", "Ты выйдешь из этого дома. Этот человек больше не сможет тебя позвать."],
"Bildir": ["Report", "Melden", "Пожаловаться"],
"Ne oldu? (isteğe bağlı)": ["What happened? (optional)", "Was ist passiert? (freiwillig)", "Что случилось? (необязательно)"],
"{ad} bildirilsin mi?": ["Report {ad}?", "{ad} melden?", "Пожаловаться: {ad}?"],
"Burak Hoca inceler. Evdeki son yazılar da gider. Bu kişiye haber verilmez.": ["Burak Hoca will review it. The latest messages in the house are sent too. This person is not told.", "Burak Hoca prüft das. Die letzten Nachrichten im Haus werden mitgeschickt. Die Person erfährt nichts davon.", "Бурак Ходжа всё проверит. Последние сообщения из дома тоже отправятся. Этому человеку не сообщат."],
"Bildirimin ulaştı. Teşekkürler.": ["Your report was received. Thank you.", "Deine Meldung ist angekommen. Danke.", "Жалоба получена. Спасибо."],
"Arkadaşının e-postası": ["Your friend's email", "E-Mail deines Freundes", "Почта друга"],
"Çağır": ["Invite", "Einladen", "Позвать"],
"Davet gönderildi.": ["Invitation sent.", "Einladung gesendet.", "Приглашение отправлено."],
"Arkadaşını çağır": ["Invite a friend", "Freund einladen", "Позвать друга"],
"Davet 24 saat geçerli. Evde sen dahil en çok beş kişi olur; sen çıkınca ev kapanır.": ["The invitation lasts 24 hours. Up to five people fit, you included; the house closes when you leave.", "Die Einladung gilt 24 Stunden. Mit dir passen höchstens vier Personen hinein; gehst du, schließt das Haus.", "Приглашение действует 24 часа. В доме помещаются до четырёх человек вместе с тобой; когда ты уходишь, дом закрывается."],
"Çağırdıkların": ["People you invited", "Eingeladene", "Кого ты звал"],
"Yeniden çağır": ["Invite again", "Erneut einladen", "Позвать снова"],
"Kaldır": ["Remove", "Entfernen", "Убрать"],
"Davetli": ["Invited", "Eingeladen", "Приглашение отправлено"],
"Mesajlaştıkların": ["Your chats", "Deine Chats", "Твои чаты"],
"Engellediklerin": ["Blocked people", "Blockierte", "Заблокированные"],
"Engeli kaldır": ["Unblock", "Freigeben", "Разблокировать"],
"Evini düzenle": ["Arrange your house", "Haus einrichten", "Обустрой дом"],
"Evi düzenle": ["Arrange the house", "Einrichten", "Обустроить"],
"Duvar": ["Wall", "Wand", "Стены"],
"Pencereden": ["From the window", "Vor dem Fenster", "За окном"],
"Gece": ["Night", "Nacht", "Ночь"],
"Gündüz": ["Day", "Tag", "День"],
"Duvardaki saz": ["Sazes on the wall", "Sazen an der Wand", "Сазы на стене"],
"Ocak": ["Fireplace", "Kamin", "Очаг"],
"Sönük": ["Out", "Aus", "Погашен"],
"Yanıyor": ["Burning", "Brennt", "Горит"],
"Kireç": ["Lime", "Kalk", "Извёстка"],
"Toprak": ["Earth", "Erde", "Глина"],
"Çini mavisi": ["Tile blue", "Fliesenblau", "Изразцовый синий"],
"Zeytin": ["Olive", "Olive", "Оливковый"],
"Gül kurusu": ["Dusty rose", "Altrosa", "Пыльная роза"],
"Lacivert": ["Navy", "Dunkelblau", "Тёмно-синий"],
"Al": ["Red", "Rot", "Красный"],
"Yeşil": ["Green", "Grün", "Зелёный"],
"Kahve": ["Brown", "Braun", "Коричневый"],
"Mor": ["Purple", "Violett", "Фиолетовый"],
"Siyah": ["Black", "Schwarz", "Чёрный"],
"Düzenin kalıcı olması Gold ve Premium üyelerde.": ["Keeping your arrangement is for Gold and Premium members.", "Dauerhaft speichern können Gold- und Premium-Mitglieder.", "Сохранять обстановку могут участники Gold и Premium."],
"Bir şey yaz": ["Write something", "Schreib etwas", "Напиши что-нибудь"],
"Gönder": ["Send", "Senden", "Отправить"],
"Kalk": ["Stand up", "Aufstehen", "Встать"],
"Söz": ["Phrases", "Sprüche", "Фразы"],
"Emoji": ["Emoji", "Emoji", "Эмодзи"],
"Hareket": ["Moves", "Gesten", "Жесты"],
"Saz al": ["Take a saz", "Saz nehmen", "Взять саз"],
"Sazı bırak": ["Put the saz back", "Saz weglegen", "Убрать саз"],
"Çay al": ["Get tea", "Tee holen", "Взять чай"],
"Bardağı bırak": ["Put the glass down", "Glas abstellen", "Поставить стакан"],
"Hoş geldin!": ["Welcome!", "Willkommen!", "Добро пожаловать!"],
"Hoş bulduk!": ["Glad to be here!", "Schön, hier zu sein!", "Рад гостить!"],
"Selam!": ["Hi!", "Hallo!", "Привет!"],
"Çay içer misin?": ["Would you like some tea?", "Möchtest du Tee?", "Хочешь чаю?"],
"Eline sağlık!": ["Well done!", "Gut gemacht!", "Молодец!"],
"Bir türkü çalar mısın?": ["Will you play a türkü?", "Spielst du ein Türkü?", "Сыграешь тюркю?"],
"Hadi birlikte çalalım": ["Let's play together", "Lass uns zusammen spielen", "Давай сыграем вместе"],
"Çok güzel çaldın!": ["You played beautifully!", "Das war wunderschön gespielt!", "Очень красиво сыграно!"],
"Bugün ne çalıştın?": ["What did you practise today?", "Was hast du heute geübt?", "Что ты сегодня разучивал?"],
"Evin çok güzel olmuş": ["Your house looks lovely", "Dein Haus ist sehr schön", "Твой дом очень красивый"],
"Otursana": ["Have a seat", "Setz dich doch", "Присаживайся"],
"Teşekkür ederim": ["Thank you", "Danke schön", "Спасибо"],
"Rica ederim": ["You're welcome", "Gern geschehen", "Пожалуйста"],
"Evet": ["Yes", "Ja", "Да"],
"Hayır": ["No", "Nein", "Нет"],
"Biraz bekle": ["Wait a moment", "Warte kurz", "Подожди немного"],
"Haklısın": ["You're right", "Du hast recht", "Ты прав"],
"Çok komik": ["So funny", "Sehr lustig", "Очень смешно"],
"Kolay gelsin": ["May it go well", "Viel Erfolg", "Удачи в делах"],
"Görüşürüz!": ["See you!", "Bis bald!", "До встречи!"],
"El salla": ["Wave", "Winken", "Помахать"],
"Alkışla": ["Clap", "Klatschen", "Похлопать"],
"Eyvallah": ["Thanks, bowing", "Dankend verbeugen", "Поклониться"],
"Oyna": ["Dance", "Tanzen", "Танцевать"],
"Kahkaha at": ["Laugh", "Lachen", "Смеяться"],
"Düşün": ["Think", "Nachdenken", "Задуматься"],
"Yüz": [
"Face",
"Gesicht",
"Лицо"
],
"Göz": [
"Eyes",
"Augen",
"Глаза"
],
"Burun ve ağız": [
"Nose and mouth",
"Nase und Mund",
"Нос и рот"
],
"Makyaj": [
"Makeup",
"Make-up",
"Макияж"
],
"Saç": [
"Hair",
"Haare",
"Волосы"
],
"Bıyık ve sakal": [
"Facial hair",
"Bart",
"Усы и борода"
],
"Başlık": [
"Headwear",
"Kopfbedeckung",
"Головной убор"
],
"Üst": [
"Top",
"Oberteil",
"Верх"
],
"Forma": [
"Jersey",
"Trikot",
"Форма"
],
"Marka": [
"Brand",
"Marke",
"Бренд"
],
"Alt": [
"Bottoms",
"Unterteil",
"Низ"
],
"Ayakkabı": [
"Shoes",
"Schuhe",
"Обувь"
],
"Gözlük": [
"Glasses",
"Brille",
"Очки"
],
"Kol saati": [
"Watch",
"Armbanduhr",
"Часы"
],
"Takı": [
"Jewellery",
"Schmuck",
"Украшения"
],
"Aksesuar": [
"Accessories",
"Accessoires",
"Аксессуары"
],
"Duruş": [
"Pose",
"Pose",
"Поза"
],
"Arka plan": [
"Background",
"Hintergrund",
"Фон"
],
"Yüz tipi": [
"Face shape",
"Gesichtsform",
"Форма лица"
],
"Ten rengi": [
"Skin tone",
"Hautton",
"Тон кожи"
],
"Yüz genişliği": [
"Face width",
"Gesichtsbreite",
"Ширина лица"
],
"Cilt": [
"Skin",
"Haut",
"Кожа"
],
"Göz boyu": [
"Eye size",
"Augengröße",
"Размер глаз"
],
"Göz şekli": [
"Eye shape",
"Augenform",
"Форма глаз"
],
"Göz rengi": [
"Eye colour",
"Augenfarbe",
"Цвет глаз"
],
"Kaş": [
"Eyebrows",
"Augenbrauen",
"Брови"
],
"Kirpik": [
"Lashes",
"Wimpern",
"Ресницы"
],
"Burun": [
"Nose",
"Nase",
"Нос"
],
"Burun boyu": [
"Nose size",
"Nasengröße",
"Размер носа"
],
"İfade": [
"Expression",
"Ausdruck",
"Выражение"
],
"Dudak": [
"Lips",
"Lippen",
"Губы"
],
"Ruj": [
"Lipstick",
"Lippenstift",
"Помада"
],
"Ruj bitişi": [
"Lipstick finish",
"Lippenstift-Finish",
"Вид помады"
],
"Göz farı": [
"Eyeshadow",
"Lidschatten",
"Тени"
],
"Göz kalemi": [
"Eyeliner",
"Eyeliner",
"Подводка"
],
"Allık": [
"Blush",
"Rouge",
"Румяна"
],
"Saç modeli": [
"Hairstyle",
"Frisur",
"Причёска"
],
"Saç rengi": [
"Hair colour",
"Haarfarbe",
"Цвет волос"
],
"Röfle": [
"Highlights",
"Strähnchen",
"Мелирование"
],
"Bıyık": [
"Moustache",
"Schnurrbart",
"Усы"
],
"Sakal": [
"Beard",
"Bart",
"Борода"
],
"Rengi": [
"Colour",
"Farbe",
"Цвет"
],
"Örtü deseni": [
"Scarf pattern",
"Tuchmuster",
"Узор платка"
],
"Günlük": [
"Casual",
"Freizeit",
"Повседневное"
],
"Klasik giyim": [
"Formal wear",
"Elegante Kleidung",
"Классика"
],
"Elbise": [
"Dress",
"Kleid",
"Платье"
],
"Ana renk": [
"Main colour",
"Hauptfarbe",
"Основной цвет"
],
"İkinci renk": [
"Second colour",
"Zweitfarbe",
"Второй цвет"
],
"Desen": [
"Pattern",
"Muster",
"Узор"
],
"Göğüs baskısı": [
"Chest print",
"Brustdruck",
"Принт на груди"
],
"Renkler": [
"Colours",
"Farben",
"Цвета"
],
"Arma": [
"Crest",
"Wappen",
"Эмблема"
],
"Numara": [
"Number",
"Nummer",
"Номер"
],
"Sırtta yazan ad": [
"Name on the back",
"Name auf dem Rücken",
"Имя на спине"
],
"Logo": [
"Logo",
"Logo",
"Логотип"
],
"Kıyafet": [
"Clothing",
"Kleidung",
"Одежда"
],
"Çorap": [
"Socks",
"Socken",
"Носки"
],
"Çorap rengi": [
"Sock colour",
"Sockenfarbe",
"Цвет носков"
],
"Çerçeve rengi": [
"Frame colour",
"Rahmenfarbe",
"Цвет оправы"
],
"Güneş camı": [
"Tinted lenses",
"Getönte Gläser",
"Тёмные линзы"
],
"Küpe": [
"Earrings",
"Ohrringe",
"Серьги"
],
"Kolye": [
"Necklace",
"Halskette",
"Колье"
],
"Bileklik": [
"Bracelet",
"Armband",
"Браслет"
],
"Hızma": [
"Nose stud",
"Nasenstecker",
"Пирсинг носа"
],
"Takı rengi": [
"Jewellery colour",
"Schmuckfarbe",
"Цвет украшений"
],
"Kulaklık": [
"Headphones",
"Kopfhörer",
"Наушники"
],
"Boyun": [
"Neckwear",
"Halsschmuck",
"На шею"
],
"Çanta": [
"Bag",
"Tasche",
"Сумка"
],
"Kulaklık rengi": [
"Headphone colour",
"Kopfhörerfarbe",
"Цвет наушников"
],
"Boyun rengi": [
"Neckwear colour",
"Farbe am Hals",
"Цвет аксессуара на шее"
],
"Çanta rengi": [
"Bag colour",
"Taschenfarbe",
"Цвет сумки"
],
"Bağlamanın rengi": [
"Bağlama colour",
"Farbe der Bağlama",
"Цвет баглама"
],
"Beden": [
"Build",
"Statur",
"Телосложение"
],
"Kilo": [
"Weight",
"Gewicht",
"Вес"
],
"Benim avatarım": [
"My avatar",
"Mein Avatar",
"Мой аватар"
],
"Boy": [
"Height",
"Größe",
"Рост"
],
"Sahne": [
"Scene",
"Szene",
"Сцена"
],
"Renk": [
"Colour",
"Farbe",
"Цвет"
],
"Notalar": [
"Notes",
"Noten",
"Ноты"
],
"Oval": [
"Oval",
"Oval",
"Овал"
],
"Yuvarlak": [
"Round",
"Rund",
"Круглые"
],
"Kare": [
"Square",
"Eckig",
"Квадрат"
],
"Elmas": [
"Diamond",
"Raute",
"Ромб"
],
"Kalp": [
"Heart",
"Herz",
"Сердце"
],
"Uzun": [
"Long",
"Lang",
"Длинные"
],
"Armut": [
"Pear",
"Birne",
"Груша"
],
"Düz": [
"Plain",
"Schlicht",
"Гладкий"
],
"Çilli": [
"Freckles",
"Sommersprossen",
"Веснушки"
],
"Benli": [
"Beauty spot",
"Leberfleck",
"Родинка"
],
"Gerçekçi": [
"Realistic",
"Realistisch",
"Реалистичный"
],
"Büyük": [
"Large",
"Groß",
"Большой"
],
"Badem": [
"Almond",
"Mandelform",
"Миндаль"
],
"Çekik": [
"Upturned",
"Schräg",
"Раскосые"
],
"Düşük": [
"Downturned",
"Hängend",
"Опущенные"
],
"İnce": [
"Thin",
"Dünn",
"Тонкие"
],
"Doğal": [
"Natural",
"Natürlich",
"Естественный"
],
"Kalın": [
"Thick",
"Dick",
"Густые"
],
"Kavisli": [
"Arched",
"Geschwungen",
"Изогнутые"
],
"Çatık": [
"Frowning",
"Streng",
"Нахмуренные"
],
"Sade": [
"Simple",
"Schlicht",
"Простые"
],
"Gür": [
"Full",
"Voll",
"Густые"
],
"Kemerli": [
"Hooked",
"Gebogen",
"С горбинкой"
],
"Kalkık": [
"Upturned",
"Stupsnase",
"Вздёрнутый"
],
"Geniş": [
"Wide",
"Breit",
"Широкий"
],
"Gülen": [
"Smiling",
"Lächelnd",
"Улыбка"
],
"Kahkaha": [
"Laughing",
"Lachend",
"Смех"
],
"Tebessüm": [
"Slight smile",
"Sanftes Lächeln",
"Лёгкая улыбка"
],
"Sakin": [
"Calm",
"Ruhig",
"Спокойное"
],
"Şaşkın": [
"Surprised",
"Überrascht",
"Удивление"
],
"Orta": [
"Medium",
"Mittel",
"Средние"
],
"Dolgun": [
"Full",
"Voll",
"Пышные"
],
"Mat": [
"Matte",
"Matt",
"Матовая"
],
"Parlak": [
"Glossy",
"Glänzend",
"Глянцевая"
],
"Yok": [
"None",
"Keine",
"Нет"
],
"Kedi gözü": [
"Cat eye",
"Katzenauge",
"Кошачий глаз"
],
"Saçsız": [
"Bald",
"Glatze",
"Без волос"
],
"Üç numara": [
"Buzz cut",
"Buzz Cut",
"Под машинку"
],
"Kısa fade": [
"Short fade",
"Kurzer Fade",
"Короткий фейд"
],
"Yanlar kısa": [
"Undercut",
"Undercut",
"Андеркат"
],
"Kıvırcık fade": [
"Curly fade",
"Locken-Fade",
"Кудрявый фейд"
],
"Pompadur": [
"Pompadour",
"Pompadour",
"Помпадур"
],
"Dik": [
"Spiky",
"Stachelig",
"Ёжик"
],
"Ortadan ayrık": [
"Middle part",
"Mittelscheitel",
"Прямой пробор"
],
"Mohikan": [
"Mohawk",
"Irokese",
"Ирокез"
],
"Topuz": [
"Bun",
"Dutt",
"Пучок"
],
"Ense uzun": [
"Mullet",
"Vokuhila",
"Маллет"
],
"Alnı açık": [
"Receding",
"Hohe Stirn",
"Высокий лоб"
],
"Kısa": [
"Short",
"Kurz",
"Короткие"
],
"Öne taralı": [
"Crop",
"Crop",
"Чёлка вперёд"
],
"Dağınık": [
"Messy",
"Zerzaust",
"Растрёпанные"
],
"Yana taralı": [
"Side part",
"Seitenscheitel",
"Боковой пробор"
],
"Kabarık": [
"Quiff",
"Tolle",
"Объёмный верх"
],
"Geriye taralı": [
"Slicked back",
"Zurückgekämmt",
"Зачёс назад"
],
"Tepesi açık": [
"Balding",
"Halbglatze",
"Лысина"
],
"Kısa kıvırcık": [
"Short curls",
"Kurze Locken",
"Короткие кудри"
],
"Kıvırcık": [
"Curly",
"Lockig",
"Кудри"
],
"Afro": [
"Afro",
"Afro",
"Афро"
],
"Orta boy": [
"Medium length",
"Mittellang",
"Средней длины"
],
"Rasta": [
"Dreadlocks",
"Dreadlocks",
"Дреды"
],
"Yarım topuz": [
"Half bun",
"Halber Dutt",
"Полупучок"
],
"Küt": [
"Bob",
"Bob",
"Каре"
],
"Küt kâhküllü": [
"Bob with fringe",
"Bob mit Pony",
"Каре с чёлкой"
],
"Omuz boyu": [
"Shoulder length",
"Schulterlang",
"До плеч"
],
"Uzun düz": [
"Long straight",
"Lang und glatt",
"Длинные прямые"
],
"Dalgalı": [
"Wavy",
"Gewellt",
"Волнистые"
],
"Uzun kâhküllü": [
"Long with fringe",
"Lang mit Pony",
"Длинные с чёлкой"
],
"Uzun kıvırcık": [
"Long curls",
"Lange Locken",
"Длинные кудри"
],
"At kuyruğu": [
"Ponytail",
"Pferdeschwanz",
"Хвост"
],
"İki topuz": [
"Two buns",
"Zwei Dutts",
"Два пучка"
],
"İki örgü": [
"Two braids",
"Zwei Zöpfe",
"Две косы"
],
"Tek örgü": [
"One braid",
"Ein Zopf",
"Одна коса"
],
"Hilal": [
"Crescent",
"Halbmond",
"Полумесяц"
],
"At nalı": [
"Horseshoe",
"Hufeisen",
"Подкова"
],
"Pala": [
"Walrus",
"Walross",
"Моржовые"
],
"Burma": [
"Handlebar",
"Zwirbelbart",
"Закрученные"
],
"Kalem": [
"Pencil",
"Bleistift",
"Тонкая линия"
],
"Yeni çıkan": [
"Stubble",
"Stoppeln",
"Щетина"
],
"Kirli": [
"Scruffy",
"Dreitagebart",
"Лёгкая небритость"
],
"Keçi": [
"Goatee",
"Ziegenbart",
"Козлиная"
],
"Çene hattı": [
"Chin strap",
"Kinnriemen",
"По линии челюсти"
],
"Favori": [
"Sideburns",
"Koteletten",
"Бакенбарды"
],
"Başörtüsü": [
"Headscarf",
"Kopftuch",
"Платок"
],
"Şal": [
"Shawl",
"Schal",
"Шаль"
],
"Düz kasket": [
"Plain flat cap",
"Schiebermütze, einfarbig",
"Кепка однотонная"
],
"Top sakal": [
"Circle beard",
"Rundbart",
"Круглая борода"
],
"Kısa top sakal": [
"Short circle beard",
"Kurzer Rundbart",
"Короткая круглая борода"
],
"Kasket": [
"Flat cap",
"Schiebermütze",
"Кепка"
],
"Spor şapka": [
"Baseball cap",
"Basecap",
"Бейсболка"
],
"Bere": [
"Beanie",
"Mütze",
"Шапка"
],
"Fötr": [
"Fedora",
"Fedora",
"Фетровая шляпа"
],
"Bandana": [
"Bandana",
"Bandana",
"Бандана"
],
"Çiçek tacı": [
"Flower crown",
"Blumenkranz",
"Венок"
],
"Kurdele": [
"Bow",
"Schleife",
"Бант"
],
"Taç": [
"Crown",
"Krone",
"Корона"
],
"Çiçekli": [
"Floral",
"Geblümt",
"Цветочный"
],
"Puanlı": [
"Polka dots",
"Gepunktet",
"В горошек"
],
"Tişört": [
"T-shirt",
"T-Shirt",
"Футболка"
],
"V yaka": [
"V-neck",
"V-Ausschnitt",
"V-вырез"
],
"Polo": [
"Polo",
"Poloshirt",
"Поло"
],
"Atlet": [
"Tank top",
"Tanktop",
"Майка"
],
"Gömlek": [
"Shirt",
"Hemd",
"Рубашка"
],
"Kot gömlek": [
"Denim shirt",
"Jeanshemd",
"Джинсовая рубашка"
],
"Sweatshirt": [
"Sweatshirt",
"Sweatshirt",
"Свитшот"
],
"Kapşonlu": [
"Hoodie",
"Hoodie",
"Худи"
],
"Boğazlı kazak": [
"Turtleneck",
"Rollkragenpullover",
"Водолазка"
],
"Hırka": [
"Cardigan",
"Strickjacke",
"Кардиган"
],
"Eşofman üstü": [
"Track jacket",
"Trainingsjacke",
"Олимпийка"
],
"Kolej ceketi": [
"Varsity jacket",
"College-Jacke",
"Бомбер"
],
"Deri ceket": [
"Leather jacket",
"Lederjacke",
"Кожаная куртка"
],
"Kot ceket": [
"Denim jacket",
"Jeansjacke",
"Джинсовая куртка"
],
"Şişme mont": [
"Puffer jacket",
"Steppjacke",
"Пуховик"
],
"Yöresel yelek": [
"Folk waistcoat",
"Trachtenweste",
"Народный жилет"
],
"Takım elbise": [
"Suit",
"Anzug",
"Костюм"
],
"Smokin": [
"Tuxedo",
"Smoking",
"Смокинг"
],
"Yelek ve gömlek": [
"Waistcoat and shirt",
"Weste und Hemd",
"Жилет с рубашкой"
],
"Süveter": [
"Sweater vest",
"Pullunder",
"Вязаный жилет"
],
"Blazer": [
"Blazer",
"Blazer",
"Блейзер"
],
"Palto": [
"Coat",
"Mantel",
"Пальто"
],
"Kaftan": [
"Kaftan",
"Kaftan",
"Кафтан"
],
"Uzun elbise": [
"Long dress",
"Langes Kleid",
"Длинное платье"
],
"Abiye": [
"Evening gown",
"Abendkleid",
"Вечернее платье"
],
"Tunik": [
"Tunic",
"Tunika",
"Туника"
],
"Çizgili": [
"Striped",
"Gestreift",
"В полоску"
],
"Kareli": [
"Checked",
"Kariert",
"В клетку"
],
"Kilim": [
"Kilim",
"Kelim",
"Килим"
],
"Nota": [
"Note",
"Note",
"Нота"
],
"Sol anahtarı": [
"Treble clef",
"Violinschlüssel",
"Скрипичный ключ"
],
"Bağlama": [
"Bağlama",
"Bağlama",
"Баглама"
],
"Yıldız": [
"Star",
"Stern",
"Звезда"
],
"Futbol": [
"Football",
"Fußball",
"Футбол"
],
"Basketbol": [
"Basketball",
"Basketball",
"Баскетбол"
],
"Çubuklu": [
"Vertical stripes",
"Längsstreifen",
"Вертикальные полосы"
],
"Parçalı": [
"Halves",
"Zweigeteilt",
"Половинки"
],
"Yatay çizgili": [
"Hoops",
"Querstreifen",
"Поперечные полосы"
],
"Çapraz şerit": [
"Sash",
"Schärpe",
"Диагональ"
],
"Göğüs bandı": [
"Chest band",
"Brustring",
"Полоса на груди"
],
"Damalı": [
"Chequered",
"Schachbrett",
"Шахматная клетка"
],
"Kolları farklı": [
"Contrast sleeves",
"Andere Ärmel",
"Контрастные рукава"
],
"baglamagram": [
"baglamagram",
"baglamagram",
"baglamagram"
],
"Tezene": [
"Tezene",
"Tezene",
"Tezene"
],
"Koma 53": [
"Koma 53",
"Koma 53",
"Koma 53"
],
"Perde": [
"Perde",
"Perde",
"Perde"
],
"Düm Tek": [
"Düm Tek",
"Düm Tek",
"Düm Tek"
],
"Segâh": [
"Segâh",
"Segâh",
"Segâh"
],
"Göğüste küçük": [
"Small on chest",
"Klein auf der Brust",
"Маленький на груди"
],
"Kot": [
"Jeans",
"Jeans",
"Джинсы"
],
"Bol kot": [
"Baggy jeans",
"Weite Jeans",
"Широкие джинсы"
],
"Kumaş pantolon": [
"Trousers",
"Stoffhose",
"Брюки"
],
"Eşofman": [
"Joggers",
"Jogginghose",
"Спортивные штаны"
],
"Şort": [
"Shorts",
"Shorts",
"Шорты"
],
"Şalvar": [
"Shalwar",
"Pluderhose",
"Шаровары"
],
"Tayt": [
"Leggings",
"Leggings",
"Леггинсы"
],
"Etek": [
"Skirt",
"Rock",
"Юбка"
],
"Uzun etek": [
"Long skirt",
"Langer Rock",
"Длинная юбка"
],
"Kalem etek": [
"Pencil skirt",
"Bleistiftrock",
"Юбка-карандаш"
],
"Spor": [
"Trainers",
"Sneaker",
"Кроссовки"
],
"Bilekli spor": [
"High-tops",
"High-Tops",
"Высокие кеды"
],
"Bot": [
"Boots",
"Stiefel",
"Ботинки"
],
"Klasik": [
"Classic",
"Klassisch",
"Классические"
],
"Babet": [
"Ballet flats",
"Ballerinas",
"Балетки"
],
"Çarık": [
"Çarık",
"Çarık",
"Чарыки"
],
"Krampon": [
"Football boots",
"Fußballschuhe",
"Бутсы"
],
"Futbol çorabı": [
"Football socks",
"Stutzen",
"Гетры"
],
"İnce köşeli": [
"Slim rectangular",
"Schmal eckig",
"Узкие прямоугольные"
],
"Köşeli": [
"Square",
"Eckig",
"Квадратные"
],
"Kalın kemik": [
"Thick frame",
"Dicker Rahmen",
"Толстая оправа"
],
"Altıgen": [
"Hexagon",
"Sechseckig",
"Шестиугольные"
],
"Üstü kemik": [
"Browline",
"Browline",
"Броулайнеры"
],
"Yarım çerçeve": [
"Half-rim",
"Halbrand",
"Полуоправа"
],
"Çerçevesiz": [
"Rimless",
"Randlos",
"Без оправы"
],
"Pilot": [
"Aviator",
"Pilotenbrille",
"Авиаторы"
],
"Çelik": [
"Steel",
"Stahl",
"Стальные"
],
"Dijital": [
"Digital",
"Digital",
"Цифровые"
],
"Akıllı saat": [
"Smartwatch",
"Smartwatch",
"Смарт-часы"
],
"Top": [
"Stud",
"Stecker",
"Гвоздики"
],
"Halka": [
"Hoop",
"Creole",
"Кольца"
],
"Sallantılı": [
"Drop",
"Hängend",
"Подвески"
],
"Zincir": [
"Chain",
"Kette",
"Цепочка"
],
"İnci": [
"Pearls",
"Perlen",
"Жемчуг"
],
"Nota uçlu": [
"Note pendant",
"Noten-Anhänger",
"Кулон-нота"
],
"Bağlama uçlu": [
"Bağlama pendant",
"Bağlama-Anhänger",
"Кулон-баглама"
],
"Var": [
"On",
"An",
"Есть"
],
"Kafa üstü": [
"Over-ear",
"Over-Ear",
"Накладные"
],
"Kulak içi": [
"In-ear",
"In-Ear",
"Вкладыши"
],
"Atkı": [
"Scarf",
"Schal",
"Шарф"
],
"Kravat": [
"Tie",
"Krawatte",
"Галстук"
],
"Papyon": [
"Bow tie",
"Fliege",
"Бабочка"
],
"Sırt çantası": [
"Backpack",
"Rucksack",
"Рюкзак"
],
"Bağlama kılıfı": [
"Bağlama case",
"Bağlama-Tasche",
"Чехол для баглама"
],
"Omuz çantası": [
"Shoulder bag",
"Umhängetasche",
"Сумка через плечо"
],
"El sallayan": [
"Waving",
"Winkend",
"Машет рукой"
],
"Eli belde": [
"Hand on hip",
"Hand an der Hüfte",
"Рука на поясе"
],
"Bağlama çalan": [
"Playing the bağlama",
"Spielt Bağlama",
"Играет на багламе"
],
"Şarkı söyleyen": [
"Singing",
"Singend",
"Поёт"
],
"Sevinen": [
"Celebrating",
"Jubelnd",
"Ликует"
],
"Koyu": [
"Dark",
"Dunkel",
"Тёмный"
],
"Kızıl": [
"Red",
"Rötlich",
"Красноватый"
],
"Sedefli": [
"Pearl",
"Perlmutt",
"Перламутр"
],
"Altın": [
"Gold",
"Gold",
"Золотой"
],
"Gece mavisi": [
"Midnight blue",
"Nachtblau",
"Тёмно-синий"
],
"Düz renk": [
"Plain colour",
"Einfarbig",
"Один цвет"
],
"Gün batımı": [
"Sunset",
"Sonnenuntergang",
"Закат"
],
"Yayla": [
"Highlands",
"Hochland",
"Горное пастбище"
],
"Konser": [
"Concert",
"Konzert",
"Концерт"
],
"Yıldızlı gece": [
"Starry night",
"Sternennacht",
"Звёздная ночь"
],
"Altın ışık": [
"Golden light",
"Goldenes Licht",
"Золотой свет"
],
"Notalı": [
"With notes",
"Mit Noten",
"С нотами"
],
"Avatarını oluştur": [
"Create your avatar",
"Erstelle deinen Avatar",
"Создай аватар"
],
"Rastgele": [
"Random",
"Zufall",
"Случайно"
],
"Geri al": [
"Undo",
"Rückgängig",
"Отменить"
],
"Tam boy": [
"Full body",
"Ganzkörper",
"В полный рост"
],
"Baştan başla": [
"Start over",
"Neu beginnen",
"Начать заново"
],
"Profilde": [
"On profile",
"Im Profil",
"В профиле"
],
"Hazırlanıyor…": [
"Getting ready…",
"Wird vorbereitet…",
"Подготовка…"
],
"Kaydet": [
"Save",
"Speichern",
"Сохранить"
],
"Premium üye gibi dene": [
"Try as a Premium member",
"Als Premium-Mitglied testen",
"Попробовать как Premium"
],
"Erkek": [
"Male",
"Männlich",
"Мужской"
],
"Kadın": [
"Female",
"Weiblich",
"Женский"
],
"Elmaslı parçalar": [
"Diamond items",
"Diamant-Teile",
"Элементы с алмазом"
],
"Paketlere göz at": [
"See the packages",
"Pakete ansehen",
"Посмотреть пакеты"
],
"Çıkar ve kaydet": [
"Remove and save",
"Entfernen und speichern",
"Убрать и сохранить"
],
"Denemeye devam et": [
"Keep trying",
"Weiter ausprobieren",
"Продолжить примерку"
],
"Yükleniyor…": [
"Loading…",
"Wird geladen…",
"Загрузка…"
],
"Parça yüklenemedi, sayfayı yenile": [
"Could not load an item, please reload",
"Teil konnte nicht geladen werden, bitte neu laden",
"Не удалось загрузить элемент, обновите страницу"
],
"Elmaslı parça deniyorsun": [
"You are trying a diamond item",
"Du probierst ein Diamant-Teil",
"Вы примеряете элемент с алмазом"
],
"Adın": [
"Your name",
"Dein Name",
"Ваше имя"
],
"Kendi rengin": [
"Your own colour",
"Eigene Farbe",
"Свой цвет"
],
"Bu parçalar Gold ve Premium üyelere özel:": [
"These items are for Gold and Premium members:",
"Diese Teile sind für Gold- und Premium-Mitglieder:",
"Эти элементы для Gold и Premium:"
],
"Kaydediliyor…": [
"Saving…",
"Wird gespeichert…",
"Сохранение…"
],
"Saçla aynı": [
"Same as hair",
"Wie die Haare",
"Как волосы"
],
"Kazandıkların": ["Your rewards", "Deine Belohnungen", "Ваши награды"],
"Çalıştıkça açılan parçalar": ["Items you unlock by practising", "Teile, die du durch Üben freischaltest", "Элементы за занятия"],
"Kazandın": ["Unlocked", "Freigeschaltet", "Открыто"],
"Henüz açılmadı": ["Not unlocked yet", "Noch nicht freigeschaltet", "Ещё не открыто"],
"Kilitli": ["Locked", "Gesperrt", "Закрыто"],
"Işıltı": ["Sparkle", "Glanz", "Сияние"],
"Yıldız gözlük": ["Star glasses", "Sternbrille", "Очки-звёзды"],
"Nota halkası": ["Ring of notes", "Notenring", "Кольцо из нот"],
"Yıldız halkası": ["Ring of stars", "Sternenring", "Кольцо из звёзд"],
"Defne tacı": ["Laurel wreath", "Lorbeerkranz", "Лавровый венок"],
"Sahne ceketi": ["Stage jacket", "Bühnenjacke", "Сценический пиджак"],
"Basamak madalyası": ["Level medal", "Stufenmedaille", "Медаль за ступень"],
"Ozan yeleği": ["Minstrel's vest", "Bardenweste", "Жилет ашуга"],
"Örtünün altında kalır": ["Hidden under the headscarf", "Bleibt unter dem Kopftuch", "Останется под платком"],
"Kendi sazım": ["My own bağlama", "Meine eigene Bağlama", "Моя баглама"],
"Saz atölyesi": ["Bağlama workshop", "Bağlama-Werkstatt", "Мастерская багламы"],
"Usta pelerini": ["Master's cape", "Meisterumhang", "Плащ мастера"],
"7 gün üst üste çalışınca açılır": ["Unlocks after 7 days of practice in a row", "Nach 7 Übungstagen in Folge", "Откроется после 7 дней занятий подряд"],
"14 gün üst üste çalışınca açılır": ["Unlocks after 14 days of practice in a row", "Nach 14 Übungstagen in Folge", "Откроется после 14 дней занятий подряд"],
"30 gün üst üste çalışınca açılır": ["Unlocks after 30 days of practice in a row", "Nach 30 Übungstagen in Folge", "Откроется после 30 дней занятий подряд"],
"Toplam 10 saat çalışınca açılır": ["Unlocks after 10 hours of practice", "Nach insgesamt 10 Übungsstunden", "Откроется после 10 часов занятий"],
"İlk basamağını geçince açılır": ["Unlocks when you pass your first level", "Wenn du deine erste Stufe bestehst", "Откроется, когда пройдёте первую ступень"],
"İki basamak geçince açılır": ["Unlocks when you pass two levels", "Wenn du zwei Stufen bestehst", "Откроется, когда пройдёте две ступени"],
"Oyunlarda 60 yıldız toplayınca açılır": ["Unlocks when you collect 60 stars in the games", "Wenn du 60 Sterne in den Spielen sammelst", "Откроется за 60 звёзд в играх"],
"Sazına sap ve klavye takılınca açılır": ["Unlocks when your bağlama gets its neck", "Wenn deine Bağlama ihren Hals bekommt", "Откроется, когда у вашей багламы появится гриф"],
"Sazına teller takılınca açılır": ["Unlocks when your bağlama gets its strings", "Wenn deine Bağlama ihre Saiten bekommt", "Откроется, когда на вашу багламу натянут струны"],
"Sazın usta işi olunca açılır": ["Unlocks when your bağlama is finished", "Wenn deine Bağlama ein Meisterstück ist", "Откроется, когда ваша баглама станет работой мастера"],
"Dikdörtgen": [
"Rectangular",
"Rechteckig",
"Прямоугольное"
],
"Üçgen": [
"Triangle",
"Dreieckig",
"Треугольное"
],
"Keskin hatlı": [
"Sharp-featured",
"Markant",
"Точёное"
],
"Dolgun yanaklı": [
"Full cheeks",
"Volle Wangen",
"Пухлые щёки"
],
"İnce yüz": [
"Slim face",
"Schmales Gesicht",
"Худое лицо"
],
"Yüz uzunluğu": [
"Face length",
"Gesichtslänge",
"Длина лица"
],
"Yüz derinliği": [
"Face depth",
"Gesichtstiefe",
"Глубина лица"
],
"Çene genişliği": [
"Jaw width",
"Kieferbreite",
"Ширина челюсти"
],
"Çene uzunluğu": [
"Chin length",
"Kinnlänge",
"Длина подбородка"
],
"Çene çıkıntısı": [
"Chin projection",
"Kinnvorsprung",
"Выступ подбородка"
],
"Kısık": [
"Narrow",
"Schmal",
"Прищуренные"
],
"Mahmur": [
"Sleepy",
"Verschlafen",
"Сонные"
],
"Ceylan": [
"Doe eyes",
"Rehaugen",
"Как у лани"
],
"Yukarı çekik": [
"Upturned",
"Nach oben gezogen",
"Приподнятые"
],
"Küçük": [
"Small",
"Klein",
"Маленький"
],
"Kartal": [
"Aquiline",
"Adlernase",
"Орлиный"
],
"Sivri": [
"Pointed",
"Spitz",
"Острый"
],
"Düzgün": [
"Neat",
"Gepflegt",
"Аккуратные"
],
"Düzgün kısa": [
"Neat short",
"Gepflegt kurz",
"Аккуратная короткая"
],
"Çember": [
"Circle beard",
"Kinnbart mit Schnurrbart",
"Круговая"
],
"Balbo": [
"Balbo",
"Balbo",
"Бальбо"
],
"Çapa": [
"Anchor",
"Ankerbart",
"Якорь"
],
"Uzun, düzgün": [
"Long, neat",
"Lang, gepflegt",
"Длинная, аккуратная"
],
"Hasır şapka": [
"Straw hat",
"Strohhut",
"Соломенная шляпа"
],
"Fes": [
"Fez",
"Fes",
"Феска"
],
"Kavuk": [
"Kavuk (Ottoman turban)",
"Kavuk (osmanischer Turban)",
"Кавук (османский тюрбан)"
],
"Sikke": [
"Sikke (dervish hat)",
"Sikke (Derwischmütze)",
"Сикке (шапка дервиша)"
],
"Kalpak": [
"Kalpak (fur hat)",
"Kalpak (Pelzmütze)",
"Калпак (меховая шапка)"
],
"Uzun kollu": [
"Long sleeve",
"Langarmshirt",
"С длинным рукавом"
],
"Hâkim yaka gömlek": [
"Band collar shirt",
"Stehkragenhemd",
"Рубашка с воротником-стойкой"
],
"Şişme yelek": [
"Puffer vest",
"Steppweste",
"Дутый жилет"
],
"Kot tulum": [
"Denim dungarees",
"Jeans-Latzhose",
"Джинсовый комбинезон"
],
"Cepken": [
"Cepken (embroidered jacket)",
"Cepken (bestickte Jacke)",
"Джепкен (вышитая куртка)"
],
"Kruvaze takım": [
"Double-breasted suit",
"Zweireiher",
"Двубортный костюм"
],
"Trençkot": [
"Trench coat",
"Trenchcoat",
"Тренч"
],
"Bindallı": [
"Bindallı (velvet gown)",
"Bindallı (Samtkleid)",
"Биндаллы (бархатное платье)"
],
"İspanyol paça": [
"Flared trousers",
"Schlaghose",
"Брюки клёш"
],
"Kargo pantolon": [
"Cargo trousers",
"Cargohose",
"Брюки карго"
],
"Potur": [
"Potur (folk breeches)",
"Potur (Trachtenhose)",
"Потур (народные штаны)"
],
"Pilili etek": [
"Pleated skirt",
"Faltenrock",
"Плиссированная юбка"
],
"Kundura": [
"Monk-strap shoes",
"Schnallenschuhe",
"Туфли с пряжкой"
],
"Mokasen": [
"Loafers",
"Loafer",
"Лоферы"
],
"Çizme": [
"Tall boots",
"Stiefel",
"Сапоги"
],
"Terlik": [
"Slides",
"Badeschlappen",
"Шлёпанцы"
],
"Köşeli ikon": [
"Classic square",
"Eckiger Klassiker",
"Угловатая классика"
],
"Kaşlı ikon": [
"Classic browline",
"Browline-Klassiker",
"Классические броулайнеры"
],
"Küçük yuvarlak": [
"Small round",
"Klein und rund",
"Маленькие круглые"
],
"Kelebek": [
"Butterfly",
"Schmetterling",
"Бабочка"
],
"Spor maske": [
"Sports shield",
"Sportbrille",
"Спортивная маска"
],
"Tezene uçlu": [
"Plectrum pendant",
"Plektron-Anhänger",
"Кулон-медиатор"
],
"Fular": [
"Neckerchief",
"Halstuch",
"Шейный платок"
],
"Poşu": [
"Poşu (chequered scarf)",
"Poşu (kariertes Tuch)",
"Пошу (клетчатый платок)"
],
"Yaka": [
"Lapel",
"Revers",
"Лацкан"
],
"Nota rozeti": [
"Note pin",
"Noten-Anstecker",
"Значок-нота"
],
"Karanfil": [
"Carnation",
"Nelke",
"Гвоздика"
],
"Cep mendili": [
"Pocket square",
"Einstecktuch",
"Платок в кармане"
],
"Kolları bağlı": [
"Arms crossed",
"Verschränkte Arme",
"Руки скрещены"
],
"Eller cepte": [
"Hands in pockets",
"Hände in den Taschen",
"Руки в карманах"
],
"Eli göğsünde": [
"Hand on heart",
"Hand aufs Herz",
"Рука на сердце"
],
"Beğenen": [
"Thumbs up",
"Daumen hoch",
"Большой палец вверх"
],
"Çay içen": [
"Drinking tea",
"Beim Tee",
"С чаем"
],
"Ney üfleyen": [
"Playing the ney",
"Ney spielend",
"Играет на нее"
],
"Sahil": [
"Beach",
"Strand",
"Пляж"
],
"Balonlar": [
"Hot-air balloons",
"Heißluftballons",
"Воздушные шары"
],
"İstanbul": [
"Istanbul",
"Istanbul",
"Стамбул"
],
"Orman": [
"Forest",
"Wald",
"Лес"
],
"Karlı dağ": [
"Snowy mountain",
"Verschneiter Berg",
"Снежная гора"
],
"Musiki meclisi": [
"Music gathering",
"Musikrunde",
"Музыкальное собрание"
],
"Kayıt stüdyosu": [
"Recording studio",
"Tonstudio",
"Студия звукозаписи"
],
"Kahvehane": [
"Coffeehouse",
"Kaffeehaus",
"Кофейня"
],
"KAYIT": [
"REC",
"AUFNAHME",
"ЗАПИСЬ"
],
"Fotoğraf modu": ["Photo mode", "Fotomodus", "Фоторежим"],
"Konser ver": ["Give a concert", "Konzert geben", "Дать концерт"],
"Başlat": ["Start", "Start", "Начать"],
"Durdur": ["Stop", "Stopp", "Стоп"],
"Sazıyla": ["With the saz", "Mit der Saz", "С сазом"],
"Mikrofonla": ["With a microphone", "Mit Mikrofon", "С микрофоном"],
"Ses dosyası seç": ["Choose an audio file", "Audiodatei wählen", "Выбрать аудиофайл"],
"Sesini kaydet": ["Record your voice", "Stimme aufnehmen", "Записать голос"],
"Senin sesin": ["Your voice", "Deine Stimme", "Твой голос"],
"Bitir": ["Finish", "Fertig", "Готово"],
"Mikrofon açılıyor…": ["Opening the microphone…", "Mikrofon wird geöffnet…", "Включаем микрофон…"],
"Kayıt çok kısa oldu, yeniden dene.": ["The recording was too short, try again.", "Die Aufnahme war zu kurz, versuche es noch einmal.", "Запись слишком короткая, попробуй ещё раз."],
"Söyle, avatarın seni dinliyor. Kaydın bu cihazdan çıkmaz.": ["Sing, your avatar is listening. The recording never leaves this device.", "Sing, dein Avatar hört zu. Die Aufnahme bleibt auf diesem Gerät.", "Пой, твой аватар слушает. Запись не покидает это устройство."],
"Mikrofon izni verilmedi. Ayarlardan izin verip yeniden dene.": ["Microphone permission was denied. Allow it in settings and try again.", "Kein Zugriff auf das Mikrofon. Erlaube ihn in den Einstellungen und versuche es erneut.", "Нет доступа к микрофону. Разреши его в настройках и попробуй снова."],
"Bu cihazda mikrofon açılamadı. Ses dosyası seçebilirsin.": ["The microphone could not be opened on this device. You can choose an audio file.", "Das Mikrofon ließ sich auf diesem Gerät nicht öffnen. Du kannst eine Audiodatei wählen.", "Не удалось включить микрофон. Можно выбрать аудиофайл."],
"Kaydın yalnız bu cihazda çalınır.": ["Your recording is only played on this device.", "Deine Aufnahme wird nur auf diesem Gerät abgespielt.", "Запись проигрывается только на этом устройстве."],
"Konserin tamamı Gold ve Premium üyelerde.": ["The full concert is for Gold and Premium members.", "Das ganze Konzert gibt es für Gold- und Premium-Mitglieder.", "Весь концерт — для участников Gold и Premium."],
"Bu ses açılamadı. Başka bir dosya dene.": ["This audio could not be opened. Try another file.", "Diese Audiodatei ließ sich nicht öffnen. Versuche eine andere.", "Не удалось открыть звук. Попробуй другой файл."],
"Konser açılamadı. Kapatıp tekrar dene.": ["The concert could not be opened. Close it and try again.", "Das Konzert ließ sich nicht öffnen. Schließe es und versuche es erneut.", "Концерт не открылся. Закрой и попробуй снова."],
"Dosya çok büyük (en çok 15 MB).": ["The file is too large (15 MB at most).", "Die Datei ist zu groß (höchstens 15 MB).", "Файл слишком большой (не более 15 МБ)."],
"Alkış!": ["Applause!", "Applaus!", "Аплодисменты!"],
"Urfa Divan Ayağı": ["Urfa Divan Ayağı", "Urfa Divan Ayağı", "Урфа диван аягы"],
"Huma Kuşu": ["Huma Kuşu", "Huma Kuşu", "Хума Кушу"],
"Hüzzam taksimi": ["Hüzzam taksim", "Hüzzam-Taksim", "Таксим Хюззам"],
"Avatara dön": ["Back to avatar", "Zurück zum Avatar", "Назад к аватару"],
"Kaydet ya da paylaş": ["Save or share", "Speichern oder teilen", "Сохранить или поделиться"],
"Resmi indir": ["Download picture", "Bild herunterladen", "Скачать картинку"],
"Poz": ["Pose", "Pose", "Поза"],
"Kamera": ["Camera", "Kamera", "Камера"],
"Dikey hikâye": ["Vertical story", "Hochformat-Story", "Вертикальная история"],
"Yatay": ["Landscape", "Querformat", "Горизонтально"],
"Yakınlık": ["Zoom", "Zoom", "Приближение"],
"Dönüş": ["Rotation", "Drehung", "Поворот"],
"Kamera açısı": ["Camera angle", "Kamerawinkel", "Угол камеры"],
"Yukarı aşağı": ["Up and down", "Hoch und runter", "Вверх и вниз"],
"Sağa sola": ["Left and right", "Links und rechts", "Влево и вправо"],
"Köşede baglamagram imzası": ["baglamagram signature in the corner", "baglamagram-Signatur in der Ecke", "Подпись baglamagram в углу"],
"Kamerayı sıfırla": ["Reset camera", "Kamera zurücksetzen", "Сбросить камеру"],
"Ders odası": ["Classroom", "Unterrichtsraum", "Класс"],
"Yarış stüdyosu": ["Quiz studio", "Quizstudio", "Студия викторины"],
"Konser salonu": ["Concert hall", "Konzertsaal", "Концертный зал"],
"Büyük sahne": ["Big stage", "Große Bühne", "Большая сцена"],
"Eski konak": ["Old mansion", "Altes Herrenhaus", "Старый особняк"],
"Kars Kalesi": ["Kars Castle", "Burg von Kars", "Крепость Карс"],
"Sedir ormanı": ["Cedar forest", "Zedernwald", "Кедровый лес"],
"Donmuş göl": ["Frozen lake", "Zugefrorener See", "Замёрзшее озеро"],
"Eski gar": ["Old railway station", "Alter Bahnhof", "Старый вокзал"],
"Köy meydanı": ["Village square", "Dorfplatz", "Деревенская площадь"],
"Oturan": ["Sitting", "Sitzend", "Сидит"],
"Alkışlayan": ["Clapping", "Klatschend", "Хлопает"],
"Kollarını açan": ["Arms wide open", "Mit offenen Armen", "С распростёртыми руками"],
"Kolunu kaldıran": ["Arm raised", "Mit erhobenem Arm", "С поднятой рукой"],
"Kahkaha atan": ["Laughing", "Lachend", "Хохочет"],
"Düşünen": ["Thinking", "Nachdenklich", "Задумался"],
"Yol gösteren": ["Showing the way", "Zeigt den Weg", "Показывает дорогу"],
"Parmak sallayan": ["Wagging a finger", "Mit erhobenem Finger", "Грозит пальцем"],
"Eyvah diyen": ["Oh no", "Oh je", "Ой-ой"],
"Uykulu": ["Sleepy", "Schläfrig", "Сонный"],
"Mesaj yazan": ["Texting", "Schreibt eine Nachricht", "Пишет сообщение"]
};
let d='tr';try{if(location.hash.startsWith('#%7B'))d=JSON.parse(decodeURIComponent(location.hash.slice(1))).dil||'tr'}catch{}
export const DIL=['tr','en','de','ru'].includes(d)?d:'en';
const n=['en','de','ru'].indexOf(DIL);
export const t=x=>n<0?x:S[x]?.[n]??x;
