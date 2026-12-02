import type { LucideIcon } from 'lucide-react';
import { Code2, Languages, Mountain, Music, Layers, BookOpen } from 'lucide-react';

export type Lang = 'kk' | 'ru' | 'en';

export const LANGS: { code: Lang; label: string; htmlLang: string }[] = [
  { code: 'kk', label: 'KZ', htmlLang: 'kk' },
  { code: 'ru', label: 'RU', htmlLang: 'ru' },
  { code: 'en', label: 'EN', htmlLang: 'en' },
];

type Subject = { icon: LucideIcon; title: string; desc: string };
type Hobby = { icon: LucideIcon; title: string; desc: string };
type EduItem = { period: string; school: string; detail: string };

export type Content = {
  nav: { hero: string; education: string; subjects: string; hobbies: string; plans: string; contact: string };
  langLabel: string;
  hero: {
    name: string;
    role: string;
    bio: string;
    bio2: string;
    chips: string[];
    initials: string;
    cta: string;
  };
  education: {
    title: string;
    items: EduItem[];
  };
  subjects: { title: string; items: Subject[] };
  hobbies: { title: string; items: Hobby[] };
  plans: {
    title: string;
    workTitle: string;
    workDesc: string;
    teachTitle: string;
    teachDesc: string;
  };
  footer: {
    contact: string;
    linkedin: string;
    privacyTitle: string;
    privacy: string;
    rights: string;
  };
};

