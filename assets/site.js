
    // БАЗА ДАННЫХ ДИВИЗИОНОВ
    const divisionData = {
      custom: {
        badge: "ЦЕХ ТЯЖЁЛОГО МЕТАЛЛА И V-TWIN ИНЖЕНЕРИИ",
        heroTitle: "ПОСТРОЙКА <em>ШТУЧНЫХ КАСТОМОВ</em> И РЕБИЛД МОТОРОВ V-TWIN",
        heroLead: "Проектирование рам, маятников под каток 280–300 мм, аргонодуговая сварка выхлопных систем из титана и глубокий ребилд двигателей Harley-Davidson и Indian в Краснодаре.",
        heroImg: "images/hero_custom_vtwin.jpg",
        heroTag: "СТАПЕЛЬ 01 // ШТУЧНЫЙ КАСТОМ V-TWIN",
        spec1: ["Крутящий момент", "до 210 Н·м"],
        spec2: ["Сварка выхлопа", "Титан ВТ1-0"],
        spec3: ["Ширина катка", "240–300 мм"],

        servKicker: "СПЕЦИАЛИЗАЦИЯ ЦЕХА",
        servTitle: "ЧЕТЫРЕ НАПРАВЛЕНИЯ <em>V-TWIN И КАСТОМА</em>",
        services: [
          {
            num: "01 / Моторный цех V-Twin",
            title: "Stage 1–4 и Ребилд ДВС",
            desc: "Установка распредвалов с подъёмом 550, расточка Big Bore, балансировка коленвалов, маслонасосы Feuling.",
            list: [["Расточка цилиндров под поршни CP", "от 24 000 ₽"], ["Замена распредвалов и гидроплиты", "от 19 000 ₽"], ["Прошивка ЭБУ под выхлоп", "от 16 000 ₽"]]
          },
          {
            num: "02 / Металл и ЧПУ",
            title: "Шасси, Маятники и Баки",
            desc: "Консольные маятники под каток 300 мм, баки ручной формовки и скрытая проводка в руле.",
            list: [["Маятник под каток 280–300 мм", "от 75 000 ₽"], ["Кастомный бак и крыло", "от 38 000 ₽"], ["Фрезеровка траверс ЧПУ (Д16Т)", "от 32 000 ₽"]]
          },
          {
            num: "03 / Аргоновый цех",
            title: "Выхлопные трассы Pie-Cut",
            desc: "Ручная сварка выхлопных систем из титана ВТ1-0 и нержавейки с внутренним поддувом аргона.",
            list: [["Сварка выхлопа 2-в-1 из Титана", "от 55 000 ₽"], ["Заслонки громкости звука", "от 28 000 ₽"], ["Тепловые экраны ручной чеканки", "от 14 000 ₽"]]
          },
          {
            num: "04 / Детейлинг и ЛКП",
            title: "Полировка Хрома & Cerakote",
            desc: "Зеркальная полировка хрома и алюминия, оружейная керамика и полиуретан 200 мкм.",
            list: [["Многоступенчатая полировка хрома", "от 22 000 ₽"], ["Керамика Cerakote картера", "от 30 000 ₽"], ["Бронеплёнка бака (полиуретан)", "от 18 000 ₽"]]
          }
        ],

                aiModes: {
          defect: {
            title: "НАЖМИТЕ НА ЧАСТЫЙ СИМПТОМ ДЛЯ ДЕФЕКТОВКИ:",
            chips: [
              { text: "Цокот в ГБЦ при прогреве", code: "#ENG-V88", risk: "risk-yellow", riskTxt: "Внимание", title: "Износ гидрокомпенсаторов и рокеров", desc: "Масляное голодание постелей ГБЦ. Проверим давление в плите маслонасоса и заменим гидрокомпенсаторы на S&S Precision.", srv: "Ревизия маслоплиты и ГРМ", time: "2 дня", price: "от 22 000 ₽" },
              { text: "Тяжёлый выжим сцепления и рывки", code: "#TRN-312", risk: "risk-green", riskTxt: "Износ дисков", title: "Усталость диафрагменной пружины корзины", desc: "Пробуксовка дисков сцепления. Установим усиленный комплект Barnett Extra Plate с фрикционами из кевлара.", srv: "Сцепление Barnett Extra Plate", time: "1 день", price: "от 18 500 ₽" },
              { text: "Стрельба в глушитель при сбросе газа", code: "#EXH-504", risk: "risk-green", riskTxt: "Смесь", title: "Подсос воздуха во впускной манифолд", desc: "Рассыхание уплотнительных колец коллектора. Опрессуем впуск и скорректируем VE-таблицы зажигания.", srv: "Опрессовка впуска + Прошивка", time: "1–2 дня", price: "от 15 000 ₽" },
              { text: "Вибрация на подножках свыше 3000 об/мин", code: "#MNT-109", risk: "risk-yellow", riskTxt: "Опоры ДВС", title: "Проседание сайлентблоков Iso-Mount", desc: "Усталость передней подушки двигателя. Мотор передает резонанс на раму, риск образования трещин в выпускных трубах.", srv: "Замена опор мотора + Центровка", time: "1 день", price: "от 12 000 ₽" }
            ]
          },
          tuning: {
            title: "ВЫБЕРИТЕ ПРОГРАММУ ТЮНИНГА V-TWIN:",
            chips: [
              { text: "Stage 2: Валы 550 + Плита Feuling", code: "#TUN-V12", risk: "risk-green", riskTxt: "Пакет Stage 2", title: "Пакет «Максимальная тяга Stage 2»", desc: "Установка распредвалов с подъёмом 550, прямоточный фильтр и калибровка топливных карт. Прирост +24 л.с. и +32 Н·м в зоне средних оборотов.", srv: "Stage 2 Распредвалы + Настройка", time: "3–4 дня", price: "от 48 000 ₽" },
              { text: "Титановая трасса 2-в-1 Pie-Cut", code: "#TUN-EXH", risk: "risk-green", riskTxt: "Выхлоп ВТ1-0", title: "Сварка прямотока Pie-Cut с поддувом аргона", desc: "Снижение веса на 8.5 кг, равнодлинные коллекторы и глубокий бархатный басовый звук без звона на высоких оборотах.", srv: "Кастомный выхлоп из Титана", time: "5–6 дней", price: "от 55 000 ₽" },
              { text: "Консольный маятник под каток 300 мм", code: "#TUN-W30", risk: "risk-green", riskTxt: "Широкий каток", title: "Постройка шасси под колесо 300 мм", desc: "Изготовление консольного маятника, вынос шкива primary drive, кастомное крыло со скрытой диодной оптикой.", srv: "Комплект маятника под 300 мм", time: "14 дней", price: "от 75 000 ₽" },
              { text: "Комплект Big Bore 128 куб. дюймов", code: "#TUN-BB1", risk: "risk-green", riskTxt: "Big Bore 128ci", title: "Расточка и кованые поршни CP-Carrillo", desc: "Увеличение рабочего объема Milwaukee-Eight до 128ci (2097 см³). Расточка цилиндров, усиленные шпильки и портинг ГБЦ.", srv: "Big Bore 128ci Kit + Сборка", time: "7 дней", price: "от 120 000 ₽" }
            ]
          },
          maintenance: {
            title: "ВЫБЕРИТЕ РЕГЛАМЕНТНОЕ ОБСЛУЖИВАНИЕ V-TWIN:",
            chips: [
              { text: "Межсезонное ТО: Замена 3 масел + Ремень", code: "#SRV-V80", risk: "risk-green", riskTxt: "Регламент ТО", title: "Комплексное ТО Milwaukee-8 / Twin Cam", desc: "Замена 3 масел (мотор 20W50, КПП Formula+, первичная передача primary), проверка натяжения ремня тензометром и протяжка шасси.", srv: "Комплексное ТО + Протяжка", time: "1 день", price: "от 14 000 ₽" },
              { text: "Ультразвук форсунок + Опрессовка впуска", code: "#SRV-INJ", risk: "risk-green", riskTxt: "Топливная", title: "Ревизия инжекторной системы Delphi", desc: "Ультразвуковая чистка форсунок на стенде, проверка факела распыла, замена топливных фильтров в баке и опрессовка.", srv: "Чистка форсунок + Фильтры", time: "1 день", price: "от 9 500 ₽" },
              { text: "Ревизия гидронатяжителей и цепей ГРМ", code: "#SRV-TEN", risk: "risk-yellow", riskTxt: "Ревизия ГРМ", title: "Проверка износа башмаков ГРМ эндоскопом", desc: "При пробеге от 25–30 тыс. км требуется осмотр башмаков натяжителя цепи. Замена на гидроплиту Feuling предотвращает сход фаз.", srv: "Инспекция ГРМ + Замеры", time: "1 день", price: "от 8 000 ₽" },
              { text: "Аппаратная замена тормозной жидкости DOT 4", code: "#SRV-BRK", risk: "risk-green", riskTxt: "Тормоза", title: "Прокачка контура Brembo и сцепления", desc: "Удаление влаги из гидравлических контуров, промывка главного цилиндра сцепления и проверка остаточной толщины колодок.", srv: "Замена тормозной жидкости", time: "2 часа", price: "от 4 500 ₽" }
            ]
          }
        },

        projectsTitle: "ВЫПОЛНЕННЫЕ <em>КАСТОМ-ПРОЕКТЫ</em>",
        projects: [
          {
            cat: "ТЯЖЁЛЫЙ КАСТОМ • V-TWIN",
            name: "Harley Breakout «Чёрный Титан»",
            desc: "Консольный маятник под каток 300 мм, титановый выхлоп Pie-Cut, поршневая 128 куб. дюймов, Cerakote.",
            photos: [
              "images/harley_breakout_after.jpg",
              "images/harley_breakout_before.jpg",
              "images/harley_breakout_details.jpg"
            ],
            specs: [["Двигатель", "Stage 4 • 138 л.с. / 184 Н·м"], ["Выхлоп", "Титан ВТ1-0 с поддувом"], ["Колесо", "300 мм 3-составной диск"], ["Срок", "45 рабочих дней"]]
          },
          {
            cat: "БОББЕР СТАРОЙ ШКОЛЫ",
            name: "Indian Chief «Медный Боббер»",
            desc: "Укороченный подрамник с плавающим кожаным седлом, фрезерованные траверсы Д16Т, кастомный руль.",
            photos: [
              "images/indian_chief_bobber.jpg",
              "images/indian_chief_jig.jpg",
              "images/indian_chief_details.jpg"
            ],
            specs: [["Траверсы", "Фрезеровка ЧПУ 5 осей"], ["Покрытие", "Гальваническое меднение"], ["Тормоза", "Радиальные 4-поршневые"], ["Срок", "32 рабочих дня"]]
          }
        ],

        calcTitle: "КАЛЬКУЛЯТОР <em>КАСТОМА И РЕМОНТА V-TWIN</em>",
        step1Title: "1. Выберите класс круизера",
        subclasses: [
          { name: "Круизер / Софтейл", mult: 1.2 },
          { name: "Туринг / Бэггер", mult: 1.35 },
          { name: "Боббер / Чоппер", mult: 1.1 }
        ],
        calcServices: [
          { name: "Сварка выхлопа (Титан ВТ1-0 / Нерж)", price: 48000, days: 6 },
          { name: "Расточка цилиндров и поршни Big Bore", price: 38000, days: 5 },
          { name: "Замена распредвалов и гидроплиты ГРМ", price: 22000, days: 3 },
          { name: "Изготовление маятника под каток 300 мм", price: 75000, days: 14 },
          { name: "Кастомный бензобак или крыло", price: 36000, days: 8 },
          { name: "Полная полировка хрома и керамика", price: 24000, days: 3 },
          { name: "Оклейка бака бронеплёнкой полиуретан", price: 20000, days: 2 },
          { name: "Регулировка клапанов и прошивка Stage", price: 16000, days: 2 }
        ]
      },

      cross: {
        badge: "СПОРТИВНО-ТЕХНИЧЕСКИЙ ДИВИЗИОН КРОССА И ЭНДУРО",
        heroTitle: "ГОНОЧНЫЙ <em>РЕБИЛД ПОДВЕСОК</em> И МОТОРОВ 2Т / 4Т",
        heroLead: "Вакуумная переборка амортизаторов WP, KYB и Showa на стенде, настройка ревальвинга под вес райдера, сборка моторов по регламенту моточасов и изготовление силовой брони АМг6.",
        heroImg: "images/hero_cross_lab.jpg",
        heroTag: "СТЕНД 02 // ЛАБОРАТОРИЯ ПОДВЕСОК WP / ÖHLINS",
        spec1: ["Вакуумный стенд", "0.02 Бар без кавитации"],
        spec2: ["Ребилд ДВС", "Поршни Vertex / ProX"],
        spec3: ["Защита картера", "Сплав АМг6 (5 мм)"],

        servKicker: "ГОНОЧНАЯ СПЕЦИАЛИЗАЦИЯ",
        servTitle: "ЧЕТЫРЕ ЦЕХА <em>ДЛЯ МОТОКРОССА И ЭНДУРО</em>",
        services: [
          {
            num: "01 / Подвесочный стенд",
            title: "Ревальвинг WP / KYB / Showa",
            desc: "Вакуумная заправка стоек без пузырей воздуха, подбор жесткости пружин и шим-стеков под вес и грунт.",
            list: [["Вакуумная прокачка + сальники SKF", "от 14 500 ₽"], ["Индивидуальный ревальвинг под вес", "от 18 000 ₽"], ["Восстановление зеркала перьев вилки", "от 8 000 ₽"]]
          },
          {
            num: "02 / Моторный цех 2Т / 4Т",
            title: "Капитальный ребилд ДВС",
            desc: "Замена шатунных сборок на прессе, подбор поршней по нутромеру, притирка титановых клапанов.",
            list: [["Переборка ЦПГ по моточасам (2Т/4Т)", "от 16 000 ₽"], ["Перепрессовка коленвала с центровкой", "от 12 000 ₽"], ["Опрессовка двигателя на утечки", "от 4 500 ₽"]]
          },
          {
            num: "03 / Цех Хард-Эндуро",
            title: "Силовая броня АМг6",
            desc: "Цельные защиты картера с охватом помпы и прогрессии, силовые клетки радиаторов с вентилятором SPAL.",
            list: [["Цельносварная защита картера + прогрессия", "от 17 500 ₽"], ["Защитные клетки радиаторов (АМг6)", "от 14 000 ₽"], ["Защита резонатора 2Т и тормозных дисков", "от 11 000 ₽"]]
          },
          {
            num: "04 / Предстартовый пост",
            title: "Боевая подготовка к гонке",
            desc: "Протяжка спиц динамометром, ревизия подшипников прогрессии и маятника, монтаж муссов Mousse.",
            list: [["Ревизия подшипников прогрессии и маятника", "от 8 500 ₽"], ["Монтаж муссов (Mousse) в 2 колеса", "от 6 000 ₽"], ["Дефектовка по регламенту МФР", "от 5 000 ₽"]]
          }
        ],

                aiModes: {
          defect: {
            title: "НАЖМИТЕ НА ЧАСТЫЙ СИМПТОМ СПОРТ-ТЕХНИКИ:",
            chips: [
              { text: "Пробивает подвеску на приземлениях", code: "#SUS-901", risk: "risk-yellow", riskTxt: "Настройка", title: "Несоответствие жёсткости пружин весу райдера", desc: "Масло потеряло вязкость из-за перегрева и кавитации. Требуется прокачка на вакуумном стенде и замена пружин под фактический вес в экипировке.", srv: "Вакуумная переборка + Ревальвинг", time: "1–2 дня", price: "от 18 000 ₽" },
              { text: "Мотор 450сс тяжело заводится на горячую", code: "#ENG-450", risk: "risk-yellow", riskTxt: "Зажаты клапана", title: "Уход тепловых зазоров титановых клапанов", desc: "Зажатый зазор грозит обрывом тарелки клапана на высоких оборотах. Необходима срочная регулировка калибровочными шайбами.", srv: "Регулировка тепловых зазоров ГРМ", time: "1 день", price: "от 9 500 ₽" },
              { text: "Люфт заднего колеса и скрип в прогрессии", code: "#CHS-203", risk: "risk-red", riskTxt: "Опасно", title: "Разрушение игольчатых подшипников линков", desc: "Попадание глины уничтожило пальцы прогрессии. Люфт разбивает нижнее ухо крепления моноамортизатора WP.", srv: "Замена подшипников прогрессии", time: "1 день", price: "от 8 500 ₽" },
              { text: "Зависает мощностной клапан 2Т (нет верхов)", code: "#2T-POW", risk: "risk-yellow", riskTxt: "Нагар 2Т", title: "Закоксовывание шторок клапана TPI/TBI", desc: "Смолистые отложения двухтактного масла блокируют ход шторок. Разборка узла, ультразвуковая ванна и калибровка пружин.", srv: "Ревизия мощностного клапана", time: "1 день", price: "от 7 500 ₽" }
            ]
          },
          tuning: {
            title: "ВЫБЕРИТЕ ПРОГРАММУ ГОНОЧНОГО ТЮНИНГА:",
            chips: [
              { text: "Гоночный спек «Орлёнок MXGP Ready»", code: "#TUN-MX2", risk: "risk-green", riskTxt: "Гоночный спек", title: "Ревальвинг вилки и амортизатора под 32-метровые столы", desc: "Увеличение энергоёмкости отбоя без подброса заднего колеса. Вакуумная прокачка и подбор шим-стеков под жесткий грунт.", srv: "Полный ревальвинг + Вакуум", time: "2 дня", price: "от 26 500 ₽" },
              { text: "Силовая броня АМг6 + Вентилятор SPAL", code: "#TUN-ARM", risk: "risk-green", riskTxt: "Хард-Эндуро", title: "Защитный комплекс для горного скальника", desc: "Цельносварная защита картера 5 мм с охватом прогрессии и помпы, силовые клетки радиаторов и датчик включения вентилятора.", srv: "Комплексная броня АМг6 + SPAL", time: "3 дня", price: "от 31 500 ₽" },
              { text: "Кованый поршень Vertex GP + Портинг ГБЦ", code: "#TUN-ENG", risk: "risk-green", riskTxt: "Мощность", title: "Подготовка боевого мотора 450сс / 250сс", desc: "Облегченный кованый поршень высокой компрессии, притирка титановых клапанов и полировка каналов ГБЦ. Прирост тяги с низов.", srv: "Поршневая GP + Портинг ГБЦ", time: "4 дня", price: "от 38 000 ₽" },
              { text: "Комплект Tubliss / Муссы X-Grip Soft", code: "#TUN-WHL", risk: "risk-green", riskTxt: "Зацеп", title: "Бескамерная система сверхнизкого давления 0.3 Bar", desc: "Установка муссов экстремальной мягкости или системы Tubliss для максимального пятна контакта на мокрых бревнах и камнях.", srv: "Монтаж Tubliss / Муссов в 2 колеса", time: "1 день", price: "от 6 000 ₽" }
            ]
          },
          maintenance: {
            title: "ВЫБЕРИТЕ РЕГЛАМЕНТНОЕ ТО СПОРТ-ТЕХНИКИ:",
            chips: [
              { text: "Регламент 40 м/ч: Поршень ЦПГ + Клапана", code: "#SRV-MX4", risk: "risk-yellow", riskTxt: "Регламент 40 м/ч", title: "Регламентная замена поршня спортивного ДВС", desc: "После 40 м/ч на 450сс зазор кольца превышает допуск. Установка кованого поршня размерной группы B, регулировка зазоров клапанов и замена цепи ГРМ.", srv: "Замена ЦПГ + Сальники вилки", time: "2 дня", price: "от 22 500 ₽" },
              { text: "Вакуумная заправка амортизатора и вилки", code: "#SRV-SUS", risk: "risk-green", riskTxt: "Подвеска", title: "Межсезонная замена масла Motorex 4W / 2.5W", desc: "Полная разборка картриджей, промывка шим-стеков, вакуумная прокачка под давлением 10 бар азота и новые сальники/пыльники SKF.", srv: "ТО подвески с сальниками SKF", time: "1–2 дня", price: "от 16 000 ₽" },
              { text: "Протяжка спиц динамометром и балансировка", code: "#SRV-SPK", risk: "risk-green", riskTxt: "Колеса", title: "Инспекция натяжения спиц 5.0 Н·м", desc: "Устранение радиального и осевого биения ободов Excel/DID, замена разбитых подшипников ступиц и сальников.", srv: "Протяжка колес + Подшипники", time: "3 часа", price: "от 5 500 ₽" },
              { text: "Опрессовка картера 2Т/4Т на утечки воздуха", code: "#SRV-PRS", risk: "risk-green", riskTxt: "Герметичность", title: "Проверка мотора на паразитный подсос воздуха", desc: "Подсос через сальники коленвала на 2Т ведет к мгновенному обеднению смеси и прихвату поршня. Проверка манометром до 0.5 бар.", srv: "Опрессовка двигателя на утечки", time: "2 часа", price: "от 4 000 ₽" }
            ]
          }
        },

        projectsTitle: "БОЕВЫЕ <em>ПРОЕКТЫ КРОССА И ЭНДУРО</em>",
        projects: [
          {
            cat: "ЧЕМПИОНАТ РОССИИ • КЛАСС 450",
            name: "KTM 450 SX-F «Спек Орлёнок»",
            desc: "Подготовка мотора к этапу в «Орлёнке»: титановые клапана, портинг ГБЦ, ревальвинг вилки WP XACT под 82 кг.",
            photos: [
              "images/ktm_mxgp_after.jpg",
              "images/ktm_mxgp_before.jpg",
              "images/ktm_mxgp_details.jpg"
            ],
            specs: [["Подвеска", "Вакуумная прокачка + пружины 4.8 N/mm"], ["Поршень", "Vertex GP-Racer (ковка)"], ["Сцепление", "Усиленная корзина Hinson Billetproof"], ["Срок", "5 рабочих дней"]]
          },
          {
            cat: "ХАРД-ЭНДУРО • СКАЛЬНИК",
            name: "Husqvarna TE300i «Горный Броневик»",
            desc: "Постройка под скалы Геленджика: сплошная броня картера и резонатора АМг6, вентилятор SPAL, защита тормозов.",
            photos: [
              "images/husqvarna_enduro.jpg",
              "images/husqvarna_jig.jpg",
              "images/husqvarna_details.jpg"
            ],
            specs: [["Силовая броня", "Цельносварная 5 мм АМг6"], ["Охлаждение", "Радиаторы увеличенного объема + силикон"], ["Колёса", "Муссы X-Grip Soft + резина супер-софт"], ["Срок", "6 рабочих дней"]]
          }
        ],

        calcTitle: "КАЛЬКУЛЯТОР <em>КРОССОВОЙ И ЭНДУРО ПОДГОТОВКИ</em>",
        step1Title: "1. Выберите класс спорт-техники",
        subclasses: [
          { name: "Кросс 250 / 450 см³", mult: 1.0 },
          { name: "Хард-Эндуро 2Т / 4Т", mult: 1.05 },
          { name: "Тяжёлый Тур-Эндуро", mult: 1.2 }
        ],
        calcServices: [
          { name: "Вакуумная переборка и настройка вилки WP/KYB", price: 14500, days: 2 },
          { name: "Ревальвинг заднего амортизатора под вес", price: 16000, days: 2 },
          { name: "Капитальный ребилд поршневой ЦПГ (2Т/4Т)", price: 18000, days: 3 },
          { name: "Регулировка клапанов ГРМ и дефектовка", price: 9500, days: 1 },
          { name: "Сварка цельной брони картера АМг6 (5 мм)", price: 17500, days: 3 },
          { name: "Установка защитных клеток радиаторов", price: 14000, days: 2 },
          { name: "Ревизия подшипников прогрессии и маятника", price: 8500, days: 1 },
          { name: "Монтаж муссов (Mousse) / Tubliss в 2 колеса", price: 6000, days: 1 }
        ]
      }
    };

    // БАЗА ДАННЫХ ДЛЯ СПУТНИКА GOOGLE EARTH (РЕАЛЬНЫЕ КООРДИНАТЫ ТРАСС КУБАНИ)
    const earthTracksData = [
      {
        name: "СТК ВДЦ «Орлёнок» (Туапсинский район)",
        desc: "Трасса Чемпионата Мира MXGP на берегу Черного моря. Плотный морской глинозём, каскадные спуски и разрывные столы до 32 м.",
        len: "1 850 м",
        alt: "40 метров",
        soil: "Морская глина",
        hud: "ОРБИТА: ТРАССА ВДЦ «ОРЛЁНОК» (MXGP)",
        lat: 44.2565,
        lng: 38.8375,
        zoom: 16,
        earthUrl: "https://earth.google.com/web/@44.2565,38.8375,120a,1200d,35y,0h,45t,0r"
      },
      {
        name: "СТК «Белая Стрела» (г. Краснодар)",
        desc: "Жёсткий суглинок, быстрые волны «вупс», серийные ритм-секции и крутые разворотные упоры для тренировки прыжков.",
        len: "1 600 м",
        alt: "12 метров",
        soil: "Суглинок / Бетон",
        hud: "ОРБИТА: КРАСНОДАР // БЕЛАЯ СТРЕЛА",
        lat: 44.9961,
        lng: 39.0628,
        zoom: 16,
        earthUrl: "https://earth.google.com/web/@44.9961,39.0628,80a,900d,35y,0h,45t,0r"
      },
      {
        name: "Песчаный трек «Чембурка» (г. Анапа)",
        desc: "Глубокий морской песок. Высокая тепловая нагрузка на ЦПГ и сцепление, отработка техники глубоких колей.",
        len: "1 450 м",
        alt: "15 метров",
        soil: "Морской песок",
        hud: "ОРБИТА: АНАПА // ЧЕМБУРКА (ПЕСОК)",
        lat: 44.9312,
        lng: 37.3512,
        zoom: 16,
        earthUrl: "https://earth.google.com/web/@44.9312,37.3512,60a,850d,35y,0h,45t,0r"
      },
      {
        name: "Маркотхский хребет (г. Геленджик)",
        desc: "Острый горный скальник, крутые сыпучие полки и русла каменистых ручьев. Требует сплошной брони картера АМг6.",
        len: "4 200 м",
        alt: "420 метров",
        soil: "Острый скальник",
        hud: "ОРБИТА: ХРЕБЕТ МАРКОТХ // ЭНДУРО",
        lat: 44.6050,
        lng: 37.9950,
        zoom: 15,
        earthUrl: "https://earth.google.com/web/@44.6050,37.9950,450a,2500d,35y,0h,60t,0r"
      }
    ];

    const config = window.MOTO_CONFIG || {};
    const initialRoute = document.documentElement.dataset.route || 'custom';
    let currentDiv = 'custom';
    let divisionInitialized = false;
    const divisionState = new Map();
    let calculatedTotal = 0, totalAnimation = 0;
    let activeView = 'workshop', previousFocus = null;
    const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollMode = () => reducedMotion() ? 'instant' : 'smooth';
    let aiRequestVersion = 0;
    let leadEnabled = false;
    let aiOnline = false;
    let currentMult = 1.2;
    let selectedSubclassName = 'Круизер / Софтейл';
    let earthMap = null;
    let activeTrackMarker = null;

    // Управление меню-бургером
    function toggleMenu(open) {
      const d=document.getElementById('mobileDrawer'), trigger=document.querySelector('.burger-btn');
      if(open&&!d.classList.contains('open'))previousFocus=document.activeElement;
      d.classList.toggle('open',open);document.getElementById('drawerBackdrop').classList.toggle('open',open);
      d.inert=!open;d.setAttribute('aria-hidden',String(!open));trigger.setAttribute('aria-expanded',String(open));
      if(open){document.body.classList.add('drawer-open');d.querySelector('button').focus()}
      else{document.body.classList.remove('drawer-open');if(d.contains(document.activeElement))previousFocus?.focus()}
    }
    function routeHash(hash){if(location.hash!==hash)history.pushState(null,'',location.pathname+location.search+hash)}
    function setView(view){
      activeView=view;document.getElementById('workshopPage').classList.toggle('hidden',view!=='workshop');
      document.getElementById('federationPage').classList.toggle('active',view==='federation');
      document.getElementById('motoImportPage').hidden=view!=='import';
      document.getElementById('modeToggleBar').style.display=view==='workshop'?'grid':'none';
      const root=document.getElementById(view==='workshop'?'workshopPage':view==='import'?'motoImportPage':'federationPage');
      root.querySelectorAll('.reveal-up').forEach(e=>e.classList.add('revealed'));
      if(view==='federation')initEarthMapIfNeeded();
    }
    function showWorkshopView(fromHistory=false){setView('workshop');if(!fromHistory)routeHash('#workshop');window.scrollTo({top:0,behavior:scrollMode()})}
    function showFederationView(fromHistory=false){setView('federation');if(!fromHistory)routeHash('#federation');window.scrollTo({top:0,behavior:scrollMode()})}
    function goWorkshopSection(id){toggleMenu(false);setView('workshop');routeHash('#'+id);requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:scrollMode()}))}
    document.addEventListener('keydown',e=>{
      const d=document.getElementById('mobileDrawer');if(!d.classList.contains('open'))return;
      if(e.key==='Escape'){e.preventDefault();toggleMenu(false);return}
      if(e.key==='Tab'){const items=[...d.querySelectorAll('a[href],button:not([disabled])')].filter(x=>x.getClientRects().length);const f=items[0],l=items.at(-1);if(e.shiftKey&&document.activeElement===f){e.preventDefault();l?.focus()}else if(!e.shiftKey&&document.activeElement===l){e.preventDefault();f?.focus()}}
    });

    // Инициализация Спутниковой Карты Google Earth с защитой от сбоя сети
    function initEarthMapIfNeeded() {
      setTimeout(() => {
        if (typeof L === 'undefined') {
          const m = document.getElementById('earthMap');
          if (m) {
            m.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#8e97a8;font-family:var(--font-cond);text-align:center;padding:24px;line-height:1.6;">'
              + 'СПУТНИКОВЫЙ ТЕРМИНАЛ ОРБИТЫ КУБАНИ<br><span style="color:#f0be5d;font-size:11px;">(Подключите интернет для загрузки космоснимков ArcGIS World Imagery)</span></div>';
          }
          return;
        }

        if (!earthMap) {
          earthMap = L.map('earthMap', {
            zoomControl: false,
            attributionControl: false
          }).setView([earthTracksData[0].lat, earthTracksData[0].lng], earthTracksData[0].zoom);

          L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            maxZoom: 18
          }).addTo(earthMap);

          L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
            maxZoom: 18
          }).addTo(earthMap);

          zoomToTrack(0);
        } else {
          earthMap.invalidateSize();
        }
      }, 120);
    }

    // Профили высот для SVG-спарклайна (перепад трассы)
    const trackSparklines = [
      "M 0,10 Q 30,26 65,12 T 110,28 T 160,16", // 0: Орлёнок (каскад столов)
      "M 0,22 Q 35,10 70,24 T 120,12 T 160,18", // 1: Белая Стрела (ритм)
      "M 0,24 Q 45,28 90,16 T 130,22 T 160,20", // 2: Чембурка (песок)
      "M 0,28 Q 50,20 90,12 T 130,6 T 160,2"    // 3: Маркотх (скальный подъем)
    ];

    // Зум к конкретной трассе + анимация сонара
    function zoomToTrack(idx) {
      const data = earthTracksData[idx];
      document.querySelectorAll('.track-pill-btn').forEach((b, i) => b.classList.toggle('active', i === idx));

      document.getElementById('earthHudLabel').innerText = data.hud;
      document.getElementById('googleEarthLink').href = data.earthUrl;
      document.getElementById('trackNameOut').innerText = data.name;
      document.getElementById('trackDescOut').innerText = data.desc;
      document.getElementById('trackLenOut').innerText = data.len;
      document.getElementById('trackAltOut').innerText = data.alt;
      document.getElementById('trackSoilOut').innerText = data.soil;

      // Обновляем тактическую плашку перепада высот
      const altOverlay = document.getElementById('trackAltOverlay');
      if (altOverlay) altOverlay.innerText = `Перепад: ${data.alt}`;
      const sparkline = document.getElementById('elevationSparkline');
      if (sparkline && trackSparklines[idx]) {
        sparkline.setAttribute('d', trackSparklines[idx]);
      }

      if (typeof L !== 'undefined' && earthMap) {
        earthMap.flyTo([data.lat, data.lng], data.zoom, {
          duration: 1.8,
          easeLinearity: 0.25
        });

        if (activeTrackMarker) earthMap.removeLayer(activeTrackMarker);

        // Интерактивный пульсирующий сонар радара
        const customIcon = L.divIcon({
          className: 'custom-track-pin',
          html: `<div style="position:relative;">
            <div class="radar-pulse-ring"></div>
            <div style="background:#f0be5d; width:16px; height:16px; border-radius:50%; border:2px solid #000; box-shadow:0 0 14px #f0be5d;"></div>
          </div>`,
          iconSize: [16, 16],
          iconAnchor: [8, 8]
        });

        activeTrackMarker = L.marker([data.lat, data.lng], { icon: customIcon }).addTo(earthMap);
      }
    }

    // Переключение режимов (Кастом / Кросс) с неоновым импульсом и шкалами
    function switchDivision(div) {
      if (!divisionData[div]) return;
      if (divisionInitialized) {
        divisionState.set(currentDiv, {subclass:selectedSubclassName, selected:[...document.querySelectorAll('.service-check-row.checked')].map(e=>e.dataset.name)});
      }
      currentDiv = div;
      divisionInitialized = true;
      aiRequestVersion++;
      // Неоновый визуальный импульс
      document.body.classList.remove('theme-flash');
      void document.body.offsetWidth; // trigger reflow
      document.body.classList.add('theme-flash');

      document.body.classList.toggle('mode-cross', div === 'cross');
      document.getElementById('btnCustom').classList.toggle('active', div === 'custom');
      document.getElementById('btnCross').classList.toggle('active', div === 'cross');

      const data = divisionData[div];

      document.getElementById('heroBadge').innerText = data.badge;
      document.getElementById('heroTitle').innerHTML = data.heroTitle;
      document.getElementById('heroLead').innerText = data.heroLead;
      document.getElementById('heroStandImg').src = data.heroImg;
      document.getElementById('heroStandTag').innerText = data.heroTag;
      document.getElementById('heroSpecL1').innerText = data.spec1[0];
      document.getElementById('heroSpecV1').innerText = data.spec1[1];
      document.getElementById('heroSpecL2').innerText = data.spec2[0];
      document.getElementById('heroSpecV2').innerText = data.spec2[1];
      document.getElementById('heroSpecL3').innerText = data.spec3[0];
      document.getElementById('heroSpecV3').innerText = data.spec3[1];

      // Обновление полосок прогресса телеметрии в Hero стенде
      const m1 = document.getElementById('heroSpecMeter1');
      const m2 = document.getElementById('heroSpecMeter2');
      const m3 = document.getElementById('heroSpecMeter3');
      if (m1 && m2 && m3) {
        if (div === 'custom') {
          m1.style.width = '88%';
          m2.style.width = '100%';
          m3.style.width = '95%';
        } else {
          m1.style.width = '96%';
          m2.style.width = '92%';
          m3.style.width = '100%';
        }
      }

      document.getElementById('servKicker').innerText = data.servKicker;
      document.getElementById('servTitle').innerHTML = data.servTitle;
      renderServices(data.services);

      // Инициализируем выбранный режим (дефектовка, тюнинг или ТО) с актуальными пунктами
      const modeIdx = currentAiModeKey === 'defect' ? 1 : (currentAiModeKey === 'tuning' ? 2 : 3);
      selectAiMode(modeIdx);

      document.getElementById('projectsTitle').innerHTML = data.projectsTitle;
      renderProjects(data.projects);

      document.getElementById('calcTitle').innerHTML = data.calcTitle;
      document.getElementById('calcStep1Title').innerText = data.step1Title;
      renderSubclasses(data.subclasses);
      renderCalcServices(data.calcServices);
      recalc();
      document.getElementById('btnCustom').setAttribute('aria-pressed',String(div==='custom'));
      document.getElementById('btnCross').setAttribute('aria-pressed',String(div==='cross'));
    }

    function renderServices(list) {
      const c = document.getElementById('servicesGrid');
      c.innerHTML = '';
      list.forEach(item => {
        const div = document.createElement('article');
        div.className = 'chamfer-box service-card';
        div.innerHTML = `
          <div>
            <div class="sc-num">${item.num}</div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <ul class="sc-list">
              ${item.list.map(l => `<li><span>${l[0]}</span><span>${l[1]}</span></li>`).join('')}
            </ul>
          </div>
          <button class="action-btn btn-outline" style="width:100%;font-size:12px;padding:9px;" onclick="document.getElementById('calcSec').scrollIntoView({behavior:'smooth'})">
            В калькулятор сметы ❯
          </button>
        `;
        c.appendChild(div);
      });
      observeNewElements('#servicesGrid', '.service-card');
    }

    function renderAiChips(chips) {
      const c = document.getElementById('aiChipContainer');
      c.innerHTML = '';
      chips.forEach((ch, idx) => {
        const btn = document.createElement('button');
        btn.className = 'symptom-item' + (idx === 0 ? ' active' : '');
        btn.innerHTML = `<span>● ${ch.text}</span><span style="color:var(--gold);">❯</span>`;
        btn.onclick = () => {
          c.querySelectorAll('.symptom-item').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          if (isStaticDemo) {
            document.getElementById('aiCustomInput').value = ch.text;
            runScriptedAnalysis(ch.text, ch);
          } else {
            setAiResult(ch.code, ch.risk, ch.riskTxt, ch.title, ch.desc, ch.srv, ch.time, ch.price);
          }
        };
        c.appendChild(btn);
      });
    }

    // Установка результатов ИИ-диагностики с эффектом сканирования CAN-bus
    let aiResultTimer = null;
    function setAiResult(code, riskClass, riskText, title, desc, srv, time, price, immediate = false) {
      clearTimeout(aiResultTimer);
      const overlay = document.getElementById('aiScanOverlay');
      const applyData = () => {
        document.getElementById('aiResCode').innerText = `ТЕХКАРТА: ${code}`;
        const riskEl = document.getElementById('aiResRisk');
        riskEl.className = `risk-tag ${riskClass}`;
        riskEl.innerText = riskText;
        document.getElementById('aiResTitle').innerText = title;
        document.getElementById('aiResDesc').innerText = desc;
        document.getElementById('aiResService').innerText = srv;
        document.getElementById('aiResTime').innerText = time;
        document.getElementById('aiResPrice').innerText = price;
      };

      if (!immediate && overlay) {
        overlay.classList.add('scanning');
        aiResultTimer = setTimeout(() => {
          applyData();
          overlay.classList.remove('scanning');
        }, 260);
      } else {
        applyData();
      }
    }

        let currentAiModeKey = 'defect';

    function selectAiMode(mode) {
      aiRequestVersion++; document.getElementById('aiScanOverlay').classList.remove('scanning');
      if (isStaticDemo) cancelDemoAnalysis();
      document.querySelectorAll('.ai-mode-btn').forEach((t, i) => t.classList.toggle('active', i === mode - 1));
      const modeKeys = ['defect', 'tuning', 'maintenance'];
      currentAiModeKey = modeKeys[mode - 1];

      const divData = divisionData[currentDiv];
      if (!divData || !divData.aiModes) return;
      const modeData = divData.aiModes[currentAiModeKey];

      // 1. Обновляем заголовок над кнопками симптомов/программ
      const subTitle = document.getElementById('aiChipsSubtitle');
      if (subTitle && modeData) {
        subTitle.innerText = modeData.title;
      }

      // 2. ДИНАМИЧЕСКИ ПЕРЕСТРАИВАЕМ ПУНКТЫ-КНОПКИ ДЛЯ ВЫБРАННОГО РЕЖИМА!
      if (modeData && modeData.chips) {
        renderAiChips(modeData.chips);
        // 3. Выбираем первый пункт и отображаем карточку
        const first = modeData.chips[0];
        if (first) {
          setAiResult(first.code, first.risk, first.riskTxt, first.title, first.desc, first.srv, first.time, first.price);
        }
      }
    }

    const isStaticDemo = config.aiMode!=='online' || location.hostname.endsWith('.github.io') || new URLSearchParams(location.search).has('demo');
    let demoTimers = [];
    let demoRun = 0;

    function cancelDemoAnalysis() {
      demoRun += 1;
      demoTimers.forEach(clearTimeout);
      demoTimers = [];
      clearTimeout(aiResultTimer);
      document.getElementById('aiScanOverlay').classList.remove('scanning');
      document.getElementById('aiResultCard').setAttribute('aria-busy', 'false');
      document.getElementById('aiCustomInput').disabled = false;
      const button = document.querySelector('[onclick="runAiAnalysis()"]');
      button.disabled = false;
      button.textContent = 'Разобрать';
      const status = document.getElementById('aiDemoProgress');
      if (status) status.textContent = '';
      if (isStaticDemo) document.getElementById('aiModelBadge').textContent = 'AI-инженер · Демо';
    }

    function chooseDemoScenario(query) {
      const pool = divisionData[currentDiv].aiModes[currentAiModeKey].chips;
      const normalize = value => value.toLowerCase().replace(/ё/g, 'е');
      const q = normalize(query);
      const groups = [
        /стук|цок|грем|шум|грм|клапан|натяж|гидрокомпенс/,
        /сцепл|буксу|выжим|рывк|передач|коробк/,
        /выхлоп|глушител|стрел|хлоп|впуск|смесь/,
        /вибрац|поднож|опор|сайлент/,
        /вилк|аморт|подвес|перья|сальник|пробо/,
        /масл|теч|смаз|фильтр/,
        /тормоз|колод|диск|суппорт/,
        /завод|стартер|зажиган|свеч|аккумулятор/,
        /stage|стейдж|вал|тяга|мощност|прошив|тюнинг/,
        /колес|колес|маятник|каток|рама/,
        /bore|порш|расточ|объем|цилиндр/,
        /то\b|обслуж|регламент|сезон|моточас/
      ];
      const words = q.match(/[а-яa-z0-9]{4,}/g) || [];
      let best = null, bestScore = 0;
      pool.forEach(item => {
        const label = normalize(item.text + ' ' + item.title + ' ' + item.srv);
        let score = groups.reduce((sum, group) => sum + (group.test(q) && group.test(label) ? 4 : 0), 0);
        words.forEach(word => { if (label.includes(word.slice(0, 5))) score += 1; });
        if (score > bestScore) { best = item; bestScore = score; }
      });
      return best || {
        code: '#DEMO-PLAN', risk: 'risk-yellow', riskTxt: 'Уточнить на осмотре',
        title: currentAiModeKey === 'tuning' ? 'План подбора доработок' : currentAiModeKey === 'maintenance' ? 'План обслуживания техники' : 'План первичной диагностики',
        desc: currentDiv === 'cross'
          ? 'Уточнить модель и моточасы, условия появления симптома и историю обслуживания. Начать с осмотра, затем проверить соответствующий узел на стенде.'
          : 'Уточнить модель V-Twin, пробег и установленные доработки. Зафиксировать условия появления симптома и составить перечень измерений для механика.',
        srv: 'Осмотр и согласование работ', time: 'После уточнения задачи', price: 'После осмотра'
      };
    }

    function runScriptedAnalysis(query, preset) {
      cancelDemoAnalysis();
      const run = demoRun;
      const result = preset || chooseDemoScenario(query);
      const overlay = document.getElementById('aiScanOverlay');
      const scanLabel = overlay.querySelector('div');
      const status = document.getElementById('aiDemoProgress');
      const badge = document.getElementById('aiModelBadge');
      const button = document.querySelector('[onclick="runAiAnalysis()"]');
      document.getElementById('aiCustomInput').disabled = true;
      document.getElementById('aiResultCard').setAttribute('aria-busy', 'true');
      button.disabled = true;
      button.textContent = 'Разбираем…';
      overlay.classList.add('scanning');
      const steps = ['Разбираем описание и тип техники…', 'Подбираем подходящий сценарий…', 'Формируем техкарту и перечень работ…'];
      const interval = matchMedia('(prefers-reduced-motion: reduce)').matches ? 70 : 650;
      const showStep = i => {
        if (run !== demoRun) return;
        scanLabel.textContent = steps[i];
        status.textContent = steps[i];
        badge.textContent = 'Демо · ' + (i + 1) + ' / 3';
      };
      showStep(0);
      [1, 2].forEach(i => demoTimers.push(setTimeout(() => showStep(i), interval * i)));
      demoTimers.push(setTimeout(() => {
        if (run !== demoRun) return;
        setAiResult(result.code, result.risk, result.riskTxt, result.title,
          'Сценарий по запросу «' + query + '».\n\n' + result.desc,
          result.srv, result.time, result.price, true);
        overlay.classList.remove('scanning');
        document.getElementById('aiResultCard').setAttribute('aria-busy', 'false');
        document.getElementById('aiCustomInput').disabled = false;
        button.disabled = false;
        button.textContent = 'Разобрать ещё';
        badge.textContent = 'AI-инженер · Демо';
        status.textContent = 'Техкарта готова. Можно изменить запрос или перенести работы в смету.';
        demoTimers = [];
      }, interval * steps.length));
    }

    if (isStaticDemo) {
      const badge = document.getElementById('aiModelBadge');
      badge.textContent = 'AI-инженер · Демо';
      badge.style.color = 'var(--gold)';
      const input = document.getElementById('aiCustomInput');
      input.maxLength = 500;
      input.placeholder = 'Например: стук на горячую или течёт вилка…';
      const note = document.createElement('p');
      note.id = 'aiDemoNote';
      note.textContent = 'Сценарная демонстрация: ответы и цены — примеры, а не результат диагностики.';
      note.style.cssText = 'font-size:12px;line-height:1.6;color:var(--text-muted);margin-top:12px';
      input.setAttribute('aria-describedby', note.id);
      input.parentElement.after(note);
      const progress = document.createElement('p');
      progress.id = 'aiDemoProgress';
      progress.setAttribute('role', 'status');
      progress.setAttribute('aria-live', 'polite');
      progress.style.cssText = 'font-size:13px;line-height:1.6;color:var(--gold);min-height:2.5em;margin-top:8px';
      note.after(progress);
      window.addEventListener('pagehide', cancelDemoAnalysis);
    }

    async function runAiAnalysis(){
      if(config.aiMode==='off')return;
      const input=document.getElementById('aiCustomInput'),q=input.value.trim();
      if(!q||q.length>500){input.focus();return;}
      if(isStaticDemo){runScriptedAnalysis(q);return;}
      const version=++aiRequestVersion;
      if(!aiOnline){setAiResult('#OFFLINE','risk-yellow','Недоступно','ИИ не подключён','Обратитесь к специалисту. Онлайн-анализ пока недоступен.','Индивидуальная консультация','Уточняется','Уточняется',true);return;}
      const overlay=document.getElementById('aiScanOverlay');overlay.classList.add('scanning');
      try{
        const response=await fetch(new URL('api/diagnose',document.baseURI),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({query:q,division:currentDiv,mode:currentAiModeKey}),signal:AbortSignal.timeout(45000)});
        if(!response.ok)throw Error('AI unavailable');
        const d=await response.json();if(version!==aiRequestVersion)return;
        setAiResult(d.code||'#AI', ['risk-green','risk-yellow','risk-red'].includes(d.riskClass)?d.riskClass:'risk-yellow',d.riskText||'Предварительная консультация',d.title||'Рекомендация',String(d.desc||'')+'\n'+String(d.advice||''),d.service||'Индивидуальный расчёт','После осмотра','После согласования',true);
      }catch(e){if(version===aiRequestVersion)setAiResult('#OFFLINE','risk-yellow','Недоступно','Не удалось получить ответ','Повторите позже или обратитесь к специалисту.','Индивидуальный расчёт','Уточняется','Уточняется',true);}
      finally{if(version===aiRequestVersion)overlay.classList.remove('scanning')}
    }

    // Поддержка нажатия Enter в поле ИИ
    const customInp = document.getElementById('aiCustomInput');
    if (customInp) {
      customInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') runAiAnalysis();
      });
    }

    function applyAiToCalc() {
      const service=document.getElementById('aiResService').textContent.trim().toLowerCase();
      const matches=[...document.querySelectorAll('.service-check-row')].filter(e=>e.dataset.name.toLowerCase()===service);
      const status=document.getElementById('calcFeedback');
      if(matches.length===1 && aiOnline){
        matches[0].classList.add('checked');matches[0].setAttribute('aria-pressed','true');recalc();
        status.textContent='Добавлена совпадающая услуга. Проверьте смету.';
      }else{
        status.textContent='Для этой рекомендации нужен индивидуальный расчёт. Выберите работы вручную.';
      }
      document.getElementById('calcSec').scrollIntoView({behavior:scrollMode()});
    }

    // Отрисовка проектов: для флагманского кейса (idx === 0) внедрен интерактивный слайдер «До / После»
    function renderProjects(list) {
      const c = document.getElementById('projectsGrid');
      c.innerHTML = '';
      list.forEach((p, idx) => {
        const plate = document.createElement('article');
        plate.className = 'chamfer-box project-card';

        let visualHtml = '';
        if (idx === 0) {
          // Интерактивный До / После слайдер для флагманского проекта
          visualHtml = `
            <div class="ba-slider-container" id="baContainer_${idx}">
              <img loading="lazy" decoding="async" class="ba-img-after" id="projImg_${idx}" src="${p.photos[0]}" alt="${p.name} - После">
              <img loading="lazy" decoding="async" class="ba-img-before" id="baImgBefore_${idx}" src="${p.photos[1]}" alt="${p.name} - До">
              <div class="ba-divider-line" id="baLine_${idx}"></div>
              <div class="ba-handle" id="baHandle_${idx}">❮❯</div>
              <span class="ba-tag-before" id="baTagBefore_${idx}">ДО // СТОК</span>
              <span class="ba-tag-after" id="baTagAfter_${idx}">ПОСЛЕ // КАСТОМ</span>
            </div>
            <div class="proj-tabs" style="position:static; padding:8px 12px; background:#0b0d14; border-bottom:1px solid var(--border-steel); display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:10px; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.04em;">← Тяните ползунок →</span>
              <div style="display:flex; gap:4px;">
                <button class="proj-tab-btn active" onclick="swapPhoto(${idx}, 0, this, '${p.photos[0]}')">Слайдер До/После</button>
                <button class="proj-tab-btn" onclick="swapPhoto(${idx}, 1, this, '${p.photos[1]}')">Сток</button>
                <button class="proj-tab-btn" onclick="swapPhoto(${idx}, 2, this, '${p.photos[2]}')">Узлы</button>
              </div>
            </div>
          `;
        } else {
          // Классическая галерея с вкладками
          visualHtml = `
            <div class="project-pic-box">
              <img loading="lazy" decoding="async" id="projImg_${idx}" src="${p.photos[0]}" alt="${p.name}">
              <div class="proj-tabs">
                <button class="proj-tab-btn active" onclick="swapPhoto(${idx}, 0, this, '${p.photos[0]}')">Общий</button>
                <button class="proj-tab-btn" onclick="swapPhoto(${idx}, 1, this, '${p.photos[1]}')">Стапель</button>
                <button class="proj-tab-btn" onclick="swapPhoto(${idx}, 2, this, '${p.photos[2]}')">Узлы</button>
              </div>
            </div>
          `;
        }

        plate.innerHTML = `
          ${visualHtml}
          <div class="project-body">
            <div>
              <div style="font-family:var(--font-cond); color:var(--primary); font-size:11px; text-transform:uppercase;">${p.cat}</div>
              <h3 style="font-family:var(--font-display); font-size:17px; text-transform:uppercase; margin:4px 0 6px;">${p.name}</h3>
              <p style="font-size:12px; color:var(--text-muted);">${p.desc}</p>
            </div>
            <table class="spec-table">
              ${p.specs.map(s => `<tr><td>${s[0]}</td><td>${s[1]}</td></tr>`).join('')}
            </table>
            <button class="action-btn btn-primary" style="width:100%; font-size:12px; padding:10px;" onclick="document.getElementById('calcSec').scrollIntoView({behavior:'smooth'})">
              Рассчитать похожий проект ❯
            </button>
          </div>
        `;
        c.appendChild(plate);

        if (idx === 0) {
          initBeforeAfterSlider(idx);
        }
      });
    }

    // Инициализация сенсорного/мышиного слайдера До / После с обрезкой через clip-path
    function initBeforeAfterSlider(idx) {
      const c=document.getElementById('baContainer_'+idx), before=document.getElementById('baImgBefore_'+idx), line=document.getElementById('baLine_'+idx), handle=document.getElementById('baHandle_'+idx);
      if(!c||!before||!line||!handle)return;
      let value=50, pointer=null;
      handle.tabIndex=0;handle.setAttribute('role','slider');handle.setAttribute('aria-label','Сравнение до и после');handle.setAttribute('aria-valuemin','0');handle.setAttribute('aria-valuemax','100');
      function set(v){value=Math.max(0,Math.min(100,v));before.style.clipPath='inset(0 '+(100-value)+'% 0 0)';line.style.left=value+'%';handle.style.left=value+'%';handle.setAttribute('aria-valuenow',String(Math.round(value)));const l=document.getElementById('baTagBefore_'+idx),r=document.getElementById('baTagAfter_'+idx);if(l)l.style.opacity=value<12?'0':'1';if(r)r.style.opacity=value>88?'0':'1';}
      function move(e){const r=c.getBoundingClientRect();if(r.width&&before.style.display!=='none')set((e.clientX-r.left)/r.width*100)}
      c.addEventListener('pointerdown',e=>{if(before.style.display==='none'||e.button>0)return;pointer=e.pointerId;c.setPointerCapture(pointer);move(e)});
      c.addEventListener('pointermove',e=>{if(pointer===e.pointerId)move(e)});
      for(const type of ['pointerup','pointercancel','lostpointercapture'])c.addEventListener(type,()=>{pointer=null});
      handle.addEventListener('keydown',e=>{const values={ArrowLeft:value-5,ArrowDown:value-5,ArrowRight:value+5,ArrowUp:value+5,Home:0,End:100};if(e.key in values){e.preventDefault();set(values[e.key])}});
      set(50);
    }

    function swapPhoto(pIdx, tIdx, btn, url) {
      const img = document.getElementById(`projImg_${pIdx}`);
      const beforeImg = document.getElementById(`baImgBefore_${pIdx}`);
      const line = document.getElementById(`baLine_${pIdx}`);
      const handle = document.getElementById(`baHandle_${pIdx}`);
      const tagBefore = document.getElementById(`baTagBefore_${pIdx}`);
      const tagAfter = document.getElementById(`baTagAfter_${pIdx}`);
      const container = document.getElementById(`baContainer_${pIdx}`);

      if (pIdx === 0 && beforeImg && line && handle) {
        if (tIdx === 0) {
          // Режим слайдера До / После
          if (img) img.src = url;
          beforeImg.style.display = 'block';
          line.style.display = 'block';
          handle.style.display = 'flex';
          if (tagBefore) {
            tagBefore.style.display = 'block';
            tagBefore.style.opacity = '1';
            tagBefore.style.transform = 'translateX(0)';
          }
          if (tagAfter) {
            tagAfter.style.display = 'block';
            tagAfter.style.opacity = '1';
            tagAfter.style.transform = 'translateX(0)';
          }
          if (container) container.style.cursor = 'ew-resize';
        } else {
          // Одиночное фото (Сток или Узлы)
          if (img) img.src = url;
          beforeImg.style.display = 'none';
          line.style.display = 'none';
          handle.style.display = 'none';
          if (tagBefore) tagBefore.style.display = 'none';
          if (tagAfter) tagAfter.style.display = 'none';
          if (container) container.style.cursor = 'default';
        }
      } else {
        if (img) img.src = url;
      }
      btn.parentElement.querySelectorAll('.proj-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }

    function renderSubclasses(subs) {
      const c = document.getElementById('subclassContainer');
      c.innerHTML = '';
      const saved = divisionState.get(currentDiv);
      const chosen = subs.find(x=>x.name===saved?.subclass) || subs[0];
      currentMult = chosen.mult; selectedSubclassName = chosen.name;
      subs.forEach(s => {
        const opt = document.createElement('button');
        opt.type='button'; opt.className='subclass-item'+(s===chosen?' active':'');
        opt.setAttribute('aria-pressed',String(s===chosen));
        opt.innerHTML = `<strong>${s.name}</strong><span style="font-size:11px;color:var(--gold);">Выбрать ❯</span>`;
        opt.onclick=()=>{
          c.querySelectorAll('.subclass-item').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});
          opt.classList.add('active');opt.setAttribute('aria-pressed','true');
          currentMult=s.mult;selectedSubclassName=s.name;recalc();
        };
        c.appendChild(opt);
      });
    }
    function renderCalcServices(services) {
      const c=document.getElementById('calcServicesList');c.innerHTML='';
      const selected=new Set(divisionState.get(currentDiv)?.selected||[]);
      services.forEach((srv,idx)=>{
        const item=document.createElement('button');item.type='button';
        item.className='service-check-row'+(selected.has(srv.name)?' checked':'');
        item.dataset.price=srv.price;item.dataset.days=srv.days;item.dataset.name=srv.name;item.dataset.serviceId=currentDiv+'-'+idx;
        item.setAttribute('aria-pressed',String(selected.has(srv.name)));
        item.innerHTML=`<span>${srv.name}</span><span style="font-family:var(--font-cond);color:var(--gold);font-weight:700;">${srv.price.toLocaleString('ru-RU')} ₽</span>`;
        item.onclick=()=>{item.classList.toggle('checked');item.setAttribute('aria-pressed',String(item.classList.contains('checked')));recalc()};
        c.appendChild(item);
      });
    }

    // Живой счетчик одометра в смете
    let currentTotalValue = 0;
    function animateTotalDisplay(target) {
      const display=document.getElementById('calcTotalDisplay');
      cancelAnimationFrame(totalAnimation);
      calculatedTotal=target;
      const start=currentTotalValue;
      const render=value=>{currentTotalValue=value;display.innerText=value.toLocaleString('ru-RU')+' ₽'};
      if(reducedMotion()||start===target){render(target);return;}
      let started=null;
      function step(ts){
        if(started===null)started=ts;
        const t=Math.min((ts-started)/280,1);
        render(Math.round(start+(target-start)*(1-Math.pow(1-t,3))));
        if(t<1)totalAnimation=requestAnimationFrame(step);
      }
      totalAnimation=requestAnimationFrame(step);
    }

    function recalc() {
      let base = 0;
      let days = 0;
      document.querySelectorAll('.service-check-row.checked').forEach(it => {
        base += parseInt(it.dataset.price, 10);
        days += parseInt(it.dataset.days, 10);
      });
      const total = Math.round(base * currentMult);
      animateTotalDisplay(total);

      document.getElementById('calcDaysDisplay').innerText = days > 0
        ? `Срок в цеху: ~${Math.max(1, days)} раб. дн.`
        : 'Отметьте необходимые позиции в списке';
    }

    // Отправка заявки в Telegram или WhatsApp с валидацией телефона
    function validPhone(value){const t=value.trim(),digits=t.replace(/\D/g,'');return /^\+?[\d\s().-]+$/.test(t)&&digits.length>=10&&digits.length<=15}
    async function submitLead(payload,status,button){
      if(!leadEnabled){status.textContent='Демонстрация: приём заявок ещё не подключён. Ничего не отправлено.';return false}
      if(!document.getElementById(payload.kind==='import'?'importConsent':'calcConsent')?.checked){status.textContent='Подтвердите согласие на обработку контактных данных.';return false}
      button.disabled=true;
      try{
        const res=await fetch(new URL('api/leads',document.baseURI),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,consent:true}),signal:AbortSignal.timeout(15000)});
        if(!res.ok)throw Error('failed');const data=await res.json();if(data.accepted!==true)throw Error('failed');
        status.textContent='Заявка принята. Номер: '+data.id;return true;
      }catch(e){status.textContent='Не удалось подтвердить получение заявки. Повторите позже.';return false}finally{button.disabled=false}
    }
    async function sendOrder(channel){
      const phone=document.getElementById('clientPhone'),model=document.getElementById('clientBikeModel'),status=document.getElementById('calcFeedback');
      const selected=[...document.querySelectorAll('.service-check-row.checked')];
      if(!selected.length){status.textContent='Выберите хотя бы одну услугу.';return}
      if(!model.value.trim()){status.textContent='Укажите марку и модель.';model.focus();return}
      if(!validPhone(phone.value)){status.textContent='Укажите корректный телефон (10–15 цифр).';phone.focus();return}
      const payload={kind:'service',division:currentDiv,subclass:selectedSubclassName,model:model.value.trim(),contact:phone.value.trim(),service_ids:selected.map(e=>e.dataset.serviceId),details:'',estimated_total:calculatedTotal};
      await submitLead(payload,status,document.getElementById('calcSend'));
    }

    // Инициализация при загрузке

    // =========================================================================
    // SCROLL REVEAL OBSERVER (АНИМАЦИЯ ПОДТЯГИВАНИЯ СНИЗУ)
    // =========================================================================
    let scrollObserver = null;

    function initScrollReveal() {
      if ('IntersectionObserver' in window) {
        scrollObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              scrollObserver.unobserve(entry.target);
            }
          });
        }, {
          threshold: 0.08,
          rootMargin: '0px 0px -30px 0px'
        });

        document.querySelectorAll('.reveal-up').forEach(el => {
          const rect = el.getBoundingClientRect();
          // Если элемент уже в зоне видимости первого экрана
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.classList.add('revealed');
          } else {
            scrollObserver.observe(el);
          }
        });
      } else {
        // Фоллбэк для старых браузеров
        document.querySelectorAll('.reveal-up').forEach(el => el.classList.add('revealed'));
      }
    }

    function observeNewElements(containerSelector, itemSelector) {
      setTimeout(() => {
        const container = document.querySelector(containerSelector);
        if (!container) return;
        const items = container.querySelectorAll(itemSelector);
        items.forEach((item, idx) => {
          item.classList.add('reveal-up');
          item.style.transitionDelay = `${idx * 0.08}s`;
          if (scrollObserver) {
            const rect = item.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
              item.classList.add('revealed');
            } else {
              scrollObserver.observe(item);
            }
          } else {
            item.classList.add('revealed');
          }
        });
      }, 30);
    }



    // MOTO IMPORT: независимая навигация, сравнение и формирование заявки.
    function openMotoImport(fromHistory=false){
      toggleMenu(false);setView('import');if(!fromHistory)routeHash('#importSec');
      requestAnimationFrame(()=>{if(location.hash==='#importRequest')document.getElementById('importRequest').scrollIntoView();else window.scrollTo({top:0,behavior:'instant'})});
    }
    function syncMotoImportRoute(){
      const hash=location.hash;
      if(hash==='#importSec'||hash==='#importRequest'||(!hash&&initialRoute==='import')){openMotoImport(true);return}
      if(hash==='#federation'||(!hash&&initialRoute==='federation')){showFederationView(true);return}
      setView('workshop');
      const id=hash.slice(1);
      if(['servicesSec','aiSec','projectsSec','calcSec'].includes(id))requestAnimationFrame(()=>document.getElementById(id).scrollIntoView());
      else if(hash==='#workshop')window.scrollTo(0,0);
    }
    window.addEventListener('hashchange',syncMotoImportRoute);window.addEventListener('popstate',syncMotoImportRoute);

    (function initMotoImport() {
      const range = document.getElementById('importRange');
      const frame = document.getElementById('importCompare');
      range.addEventListener('input', () => frame.style.setProperty('--import-split', range.value + '%'));
      const form = document.getElementById('importRequest');
      const draft = document.getElementById('importDraft');
      const result = document.getElementById('importResult');
      const status = document.getElementById('importStatus');
      form.addEventListener('submit', event => {
        event.preventDefault();
        const data = new FormData(form);
        if(!String(data.get('model')||'').trim()&&!String(data.get('details')||'').trim()){status.textContent='Укажите модель или опишите пожелания.';form.elements.model.focus();result.hidden=true;return;}
        if(!validPhone(String(data.get('contact')||''))){status.textContent='Укажите корректный телефон.';form.elements.contact.focus();result.hidden=true;return;}
        const val = key => String(data.get(key) || '').trim() || 'Не указано';
        draft.value = ['Здравствуйте! Запрос на подбор мотоцикла — МОТО-АЛЬЯНС КУБАНЬ.',
          'Марка и модель: ' + val('model'), 'Страна: ' + val('country'),
          'Цель: ' + val('purpose'), 'Бюджет, ₽: ' + val('budget'),
          'Год / состояние: ' + val('condition'), 'Контакт: ' + val('contact'),
          'Пожелания: ' + val('details')].join('\n');
        result.hidden = false;
        status.textContent = 'Запрос подготовлен. Проверьте данные перед отправкой.';
        draft.focus();
      });
      document.getElementById('importCopy').addEventListener('click', async () => {
        try {
          if (!navigator.clipboard || !window.isSecureContext) throw new Error('clipboard unavailable');
          await navigator.clipboard.writeText(draft.value);
          status.textContent = 'Текст скопирован.';
        } catch (error) {
          draft.focus(); draft.select();
          status.textContent = 'Выделили текст — скопируйте его вручную.';
        }
      });
      document.getElementById('importSend').addEventListener('click',async ()=>{
        const d=new FormData(form),contact=String(d.get('contact')||'');
        if(!validPhone(contact)){status.textContent='Укажите корректный телефон.';return;}
        if(!String(d.get('model')||'').trim()&&!String(d.get('details')||'').trim()){status.textContent='Укажите модель или пожелания.';return;}
        await submitLead({kind:'import',contact,model:String(d.get('model')||''),details:draft.value.slice(0,2000)},status,document.getElementById('importSend'));
      });
    })();

    switchDivision(initialRoute==='cross'?'cross':'custom');
    initScrollReveal();toggleMenu(false);
    syncMotoImportRoute();
    if(config.aiMode==='off'){
      document.querySelectorAll('#aiSec,[href="#aiSec"],[onclick*="aiSec"]').forEach(e=>e.hidden=true);
    }
    const demoNotice=document.getElementById('demoNotice');
    if(config.contentApproved===true)demoNotice.hidden=true;
    async function readCapabilities(){
      if(isStaticDemo)return;
      try{const response=await fetch(new URL('api/status',document.baseURI),{cache:'no-store',signal:AbortSignal.timeout(5000)});if(!response.ok)return;const data=await response.json();leadEnabled=data.leads_enabled===true;aiOnline=data.ai_enabled===true&&config.aiMode==='online';}
      catch(e){}
    }
    readCapabilities();
  