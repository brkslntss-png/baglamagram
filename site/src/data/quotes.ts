// Günün sözü: her gün sıradaki söz (dört dilde aynı sırada).
import type { Lang } from '../i18n';

const MBA = {
  tr: 'Mahmut Burak Aslantaş',
  en: 'Mahmut Burak Aslantaş',
  de: 'Mahmut Burak Aslantaş',
  ru: 'Махмут Бурак Асланташ',
};

type Q = {
  text: Record<Lang, string>;
  author?: Record<Lang, string>;
};
type QIn = {
  text: Omit<Record<Lang, string>, 'ja' | 'fa'>;
  author?: Omit<Record<Lang, string>, 'ja' | 'fa'>;
};

// Rusça seçiliyken yazar adları Kiril alfabesiyle gösterilir.
const AUTHOR_RU: Record<string, string> = {
  'Mahmut Burak Aslantaş': 'Махмут Бурак Асланташ',
  'Cervantes': 'Сервантес',
  'Miguel de Cervantes': 'Мигель де Сервантес',
  'Neşet Ertaş': 'Нешет Эрташ',
  'Paul Klee': 'Пауль Клее',
  'William Shakespeare': 'Уильям Шекспир',
  'Sokrates': 'Сократ',
  'Konfüçyüs': 'Конфуций',
  'Friedrich Nietzsche': 'Фридрих Ницше',
  'Marcus Aurelius': 'Марк Аврелий',
  'Lao Tzu': 'Лао-цзы',
  'Mevlânâ Celâleddîn-i Rûmî': 'Джалаладдин Руми',
  'Yunus Emre': 'Юнус Эмре',
  'Mustafa Kemal Atatürk': 'Мустафа Кемаль Ататюрк',
  'Victor Hugo': 'Виктор Гюго',
  'Johann Wolfgang von Goethe': 'Иоганн Вольфганг фон Гёте',
  'Oscar Wilde': 'Оскар Уайльд',
  'Albert Einstein': 'Альберт Эйнштейн',
  'Leonardo da Vinci': 'Леонардо да Винчи',
  'Aristoteles': 'Аристотель',
  'Epiktetos': 'Эпиктет',
  'Seneca': 'Сенека',
  'Benjamin Franklin': 'Бенджамин Франклин',
  'Abraham Lincoln': 'Авраам Линкольн',
  'Martin Luther King Jr.': 'Мартин Лютер Кинг-младший',
  'Helen Keller': 'Хелен Келлер',
  'Ralph Waldo Emerson': 'Ральф Уолдо Эмерсон',
  'Henry David Thoreau': 'Генри Дэвид Торо',
  'Antoine de Saint-Exupéry': 'Антуан де Сент-Экзюпери',
  'Khalil Gibran': 'Халиль Джебран',
  'Rabindranath Tagore': 'Рабиндранат Тагор',
  'Fyodor Dostoevsky': 'Фёдор Достоевский',
};

const quote = (
  tr: string,
  en: string,
  de: string,
  ru: string,
  author: string,
): QIn => ({
  text: { tr, en, de, ru },
  author: {
    tr: author,
    en: author,
    de: author,
    ru: AUTHOR_RU[author] ?? author,
  },
});

