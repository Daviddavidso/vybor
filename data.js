/* =========================================================================
   ВЫБОР — каталог и тексты сайта.
   Файл собран админкой (admin.html). Можно править и руками.
   ========================================================================= */

const BRAND = {
  name: "ВЫБОР",
  mark: "В",
  tagline: "Витрина финансовых предложений"
};

const WORK_SINCE = 2025;

const CONTACT_TELEGRAM = '';

const CATEGORIES = [
  { id: 'all', label: 'Все офферы', short: 'Все', cta: 'Оформить' },
  { id: 'debit', label: 'Дебетовые карты', short: 'Дебетовые', cta: 'Заказать карту' },
  { id: 'credit', label: 'Кредитные карты', short: 'Кредитные', cta: 'Оформить карту' },
  { id: 'mfo', label: 'Деньги до зарплаты', short: 'До зарплаты', cta: 'Получить деньги' },
  { id: 'rko', label: 'РКО', short: 'РКО', cta: 'Открыть счёт' }
];

const SPEC_LABELS = {
  sum: 'Сумма',
  term: 'Срок',
  rate: 'Ставка',
  time: 'Решение',
  cash: 'Кэшбэк',
  serv: 'Обслуживание',
  delivery: 'Доставка',
  limit: 'Лимит',
  grace: 'Без процентов',
  open: 'Открытие счёта',
  free: 'Бесплатный период',
  pay: 'Платёжи'
};

const SPEC_ORDER = {
  debit: ['cash', 'serv', 'delivery'],
  credit: ['limit', 'grace', 'serv'],
  mfo: ['sum', 'term', 'rate', 'time'],
  rko: ['open', 'serv', 'free']
};

const CONTENT = {
  badge: "Только самые выгодные предложения — здесь",
  title: "Выгода начинается с правильного выбора",
  leadTitle: "Всё, что нужно для ваших финансов — здесь",
  lead: "Деньги на карту, дебетовые и кредитные карты, РКО для бизнеса — собрали самые популярные и лучшие финансовые предложения для вас в одной удобной витрине. Выбирайте подходящий вариант и оформляйте онлайн, без очередей и лишней суеты.",
  stats: [
    {
      value: "4",
      label: "категории продуктов"
    },
    {
      value: "0 ₽",
      label: "комиссия за подбор"
    },
    {
      value: "24/7",
      label: "заявка онлайн"
    },
    {
      value: "5 мин",
      label: "на оформление"
    }
  ],
  how: {
    title: "Как это работает",
    lead: "Витрина не выдаёт деньги и не оформляет карты. Она экономит время: собирает предложения в одном месте и ведёт вас сразу на страницу оформления у банка или МФО.",
    steps: [
      {
        title: "Выбираете категорию",
        text: "Дебетовые, кредитные, деньги до зарплаты или РКО для бизнеса. Кнопки вверху списка переключают витрину мгновенно, страница не перезагружается."
      },
      {
        title: "Сравниваете условия",
        text: "На карточке — сумма, срок, ставка, обслуживание. Всё главное видно сразу, без мелкого шрифта и раскрывающихся сносок."
      },
      {
        title: "Оформляете у партнёра",
        text: "Кнопка ведёт на официальный сайт банка или МФО. Анкету вы заполняете там же, решение приходит от кредитора — без посредников."
      }
    ]
  },
  why: {
    title: "Почему здесь",
    lead: "Четыре причины, по которым витриной пользуются вместо десяти вкладок с сайтами банков.",
    items: [
      {
        title: "Без комиссии",
        text: "Витрина ничего не берёт с вас. Партнёры платят за переход — для вас условия ровно те же, что на сайте банка напрямую."
      },
      {
        title: "Только рабочие предложения",
        text: "В списке нет офферов, которые уже закрылись или перестали одобрять заявки. Каталог пересматривается вручную."
      },
      {
        title: "Никаких звонков",
        text: "Мы не собираем ваш телефон и не передаём его менеджерам. Данные вы оставляете только на сайте кредитора."
      },
      {
        title: "Одобрение выше",
        text: "Заявка в две-три организации из разных категорий повышает шанс на одобрение сильнее, чем десять повторных заявок в один банк."
      }
    ]
  },
  faq: {
    title: "Частые вопросы",
    lead: "Коротко о том, что спрашивают чаще всего.",
    items: [
      {
        q: "Сколько стоит подбор?",
        a: "Нисколько. Витрина зарабатывает на партнёрских отчислениях от банков и МФО, а не на посетителях. Тариф по продукту от этого не меняется."
      },
      {
        q: "Вы выдаёте деньги сами?",
        a: "Нет. Мы не кредитная организация и не брокер. Договор вы заключаете напрямую с банком или МФО, они же принимают решение по заявке и переводят деньги."
      },
      {
        q: "Одобрение гарантировано?",
        a: "Нет, и никто такого гарантировать не может. Решение принимает кредитор по своей скоринговой модели. Заявка в несколько организаций заметно повышает шанс."
      },
      {
        q: "Что значит «деньги до зарплаты»?",
        a: "Небольшая сумма на короткий срок от микрофинансовой организации. Оформляется онлайн за несколько минут, возвращается разовым платежом или частями."
      },
      {
        q: "Портит ли заявка кредитную историю?",
        a: "Сам запрос отражается в истории, но не ухудшает её. Негативно влияют просрочки, а не факт обращения. Десяток заявок за день подряд банки видят и учитывают — поэтому лучше выбрать два-три подходящих предложения."
      },
      {
        q: "Нужны ли справки и поручители?",
        a: "Для карт и денег до зарплаты из списка — обычно нет, хватает паспорта. Для РКО нужны реквизиты ИП или юрлица. Точный список требований у каждого партнёра свой и указан на его сайте."
      }
    ]
  },
  footer: {
    disclaimer: "Сайт носит информационный характер и не является публичной офертой. Услуги оказывают банки и микрофинансовые организации — партнёры сайта, они же принимают решение по заявке и определяют условия договора. Владелец сайта не является кредитной организацией, не выдаёт деньги в долг и не берёт плату с посетителей.",
    legal: "Реклама. Рекламодатель и ИНН указываются в карточке каждого оффера после подключения партнёрской программы.",
    age: "18+"
  }
};

