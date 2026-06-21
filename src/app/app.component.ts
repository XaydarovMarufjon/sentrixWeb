import { AfterViewInit, Component, Inject, OnDestroy, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

type Language = 'uz' | 'ru' | 'en';

type Translation = Partial<Record<Language, string>>;

const TRANSLATIONS: Record<string, Translation> = {
  "Imkoniyatlar": { ru: "Возможности", en: "Features" },
  "Arxitektura": { ru: "Архитектура", en: "Architecture" },
  "Deploy": { ru: "Развертывание", en: "Deploy" },
  "Tizim": { ru: "Система", en: "System" },
  "Xavfsizlik": { ru: "Безопасность", en: "Security" },
  "Narxlar": { ru: "Тарифы", en: "Pricing" },
  "Biz haqimizda": { ru: "О нас", en: "About" },
  "Yuklab olish": { ru: "Скачать", en: "Download" },
  "Demo so'rash": { ru: "Запросить демо", en: "Request demo" },
  "Demo so'rash →": { ru: "Запросить демо →", en: "Request demo →" },
  "Offline SOC stack": { ru: "Offline SOC стек", en: "Offline SOC stack" },
  "— air-gapped monitoring platformasi": { ru: "— платформа мониторинга для изолированных сетей", en: "— air-gapped monitoring platform" },
  "Ichki tarmoq va internet trafigini 24/7 kuzatadigan hushyor tizim — hujum, zaiflik va shubhali harakatni real vaqtda aniqlaydi. Eng katta qulaylik: butunlay internetsiz, 100% o'z serveringizda ishlay oladi.": {
    ru: "Бдительная система, которая 24/7 следит за внутренним и интернет-трафиком — выявляет атаки, уязвимости и подозрительную активность в реальном времени. Главное удобство: может работать полностью без интернета, на 100% на вашем сервере.",
    en: "A vigilant system that monitors internal and internet traffic 24/7 — detecting attacks, vulnerabilities, and suspicious activity in real time. The biggest advantage: it can run fully offline, 100% on your own server."
  },
  "Deploy jarayoni": { ru: "Процесс развертывания", en: "Deployment flow" },
  "Bepul demo olish →": { ru: "Получить бесплатное demo →", en: "Get a free demo →" },
  "Qanday ishlaydi?": { ru: "Как это работает?", en: "How it works?" },
  "Qanday ishlaydi": { ru: "Как это работает", en: "How it works" },
  "Ichki + internet trafik nazorati · Ma'lumot 100% sizda · Internetsiz ishlay oladi": {
    ru: "Контроль внутреннего и интернет-трафика · Данные на 100% у вас · Может работать без интернета",
    en: "Internal + internet traffic monitoring · Data 100% yours · Can run fully offline"
  },
  "Docker image": { ru: "Docker image", en: "Docker images" },
  "Internet talabi": { ru: "Требований к интернету", en: "Internet required" },
  "Monitoring": { ru: "Мониторинг", en: "Monitoring" },
  "Ma'lumot sizda": { ru: "Данные у вас", en: "Your data stays" },
  "sentriX Overview": { ru: "sentriX Overview", en: "sentriX Overview" },
  "AIR-GAP READY": { ru: "AIR-GAP READY", en: "AIR-GAP READY" },
  "Wazuh alertlar": { ru: "Алерты Wazuh", en: "Wazuh alerts" },
  "oxirgi 1 soat": { ru: "за последний час", en: "last 1 hour" },
  "Tahdid tarixi": { ru: "История угроз", en: "Threat history" },
  "Production tayyorlik": { ru: "Готовность к production", en: "Production readiness" },
  "sentriX offline bundle ichiga Docker image'lar, loyiha konfiguratsiyasi, Suricata ET Open qoidalari, Grafana OpenSearch plagini va Wazuh sertifikatlari tayyorlanadi.": {
    ru: "В offline bundle sentriX включаются Docker images, конфигурация проекта, правила Suricata ET Open, плагин Grafana OpenSearch и сертификаты Wazuh.",
    en: "The sentriX offline bundle includes Docker images, project configuration, Suricata ET Open rules, the Grafana OpenSearch plugin, and Wazuh certificates."
  },
  "Himoya qatlamlari": { ru: "Уровни защиты", en: "Protection layers" },
  "Offline SOC uchun kerakli asosiy qatlamlar": { ru: "Ключевые уровни для offline SOC", en: "Core layers for an offline SOC" },
  "sentriX alohida ochiq kodli vositalarni tayyorlangan, sozlangan va tekshiriladigan monitoring mahsulotiga birlashtiradi.": {
    ru: "sentriX объединяет отдельные open-source инструменты в подготовленный, настроенный и проверяемый продукт мониторинга.",
    en: "sentriX combines separate open-source tools into a prepared, configured, and verifiable monitoring product."
  },
  "Host · HIDS": { ru: "Host · HIDS", en: "Host · HIDS" },
  "Wazuh — host himoyasi": { ru: "Wazuh — защита хостов", en: "Wazuh — host protection" },
  "Agent loglari, FIM, konfiguratsiya nazorati va xavfsizlik alertlari Wazuh Manager va Indexer orqali yig'iladi.": {
    ru: "Логи агентов, FIM, контроль конфигурации и security alert'ы собираются через Wazuh Manager и Indexer.",
    en: "Agent logs, FIM, configuration checks, and security alerts are collected through Wazuh Manager and Indexer."
  },
  "Network · NIDS": { ru: "Network · NIDS", en: "Network · NIDS" },
  "Suricata — tarmoq IDS": { ru: "Suricata — сетевой IDS", en: "Suricata — network IDS" },
  "Port mirror/SPAN interfeysidan trafikni tinglaydi, ET Open qoidalari bilan alertlarni Wazuh oqimiga qo'shadi.": {
    ru: "Слушает трафик с port mirror/SPAN интерфейса и добавляет alert'ы по правилам ET Open в поток Wazuh.",
    en: "Listens to traffic from a port mirror/SPAN interface and adds ET Open rule alerts into the Wazuh flow."
  },
  "Vulnerability": { ru: "Уязвимости", en: "Vulnerability" },
  "Nuclei — zaiflik skani": { ru: "Nuclei — сканирование уязвимостей", en: "Nuclei — vulnerability scanning" },
  "Nuclei skan natijalari PostgreSQL'ga yoziladi; dashboard critical/high CVE va severity taqsimotini ko'rsatadi.": {
    ru: "Результаты сканирования Nuclei записываются в PostgreSQL; dashboard показывает critical/high CVE и распределение по severity.",
    en: "Nuclei scan results are stored in PostgreSQL; the dashboard shows critical/high CVEs and severity distribution."
  },
  "Alerting · Local": { ru: "Alerting · локально", en: "Alerting · Local" },
  "Grafana alert receiver": { ru: "Grafana alert receiver", en: "Grafana alert receiver" },
  "Wazuh, Suricata va host RAM alertlari lokal webhook orqali qabul qilinib,": {
    ru: "Алерты Wazuh, Suricata и host RAM принимаются через локальный webhook и записываются в",
    en: "Wazuh, Suricata, and host RAM alerts are received through a local webhook and written to"
  },
  "ga yoziladi.": { ru: ".", en: "." },
  "Single pane of glass · Grafana": { ru: "Единое окно · Grafana", en: "Single pane of glass · Grafana" },
  "sentriX Overview — hammasi bitta oynada": { ru: "sentriX Overview — всё в одном окне", en: "sentriX Overview — everything in one view" },
  "Prometheus metrikasi, Wazuh/Suricata alertlari va Nuclei topilmalari uchta datasource'dan bitta boshqaruv paneliga chiqadi: DANGER ZONE, service health, threat history, CVE, agentlar va loglar.": {
    ru: "Метрики Prometheus, алерты Wazuh/Suricata и находки Nuclei из трех datasource выводятся в единую панель: DANGER ZONE, service health, threat history, CVE, агенты и логи.",
    en: "Prometheus metrics, Wazuh/Suricata alerts, and Nuclei findings from three datasources are shown in one dashboard: DANGER ZONE, service health, threat history, CVEs, agents, and logs."
  },
  "Ma'lumot oqimi": { ru: "Поток данных", en: "Data flow" },
  "Sensorlardan lokal dashboardgacha": { ru: "От сенсоров до локального dashboard", en: "From sensors to the local dashboard" },
  "Grafana uchta datasource bilan ishlaydi: Wazuh Indexer/OpenSearch, Prometheus va PostgreSQL. Tashqi servisga ma'lumot yuborilmaydi.": {
    ru: "Grafana работает с тремя datasource: Wazuh Indexer/OpenSearch, Prometheus и PostgreSQL. Данные не отправляются во внешние сервисы.",
    en: "Grafana works with three datasources: Wazuh Indexer/OpenSearch, Prometheus, and PostgreSQL. No data is sent to external services."
  },
  "— eve.json va wazuh-alerts.json orqali": { ru: "— через eve.json и wazuh-alerts.json", en: "— through eve.json and wazuh-alerts.json" },
  "— wazuh-alerts-* OpenSearch datasource": { ru: "— wazuh-alerts-* OpenSearch datasource", en: "— wazuh-alerts-* OpenSearch datasource" },
  "— CPU, RAM, disk va servis health": { ru: "— CPU, RAM, диск и service health", en: "— CPU, RAM, disk, and service health" },
  "— nuclei_results va CVE findings": { ru: "— nuclei_results и CVE findings", en: "— nuclei_results and CVE findings" },
  "— lokal webhook va /var/log/alerts.log": { ru: "— локальный webhook и /var/log/alerts.log", en: "— local webhook and /var/log/alerts.log" },
  "— Grafana'ni LAN uchun :13000 portga chiqaradi": { ru: "— публикует Grafana в LAN на порту :13000", en: "— exposes Grafana to the LAN on port :13000" },
  "Production deploy": { ru: "Production развертывание", en: "Production deploy" },
  "Internetli tayyorgarlik, keyin to'liq offline ish": { ru: "Подготовка онлайн, затем полностью offline работа", en: "Online preparation, then fully offline operation" },
  "sentriX ikki bosqichli model bilan sotuvga tayyorlanadi: online mashinada bundle yaratiladi, offline serverda esa shu bundle tekshirilib restore qilinadi.": {
    ru: "sentriX готовится к продаже по двухэтапной модели: bundle создается на online машине, затем проверяется и восстанавливается на offline сервере.",
    en: "sentriX is prepared for sale with a two-stage model: the bundle is created on an online machine, then verified and restored on the offline server."
  },
  "Online mashinada stack tayyorlanadi": { ru: "Стек готовится на online машине", en: "Prepare the stack on an online machine" },
  "Docker image'lar, Grafana OpenSearch plagini, Suricata ET Open qoidalari va loyiha konfiguratsiyalari cache qilinadi. Kerak bo'lsa": {
    ru: "Docker images, плагин Grafana OpenSearch, правила Suricata ET Open и конфигурации проекта кешируются. При необходимости",
    en: "Docker images, the Grafana OpenSearch plugin, Suricata ET Open rules, and project configuration are cached. If needed,"
  },
  "bilan ruleset yangilanadi.": { ru: "обновляет ruleset.", en: "updates the ruleset." },
  "Offline bundle yaratiladi": { ru: "Создается offline bundle", en: "Create the offline bundle" },
  "image'larni": { ru: "сохраняет images в", en: "saves images to" },
  "ga saqlaydi, loyiha fayllarini qadoqlaydi va": { ru: ", упаковывает файлы проекта и создает", en: ", packages project files, and creates" },
  "hamda SHA-256 faylini chiqaradi.": { ru: "и SHA-256 файл.", en: "and the SHA-256 file." },
  "Offline serverda restore qilinadi": { ru: "Restore на offline сервере", en: "Restore on the offline server" },
  "Docker image'larni yuklaydi, loyihani": { ru: "загружает Docker images, распаковывает проект в", en: "loads Docker images, extracts the project to" },
  "ga ochadi,": { ru: ",", en: "," },
  "ni sozlaydi, Wazuh sertifikatlarini tayyorlaydi va compose stacklarni ishga tushiradi.": {
    ru: "настраивает, готовит сертификаты Wazuh и запускает compose stack'и.",
    en: "configures it, prepares Wazuh certificates, and starts the compose stacks."
  },
  "Health check va topshirish": { ru: "Health check и передача", en: "Health check and handoff" },
  ", Wazuh dashboard": { ru: ", Wazuh dashboard", en: ", Wazuh dashboard" },
  ", Wazuh indexer": { ru: ", Wazuh indexer", en: ", Wazuh indexer" },
  "va 9 ta asosiy konteyner holati tekshiriladi.": { ru: "и состояние 9 основных контейнеров проверяются.", en: "and the status of 9 core containers are checked." },
  "Minimum talablar": { ru: "Минимальные требования", en: "Minimum requirements" },
  "headless muhit": { ru: "headless среда", en: "headless environment" },
  ", 8 GB RAM tavsiya qilinadi": { ru: ", рекомендуется 8 GB RAM", en: ", 8 GB RAM recommended" },
  "20 GB+ bo'sh disk": { ru: "20 GB+ свободного диска", en: "20 GB+ free disk" },
  ", retention oshsa disk ham oshadi": { ru: ", при росте retention растет и диск", en: ", disk grows with retention" },
  "Docker 20.10+ va Compose v2": { ru: "Docker 20.10+ и Compose v2", en: "Docker 20.10+ and Compose v2" },
  "offline serverda tayyor bo'lishi kerak": { ru: "должны быть готовы на offline сервере", en: "must be ready on the offline server" },
  "Port mirror/SPAN interfeys": { ru: "интерфейс port mirror/SPAN", en: "Port mirror/SPAN interface" },
  "Suricata trafikni tinglashi uchun": { ru: "для прослушивания трафика Suricata", en: "for Suricata traffic sniffing" },
  "Bundle tayyorlash": { ru: "Подготовка bundle", en: "Prepare bundle" },
  "Image, plugin, ruleset va konfiguratsiyalar bir paketga yig'iladi.": { ru: "Images, plugin, ruleset и конфигурации собираются в один пакет.", en: "Images, plugin, ruleset, and configuration are packed into one package." },
  "Checksum bilan ko'chirish": { ru: "Передача с checksum", en: "Transfer with checksum" },
  "SCP, rsync yoki USB orqali SHA-256 tekshiruv bilan uzatiladi.": { ru: "Передается через SCP, rsync или USB с проверкой SHA-256.", en: "Transferred via SCP, rsync, or USB with SHA-256 verification." },
  "Offline ishga tushirish": { ru: "Offline запуск", en: "Offline startup" },
  "Docker load, cert generation, env sozlash va compose up bajariladi.": { ru: "Выполняются Docker load, генерация сертификатов, настройка env и compose up.", en: "Runs Docker load, certificate generation, env setup, and compose up." },
  "Lokal monitoring": { ru: "Локальный мониторинг", en: "Local monitoring" },
  "Grafana, Wazuh, Prometheus va alert loglar LAN ichida ishlaydi.": { ru: "Grafana, Wazuh, Prometheus и alert logs работают внутри LAN.", en: "Grafana, Wazuh, Prometheus, and alert logs run inside the LAN." },
  "Texnik ma'lumot": { ru: "Техническая информация", en: "Technical details" },
  "Tizim haqida": { ru: "О системе", en: "About the system" },
  "sentriX bitta Ubuntu serverga Docker Compose orqali joylashadi. Wazuh single-node steki alohida compose bilan, Grafana/Prometheus/PostgreSQL/Suricata/proxy steki esa sentriX compose bilan boshqariladi.": {
    ru: "sentriX разворачивается на одном Ubuntu server через Docker Compose. Wazuh single-node стек управляется отдельным compose, а Grafana/Prometheus/PostgreSQL/Suricata/proxy стек — compose sentriX.",
    en: "sentriX is deployed to one Ubuntu server through Docker Compose. The Wazuh single-node stack is managed by a separate compose file, while Grafana/Prometheus/PostgreSQL/Suricata/proxy are managed by the sentriX compose stack."
  },
  "2+ yadro": { ru: "2+ ядра", en: "2+ cores" },
  "(8 GB tavsiya)": { ru: "(8 GB рекомендуется)", en: "(8 GB recommended)" },
  "Disk": { ru: "Диск", en: "Disk" },
  "20 GB+ bo'sh · SSD tavsiya": { ru: "20 GB+ свободно · SSD рекомендуется", en: "20 GB+ free · SSD recommended" },
  "Tarmoq": { ru: "Сеть", en: "Network" },
  "Deployment": { ru: "Развертывание", en: "Deployment" },
  "Kirish": { ru: "Доступ", en: "Access" },
  "Manager · Indexer · Dashboard": { ru: "Manager · Indexer · Dashboard", en: "Manager · Indexer · Dashboard" },
  "Host network IDS · ET Open rules": { ru: "Host network IDS · правила ET Open", en: "Host network IDS · ET Open rules" },
  "Nuclei results va CVE findings": { ru: "Nuclei results и CVE findings", en: "Nuclei results and CVE findings" },
  "Host metrikalari va service health": { ru: "Метрики хоста и service health", en: "Host metrics and service health" },
  "Overview, logs, alerting": { ru: "Overview, логи, alerting", en: "Overview, logs, alerting" },
  "sentriX proxy va lokal UI route": { ru: "sentriX proxy и локальный UI route", en: "sentriX proxy and local UI route" },
  "Webhook alertlarni lokal logga yozadi": { ru: "Записывает webhook alert'ы в локальный лог", en: "Writes webhook alerts to a local log" },
  "Dashboard ko'rsatadi": { ru: "Dashboard показывает", en: "Dashboard shows" },
  "umumiy xavf holati": { ru: "общий статус риска", en: "overall risk state" },
  "metrikasi": { ru: "метрики", en: "metrics" },
  "alert trendi": { ru: "тренд alert'ов", en: "alert trend" },
  "IDS alertlari": { ru: "IDS alert'ы", en: "IDS alerts" },
  "severity va CVE": { ru: "severity и CVE", en: "severity and CVEs" },
  "Agentlar": { ru: "Агенты", en: "Agents" },
  "bo'yicha alertlar": { ru: "alert'ы по", en: "alerts by" },
  "Nega air-gapped": { ru: "Почему air-gapped", en: "Why air-gapped" },
  "Izolyatsiya dizaynning o'zida": { ru: "Изоляция заложена в дизайн", en: "Isolation by design" },
  "sentriX internetdan uzilgan muhitga moslangan: paket yaxlitligi tekshiriladi, servislar LAN ichida qoladi, kirish admin subnet bilan cheklanadi.": {
    ru: "sentriX адаптирован для изолированных сред: целостность пакета проверяется, сервисы остаются внутри LAN, доступ ограничивается admin subnet.",
    en: "sentriX is built for disconnected environments: package integrity is verified, services remain inside the LAN, and access is limited to the admin subnet."
  },
  "Offline bundle": { ru: "Offline bundle", en: "Offline bundle" },
  "Image, plugin, ruleset va konfiguratsiya bir paketga yig'iladi; server internetga chiqmasdan restore qilinadi.": {
    ru: "Image, plugin, ruleset и конфигурация собираются в один пакет; server восстанавливается без выхода в интернет.",
    en: "Image, plugin, ruleset, and configuration are packed together; the server is restored without internet access."
  },
  "Lokal data": { ru: "Локальные данные", en: "Local data" },
  "Wazuh indekslari, Nuclei natijalari, Prometheus metrikalari va alert loglar tashkilot serverida qoladi.": {
    ru: "Индексы Wazuh, результаты Nuclei, метрики Prometheus и alert logs остаются на сервере организации.",
    en: "Wazuh indexes, Nuclei results, Prometheus metrics, and alert logs stay on the organization's server."
  },
  "UFW sozlamasi dashboard va SSH kirishini faqat belgilangan admin tarmog'iga cheklash uchun tayyorlangan.": {
    ru: "Настройка UFW подготовлена для ограничения dashboard и SSH доступа только указанной admin network.",
    en: "The UFW setup is prepared to restrict dashboard and SSH access to the configured admin network only."
  },
  "Bundle SHA-256 bilan tekshiriladi; production topshirishda default parollar va NTP alohida hardening qilinadi.": {
    ru: "Bundle проверяется SHA-256; при production передаче default пароли и NTP проходят отдельный hardening.",
    en: "The bundle is verified with SHA-256; default passwords and NTP are hardened separately during production handoff."
  },
  "Tashkilotingizga mos variant": { ru: "Вариант под вашу организацию", en: "A plan that fits your organization" },
  "sentriX paketlari infratuzilma hajmi, offline yangilanish chastotasi va qo'llab-quvvatlash darajasiga qarab shakllanadi.": {
    ru: "Пакеты sentriX формируются по размеру инфраструктуры, частоте offline обновлений и уровню поддержки.",
    en: "sentriX packages are shaped by infrastructure size, offline update frequency, and support level."
  },
  "Pilot": { ru: "Пилот", en: "Pilot" },
  "Demo deploy": { ru: "Демо-развертывание", en: "Demo deploy" },
  "Mavjud tarmoq topologiyangizga moslab 1 serverda ishchi demo tayyorlanadi.": {
    ru: "Рабочее demo готовится на 1 сервере с учетом вашей сетевой топологии.",
    en: "A working demo is prepared on one server based on your network topology."
  },
  "Demo": { ru: "Демо", en: "Demo" },
  "/ kelishuv asosida": { ru: "/ по договоренности", en: "/ by agreement" },
  "Arxitektura va talablarni ko'rib chiqish": { ru: "Анализ архитектуры и требований", en: "Architecture and requirements review" },
  "Wazuh, Suricata, Grafana ishchi ko'rinishi": { ru: "Рабочий вид Wazuh, Suricata, Grafana", en: "Working Wazuh, Suricata, Grafana view" },
  "Dashboard va log oqimlarini namoyish qilish": { ru: "Демонстрация dashboard и потоков логов", en: "Dashboard and log flow demonstration" },
  "Production baholash xulosasi": { ru: "Production assessment summary", en: "Production assessment summary" },
  "Tavsiya etiladi": { ru: "Рекомендуется", en: "Recommended" },
  "Production": { ru: "Production", en: "Production" },
  "On-premise litsenziya": { ru: "On-premise лицензия", en: "On-premise license" },
  "Air-gapped serverga to'liq offline bundle, restore va boshlang'ich hardening bilan topshiriladi.": {
    ru: "Передается на air-gapped server с полным offline bundle, restore и начальным hardening.",
    en: "Delivered to the air-gapped server with a full offline bundle, restore, and initial hardening."
  },
  "So'rov": { ru: "По запросу", en: "On request" },
  "/ tashkilot hajmiga qarab": { ru: "/ по размеру организации", en: "/ based on organization size" },
  "Offline bundle va SHA-256 topshirish": { ru: "Передача offline bundle и SHA-256", en: "Offline bundle and SHA-256 delivery" },
  "Wazuh, Suricata, Prometheus, Grafana sozlash": { ru: "Настройка Wazuh, Suricata, Prometheus, Grafana", en: "Wazuh, Suricata, Prometheus, Grafana setup" },
  "Nuclei PostgreSQL datasource integratsiyasi": { ru: "Интеграция Nuclei PostgreSQL datasource", en: "Nuclei PostgreSQL datasource integration" },
  "Operator uchun topshirish hujjati": { ru: "Документ передачи для оператора", en: "Operator handoff document" },
  "Narx so'rash": { ru: "Запросить цену", en: "Request pricing" },
  "Qo'llab-quvvatlash": { ru: "Поддержка", en: "Support" },
  "Managed support": { ru: "Сопровождение", en: "Managed support" },
  "Offline yangilanish paketlari, incident response yordami va operatorlarni o'qitish.": {
    ru: "Offline пакеты обновлений, помощь incident response и обучение операторов.",
    en: "Offline update packages, incident response support, and operator training."
  },
  "SLA": { ru: "SLA", en: "SLA" },
  "/ shartnoma asosida": { ru: "/ по договору", en: "/ by contract" },
  "SLA bilan kafolatlangan qo'llab-quvvatlash": { ru: "Гарантированная поддержка по SLA", en: "SLA-backed support" },
  "Suricata ruleset va dashboard yangilanishlari": { ru: "Обновления Suricata ruleset и dashboard", en: "Suricata ruleset and dashboard updates" },
  "Incident tekshirish va log tahlili yordami": { ru: "Помощь с incident review и анализом логов", en: "Incident review and log analysis support" },
  "Operator treningi va kengaytirish rejasi": { ru: "Тренинг операторов и план расширения", en: "Operator training and expansion plan" },
  "Air-gapped · on-premise": { ru: "Air-gapped · on-premise", en: "Air-gapped · on-premise" },
  "Ma'lumot 100% lokal qoladi": { ru: "Данные на 100% остаются локально", en: "Data stays 100% local" },
  "Har bir reja bepul demo bilan": { ru: "Каждый план начинается с демо", en: "Every plan starts with a demo" },
  "Demo, litsenziya va support hajmi tashkilot infratuzilmasiga qarab aniqlanadi": {
    ru: "Размер demo, лицензии и support определяется инфраструктурой организации.",
    en: "Demo, license, and support scope are defined by the organization's infrastructure."
  },
  "Kiberxavfsizlik markazi": { ru: "Центр кибербезопасности", en: "Cybersecurity Center" },
  "SX": { ru: "SX", en: "SX" },
  "sentriX product team": { ru: "Команда продукта sentriX", en: "sentriX product team" },
  "Mahsulot egasi": { ru: "Владелец продукта", en: "Product owner" },
  "Mahsulot egasi · sentriX": { ru: "Владелец продукта · sentriX", en: "Product owner · sentriX" },
  "Jamoa": { ru: "Команда", en: "Team" },
  "sentriX jamoasi": { ru: "Команда sentriX", en: "sentriX team" },
  "Ism": { ru: "Имя", en: "Name" },
  "Tashkilot": { ru: "Организация", en: "Organization" },
  "Telefon yoki Telegram": { ru: "Телефон или Telegram", en: "Phone or Telegram" },
  "Email": { ru: "Email", en: "Email" },
  "Qisqacha — nima kerak?": { ru: "Коротко — что нужно?", en: "Briefly — what do you need?" },
  "Bepul demo so'rash →": { ru: "Запросить бесплатное demo →", en: "Request a free demo →" },
  "Telegram orqali yozish": { ru: "Написать в Telegram", en: "Message on Telegram" },
  "sentriX — Kiberxavfsizlik markazi (csec.uz) jamoasi tomonidan yopiq tarmoq muhitlari uchun ishlab chiqilayotgan monitoring mahsuloti. Loyiha Wazuh, Suricata, Prometheus, Grafana, PostgreSQL va Docker Compose asosida production deployment jarayonini avtomatlashtiradi.": {
    ru: "sentriX — продукт мониторинга для закрытых сетевых сред, разрабатываемый командой Центра кибербезопасности (csec.uz). Проект автоматизирует production deployment на базе Wazuh, Suricata, Prometheus, Grafana, PostgreSQL и Docker Compose.",
    en: "sentriX is a monitoring product for closed network environments developed by the Cybersecurity Center (csec.uz) team. The project automates production deployment based on Wazuh, Suricata, Prometheus, Grafana, PostgreSQL, and Docker Compose."
  },
  "Maqsad — alohida o'rnatiladigan ochiq kodli vositalarni yagona, offline ko'chiriladigan, tekshiriladigan va qo'llab-quvvatlanadigan on-premise mahsulotga aylantirish.": {
    ru: "Цель — превратить отдельно устанавливаемые open-source инструменты в единый on-premise продукт, который можно переносить offline, проверять и поддерживать.",
    en: "The goal is to turn separately installed open-source tools into a single on-premise product that can be moved offline, verified, and supported."
  },
  "Bog'lanish": { ru: "Связаться", en: "Contact" },
  "Release paketi va yaxlitlik tekshiruvi": { ru: "Release пакет и проверка целостности", en: "Release package and integrity check" },
  "Production topshirishda sentriX offline bundle va uning SHA-256 fayli birga beriladi. Paket ichida Docker image'lar, loyiha konfiguratsiyasi va restore skripti bo'ladi.": {
    ru: "При production передаче выдаются offline bundle sentriX и SHA-256 файл. В пакете находятся Docker images, конфигурация проекта и restore script.",
    en: "Production handoff includes the sentriX offline bundle and its SHA-256 file. The package contains Docker images, project configuration, and the restore script."
  },
  "sentriX offline bundle": { ru: "sentriX offline bundle", en: "sentriX offline bundle" },
  "sentriX support package": { ru: "sentriX support package", en: "sentriX support package" },
  "On-premise": { ru: "On-premise", en: "On-premise" },
  "Offline updates · SLA · trening": { ru: "Offline обновления · SLA · обучение", en: "Offline updates · SLA · training" },
  "Paket so'rash": { ru: "Запросить пакет", en: "Request package" },
  "Shartnoma asosida": { ru: "По договору", en: "By contract" },
  "OK chiqmaguncha restore qilinmaydi": { ru: "Restore не выполняется, пока не получен OK", en: "Restore is not performed until OK is returned" },
  "Savollar": { ru: "Вопросы", en: "FAQ" },
  "Sotib olishdan oldin": { ru: "Перед покупкой", en: "Before purchasing" },
  "Eng ko'p beriladigan savollarga aniq javoblar.": { ru: "Короткие ответы на частые вопросы.", en: "Clear answers to common questions." },
  "Air-gapped muhitda yangilanishlar qanday boradi?": { ru: "Как обновления проходят в air-gapped среде?", en: "How do updates work in an air-gapped environment?" },
  "Yangilanishlar online mashinada tayyorlangan offline paket sifatida beriladi: Suricata ruleset, dashboard o'zgarishlari, plugin yoki image yangilanishlari checksum bilan ko'chiriladi.": {
    ru: "Обновления выдаются offline пакетом, подготовленным на online машине: Suricata ruleset, изменения dashboard, plugin или image обновления переносятся с checksum.",
    en: "Updates are delivered as an offline package prepared on an online machine: Suricata ruleset, dashboard changes, plugin or image updates are transferred with a checksum."
  },
  "O'rnatish qanchalik murakkab?": { ru: "Насколько сложна установка?", en: "How complex is installation?" },
  "Offline serverda Docker va Compose v2 tayyor bo'lsa, restore skripti image'larni yuklaydi, loyihani /opt/sentriX ga ochadi, Wazuh certlarini tayyorlaydi va compose stacklarni ishga tushiradi.": {
    ru: "Если на offline server готовы Docker и Compose v2, restore script загружает images, распаковывает проект в /opt/sentriX, готовит Wazuh certs и запускает compose stack'и.",
    en: "If Docker and Compose v2 are ready on the offline server, the restore script loads images, extracts the project to /opt/sentriX, prepares Wazuh certs, and starts the compose stacks."
  },
  "Ma'lumotlarim qayerda saqlanadi?": { ru: "Где хранятся мои данные?", en: "Where is my data stored?" },
  "Barcha ma'lumot 100% sizning serveringizda, lokal qoladi. Hech narsa tashqariga chiqmaydi — bu davlat va bank sektori uchun asosiy talab.": {
    ru: "Все данные на 100% остаются локально на вашем сервере. Ничего не уходит наружу — это ключевое требование для гос- и банковского сектора.",
    en: "All data stays 100% local on your server. Nothing leaves the environment, which is a core requirement for government and banking sectors."
  },
  "Mavjud infratuzilmamga ulanadimi?": { ru: "Подключится ли к моей инфраструктуре?", en: "Will it connect to my existing infrastructure?" },
  "Ha. Wazuh agentlar endpointlardan log yig'adi, Suricata port mirror/SPAN trafikni tinglaydi, Nuclei natijalari esa PostgreSQL datasource orqali Grafana'da ko'rsatiladi.": {
    ru: "Да. Wazuh agents собирают логи с endpoint'ов, Suricata слушает port mirror/SPAN трафик, а результаты Nuclei показываются в Grafana через PostgreSQL datasource.",
    en: "Yes. Wazuh agents collect endpoint logs, Suricata listens to port mirror/SPAN traffic, and Nuclei results are shown in Grafana through a PostgreSQL datasource."
  },
  "Default parollar production uchun xavfsizmi?": { ru: "Безопасны ли default пароли для production?", en: "Are default passwords safe for production?" },
  "Yo'q. Restore tugagach Grafana, Wazuh va PostgreSQL parollari almashtiriladi, ichki NTP va firewall qoidalari tekshiriladi. Bu topshirish jarayonining majburiy qismi.": {
    ru: "Нет. После restore пароли Grafana, Wazuh и PostgreSQL меняются, внутренний NTP и firewall rules проверяются. Это обязательная часть передачи.",
    en: "No. After restore, Grafana, Wazuh, and PostgreSQL passwords are changed, and internal NTP and firewall rules are checked. This is a required part of handoff."
  },
  "Qo'llab-quvvatlash bormi?": { ru: "Есть ли поддержка?", en: "Is support available?" },
  "Ha — SLA rejasi doirasida offline yangilanish paketlari, incident tekshirish, konfiguratsiya, operator treningi va kengaytirish yordami beriladi.": {
    ru: "Да — в рамках SLA доступны offline пакеты обновлений, incident review, конфигурация, обучение операторов и помощь с расширением.",
    en: "Yes. SLA plans include offline update packages, incident review, configuration, operator training, and expansion support."
  },
  "Narx qanday belgilanadi?": { ru: "Как определяется цена?", en: "How is pricing defined?" },
  "Narx tashkilotingiz hajmi va tanlangan rejaga qarab moslashtiriladi. Eng yaxshi yo'l — bepul, majburiyatsiz demo so'rash.": {
    ru: "Цена адаптируется под размер организации и выбранный план. Лучший шаг — запросить demo без обязательств.",
    en: "Pricing is tailored to your organization size and selected plan. The best next step is to request a no-obligation demo."
  },
  "Boshlash": { ru: "Начать", en: "Start" },
  "Tashkilotingiz uchun demo oling": { ru: "Получите demo для вашей организации", en: "Get a demo for your organization" },
  "Air-gapped muhitingizga sentriX'ni qanday joylashtirish, qaysi interfeysdan trafik olish va qaysi dashboardlar kerakligini birga aniqlaymiz.": {
    ru: "Вместе определим, как разместить sentriX в вашей air-gapped среде, с какого интерфейса брать трафик и какие dashboard'ы нужны.",
    en: "We will define how to place sentriX in your air-gapped environment, which interface should provide traffic, and which dashboards are required."
  },
  "csec.uz orqali bog'lanish": { ru: "Связаться через csec.uz", en: "Contact via csec.uz" },
  "Deploy jarayonini ko'rish": { ru: "Посмотреть процесс deploy", en: "View deployment flow" },
  "sentriX'ni": { ru: "Посмотрите sentriX", en: "See sentriX" },
  "da ko'ring — offline deploy jarayonini ko'rsatamiz.": { ru: "— покажем offline deploy процесс.", en: "— we will show the offline deployment flow." },
  "Kiberxavfsizlik markazi · csec.uz": { ru: "Центр кибербезопасности · csec.uz", en: "Cybersecurity Center · csec.uz" },

  "Narx ichida aniq nima bor — litsenziya": { ru: "Что именно входит в цену — лицензия", en: "Exactly what the price includes — license" },
  "Har bir ustun bir martalik to'lov. Quyida shu pulga aniq nima yetkazib berilishi ko'rsatilgan.": {
    ru: "Каждая колонка — разовый платеж. Ниже показано, что именно поставляется за эту сумму.",
    en: "Each column is a one-time payment. Below is exactly what is delivered for that amount."
  },
  "Nima yetkazib beriladi": { ru: "Что поставляется", en: "What is delivered" },
  "Bir martalik narx": { ru: "Разовая цена", en: "One-time price" },
  "Kim uchun": { ru: "Для кого", en: "Who it is for" },
  "Sotib olishdan oldin sinov": { ru: "Тест перед покупкой", en: "Trial before purchase" },
  "Kichik / o'rta xususiy tashkilot": { ru: "Малая / средняя частная организация", en: "Small / medium private organization" },
  "Davlat vazirlik · bank": { ru: "Госведомство · банк", en: "Government ministry · bank" },
  "Joyida o'rnatish va topshirish": { ru: "Установка на месте и передача", en: "On-site installation and handoff" },
  "Ishchi demo + arxitektura ko'rib chiqish": { ru: "Рабочее demo + анализ архитектуры", en: "Working demo + architecture review" },
  "To'liq offline bundle (Docker image, config, restore skript)": {
    ru: "Полный offline bundle (Docker image, config, restore script)",
    en: "Full offline bundle (Docker image, config, restore script)"
  },
  "SHA-256 yaxlitlik tekshiruvi bilan topshirish": {
    ru: "Передача с проверкой целостности SHA-256",
    en: "Handoff with SHA-256 integrity verification"
  },
  "Wazuh · Suricata · Prometheus · Grafana sozlash": { ru: "Настройка Wazuh · Suricata · Prometheus · Grafana", en: "Wazuh · Suricata · Prometheus · Grafana setup" },
  "Boshlang'ich hardening (parol almashtirish · UFW · NTP)": {
    ru: "Начальный hardening (смена паролей · UFW · NTP)",
    en: "Initial hardening (password change · UFW · NTP)"
  },
  "Server / agent hajmi": { ru: "Объем серверов / агентов", en: "Server / agent scale" },
  "Ko'p subnet / segment / ko'p sensor": { ru: "Несколько подсетей / сегментов / сенсоров", en: "Multiple subnets / segments / sensors" },
  "HA (yuqori mavjudlik) konfiguratsiyasi": { ru: "Конфигурация HA (высокая доступность)", en: "HA (high availability) configuration" },
  "Birinchi bepul support muddati": { ru: "Срок первой бесплатной поддержки", en: "Initial free support period" },
  "1 server · sinov": { ru: "1 сервер · тест", en: "1 server · trial" },
  "1 server · <100 agent": { ru: "1 сервер · <100 агентов", en: "1 server · <100 agents" },
  "ko'p server · 200+ agent": { ru: "много серверов · 200+ агентов", en: "multiple servers · 200+ agents" },
  "10 kun": { ru: "10 дней", en: "10 days" },
  "2 oy": { ru: "2 месяца", en: "2 months" },
  "5 oy": { ru: "5 месяцев", en: "5 months" },
  "Litsenziya bitta air-gapped server steki uchun. Pilot to'lovi keyin litsenziyaga o'tsa, hisobga olinadi. Qo'shimcha sayt / filial — har biri litsenziya narxiga +60–70%.": {
    ru: "Лицензия на один стек air-gapped сервера. Платеж за Pilot засчитывается при переходе на лицензию. Дополнительная площадка / филиал — каждый +60–70% к цене лицензии.",
    en: "License is for one air-gapped server stack. The Pilot fee is credited if you move to a license. Additional site / branch — each +60–70% of the license price."
  },

  "Texnik xizmat — yillik SLA": { ru: "Техническая поддержка — годовой SLA", en: "Technical support — annual SLA" },
  "Reja": { ru: "План", en: "Plan" },
  "Narx / yil": { ru: "Цена / год", en: "Price / year" },
  "tavsiya": { ru: "рекомендуем", en: "recommended" },
  "Reaksiya vaqti (SLA)": { ru: "Время реакции (SLA)", en: "Response time (SLA)" },
  "Aloqa kanallari": { ru: "Каналы связи", en: "Contact channels" },
  "Profilaktik tekshiruv": { ru: "Профилактическая проверка", en: "Preventive check" },
  "Qamrov": { ru: "Объем услуг", en: "Scope" },
  "< 24 ish soati": { ru: "< 24 рабочих часов", en: "< 24 business hours" },
  "< 8 ish soati": { ru: "< 8 рабочих часов", en: "< 8 business hours" },
  "< 2 soat": { ru: "< 2 часов", en: "< 2 hours" },
  "Telegram · telefon": { ru: "Telegram · телефон", en: "Telegram · phone" },
  "Telegram · telefon · AnyDesk · video meeting": {
    ru: "Telegram · телефон · AnyDesk · видеовстречи",
    en: "Telegram · phone · AnyDesk · video meetings"
  },
  "Oyiga 1 marta masofaviy tekshiruv": { ru: "Удаленная проверка 1 раз в месяц", en: "Monthly remote check" },
  "Haftada masofaviy + kvartalda joyida tekshiruv": {
    ru: "Удаленно еженедельно + ежеквартально на месте",
    en: "Weekly remote + quarterly on-site check"
  },
  "Har hafta tekshiruv + vaziyatga qarab joyida uchrashuv": {
    ru: "Еженедельная проверка + встречи на месте по ситуации",
    en: "Weekly check + on-site meetings as needed"
  },
  "Offline yangilanish paketi (ruleset, dashboard) · masofaviy yordam": {
    ru: "Offline пакет обновлений (ruleset, dashboard) · удаленная помощь",
    en: "Offline update package (ruleset, dashboard) · remote support"
  },
  "Basic hammasi + incident tahlili · config yordam · operator trening": {
    ru: "Всё из Basic + разбор инцидентов · помощь с config · обучение операторов",
    en: "Everything in Basic + incident analysis · config help · operator training"
  },
  "Standard hammasi + prioritet incident response · kengaytirish reja": {
    ru: "Всё из Standard + приоритетный incident response · план расширения",
    en: "Everything in Standard + priority incident response · expansion plan"
  },
  "Reaksiya vaqti — qoplash soatlari ichidagi birinchi javob (Basic / Standard: ish kunlari; Premium: 5 ish kuni doimiy aloqa). Barcha rejalar 12 oy — uzaytiriladi; Premium ko'p yillik shartnoma mumkin. Birinchi yil support litsenziya bilan birga olinsa — 10–15% chegirma.": {
    ru: "Время реакции — первый ответ в часы поддержки (Basic / Standard: рабочие дни; Premium: 5 рабочих дней постоянная связь). Все планы 12 месяцев — продлеваются; для Premium возможен многолетний договор. Если поддержку на первый год взять вместе с лицензией — скидка 10–15%.",
    en: "Response time is the first reply within support hours (Basic / Standard: business days; Premium: 5 working days, always-on contact). All plans run 12 months and renew; Premium allows a multi-year contract. Take first-year support together with the license for a 10–15% discount."
  },

  "Qo'shimcha xizmatlar": { ru: "Дополнительные услуги", en: "Additional services" },
  "Xizmat": { ru: "Услуга", en: "Service" },
  "Narx": { ru: "Цена", en: "Price" },
  "Operator trening kuni": { ru: "День обучения операторов", en: "Operator training day" },
  "$500 / kun": { ru: "$500 / день", en: "$500 / day" },
  "Offline yangilanish paketi (SLA'siz mijoz)": { ru: "Offline пакет обновлений (клиент без SLA)", en: "Offline update package (non-SLA client)" },
  "$800 – 1,500 / paket": { ru: "$800 – 1,500 / пакет", en: "$800 – 1,500 / package" },
  "Maxsus dashboard / integratsiya": { ru: "Кастомный dashboard / интеграция", en: "Custom dashboard / integration" },
  "$80 – 120 / soat": { ru: "$80 – 120 / час", en: "$80 – 120 / hour" },

  "dan · litsenziyaga o'tsa hisobga olinadi": { ru: "от · засчитывается при переходе на лицензию", en: "from · credited toward a license" },
  "dan · tashkilot hajmiga qarab": { ru: "от · по размеру организации", en: "from · based on organization size" },
  "/ yil dan · SLA shartnoma": { ru: "/ год от · договор SLA", en: "/ year from · SLA contract" },

  "Tahdid qamrovi": { ru: "Покрытие угроз", en: "Threat coverage" },
  "Qaysi hujumlarni ko'radi": { ru: "Какие атаки видит", en: "What attacks it detects" },
  "sentriX faqat ichki tarmoqni emas, internetga chiqayotgan real trafikni ham kuzatadi. Hujumni real vaqtda aniqlaydi va ogohlantiradi.": {
    ru: "sentriX следит не только за внутренней сетью, но и за реальным интернет-трафиком. Обнаруживает атаки в реальном времени и предупреждает.",
    en: "sentriX watches not only the internal network but also real internet traffic. It detects attacks in real time and alerts you."
  },
  "SPAN / mirror port": { ru: "SPAN / mirror порт", en: "SPAN / mirror port" },
  "Switch yoki firewall barcha internet va ichki trafik nusxasini yuboradi.": {
    ru: "Коммутатор или firewall отправляет копию всего интернет- и внутреннего трафика.",
    en: "The switch or firewall sends a copy of all internet and internal traffic."
  },
  "Passiv tahlil": { ru: "Пассивный анализ", en: "Passive analysis" },
  "Suricata trafikni tinglaydi — to'xtatmaydi, sekinlik bermaydi.": {
    ru: "Suricata слушает трафик — не блокирует и не замедляет сеть.",
    en: "Suricata listens to traffic — it does not block or slow the network."
  },
  "Dashboard alert": { ru: "Алерт в dashboard", en: "Dashboard alert" },
  "Hujum aniqlansa, bitta oynada darhol ogohlantirish chiqadi.": {
    ru: "При обнаружении атаки в едином окне сразу появляется предупреждение.",
    en: "When an attack is detected, an alert appears instantly in one view."
  },
  "Tarmoq · internet trafigi": { ru: "Сеть · интернет-трафик", en: "Network · internet traffic" },
  "Tarmoq va internet hujumlarini ko'radi": { ru: "Видит атаки из сети и интернета", en: "Detects network and internet attacks" },
  "Tarmog'ingizni yashirin o'rganishga urinish (port skan)": {
    ru: "Скрытое прощупывание вашей сети (сканирование портов)",
    en: "Covert probing of your network (port scanning)"
  },
  "Ma'lum zaifliklardan foydalanib kirishga urinish (exploit)": {
    ru: "Попытки проникнуть через известные уязвимости (эксплойты)",
    en: "Attempts to break in via known vulnerabilities (exploits)"
  },
  "Veb-saytlaringizga hujum (SQL injection, XSS)": {
    ru: "Атаки на ваши веб-сайты (SQL injection, XSS)",
    en: "Attacks on your websites (SQL injection, XSS)"
  },
  "Parolni terib topishga urinish (brute-force)": {
    ru: "Подбор паролей (brute-force)",
    en: "Password-guessing attempts (brute-force)"
  },
  "Zararli dastur tashqi serverga ulanishi (C2)": {
    ru: "Связь вредоносной программы с внешним сервером (C2)",
    en: "Malware connecting to an external server (C2)"
  },
  "Virus va shifrlovchi dastur (ransomware) yuklanishi": {
    ru: "Загрузка вирусов и программ-шифровальщиков (ransomware)",
    en: "Viruses and ransomware being downloaded"
  },
  "Yashirin kanal orqali ma'lumot o'tkazish (DNS tunneling)": {
    ru: "Передача данных по скрытому каналу (DNS tunneling)",
    en: "Data smuggled through a hidden channel (DNS tunneling)"
  },
  "Maxfiy ma'lumotning tashqariga oqib chiqishi": {
    ru: "Утечка конфиденциальных данных наружу",
    en: "Confidential data leaking out"
  },
  "Xizmatni ishdan chiqarishga urinish (DoS hujum)": {
    ru: "Попытки вывести сервис из строя (DoS-атака)",
    en: "Attempts to take a service down (DoS attack)"
  },
  "Host · server ichida": { ru: "Host · внутри сервера", en: "Host · inside the server" },
  "Server ichidagi xavfni ko'radi": { ru: "Видит угрозы внутри сервера", en: "Detects threats inside the server" },
  "Shubhali yoki ruxsatsiz tizimga kirish": {
    ru: "Подозрительный или несанкционированный вход в систему",
    en: "Suspicious or unauthorized system logins"
  },
  "Muhim fayllarning ruxsatsiz o'zgartirilishi": {
    ru: "Несанкционированное изменение важных файлов",
    en: "Unauthorized changes to critical files"
  },
  "Yashirin zararli dastur va huquqni oshirish": {
    ru: "Скрытые вредоносные программы и повышение прав",
    en: "Hidden malware and privilege escalation"
  },
  "Tizim sozlamalarining ruxsatsiz o'zgarishi": {
    ru: "Несанкционированное изменение настроек системы",
    en: "Unauthorized changes to system settings"
  },
  "Ma'lum virus fayllarining aniqlanishi": {
    ru: "Обнаружение известных вирусных файлов",
    en: "Detection of known virus files"
  },
  "Loglardagi g'ayrioddiy xavfsizlik hodisalari": {
    ru: "Необычные события безопасности в логах",
    en: "Unusual security events in the logs"
  },
  "Zaiflik · proaktiv": { ru: "Уязвимости · проактивно", en: "Vulnerabilities · proactive" },
  "Zaifliklarni oldindan topadi": { ru: "Находит уязвимости заранее", en: "Finds vulnerabilities in advance" },
  "Xavfli ochiq zaifliklar (critical / high)": {
    ru: "Опасные открытые уязвимости (critical / high)",
    en: "Dangerous open vulnerabilities (critical / high)"
  },
  "Eskirgan dasturlar va standart parollar": {
    ru: "Устаревшие программы и стандартные пароли",
    en: "Outdated software and default passwords"
  },
  "Himoyasiz qoldirilgan panel va xato sozlash": {
    ru: "Незащищённые панели и ошибки настройки",
    en: "Unprotected panels and misconfiguration"
  },
  "Internetga ochiq xizmatlaringiz tekshiruvi": {
    ru: "Проверка ваших сервисов, открытых в интернет",
    en: "Checking your internet-exposed services"
  },
  "Zaifliklar xavf darajasi bo'yicha ko'rsatiladi": {
    ru: "Уязвимости показываются по уровню риска",
    en: "Vulnerabilities shown by risk level"
  },
  "Internet bilan ishlaganda perimetr trafigini, air-gapped rejimda ichki segmentlarni kuzatadi — har ikkalasida ham ma'lumot serveringizdan chiqmaydi. Eslatma: sentriX hujumni ko'radi va ogohlantiradi (IDS); bloklash firewall yoki operator choralari bilan amalga oshiriladi.": {
    ru: "При работе с интернетом отслеживает трафик периметра, в air-gapped режиме — внутренние сегменты; в обоих случаях данные не покидают ваш сервер. Примечание: sentriX обнаруживает атаку и предупреждает (IDS); блокировка выполняется через firewall или действия оператора.",
    en: "When connected, it watches perimeter traffic; in air-gapped mode, internal segments — in both cases data never leaves your server. Note: sentriX detects and alerts on attacks (IDS); blocking is done via firewall or operator action."
  },

  "Nega ishonish mumkin": { ru: "Почему можно доверять", en: "Why you can trust it" },
  "Sinovdan o'tgan ochiq texnologiyalar": { ru: "Проверенные open-source технологии", en: "Proven open-source technologies" },
  "Yaxlitlik tekshiruvi bilan yetkaziladi": { ru: "Поставляется с проверкой целостности", en: "Delivered with integrity verification" },
  "Tez va xavfsiz o'rnatish": { ru: "Быстрая и безопасная установка", en: "Fast and secure installation" },
  "Avtomatik holat nazorati": { ru: "Автоматический контроль состояния", en: "Automatic health monitoring" },
  "100% offline ishlay oladi": { ru: "Может работать на 100% offline", en: "Can run 100% offline" },
  "sentriX butun tizimni — barcha dasturlar, sozlamalar va xavfsizlik qoidalari bilan birga — bitta tayyor paketda yetkazadi. Serveringizda ochiladi, tekshiriladi va ishga tushadi.": {
    ru: "sentriX поставляет всю систему — со всеми программами, настройками и правилами безопасности — одним готовым пакетом. На вашем сервере он распаковывается, проверяется и запускается.",
    en: "sentriX delivers the whole system — with all software, settings, and security rules — as one ready package. On your server it unpacks, verifies, and starts."
  },
  "Tayyor paket → yaxlitlik tekshiruvi → o'rnatish → holat nazorati": {
    ru: "Готовый пакет → проверка целостности → установка → контроль состояния",
    en: "Ready package → integrity check → installation → health monitoring"
  },

  "Tashkilotingizni himoya qiluvchi asosiy qatlamlar": {
    ru: "Основные уровни защиты вашей организации",
    en: "Core layers that protect your organization"
  },
  "sentriX bir nechta kuchli xavfsizlik vositasini bitta sodda, tayyor mahsulotga birlashtiradi — alohida sozlash shart emas.": {
    ru: "sentriX объединяет несколько мощных инструментов безопасности в один простой готовый продукт — отдельная настройка не нужна.",
    en: "sentriX combines several powerful security tools into one simple, ready product — no separate setup needed."
  },
  "Serverlar himoyasi": { ru: "Защита серверов", en: "Server protection" },
  "Serverlar va kompyuterlarni himoya qiladi": { ru: "Защищает серверы и компьютеры", en: "Protects servers and computers" },
  "Har bir serverdagi loglar, fayl o'zgarishlari va shubhali harakatlarni kuzatadi. Xavf paydo bo'lsa, darhol ogohlantiradi. (Wazuh asosida)": {
    ru: "Отслеживает логи, изменения файлов и подозрительную активность на каждом сервере. При угрозе сразу предупреждает. (на базе Wazuh)",
    en: "Watches logs, file changes, and suspicious activity on every server. Alerts you instantly when a threat appears. (powered by Wazuh)"
  },
  "Tarmoq nazorati": { ru: "Контроль сети", en: "Network monitoring" },
  "Tarmoq va internet trafigini tekshiradi": { ru: "Проверяет сетевой и интернет-трафик", en: "Inspects network and internet traffic" },
  "Internetga chiqayotgan va kiruvchi trafikni real vaqtda tahlil qiladi, hujumlarni aniqlaydi — tarmoqqa sekinlik bermasdan. (Suricata asosida)": {
    ru: "Анализирует входящий и исходящий интернет-трафик в реальном времени и выявляет атаки — не замедляя сеть. (на базе Suricata)",
    en: "Analyzes inbound and outbound internet traffic in real time and detects attacks — without slowing the network. (powered by Suricata)"
  },
  "Zaiflik tekshiruvi": { ru: "Проверка уязвимостей", en: "Vulnerability scanning" },
  "Tizimlaringizdagi ochiq zaifliklarni avtomatik skanlaydi va xavf darajasi bo'yicha tartiblab ko'rsatadi. (Nuclei asosida)": {
    ru: "Автоматически сканирует открытые уязвимости в ваших системах и показывает их по уровню риска. (на базе Nuclei)",
    en: "Automatically scans your systems for open vulnerabilities and ranks them by risk level. (powered by Nuclei)"
  },
  "Ogohlantirish": { ru: "Оповещения", en: "Alerting" },
  "Muhim hodisalardan darhol xabardor qiladi": { ru: "Сразу уведомляет о важных событиях", en: "Notifies you instantly of important events" },
  "Barcha xavfsizlik ogohlantirishlari bitta joyga to'planadi va lokal jurnalga yoziladi — hech narsa e'tibordan chetda qolmaydi.": {
    ru: "Все оповещения безопасности собираются в одном месте и записываются в локальный журнал — ничего не ускользнёт от внимания.",
    en: "All security alerts gather in one place and are written to a local log — nothing slips by unnoticed."
  },
  "Hammasi bitta oynada": { ru: "Всё в одном окне", en: "Everything in one view" },
  "Butun xavfsizlik holati — bitta ekranda": { ru: "Вся картина безопасности — на одном экране", en: "Your whole security picture — on one screen" },
  "Tarmoq holati, hujum tarixi, zaifliklar, serverlar va loglar — hammasi bitta sodda boshqaruv panelida. Bir qarashda umumiy xavf darajasini ko'rasiz.": {
    ru: "Состояние сети, история атак, уязвимости, серверы и логи — всё на одной простой панели. С одного взгляда видите общий уровень риска.",
    en: "Network status, attack history, vulnerabilities, servers, and logs — all on one simple dashboard. See the overall risk level at a glance."
  },

  "Tarmoq topologiyasi": { ru: "Топология сети", en: "Network topology" },
  "Butun tarmog'ingiz — bitta serverga ulanadi": { ru: "Вся ваша сеть — подключается к одному серверу", en: "Your entire network — connects to one server" },
  "MikroTik routerlar, firewall va switch tarmoqni boshqaradi. Har bir kompyuter, server va ish stansiyasiga agent o'rnatiladi — hammasi sentriX serveriga ma'lumot uzatadi va bitta joydan kuzatiladi.": {
    ru: "Роутеры MikroTik, firewall и switch управляют сетью. На каждый компьютер, сервер и рабочую станцию ставится агент — всё передаёт данные на сервер sentriX и контролируется из одного места.",
    en: "MikroTik routers, firewall, and switch run the network. An agent is installed on every computer, server, and workstation — all send data to the sentriX server and are monitored from one place."
  },
  "router": { ru: "роутер", en: "router" },
  "serverlar": { ru: "серверы", en: "servers" },
  "perimetr": { ru: "периметр", en: "perimeter" },
  "tarmoq": { ru: "сеть", en: "network" },
  "endpoint": { ru: "endpoint", en: "endpoint" },
  "gateway": { ru: "шлюз", en: "gateway" },
  "agent": { ru: "агент", en: "agent" },
  "Kompyuter": { ru: "Компьютер", en: "Computer" },
  "Server": { ru: "Сервер", en: "Server" },
  "Ish stansiyasi": { ru: "Рабочая станция", en: "Workstation" },
  "server · yadro": { ru: "сервер · ядро", en: "server · core" },

  "O'rnatish jarayoni": { ru: "Процесс установки", en: "Installation process" },
  "Bir marta tayyorlanadi, keyin to'liq offline ishlaydi": {
    ru: "Готовится один раз, затем работает полностью offline",
    en: "Prepared once, then runs fully offline"
  },
  "sentriX ikki bosqichda yetkaziladi: tayyor paket internetli mashinada yig'iladi, so'ng sizning serveringizda tekshirilib o'rnatiladi — internetsiz. Hamma texnik ishni biz bajaramiz.": {
    ru: "sentriX поставляется в два этапа: готовый пакет собирается на машине с интернетом, затем проверяется и устанавливается на вашем сервере — без интернета. Всю техническую работу выполняем мы.",
    en: "sentriX is delivered in two stages: a ready package is built on an online machine, then verified and installed on your server — offline. We handle all the technical work."
  },
  "Tayyor paket yig'iladi": { ru: "Собирается готовый пакет", en: "The ready package is built" },
  "Barcha kerakli dasturlar, sozlamalar va xavfsizlik qoidalari internetli mashinada bitta paketga yig'iladi. Eng so'nggi tahdid qoidalari bilan yangilanadi.": {
    ru: "Все нужные программы, настройки и правила безопасности собираются в один пакет на машине с интернетом. Обновляются последними правилами по угрозам.",
    en: "All needed software, settings, and security rules are gathered into one package on an online machine. Updated with the latest threat rules."
  },
  "Bitta xavfsiz faylga qadoqlanadi": { ru: "Упаковывается в один безопасный файл", en: "Packed into one secure file" },
  "Hammasi bitta faylga jamlanadi va yaxlitlik tekshiruvi (SHA-256) bilan ta'minlanadi — paket yo'lda buzilmaganini isbotlaydi.": {
    ru: "Всё объединяется в один файл и снабжается проверкой целостности (SHA-256) — доказывает, что пакет не повреждён в пути.",
    en: "Everything is combined into one file with an integrity check (SHA-256) — proving the package was not altered in transit."
  },
  "Sizning serveringizda o'rnatiladi": { ru: "Устанавливается на вашем сервере", en: "Installed on your server" },
  "Paket serveringizga ko'chiriladi, tekshiriladi va to'liq tizim internetsiz ishga tushiriladi. Barcha sozlash va xavfsizlik ishlarini biz bajaramiz.": {
    ru: "Пакет переносится на ваш сервер, проверяется, и вся система запускается без интернета. Всю настройку и работы по безопасности выполняем мы.",
    en: "The package is copied to your server, verified, and the whole system starts offline. We do all the configuration and security work."
  },
  "Tekshirish va topshirish": { ru: "Проверка и передача", en: "Verification and handoff" },
  "Barcha xizmatlar to'g'ri ishlayotgani tekshiriladi, dashboard ochiladi va tizim operatoringizga to'liq ishlaydigan holatda topshiriladi.": {
    ru: "Проверяется корректная работа всех сервисов, открывается dashboard, и система передаётся вашему оператору полностью рабочей.",
    en: "All services are checked for correct operation, the dashboard is opened, and the system is handed over to your operator fully working."
  },
  "oddiy server, ekran shart emas": { ru: "обычный сервер, экран не нужен", en: "an ordinary server, no screen needed" },
  ", ma'lumot ko'paysa disk ham oshadi": { ru: ", при росте данных растёт и диск", en: ", disk grows as data grows" },
  "Docker o'rnatilgan": { ru: "Docker установлен", en: "Docker installed" },
  "bo'lishi — kerak bo'lsa biz yordam beramiz": { ru: "— при необходимости мы поможем", en: "— we help if needed" },
  "Port mirror / SPAN": { ru: "Port mirror / SPAN", en: "Port mirror / SPAN" },
  "tarmoq trafigini ko'rish uchun": { ru: "для просмотра сетевого трафика", en: "to see network traffic" },
  "Tayyor paket": { ru: "Готовый пакет", en: "Ready package" },
  "Barcha dastur, sozlama va qoidalar bitta paketga yig'iladi.": {
    ru: "Все программы, настройки и правила собираются в один пакет.",
    en: "All software, settings, and rules are gathered into one package."
  },
  "Xavfsiz ko'chirish": { ru: "Безопасный перенос", en: "Secure transfer" },
  "USB, SCP yoki rsync orqali yaxlitlik tekshiruvi bilan uzatiladi.": {
    ru: "Передаётся через USB, SCP или rsync с проверкой целостности.",
    en: "Transferred via USB, SCP, or rsync with an integrity check."
  },
  "O'rnatish": { ru: "Установка", en: "Installation" },
  "Serveringizda internetsiz tekshiriladi va ishga tushiriladi.": {
    ru: "На вашем сервере проверяется и запускается без интернета.",
    en: "Verified and started on your server without internet."
  },
  "Kuzatuv boshlanadi": { ru: "Начинается мониторинг", en: "Monitoring begins" },
  "Hammasi LAN ichida lokal ishlaydi — ma'lumot tashqariga chiqmaydi.": {
    ru: "Всё работает локально внутри LAN — данные не выходят наружу.",
    en: "Everything runs locally inside the LAN — data never leaves."
  }
};

const PAGE_META: Record<Language, { title: string; description: string }> = {
  uz: {
    title: 'sentriX — offline SOC va air-gapped monitoring platformasi',
    description: "sentriX — Ubuntu Server uchun production-ready offline SOC steki: Wazuh, Suricata, Prometheus, Grafana, PostgreSQL va Nuclei natijalari bitta lokal dashboardda."
  },
  ru: {
    title: 'sentriX — offline SOC и платформа мониторинга для air-gapped сетей',
    description: 'sentriX — production-ready offline SOC стек для Ubuntu Server: Wazuh, Suricata, Prometheus, Grafana, PostgreSQL и результаты Nuclei в едином локальном dashboard.'
  },
  en: {
    title: 'sentriX — offline SOC and air-gapped monitoring platform',
    description: 'sentriX is a production-ready offline SOC stack for Ubuntu Server: Wazuh, Suricata, Prometheus, Grafana, PostgreSQL, and Nuclei results in one local dashboard.'
  }
};

const ATTRIBUTE_TRANSLATIONS: Record<string, Translation> = {
  "sentriX bosh sahifa": { ru: "Главная sentriX", en: "sentriX home" },
  "Tepaga": { ru: "Наверх", en: "Back to top" },
  "Asosiy": { ru: "Основная навигация", en: "Primary navigation" },
  "Language selector": { ru: "Выбор языка", en: "Language selector" },
  "O'zbek tili": { ru: "Узбекский язык", en: "Uzbek language" },
  "Русский язык": { ru: "Русский язык", en: "Russian language" },
  "English language": { ru: "Английский язык", en: "English language" },
  "sentriX dashboard preview: danger zone, service health, CVE va host metrikalari": {
    ru: "Предпросмотр dashboard sentriX: danger zone, service health, CVE и метрики хостов",
    en: "sentriX dashboard preview: danger zone, service health, CVEs, and host metrics"
  },
  "sentriX konvergensiya diagrammasi — Suricata Wazuhga, ma'lumotlar yadroga oqib kelmoqda": {
    ru: "Диаграмма конвергенции sentriX — Suricata передает данные в Wazuh, потоки сходятся в ядре",
    en: "sentriX convergence diagram — Suricata feeds Wazuh and data flows into the core"
  }
};

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html'
})
export class AppComponent implements AfterViewInit, OnDestroy {
  language: Language = 'uz';