const RAW: QIn[] = [
  // MBA'ya ait korunacak üç söz
  {
    text: {
      tr: 'Sabırla bekleyen taş üstünde gül açtırır.',
      en: 'Those who wait patiently can make a rose bloom on stone.',
      de: 'Wer geduldig wartet, lässt eine Rose auf Stein erblühen.',
      ru: 'Тот, кто терпеливо ждёт, может заставить розу расцвести на камне.',
    },
    author: MBA,
  },
  {
    text: {
      tr: 'Hüzün de bir misafirdir; gelir, geçer, izi kalır.',
      en: 'Sorrow is a guest too; it comes, it goes, and leaves its trace.',
      de: 'Auch die Trauer ist ein Gast; sie kommt, sie geht und hinterlässt ihre Spur.',
      ru: 'Печаль — тоже гость: приходит, уходит и оставляет след.',
    },
    author: MBA,
  },
  {
    text: {
      tr: 'Gölgen boyunu aşsa da güneş batınca hükmü biter.',
      en: 'Even if your shadow grows taller than you, its reign ends when the sun sets.',
      de: 'Auch wenn dein Schatten größer ist als du, endet seine Herrschaft, wenn die Sonne untergeht.',
      ru: 'Пусть твоя тень и выше тебя — её власть кончается с заходом солнца.',
    },
    author: MBA,
  },

  // 1. Miguel de Cervantes
  quote(
    'Müziğin olduğu yerde kötülük barınmaz.',
    'Where there is music, there can be no evil.',
    'Wo Musik ist, kann nichts Böses sein.',
    'Где есть музыка, там не может быть зла.',
    'Miguel de Cervantes',
  ),

  // 2. Neşet Ertaş
  quote(
    'Gönül kimi severse, aşk onda güzeldir.',
    'Love is beautiful in the one whom the heart loves.',
    'Die Liebe ist schön in dem Menschen, den das Herz liebt.',
    'Любовь прекрасна в том, кого любит сердце.',
    'Neşet Ertaş',
  ),

  // 3. Paul Klee
  quote(
    'Sanat görüneni tekrarlamak değil, görünür kılmaktır.',
    'Art does not reproduce the visible; rather, it makes visible.',
    'Kunst gibt nicht das Sichtbare wieder, sondern macht sichtbar.',
    'Искусство не воспроизводит видимое, а делает видимым.',
    'Paul Klee',
  ),

  // 4. William Shakespeare
  quote(
    'Her şeyden önce kendine karşı dürüst ol.',
    'This above all: to thine own self be true.',
    'Vor allem: Sei dir selbst treu.',
    'Прежде всего будь верен самому себе.',
    'William Shakespeare',
  ),

  // 5. Sokrates
  quote(
    'Bildiğim tek şey, hiçbir şey bilmediğimdir.',
    'The only thing I know is that I know nothing.',
    'Ich weiß, dass ich nichts weiß.',
    'Я знаю только то, что ничего не знаю.',
    'Sokrates',
  ),

  // 6. Konfüçyüs
  quote(
    'Nereye gidersen git, bütün kalbinle git.',
    'Wherever you go, go with all your heart.',
    'Wohin du auch gehst, geh mit ganzem Herzen.',
    'Куда бы ты ни шёл, иди всем сердцем.',
    'Konfüçyüs',
  ),

  // 7. Friedrich Nietzsche
  quote(
    'Yaşamak için bir nedeni olan kişi, hemen her nasıla katlanabilir.',
    'He who has a why to live can bear almost any how.',
    'Wer ein Warum zu leben hat, erträgt fast jedes Wie.',
    'Тот, у кого есть зачем жить, выдержит почти любое как.',
    'Friedrich Nietzsche',
  ),

  // 8. Marcus Aurelius
  quote(
    'Hayatımız, düşüncelerimizin rengini alır.',
    'The happiness of your life depends upon the quality of your thoughts.',
    'Das Glück deines Lebens hängt von der Beschaffenheit deiner Gedanken ab.',
    'Счастье твоей жизни зависит от качества твоих мыслей.',
    'Marcus Aurelius',
  ),

  // 9. Lao Tzu
  quote(
    'Binlerce kilometrelik yolculuk tek bir adımla başlar.',
    'A journey of a thousand miles begins with a single step.',
    'Eine Reise von tausend Meilen beginnt mit einem einzigen Schritt.',
    'Путь в тысячу ли начинается с одного шага.',
    'Lao Tzu',
  ),

  // 10. Mevlânâ Celâleddîn-i Rûmî
  quote(
    'Dün akıllıydım, dünyayı değiştirmek istedim. Bugün bilgeyim, kendimi değiştiriyorum.',
    'Yesterday I was clever, so I wanted to change the world. Today I am wise, so I am changing myself.',
    'Gestern war ich klug und wollte die Welt verändern. Heute bin ich weise und verändere mich selbst.',
    'Вчера я был умён и хотел изменить мир. Сегодня я мудр и меняю себя.',
    'Mevlânâ Celâleddîn-i Rûmî',
  ),

  // 11. Yunus Emre
  quote(
    'Sevelim, sevilelim; dünya kimseye kalmaz.',
    'Let us love and be loved; the world belongs to no one forever.',
    'Lasst uns lieben und geliebt werden; die Welt gehört niemandem für immer.',
    'Будем любить и будем любимы: этот мир никому не принадлежит навечно.',
    'Yunus Emre',
  ),

  // 12. Mustafa Kemal Atatürk
  quote(
    'Hayatta en hakiki mürşit ilimdir.',
    'The truest guide in life is science.',
    'Der wahrhaftigste Wegweiser im Leben ist die Wissenschaft.',
    'Самый истинный путеводитель в жизни — наука.',
    'Mustafa Kemal Atatürk',
  ),

  // 13. Victor Hugo
  quote(
    'Müzik, söylenemeyeni ve susulması imkânsız olanı ifade eder.',
    'Music expresses that which cannot be said and on which it is impossible to be silent.',
    'Musik drückt das aus, was sich nicht sagen lässt und worüber zu schweigen unmöglich ist.',
    'Музыка выражает то, что нельзя высказать и о чём невозможно молчать.',
    'Victor Hugo',
  ),

  // 14. Johann Wolfgang von Goethe
  quote(
    'Bilmek yetmez, uygulamalıyız. İstemek yetmez, yapmalıyız.',
    'Knowing is not enough; we must apply. Willing is not enough; we must do.',
    'Wissen genügt nicht; wir müssen es anwenden. Wollen genügt nicht; wir müssen handeln.',
    'Знать недостаточно — нужно применять знания. Желать недостаточно — нужно действовать.',
    'Johann Wolfgang von Goethe',
  ),

  // 15. Oscar Wilde
  quote(
    'Kendin ol; diğer herkes zaten alınmış.',
    'Be yourself; everyone else is already taken.',
    'Sei du selbst; alle anderen gibt es schon.',
    'Будь собой: все остальные роли уже заняты.',
    'Oscar Wilde',
  ),

  // 16. Albert Einstein
  quote(
    'Hayal gücü bilgiden daha önemlidir.',
    'Imagination is more important than knowledge.',
    'Fantasie ist wichtiger als Wissen.',
    'Воображение важнее знания.',
    'Albert Einstein',
  ),

  // 17. Leonardo da Vinci
  quote(
    'Öğrenmek zihni asla tüketmez.',
    'Learning never exhausts the mind.',
    'Lernen erschöpft den Geist niemals.',
    'Учение никогда не истощает разум.',
    'Leonardo da Vinci',
  ),

  // 18. Aristoteles
  quote(
    'Mükemmellik bir eylem değil, bir alışkanlıktır.',
    'Excellence is not an act, but a habit.',
    'Vollkommenheit ist keine Handlung, sondern eine Gewohnheit.',
    'Совершенство — это не действие, а привычка.',
    'Aristoteles',
  ),

  // 19. Epiktetos
  quote(
    'Bizi rahatsız eden şeyler olaylar değil, olaylara ilişkin düşüncelerimizdir.',
    'It is not things themselves that disturb us, but our judgments about them.',
    'Nicht die Dinge selbst beunruhigen uns, sondern unsere Urteile über sie.',
    'Нас тревожат не сами вещи, а наши суждения о них.',
    'Epiktetos',
  ),

  // 20. Seneca
  quote(
    'Vakit bulamıyoruz değil; vaktimizin çoğunu boşa harcıyoruz.',
    'It is not that we have a short time to live, but that we waste much of it.',
    'Es ist nicht so, dass wir wenig Zeit haben, sondern dass wir viel davon verschwenden.',
    'Дело не в том, что у нас мало времени, а в том, что мы многое из него теряем.',
    'Seneca',
  ),

  // 21. Benjamin Franklin
  quote(
    'Yatmaya erken, kalkmaya erken; insanı sağlıklı, varlıklı ve bilge yapar.',
    'Early to bed and early to rise makes a person healthy, wealthy, and wise.',
    'Früh ins Bett und früh aufstehen macht gesund, wohlhabend und weise.',
    'Рано ложиться и рано вставать — значит быть здоровым, богатым и мудрым.',
    'Benjamin Franklin',
  ),

  // 22. Abraham Lincoln
  quote(
    'Neredeyse bütün insanlar zorluklara dayanabilir; karakterlerini sınamak istiyorsanız onlara güç verin.',
    'Nearly all men can stand adversity, but if you want to test a man’s character, give him power.',
    'Fast alle Menschen können Widrigkeiten ertragen; will man ihren Charakter prüfen, gebe man ihnen Macht.',
    'Почти все люди способны выдержать невзгоды, но если хотите проверить характер человека, дайте ему власть.',
    'Abraham Lincoln',
  ),

  // 23. Martin Luther King Jr.
  quote(
    'Karanlık karanlığı kovamaz; bunu ancak ışık yapabilir. Nefret nefreti kovamaz; bunu ancak sevgi yapabilir.',
    'Darkness cannot drive out darkness; only light can do that. Hate cannot drive out hate; only love can do that.',
    'Dunkelheit kann Dunkelheit nicht vertreiben; nur Licht kann das. Hass kann Hass nicht vertreiben; nur Liebe kann das.',
    'Тьма не может рассеять тьму — это под силу только свету. Ненависть не может победить ненависть — это под силу только любви.',
    'Martin Luther King Jr.',
  ),

  // 24. Helen Keller
  quote(
    'Dünyadaki en güzel şeyler görülemez, hatta dokunulamaz; kalple hissedilir.',
    'The best and most beautiful things in the world cannot be seen or even touched; they must be felt with the heart.',
    'Die besten und schönsten Dinge der Welt kann man weder sehen noch berühren; man muss sie mit dem Herzen fühlen.',
    'Лучшие и прекраснейшие вещи в мире нельзя увидеть или даже потрогать — их нужно чувствовать сердцем.',
    'Helen Keller',
  ),

  // 25. Ralph Waldo Emerson
  quote(
    'Kendine güven.',
    'Trust thyself.',
    'Vertraue dir selbst.',
    'Доверяй себе.',
    'Ralph Waldo Emerson',
  ),

  // 26. Henry David Thoreau
  quote(
    'İnsanların çoğu sessiz bir çaresizlik içinde yaşar.',
    'The mass of men lead lives of quiet desperation.',
    'Die meisten Menschen führen ein Leben stiller Verzweiflung.',
    'Большинство людей живёт в тихом отчаянии.',
    'Henry David Thoreau',
  ),

  // 27. Antoine de Saint-Exupéry
  quote(
    'İnsan ancak yüreğiyle baktığında doğruyu görebilir; asıl önemli olan gözle görülmez.',
    'One sees clearly only with the heart. What is essential is invisible to the eye.',
    'Man sieht nur mit dem Herzen gut. Das Wesentliche ist für die Augen unsichtbar.',
    'Зорко одно лишь сердце. Самого главного глазами не увидишь.',
    'Antoine de Saint-Exupéry',
  ),

  // 28. Khalil Gibran
  quote(
    'Çalışmak, sevginin görünür hâle gelmesidir.',
    'Work is love made visible.',
    'Arbeit ist sichtbar gewordene Liebe.',
    'Труд — это любовь, ставшая видимой.',
    'Khalil Gibran',
  ),

  // 29. Rabindranath Tagore
  quote(
    'Bulutlar hayatıma artık fırtına getirmek için değil, gün batımıma renk katmak için giriyor.',
    'Clouds come into my life not to bring rain or storm, but to add color to my sunset sky.',
    'Wolken kommen in mein Leben, nicht um Regen oder Sturm zu bringen, sondern um meinen Abendhimmel zu färben.',
    'Облака приходят в мою жизнь не для того, чтобы принести дождь или бурю, а чтобы раскрасить мой закат.',
    'Rabindranath Tagore',
  ),

  // 30. Fyodor Dostoevsky
  quote(
    'Güzellik dünyayı kurtaracak.',
    'Beauty will save the world.',
    'Die Schönheit wird die Welt retten.',
    'Красота спасёт мир.',
    'Fyodor Dostoevsky',
  ),
];