const LIBRARY = [
];

const OFFERS = [
  { cat: 'debit', partner: 'Т-Банк', title: 'Дебетовая карта Black', logo: 'tbank', tone: '#FFDD2D', tag: 'Кэшбэк категориями', hot: true, url: 'https://t-cpa.ru/4CoASc', cash: 'до 30% у партнёров', serv: '0 ₽ при остатке или тратах', delivery: 'курьером, 1–2 дня' },
  { cat: 'debit', partner: 'Альфа-Банк', title: 'Альфа-Карта', logo: 'alfa', tone: '#EF3124', tag: 'Проценты на остаток', url: 'https://alfabank.ru/', cash: 'до 100% на категорию месяца', serv: '0 ₽ бессрочно', delivery: 'курьером или в офисе' },
  { cat: 'debit', partner: 'Озон Банк', title: 'Карта Ozon', logo: 'ozon', tone: '#005BFF', tag: 'Для покупок онлайн', url: 'https://trk.ppdu.ru/click/RUFWyjsq?erid=2SDnjcSQqFP', cash: 'баллами за покупки на Ozon', serv: '0 ₽', delivery: 'курьером или в ПВЗ Ozon' },
  { cat: 'debit', partner: 'ВТБ', title: 'Дебетовая карта МИР', logo: 'vtb', tone: '#0A2896', url: 'https://lig.su/9Cn', cash: 'до 3000 рублями', serv: '0 ₽', delivery: 'курьером или в офисе' },
  { cat: 'debit', partner: 'Газпромбанк', title: 'Дебетовая карта', logo: 'gpb', tone: '#0A64A0', url: 'https://www.gazprombank.ru/', cash: 'до 25% в категориях', serv: '0 ₽ при условиях', delivery: 'курьером или в офисе' },
  { cat: 'debit', partner: 'УБРиР', title: 'Дебетовая карта "Моя Жизнь"', logo: 'ubrr', tone: '#D66800', tag: 'бесплатная дебетовая карта с кешбэками', url: 'https://lig.su/axv', cash: 'в отдельных категориях', serv: '0 ₽', delivery: 'курьером или в офисе' },
  { cat: 'debit', partner: 'ОТП Банк', title: 'Дебетовая карта', logo: 'otp', tone: '#8AC53F', tag: 'кэшбек до 5 %', url: 'https://trk.ppdu.ru/click/0VpTUCP8?erid=2SDnjeiRuUn', cash: 'в отдельных категориях', serv: '0 ₽', delivery: 'курьером или в офисе' },
  { cat: 'debit', partner: 'ВТБ', title: 'Платёжный стикер', logo: 'vtb', tone: '#0000FF', tag: 'Кешбэк до 3000 рублей', url: 'https://lig.su/9Co', cash: 'до 3000 рублей', serv: '0 ₽', delivery: 'курьером, 1–2 дня или в офисе' },
  { cat: 'debit', partner: 'ПСБ', title: 'ДК "Твой Кешбэк" МИР', logo: 'psb', tone: '#F26C4F', tag: 'кешбэк до 3000 руб в мес.', url: 'https://trk.ppdu.ru/click/V0ZFxuLa?erid=2SDnjdMsAhh&siteId=21605', cash: 'до 3000 руб в мес.', serv: '0 ₽', delivery: 'курьером, 1–2 дня' },
  { cat: 'debit', partner: 'Ак Барс', title: 'Дебетовая карта МИР', logo: 'akbars', tone: '#009E28', tag: 'Акция "Кешбэк 20% на все покупки"', url: 'https://rko-group.ru/s/qoWgrLMK', cash: 'до 20% на все покупки', serv: '0 ₽', delivery: 'курьером, 1–2 дня' },
  { cat: 'debit', partner: 'Фора-Банк', title: 'Дебетовая карта «Всё включено»', logo: 'forabank', logoExt: '.svg', tone: '#B5121B', tag: 'Кэшбэк за покупки', url: 'https://www.forabank.ru/', cash: 'рублями за покупки', serv: '0 ₽ при условиях банка', delivery: 'курьером или в офисе' },
  { cat: 'credit', partner: 'Т-Банк', title: 'Кредитная карта Platinum', logo: 'tbank', tone: '#FFDD2D', tag: 'Лимит до 1 000 000 ₽', hot: true, url: 'https://t-cpa.ru/24oZE1', limit: 'до 1 000 000 ₽', grace: 'до 55 дней', serv: 'бесплатно, если не пользуетесь картой' },
  { cat: 'credit', partner: 'Альфа-Банк', title: 'Кредитная карта', logo: 'alfa', tone: '#EF3124', tag: 'Год без процентов', url: 'https://alfabank.ru/', limit: 'до 500 000 ₽', grace: 'до 365 дней', serv: '0 ₽ первый год' },
  { cat: 'credit', partner: 'Совкомбанк', title: 'Карта рассрочки «Халва»', logo: 'sovcom', tone: '#0055A5', tag: 'Рассрочка у партнёров', url: 'https://sovcombank.ru/', limit: 'до 500 000 ₽', grace: 'до 24 месяцев рассрочки', serv: '0 ₽ при условиях' },
  { cat: 'credit', partner: 'УБРиР', title: 'Кредитная карта «240 дней»', logo: 'ubrr', tone: '#7B2FA0', tag: 'Долгий беспроцентный период', url: 'https://www.ubrr.ru/', limit: 'до 300 000 ₽', grace: 'до 240 дней', serv: 'по тарифу банка' },
  { cat: 'credit', partner: 'ОТП Банк', title: 'Кредитная карта', logo: 'otp', tone: '#8AC53F', tag: '120 дней без %', url: 'https://lig.su/ar8', grace: '120 дней', serv: '0 ₽' },
  { cat: 'credit', partner: 'Ренессанс Банк', title: 'Кредитная карта', logo: 'renessans', tone: '#E4002B', url: 'https://rencredit.ru/', limit: 'до 300 000 ₽', grace: 'до 145 дней', serv: 'по тарифу банка' },
  { cat: 'credit', partner: 'Ак Барс Банк', title: 'Кредитная карта', logo: 'akbars', tone: '#009B3A', tag: 'Кешбэк до 30%', url: 'https://lig.su/axz', grace: '115 дней', serv: '0 ₽' },
  { cat: 'credit', partner: 'Уралсиб', title: 'Кредитная карта 120 Дней без %', logo: 'uralsib', tone: '#490085', tag: 'Кэшбэк до 30%', url: 'https://rko-group.ru/s/MfKa9aen', limit: '1 млн ₽', grace: '120 дней', serv: 'Бесплатное обслуживание  навсегда без каких-либо условий' },
  { cat: 'credit', partner: 'ВТБ', title: 'Кредитная карта', logo: 'vtb', tone: '#0000AD', tag: 'До 200 дней без %', url: 'https://lig.su/ars', limit: 'до 1 млн ₽', grace: 'до 200 дней', serv: '0 ₽' },
  { cat: 'credit', partner: 'Банк Зенит', title: 'Кредитная карта с кешбэком', logo: 'zenit', tone: '#0077B3', tag: 'Кредитный лимит до 2 000 000 ₽', url: 'https://lig.su/axy', limit: 'до 2 000 000 ₽', grace: '120 дней', serv: '0 ₽' },
  { cat: 'credit', partner: 'Кредит Европа Банк', title: 'Кредитная карта Card Credit Plus', logo: 'crediteurope', logoExt: '.svg', tone: '#C4161C', tag: 'Кэшбэк и рассрочка', url: 'https://www.crediteurope.ru/', limit: 'до 600 000 ₽', grace: 'до 55 дней', serv: 'по тарифу банка' },
  { cat: 'mfo', partner: 'Займер', title: 'Займер', logo: 'zaymer', tone: '#0ED100', tag: 'Срок займа: от 1 до 180 дней', url: 'https://t.fincpanetwork.ru/click/14001/922?erid=2VtzqvJnkWA', sum: 'от 15 000 до 100 000 рублей', term: 'от 1 до 180 дней', rate: '0,65% в день', time: 'за 5 минут' },
  { cat: 'mfo', partner: 'MoneyMan', title: 'MoneyMan', logo: 'moneyman', tone: '#00A05A', tag: 'Долгий срок', url: 'https://lig.su/9Fk', sum: 'от 1 500 руб. до 100 000 руб', term: 'от 5 дней до 12 месяцев', rate: 'от 0% до 0,8% в день', time: 'за 5 минут' },
  { cat: 'mfo', partner: 'Webbankir', title: 'Webbankir', logo: 'webbankir', tone: '#EBC400', tag: 'Ставка от 0% в день', url: 'https://t-cpa.ru/47dH0A', sum: 'до 100 000 ₽', term: 'от 7 до 31 дня', rate: '0% до 0,8% в день', time: 'от 10 минут' },
  { cat: 'mfo', partner: 'Екапуста', title: 'Деньги на карту', logo: 'ekapusta', tone: '#8CC63F', tag: 'Решение за минуты', url: 'https://ekapusta.com/', sum: 'до 30 000 ₽', term: 'до 21 дня', rate: 'от 0% первый раз', time: 'за 5 минут' },
  { cat: 'mfo', partner: 'Быстроденьги', title: 'Быстроденьги (онлайн выдача)', logo: 'bistrodengi', tone: '#3E78FE', tag: 'Скидка 25% на заём на День Рождения', url: 'https://lig.su/axE', sum: 'от 1 000 до 30 000 рублей', term: 'от 7до 30 дней', rate: 'ПСК 292,000% - 292,000%.', time: 'за 10 минут' },
  { cat: 'mfo', partner: 'Платиза', title: 'Деньги на карту', logo: 'platiza', tone: '#297500', tag: 'Cтавка от 0%', url: 'https://lig.su/axB', sum: 'до 15 000 руб.', term: 'от 5 дней до 21 дня', rate: 'от 0%', time: 'за 10 минут' },
  { cat: 'mfo', partner: 'МигКредит', title: 'МигКредит', logo: 'migcredit', tone: '#AE00FF', url: 'https://lig.su/axA', sum: 'от 3 000 до 100 000 рублей', term: 'от 5 дней до 24 недель', rate: 'ПСК 0% -292,000% годовых. От 0% до 0,8% в день', time: 'за 15 минут' },
  { cat: 'mfo', partner: 'Финмолл', title: 'Деньги на карту', logo: 'finmoll', tone: '#F07C22', tag: 'Крупная сумма', url: 'https://finmoll.com/', sum: 'до 100 000 ₽', term: 'до 52 недель', rate: 'по тарифу МФО', time: 'за 15 минут' },
  { cat: 'mfo', partner: 'МФК Джой Мани', title: 'Joymoney', logo: 'joymoney', tag: 'Возраст от 18 до 71 лет', url: 'https://t-cpa.ru/4XBSXz', sum: 'от 3 000 до 100 000 рублей', term: 'от 1 до 168 дней', rate: '0% до 0,8% в день', time: 'от 15 минут' },
  { cat: 'mfo', partner: 'Деньги на дом', title: 'Деньги на дом', logo: 'denginadom', tone: '#E6E600', url: 'https://lig.su/awt', sum: 'от 10 000 до 100 000 руб.', term: 'до 52 недель', time: 'за несколько минут' },
  { cat: 'mfo', partner: 'Max.Credit', title: 'Макс.Кредит (Max.Credit)', logo: 'maxcredit', tone: '#000061', tag: 'Быстрый займ за 15 минут', url: 'https://lig.su/arv', sum: 'первый займ до 7 000 рублей', term: 'от 1 до 30 дней', rate: 'ПСК 0–292%', time: 'за 15 минут' },
  { cat: 'mfo', partner: 'СМСФИНАНС', title: 'СМСФИНАНС', logo: 'smsfinance', tone: '#0091C2', tag: 'Первый заём без процентов на 7 дней', url: 'https://t.fincpanetwork.ru/click/14001/428?erid=LjN8KLXEs', sum: 'от 1 000 руб. до 30 000 руб.', term: 'от 1 до 32 дней', rate: 'ПСК 292,000% годовых' },
  { cat: 'mfo', partner: 'Турбозайм', title: 'Турбозайм', logo: 'turbozaim', tone: '#6B84FF', tag: 'Высокое одобрение', url: 'https://lig.su/aB3', sum: 'от 3 000 до 100 000 рублей', term: 'от 7 до 168 дней', rate: 'ПСК 286,400% - 292,000%' },
  { cat: 'mfo', partner: 'Альфа-Деньги', title: 'Альфа-Деньги', logo: 'adengi', tone: '#FA0000', tag: 'Без поручителей, справок и залога', hot: true, url: 'https://lig.su/9Fl', sum: 'до 50 000 рублей', term: 'до 30 дней с автоматическим продлением', rate: 'по тарифу банка' },
  { cat: 'mfo', partner: 'RocketMan', title: 'RocketMan', logo: 'rocketman', tone: '#000085', url: 'https://lig.su/axD', sum: 'от 3 до 30 тыс. рублей', term: 'от 5 до 30 дней', rate: '0.8% в день' },
  { cat: 'mfo', partner: 'Умные наличные', title: 'Умные наличные', logo: 'umnye', logoExt: '.svg', tag: 'от 18 до 65 лет', url: 'https://lig.su/ail', sum: 'от 5 до 30 000 рублей', term: 'от 3 до 30 дней', rate: 'ПСК: 0-292% годовых' },
  { cat: 'mfo', partner: 'Свои люди', title: 'Свои люди', logo: 'svoiludi', url: 'https://lig.su/as8', sum: 'от 3 000 до 30 000 рублей', term: 'от 5 до 30 дней', rate: 'ПСК: 0-292%.', time: 'за несколько минут' },
  { cat: 'mfo', partner: 'Деньги сразу', title: 'Деньги сразу', logo: 'dengisrazu', url: 'https://t.fincpanetwork.ru/click/14001/11?erid=2W5zFJg738c', sum: 'от 1 000 до 100 000 рублей', term: '16 дней до 180 дней', rate: 'ПСК 292,000% годовых', time: 'в течение 5 минут.' },
  { cat: 'mfo', partner: 'МКК Срочноденьги', title: 'Срочноденьги', logo: 'srochnodengi', url: 'https://t-cpa.ru/2MdZl', sum: 'от 2 000 до 30 000 рублей', term: 'от 1 до 30 дней', rate: 'от 0% до 0,8% в день', time: 'от 10 минут' },
  { cat: 'mfo', partner: 'МФК Займиго', title: 'Zaymigo', logo: 'zaymigo', url: 'https://t-cpa.ru/f4VAH', sum: 'от 5 000 до 30 000 рублей', term: 'от 5 до 31 дня', rate: '0% до 0,8% в день', time: 'от 10 минут' },
  { cat: 'mfo', partner: 'OneClickMoney', title: 'OneClickMoney', logo: 'oneclickmoney', tag: 'Возраст заемщика от 18 до 80 лет', url: 'https://lig.su/aBr', sum: 'от 500 до 30 000 руб.', term: 'от 6 до 60 дней', rate: '0,8%' },
  { cat: 'mfo', partner: 'Надо денег', title: 'Деньги на карту', logo: 'nadodeneg', logoExt: '.svg', tone: '#0E8A5F', url: 'https://nadodeneg.ru/', sum: 'до 30 000 ₽', term: 'до 30 дней', rate: 'до 0,8% в день', time: 'за 10 минут' },
  { cat: 'mfo', partner: 'МКК Центрофинанс Групп', title: 'Центрофинанс', logo: 'centrofinans', tag: 'Ставка от 0% для новых клиентов', url: 'https://t-cpa.ru/20bxYq', sum: 'от 1 000 до 30 000 рублей', term: 'от 1 до 30 дней', rate: '0,8%', time: 'от 10 минут' },
  { cat: 'mfo', partner: 'Привет Сосед', title: 'Деньги на карту или наличными', logo: 'privetsosed', tone: '#C75A0A', url: 'https://privetsosed.ru/', sum: 'до 30 000 ₽', term: 'до 30 дней', rate: 'до 0,8% в день', time: 'за 15 минут' },
  { cat: 'rko', partner: 'Т-Банк Бизнес', title: 'Расчётный счёт для ИП и ООО', logo: 'tbank', tone: '#FFDD2D', tag: 'Открытие онлайн', hot: true, url: 'https://www.tbank.ru/business/', open: '0 ₽', serv: 'от 0 ₽ на старте', free: 'до 6 месяцев' },
  { cat: 'rko', partner: 'Альфа-Банк', title: 'Счёт для бизнеса', logo: 'alfa', tone: '#EF3124', url: 'https://alfabank.ru/sme/', open: '0 ₽', serv: 'от 0 ₽ по тарифу', free: 'до 12 месяцев' },
  { cat: 'rko', partner: 'Сбербанк', title: 'Расчётный счёт', logo: 'sber', logoExt: '.svg', tone: '#21A038', url: 'https://www.sberbank.ru/ru/s_m_business', open: '0 ₽', serv: 'по выбранному тарифу', free: 'до 3 месяцев' },
  { cat: 'rko', partner: 'Точка', title: 'Счёт для предпринимателей', logo: 'tochka', tone: '#1A1A1A', tag: 'Без визита в банк', url: 'https://tochka.com/', open: '0 ₽', serv: 'по выбранному тарифу', free: 'первые месяцы' },
  { cat: 'rko', partner: 'ПСБ', title: 'Расчётный счёт', logo: 'psb', tone: '#F26C4F', url: 'https://www.psbank.ru/Business', open: '0 ₽', serv: 'по тарифу банка', free: 'до 3 месяцев' },
  { cat: 'rko', partner: 'Модульбанк', title: 'Счёт для ИП и ООО', logo: 'modulbank', tone: '#00B2A9', url: 'https://modulbank.ru/', open: '0 ₽', serv: 'от 0 ₽ на тарифе «Стартовый»', free: 'бессрочно на старте' },
  { cat: 'rko', partner: 'ВТБ', title: 'ВТБ - РКО', logo: 'vtb', tone: '#0000FF', tag: 'КЭП для бизнеса - БЕСПЛАТНО', url: 'https://rko-group.ru/s/U6MTr4kE', open: '0р', serv: 'по тарифу банка', free: 'до 12 мес' }
];