export const content: Record<Lang, Content> = {
  kk: {
    nav: {
      hero: 'Басты',
      education: 'Білім',
      subjects: 'Пәндер',
      hobbies: 'Қызығушылықтар',
      plans: 'Жоспарлар',
      contact: 'Байланыс',
    },
    langLabel: 'Тіл',
    hero: {
      name: 'Диляра Аманқосова',
      role: 'ҚБТУ-дің Ақпараттық жүйелер мамандығының 3-курс студенті',
      bio: 'Мен Алматы қаласында Қазақ-Британ техникалық университетінде (ҚБТУ) Ақпараттық жүйелер мамандығында оқимын. Программалау — менің шынайы құмарлығым: мәселені шешу мен таза код жазу маған ләззат сыйлайды.',
      bio2: 'Қазіргі уақытта мен Backend әзірлеуші болуға дайындаламын, ал болашақта ҚБТУ-де "Алгоритмдер және деректер құрылымдары" пәнінен оқытушы болып жұмыс істеуді армандаймын.',
      chips: ['Backend әзірлеуші', 'ҚБТУ студенті', 'Болашақ оқытушы'],
      initials: 'ДА',
      cta: 'Байланысқа шығу',
    },
    education: {
      title: 'Білім жолым',
      items: [
        {
          period: '2024 — қазіргі уақыт',
          school: 'Қазақ-Британ техникалық университеті (ҚБТУ), Ақпараттық технологиялар және инженерия мектебі (SITE)',
          detail: 'Ақпараттық жүйелер мамандығы, 3-курс.',
        },
        {
          period: '2012 — 2024',
          school: 'Б. Момышұлы атындағы № 25 мектеп, Атырау',
          detail: '0–11 сыныптар.',
        },
      ],
    },
    subjects: {
      title: 'Негізгі программалау пәндері',
      items: [
        {
          icon: Code2,
          title: 'Объектіге бағдарланған программалау (OOP)',
          desc: 'Кластар, мұрагерлік, полиморфизм және инкапсуляция — кәсіби объектіге бағдарланған ойлау негіздері.',
        },
        {
          icon: Layers,
          title: 'Алгоритмдер және деректер құрылымдары (ADS)',
          desc: 'Күрделілікті талдау, сұрыптау, іздеу, ағаштар мен графиктер — тиімді шешімдер құрастыру.',
        },
        {
          icon: BookOpen,
          title: 'Программалау принциптері',
          desc: 'Таза архитектура, SOLID принциптері және сапалы кодтың негізгі заңдары.',
        },
      ],
    },
    hobbies: {
      title: 'Программалаудан тыс өмір',
      items: [
        {
          icon: Music,
          title: 'Билеу',
          desc: 'Би — маған энергия мен шабыт сыйлайтын сүйікті ісім: музыка және қимылмен әрқашан бірге өмір сүремін.',
        },
        {
          icon: Languages,
          title: 'Ағылшын тілін үйрену',
          desc: 'Тілді үйрену арқылы әлемді ашамын және кәсіби деңгейде өсемін.',
        },
        {
          icon: Mountain,
          title: 'Тауларда серуендеу',
          desc: 'Іле Алатауының бойында серуендеу — ой санасып, демалудың ең жақсы тәсілі.',
        },
      ],
    },
    plans: {
      title: 'Болашақ жоспарларым',
      workTitle: 'Backend әзірлеуші',
      workDesc: 'Backend әзірлеуші болып жұмыс істеп, серверлік жағында сенімді және масштабталатын жүйелер құру.',
      teachTitle: 'ҚБТУ-де ADS оқытушысы',
      teachDesc: 'ҚБТУ-де "Алгоритмдер және деректер құрылымдары" пәнінен сабақ беріп, студенттерге білім және шабыт сыйлау.',
    },
    footer: {
      contact: 'Байланыс',
      linkedin: 'Менімен LinkedIn арқылы байланысыңыз',
      privacyTitle: 'Құпиялық',
      privacy:
        'Бұл сайтта құпия жеке деректер, телефон нөмірлері, үй мекенжайы немесе оқу бағалары жарияланбайды.',
      rights: 'Барлық құқықтар қорғалған.',
    },
  },
  ru: {
    nav: {
      hero: 'Главная',
      education: 'Образование',
      subjects: 'Предметы',
      hobbies: 'Хобби',
      plans: 'Планы',
      contact: 'Контакты',
    },
    langLabel: 'Язык',
    hero: {
      name: 'Диляра Аманкоссова',
      role: 'Студентка 3-го курса по специальности «Информационные системы» в КБТУ',
      bio: 'Я учусь в Казахско-Британском техническом университете (КБТУ) в Алматы по специальности «Информационные системы». Программирование — моя настоящая страсть: решение задач и написание чистого кода приносят мне настоящее удовольствие.',
      bio2: 'Сейчас я готовлюсь к работе Backend-разработчиком, а в будущем мечтаю преподавать дисциплину «Алгоритмы и структуры данных» в КБТУ.',
      chips: ['Backend-разработчик', 'Студентка КБТУ', 'Будущий преподаватель'],
      initials: 'ДА',
      cta: 'Связаться со мной',
    },
    education: {
      title: 'Мой путь в образовании',
      items: [
        {
          period: '2024 — настоящее время',
          school: 'Казахско-Британский технический университет (КБТУ), Школа информационных технологий и инженерии (SITE)',
          detail: 'Специальность «Информационные системы», 3-й курс.',
        },
        {
          period: '2012 — 2024',
          school: 'Школа № 25 имени Б. Момышулы, Атырау',
          detail: '0–11 классы.',
        },
      ],
    },
    subjects: {
      title: 'Ключевые предметы по программированию',
      items: [
        {
          icon: Code2,
          title: 'Объектно-ориентированное программирование (ООП)',
          desc: 'Классы, наследование, полиморфизм и инкапсуляция — основы профессионального объектно-ориентированного мышления.',
        },
        {
          icon: Layers,
          title: 'Алгоритмы и структуры данных (АиСД)',
          desc: 'Анализ сложности, сортировки, поиск, деревья и графы — построение эффективных решений.',
        },
        {
          icon: BookOpen,
          title: 'Принципы программирования',
          desc: 'Чистая архитектура, принципы SOLID и ключевые законы качественного кода.',
        },
      ],
    },
    hobbies: {
      title: 'Жизнь помимо кода',
      items: [
        {
          icon: Music,
          title: 'Танцы',
          desc: 'Танцы — мой источник вдохновения и энергии: они всегда держат меня в контакте с музыкой и движением.',
        },
        {
          icon: Languages,
          title: 'Изучение английского',
          desc: 'Изучение языка открывает мне мир и помогает расти профессионально.',
        },
        {
          icon: Mountain,
          title: 'Походы в горы',
          desc: 'Прогулки по Заилийскому Алатау — лучший способ обдумать мысли и отдохнуть.',
        },
      ],
    },
    plans: {
      title: 'Мои планы на будущее',
      workTitle: 'Backend-разработчик',
      workDesc: 'Работать Backend-разработчиком, создавая надёжные и масштабируемые серверные системы.',
      teachTitle: 'Преподаватель АиСД в КБТУ',
      teachDesc: 'Преподавать дисциплину «Алгоритмы и структуры данных» в КБТУ, передавая студентам знания и вдохновение.',
    },
    footer: {
      contact: 'Контакты',
      linkedin: 'Свяжитесь со мной через LinkedIn',
      privacyTitle: 'Приватность',
      privacy:
        'На этом сайте не публикуются конфиденциальные личные данные, номера телефонов, домашний адрес или академические оценки.',
      rights: 'Все права защищены.',
    },
  },
  en: {
    nav: {
      hero: 'Home',
      education: 'Education',
      subjects: 'Subjects',
      hobbies: 'Hobbies',
      plans: 'Plans',
      contact: 'Contact',
    },
    langLabel: 'Language',
    hero: {
      name: 'Dilyara Amankossova',
      role: 'Information Systems Student (3rd Year) at KBTU',
      bio: "I'm studying Information Systems at the Kazakh-British Technical University (KBTU) in Almaty. Coding is my true passion — solving problems and writing clean code genuinely excite me.",
      bio2: "I'm currently preparing for a career as a Backend Developer, and in the future I dream of teaching Algorithms and Data Structures (ADS) at KBTU.",
      chips: ['Backend Developer', 'KBTU Student', 'Future Instructor'],
      initials: 'DA',
      cta: 'Get in touch',
    },
    education: {
      title: 'My Education Timeline',
      items: [
        {
          period: '2024 — Present',
          school: 'Kazakh-British Technical University (KBTU), School of Information Technology and Engineering (SITE)',
          detail: 'Major in Information Systems, 3rd year.',
        },
        {
          period: '2012 — 2024',
          school: 'School No. 25 named after B. Momyshuly, Atyrau',
          detail: 'Grades 0–11.',
        },
      ],
    },
    subjects: {
      title: 'Key Coding Subjects',
      items: [
        {
          icon: Code2,
          title: 'Object-Oriented Programming (OOP)',
          desc: 'Classes, inheritance, polymorphism and encapsulation — the foundations of professional object-oriented thinking.',
        },
        {
          icon: Layers,
          title: 'Algorithms and Data Structures (ADS)',
          desc: 'Complexity analysis, sorting, searching, trees and graphs — building efficient solutions.',
        },
        {
          icon: BookOpen,
          title: 'Programming Principles',
          desc: 'Clean architecture, SOLID principles, and the core laws of quality code.',
        },
      ],
    },
    hobbies: {
      title: 'Beyond Coding',
      items: [
        {
          icon: Music,
          title: 'Dancing',
          desc: 'Dancing is my source of inspiration and energy — it keeps me connected to music and movement.',
        },
        {
          icon: Languages,
          title: 'Learning English',
          desc: 'Learning the language opens up the world for me and helps me grow professionally.',
        },
        {
          icon: Mountain,
          title: 'Hiking in the mountains',
          desc: 'Hiking around the Trans-Ili Alatau is the best way to clear my mind and recharge.',
        },
      ],
    },
    plans: {
      title: 'Future Plans',
      workTitle: 'Backend Developer',
      workDesc: 'Working as a Backend Developer, building reliable and scalable server-side systems.',
      teachTitle: 'ADS Instructor at KBTU',
      teachDesc: 'Teaching Algorithms and Data Structures (ADS) at KBTU, sharing knowledge and inspiring students.',
    },
    footer: {
      contact: 'Contact',
      linkedin: 'Reach out to me on LinkedIn',
      privacyTitle: 'Privacy',
      privacy:
        'This website does not publish any sensitive personal identifiers, phone numbers, home addresses, or academic grades.',
      rights: 'All rights reserved.',
    },
  },
};