// Japonca: sözler Türkçesine göre; çevirisi yoksa İngilizcesi.
const JA: Record<string, string> = {
  'Sabırla bekleyen taş üstünde gül açtırır.': '辛抱強く待つ者は、石の上にもバラを咲かせる。',
  'Hüzün de bir misafirdir; gelir, geçer, izi kalır.': '悲しみもまた客である。来て、去り、跡を残す。',
  'Gölgen boyunu aşsa da güneş batınca hükmü biter.': '影が背丈を超えても、日が沈めばその支配は終わる。',
  'Müziğin olduğu yerde kötülük barınmaz.': '音楽のあるところに悪は宿らない。',
  'Gönül kimi severse, aşk onda güzeldir.': '心が愛する人のうちで、愛は美しい。',
  'Sanat görüneni tekrarlamak değil, görünür kılmaktır.': '芸術は見えるものを再現するのではなく、見えるようにするのだ。',
  'Her şeyden önce kendine karşı dürüst ol.': '何よりもまず、自分自身に誠実であれ。',
  'Bildiğim tek şey, hiçbir şey bilmediğimdir.': '私が知っている唯一のことは、私が何も知らないということだ。',
  'Nereye gidersen git, bütün kalbinle git.': 'どこへ行くにも、心をこめて行け。',
  'Yaşamak için bir nedeni olan kişi, hemen her nasıla katlanabilir.': '生きる理由を持つ者は、ほとんどどんな生き方にも耐えられる。',
  'Hayatımız, düşüncelerimizin rengini alır.': '人生は、思考の色に染まる。',
  'Binlerce kilometrelik yolculuk tek bir adımla başlar.': '千里の道も一歩から。',
  'Dün akıllıydım, dünyayı değiştirmek istedim. Bugün bilgeyim, kendimi değiştiriyorum.': '昨日の私は賢かったので、世界を変えたいと思った。今日の私は賢明なので、自分を変えている。',
  'Sevelim, sevilelim; dünya kimseye kalmaz.': '愛し、愛されよう。この世は誰のものにもならない。',
  'Hayatta en hakiki mürşit ilimdir.': '人生における最も真の導き手は、科学である。',
  'Müzik, söylenemeyeni ve susulması imkânsız olanı ifade eder.': '音楽は、言葉にできず、しかも黙っていることのできないものを表現する。',
  'Bilmek yetmez, uygulamalıyız. İstemek yetmez, yapmalıyız.': '知るだけでは足りない、用いなければならない。望むだけでは足りない、行わなければならない。',
  'Kendin ol; diğer herkes zaten alınmış.': '自分らしくあれ。ほかの人の役はもう埋まっている。',
  'Hayal gücü bilgiden daha önemlidir.': '想像力は知識よりも大切だ。',
  'Öğrenmek zihni asla tüketmez.': '学ぶことは決して心を疲れさせない。',
  'Mükemmellik bir eylem değil, bir alışkanlıktır.': '卓越とは行為ではなく、習慣である。',
  'Bizi rahatsız eden şeyler olaylar değil, olaylara ilişkin düşüncelerimizdir.': '人を悩ませるのは物事そのものではなく、物事についての考えである。',
  'Vakit bulamıyoruz değil; vaktimizin çoğunu boşa harcıyoruz.': '人生が短いのではない。私たちがその多くを浪費しているのだ。',
  'Yatmaya erken, kalkmaya erken; insanı sağlıklı, varlıklı ve bilge yapar.': '早寝早起きは、人を健康に、豊かに、賢くする。',
  'Neredeyse bütün insanlar zorluklara dayanabilir; karakterlerini sınamak istiyorsanız onlara güç verin.': 'ほとんどの人は逆境に耐えられる。人の品性を試したいなら、権力を与えてみよ。',
  'Karanlık karanlığı kovamaz; bunu ancak ışık yapabilir. Nefret nefreti kovamaz; bunu ancak sevgi yapabilir.': '闇は闇を追い払えない。それができるのは光だけだ。憎しみは憎しみを追い払えない。それができるのは愛だけだ。',
  'Dünyadaki en güzel şeyler görülemez, hatta dokunulamaz; kalple hissedilir.': '世界で最も美しいものは、見ることも触れることもできない。心で感じるものだ。',
  'Kendine güven.': '自分を信じよ。',
  'İnsanların çoğu sessiz bir çaresizlik içinde yaşar.': 'たいていの人は、静かな絶望のうちに生きている。',
  'İnsan ancak yüreğiyle baktığında doğruyu görebilir; asıl önemli olan gözle görülmez.': '心で見なければ、ものはよく見えない。いちばん大切なことは目に見えない。',
  'Çalışmak, sevginin görünür hâle gelmesidir.': '働くことは、目に見えるようになった愛である。',
  'Bulutlar hayatıma artık fırtına getirmek için değil, gün batımıma renk katmak için giriyor.': '雲が私の人生にやって来るのは、雨や嵐をもたらすためではなく、夕焼けの空に色を添えるためだ。',
  'Güzellik dünyayı kurtaracak.': '美は世界を救う。',
};