  private readonly isBrowser: boolean;
  private readonly abortController = new AbortController();
  private readonly originalText = new WeakMap<Text, string>();
  private textNodes: Text[] = [];
  private translatableAttributes: Array<{ element: Element; name: string; value: string }> = [];
  private revealObserver?: IntersectionObserver;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) {
      return;
    }

    this.buildStarfield();
    this.setCurrentYear();
    this.collectTranslatableText();
    this.collectTranslatableAttributes();
    this.setLanguage(this.getStoredLanguage());
    this.configureReducedMotion();
    this.configureOverviewScreen();
    this.configureStickyCta();
    this.configureRevealObserver();
  }

  setLanguage(language: Language): void {
    this.language = language;

    if (!this.isBrowser) {
      return;
    }

    window.localStorage.setItem('sentrix-language', language);
    document.documentElement.lang = language === 'uz' ? 'uz' : language;
    document.title = PAGE_META[language].title;
    this.setMetaContent('description', PAGE_META[language].description);
    this.setMetaContent('og:title', PAGE_META[language].title, 'property');
    this.setMetaContent('og:description', PAGE_META[language].description, 'property');
    this.applyLanguage();
    this.applyAttributeLanguage();
  }

  submitDemo(event: Event): void {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const data = new FormData(form);
    const value = (key: string): string => (data.get(key) ?? '').toString().trim();

    const name = value('name');
    const org = value('org');
    const contact = value('contact');
    const message = value('message');

    const subject = encodeURIComponent(`sentriX demo so'rovi — ${org || name || 'tashkilot'}`);
    const body = encodeURIComponent(
      `Ism: ${name}\nTashkilot: ${org}\nTelefon/Telegram: ${contact}\nEmail: ${value('email')}\n\nXabar:\n${message}`
    );
    window.location.href = `mailto:marufjankhaydarov@gmail.com?subject=${subject}&body=${body}`;
  }

  ngOnDestroy(): void {
    this.abortController.abort();
    this.revealObserver?.disconnect();
  }

  private buildStarfield(): void {
    const container = document.getElementById('stars');
    if (!container) {
      return;
    }

    const starCount = window.innerWidth < 700 ? 70 : 130;
    const fragment = document.createDocumentFragment();

    for (let index = 0; index < starCount; index += 1) {
      const size = Math.random() * 1.8 + 0.4;
      const star = document.createElement('span');

      star.className = 'star';
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.animation = `twinkle ${(Math.random() * 4 + 2).toFixed(2)}s ease-in-out ${(Math.random() * 5).toFixed(2)}s infinite`;

      fragment.appendChild(star);
    }

    container.replaceChildren(fragment);
  }

  private setCurrentYear(): void {
    const year = document.getElementById('yr');
    if (year) {
      year.textContent = new Date().getFullYear().toString();
    }
  }

  private collectTranslatableText(): void {
    const root = document.querySelector('app-root');
    if (!root) {
      return;
    }

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => {
        const parent = node.parentElement;
        if (!parent || this.isSkippedTextParent(parent)) {
          return NodeFilter.FILTER_REJECT;
        }

        return node.textContent?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });

    this.textNodes = [];
    let current = walker.nextNode();
    while (current) {
      const textNode = current as Text;
      this.originalText.set(textNode, textNode.textContent ?? '');
      this.textNodes.push(textNode);
      current = walker.nextNode();
    }
  }

  private collectTranslatableAttributes(): void {
    const root = document.querySelector('app-root');
    if (!root) {
      return;
    }

    this.translatableAttributes = [];
    root.querySelectorAll('[aria-label]').forEach((element) => {
      const value = element.getAttribute('aria-label');
      if (value?.trim()) {
        this.translatableAttributes.push({ element, name: 'aria-label', value });
      }
    });
  }

  private applyLanguage(): void {
    this.textNodes.forEach((node) => {
      const original = this.originalText.get(node);
      if (original === undefined) {
        return;
      }

      if (this.language === 'uz') {
        node.textContent = original;
        return;
      }

      const normalized = this.normalizeText(original);
      const translated = TRANSLATIONS[normalized]?.[this.language];
      if (!translated) {
        node.textContent = original;
        return;
      }

      const leading = original.match(/^\s*/)?.[0] ?? '';
      const trailing = original.match(/\s*$/)?.[0] ?? '';
      node.textContent = `${leading}${translated}${trailing}`;
    });
  }

  private applyAttributeLanguage(): void {
    this.translatableAttributes.forEach(({ element, name, value }) => {
      const normalized = this.normalizeText(value);
      const translated = this.language === 'uz' ? value : ATTRIBUTE_TRANSLATIONS[normalized]?.[this.language];
      element.setAttribute(name, translated ?? value);
    });
  }

  private getStoredLanguage(): Language {
    const stored = window.localStorage.getItem('sentrix-language');
    if (stored === 'ru' || stored === 'en' || stored === 'uz') {
      return stored;
    }

    const browser = (window.navigator.language || '').slice(0, 2).toLowerCase();
    if (browser === 'ru') {
      return 'ru';
    }
    if (browser === 'en') {
      return 'en';
    }
    return 'uz';
  }

  private setMetaContent(name: string, content: string, attribute: 'name' | 'property' = 'name'): void {
    const meta = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`);
    if (meta) {
      meta.content = content;
    }
  }

  private isSkippedTextParent(element: Element): boolean {
    return Boolean(element.closest('code, svg, script, style'));
  }

  private normalizeText(value: string): string {
    return value.replace(/\s+/g, ' ').trim();
  }

  private configureReducedMotion(): void {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const flowSvg = document.getElementById('flowsvg') as SVGSVGElement | null;
    flowSvg?.pauseAnimations?.();
  }

  private configureOverviewScreen(): void {
    const screen = document.getElementById('overviewScreen') as HTMLElement | null;
    if (!screen) {
      return;
    }

    const defaultRotation = { x: -6, y: 8 };
    let rotationX = defaultRotation.x;
    let rotationY = defaultRotation.y;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragStartRotationX = rotationX;
    let dragStartRotationY = rotationY;
    let isDragging = false;
    let frameId = 0;

    const clamp = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);
    const paint = (): void => {
      frameId = 0;
      screen.style.setProperty('--screen-tilt-x', `${rotationX.toFixed(2)}deg`);
      screen.style.setProperty('--screen-tilt-y', `${rotationY.toFixed(2)}deg`);
    };
    const setRotation = (nextX: number, nextY: number): void => {
      rotationX = clamp(nextX, -18, 18);
      rotationY = clamp(nextY, -24, 24);
      if (!frameId) {
        frameId = window.requestAnimationFrame(paint);
      }
    };
    const endDrag = (event: PointerEvent): void => {
      if (!isDragging) {
        return;
      }

      isDragging = false;
      screen.classList.remove('is-dragging');
      if (screen.hasPointerCapture(event.pointerId)) {
        screen.releasePointerCapture(event.pointerId);
      }
    };

    screen.addEventListener('pointerdown', (event) => {
      isDragging = true;
      dragStartX = event.clientX;
      dragStartY = event.clientY;
      dragStartRotationX = rotationX;
      dragStartRotationY = rotationY;
      screen.classList.add('is-dragging');
      screen.setPointerCapture(event.pointerId);
    }, { signal: this.abortController.signal });

    screen.addEventListener('pointermove', (event) => {
      if (isDragging) {
        const deltaX = event.clientX - dragStartX;
        const deltaY = event.clientY - dragStartY;
        setRotation(dragStartRotationX - deltaY * 0.12, dragStartRotationY + deltaX * 0.12);
        return;
      }

      if (event.pointerType !== 'mouse') {
        return;
      }

      const rect = screen.getBoundingClientRect();
      const localX = (event.clientX - rect.left) / rect.width - 0.5;
      const localY = (event.clientY - rect.top) / rect.height - 0.5;
      setRotation(defaultRotation.x - localY * 8, defaultRotation.y + localX * 12);
    }, { signal: this.abortController.signal });

    screen.addEventListener('pointerup', endDrag, { signal: this.abortController.signal });
    screen.addEventListener('pointercancel', endDrag, { signal: this.abortController.signal });
    screen.addEventListener('pointerleave', () => {
      if (!isDragging) {
        setRotation(defaultRotation.x, defaultRotation.y);
      }
    }, { signal: this.abortController.signal });

    screen.addEventListener('keydown', (event) => {
      const step = event.shiftKey ? 4 : 2;
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setRotation(rotationX - step, rotationY);
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setRotation(rotationX + step, rotationY);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setRotation(rotationX, rotationY - step);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setRotation(rotationX, rotationY + step);
      } else if (event.key === 'Home') {
        event.preventDefault();
        setRotation(defaultRotation.x, defaultRotation.y);
      }
    }, { signal: this.abortController.signal });

    this.abortController.signal.addEventListener('abort', () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    }, { once: true });
    setRotation(rotationX, rotationY);
  }

  private configureStickyCta(): void {
    const bar = document.getElementById('stickybar');
    const contact = document.getElementById('contact');
    const toTop = document.getElementById('totop');

    if (!bar && !toTop) {
      return;
    }

    const update = (): void => {
      const pastHero = window.scrollY > 620;
      const nearContact = contact ? contact.getBoundingClientRect().top < window.innerHeight + 120 : false;

      if (bar) {
        if (pastHero && !nearContact) {
          bar.classList.add('show');
          bar.setAttribute('aria-hidden', 'false');
        } else {
          bar.classList.remove('show');
          bar.setAttribute('aria-hidden', 'true');
        }
      }

      if (toTop) {
        if (pastHero) {
          toTop.classList.add('show');
          toTop.setAttribute('aria-hidden', 'false');
        } else {
          toTop.classList.remove('show');
          toTop.setAttribute('aria-hidden', 'true');
        }
      }
    };

    window.addEventListener('scroll', update, { passive: true, signal: this.abortController.signal });
    window.addEventListener('resize', update, { signal: this.abortController.signal });
    update();
  }

  private configureRevealObserver(): void {
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('in'));
      return;
    }

    this.revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add('in');
        this.revealObserver?.unobserve(entry.target);
      });
    }, { threshold: 0.14 });

    revealElements.forEach((element) => this.revealObserver?.observe(element));
  }
}