const AUTHOR_JA: Record<string, string> = {
  'Mahmut Burak Aslantaş': 'マフムト・ブラク・アスランタシュ',
  'Cervantes': 'セルバンテス',
  'Miguel de Cervantes': 'ミゲル・デ・セルバンテス',
  'Neşet Ertaş': 'ネシェト・エルタシュ',
  'Paul Klee': 'パウル・クレー',
  'William Shakespeare': 'ウィリアム・シェイクスピア',
  'Sokrates': 'ソクラテス',
  'Konfüçyüs': '孔子',
  'Friedrich Nietzsche': 'フリードリヒ・ニーチェ',
  'Marcus Aurelius': 'マルクス・アウレリウス',
  'Lao Tzu': '老子',
  'Mevlânâ Celâleddîn-i Rûmî': 'ジャラール・ウッディーン・ルーミー',
  'Yunus Emre': 'ユヌス・エムレ',
  'Mustafa Kemal Atatürk': 'ムスタファ・ケマル・アタテュルク',
  'Victor Hugo': 'ヴィクトル・ユゴー',
  'Johann Wolfgang von Goethe': 'ヨハン・ヴォルフガング・フォン・ゲーテ',
  'Oscar Wilde': 'オスカー・ワイルド',
  'Albert Einstein': 'アルベルト・アインシュタイン',
  'Leonardo da Vinci': 'レオナルド・ダ・ヴィンチ',
  'Aristoteles': 'アリストテレス',
  'Epiktetos': 'エピクテトス',
  'Seneca': 'セネカ',
  'Benjamin Franklin': 'ベンジャミン・フランクリン',
  'Abraham Lincoln': 'エイブラハム・リンカーン',
  'Martin Luther King Jr.': 'マーティン・ルーサー・キング・ジュニア',
  'Helen Keller': 'ヘレン・ケラー',
  'Ralph Waldo Emerson': 'ラルフ・ワルド・エマーソン',
  'Henry David Thoreau': 'ヘンリー・デイヴィッド・ソロー',
  'Antoine de Saint-Exupéry': 'アントワーヌ・ド・サン＝テグジュペリ',
  'Khalil Gibran': 'カリール・ジブラーン',
  'Rabindranath Tagore': 'ラビンドラナート・タゴール',
  'Fyodor Dostoevsky': 'フョードル・ドストエフスキー',
};

// Farsça: sözler Türkçesine göre; çevirisi yoksa İngilizcesi.
const FA: Record<string, string> = {
  "Sabırla bekleyen taş üstünde gül açtırır.": "کسی که صبورانه انتظار بکشد، بر سنگ هم گل می‌رویاند.",
  "Hüzün de bir misafirdir; gelir, geçer, izi kalır.": "اندوه هم مهمانی است؛ می‌آید، می‌گذرد و ردّش می‌ماند.",
  "Gölgen boyunu aşsa da güneş batınca hükmü biter.": "سایه‌ات اگر از قامتت هم بلندتر شود، با غروب آفتاب فرمانروایی‌اش به پایان می‌رسد.",
  "Müziğin olduğu yerde kötülük barınmaz.": "جایی که موسیقی هست، بدی نمی‌ماند.",
  "Gönül kimi severse, aşk onda güzeldir.": "دل هر که را دوست بدارد، عشق در او زیباست.",
  "Sanat görüneni tekrarlamak değil, görünür kılmaktır.": "هنر تکرار آنچه دیده می‌شود نیست، بلکه دیدنی‌کردن است.",
  "Her şeyden önce kendine karşı dürüst ol.": "پیش از هر چیز با خودت صادق باش.",
  "Bildiğim tek şey, hiçbir şey bilmediğimdir.": "تنها چیزی که می‌دانم این است که هیچ نمی‌دانم.",
  "Nereye gidersen git, bütün kalbinle git.": "هر جا که می‌روی، با تمام دلت برو.",
  "Yaşamak için bir nedeni olan kişi, hemen her nasıla katlanabilir.": "کسی که چرایی برای زیستن دارد، تقریباً با هر چگونه‌ای کنار می‌آید.",
  "Hayatımız, düşüncelerimizin rengini alır.": "زندگی ما رنگ اندیشه‌هایمان را به خود می‌گیرد.",
  "Binlerce kilometrelik yolculuk tek bir adımla başlar.": "سفری هزار فرسنگی با یک گام آغاز می‌شود.",
  "Dün akıllıydım, dünyayı değiştirmek istedim. Bugün bilgeyim, kendimi değiştiriyorum.": "دیروز زیرک بودم و می‌خواستم جهان را دگرگون کنم. امروز خردمندم و خودم را دگرگون می‌کنم.",
  "Sevelim, sevilelim; dünya kimseye kalmaz.": "دوست بداریم و دوستمان بدارند؛ دنیا برای هیچ‌کس نمی‌ماند.",
  "Hayatta en hakiki mürşit ilimdir.": "راستین‌ترین راهنما در زندگی، دانش است.",
  "Müzik, söylenemeyeni ve susulması imkânsız olanı ifade eder.": "موسیقی آنچه را بیان می‌کند که نمی‌توان گفت و نمی‌توان درباره‌اش خاموش ماند.",
  "Bilmek yetmez, uygulamalıyız. İstemek yetmez, yapmalıyız.": "دانستن کافی نیست، باید به کار بست. خواستن کافی نیست، باید انجام داد.",
  "Kendin ol; diğer herkes zaten alınmış.": "خودت باش؛ بقیه آدم‌ها را پیش‌تر دیگران برداشته‌اند.",
  "Hayal gücü bilgiden daha önemlidir.": "تخیل از دانش مهم‌تر است.",
  "Öğrenmek zihni asla tüketmez.": "آموختن هرگز ذهن را فرسوده نمی‌کند.",
  "Mükemmellik bir eylem değil, bir alışkanlıktır.": "برتری یک کار نیست، یک عادت است.",
  "Bizi rahatsız eden şeyler olaylar değil, olaylara ilişkin düşüncelerimizdir.": "آنچه ما را آشفته می‌کند خود رویدادها نیستند، بلکه اندیشه‌های ما درباره آن‌هاست.",
  "Vakit bulamıyoruz değil; vaktimizin çoğunu boşa harcıyoruz.": "این نیست که وقت نداریم؛ بخش بزرگی از آن را هدر می‌دهیم.",
  "Yatmaya erken, kalkmaya erken; insanı sağlıklı, varlıklı ve bilge yapar.": "زود خوابیدن و زود برخاستن، آدمی را تندرست، توانگر و خردمند می‌کند.",
  "Neredeyse bütün insanlar zorluklara dayanabilir; karakterlerini sınamak istiyorsanız onlara güç verin.": "تقریباً همه آدم‌ها می‌توانند سختی را تاب بیاورند؛ اگر می‌خواهید منش کسی را بیازمایید، به او قدرت بدهید.",
  "Karanlık karanlığı kovamaz; bunu ancak ışık yapabilir. Nefret nefreti kovamaz; bunu ancak sevgi yapabilir.": "تاریکی نمی‌تواند تاریکی را براند؛ تنها نور از پس آن برمی‌آید. نفرت نمی‌تواند نفرت را براند؛ تنها عشق از پس آن برمی‌آید.",
  "Dünyadaki en güzel şeyler görülemez, hatta dokunulamaz; kalple hissedilir.": "زیباترین چیزهای جهان را نه می‌توان دید و نه لمس کرد؛ باید با دل حسشان کرد.",
  "Kendine güven.": "به خودت اعتماد کن.",
  "İnsanların çoğu sessiz bir çaresizlik içinde yaşar.": "بیشتر آدم‌ها در نومیدی‌ای خاموش زندگی می‌کنند.",
  "İnsan ancak yüreğiyle baktığında doğruyu görebilir; asıl önemli olan gözle görülmez.": "فقط با چشم دل می‌توان خوب دید؛ اصل چیزها از چشم پنهان است.",
  "Çalışmak, sevginin görünür hâle gelmesidir.": "کار، عشقی است که دیدنی شده است.",
  "Bulutlar hayatıma artık fırtına getirmek için değil, gün batımıma renk katmak için giriyor.": "ابرها دیگر نه برای آوردن توفان، که برای رنگ‌بخشیدن به آسمان غروبم به زندگی‌ام می‌آیند.",
  "Güzellik dünyayı kurtaracak.": "زیبایی جهان را نجات خواهد داد.",
};

const AUTHOR_FA: Record<string, string> = {
  "Mahmut Burak Aslantaş": "محمود بوراک اصلان‌تاش",
  "Cervantes": "سروانتس",
  "Miguel de Cervantes": "میگل د سروانتس",
  "Neşet Ertaş": "نشأت ارتاش",
  "Paul Klee": "پل کله",
  "William Shakespeare": "ویلیام شکسپیر",
  "Sokrates": "سقراط",
  "Konfüçyüs": "کنفوسیوس",
  "Friedrich Nietzsche": "فریدریش نیچه",
  "Marcus Aurelius": "مارکوس اورلیوس",
  "Lao Tzu": "لائوتسه",
  "Mevlânâ Celâleddîn-i Rûmî": "مولانا جلال‌الدین محمد بلخی (رومی)",
  "Yunus Emre": "یونس امره",
  "Mustafa Kemal Atatürk": "مصطفی کمال آتاتورک",
  "Victor Hugo": "ویکتور هوگو",
  "Johann Wolfgang von Goethe": "یوهان ولفگانگ فون گوته",
  "Oscar Wilde": "اسکار وایلد",
  "Albert Einstein": "آلبرت اینشتین",
  "Leonardo da Vinci": "لئوناردو دا وینچی",
  "Aristoteles": "ارسطو",
  "Epiktetos": "اپیکتتوس",
  "Seneca": "سنکا",
  "Benjamin Franklin": "بنجامین فرانکلین",
  "Abraham Lincoln": "آبراهام لینکلن",
  "Martin Luther King Jr.": "مارتین لوتر کینگ",
  "Helen Keller": "هلن کلر",
  "Ralph Waldo Emerson": "رالف والدو امرسون",
  "Henry David Thoreau": "هنری دیوید ثورو",
  "Antoine de Saint-Exupéry": "آنتوان دو سنت‌اگزوپری",
  "Khalil Gibran": "جبران خلیل جبران",
  "Rabindranath Tagore": "رابیندرانات تاگور",
  "Fyodor Dostoevsky": "فیودور داستایفسکی",
};

export const QUOTES: Q[] = RAW.map((q) => ({
  text: { ...q.text, ja: JA[q.text.tr] ?? q.text.en, fa: FA[q.text.tr] ?? q.text.en },
  author: q.author ? { ...q.author, ja: AUTHOR_JA[q.author.tr] ?? q.author.en, fa: AUTHOR_FA[q.author.tr] ?? q.author.en } : undefined,
}));

/** Yılın gününe göre söz. Dört dilde aynı indeks kullanılır. */
export function quoteIndexFor(date = new Date()) {
  const start = Date.UTC(date.getFullYear(), 0, 0);

  const day = Math.floor(
    (
      Date.UTC(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
      ) - start
    ) / 86400000,
  );

  return day % QUOTES.length;
}
