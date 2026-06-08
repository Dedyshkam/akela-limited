// Объект с переводами
const translations = {
    ru: {
      title: "Работа в Великобритании и Германии",
      logo: "Kosoleth SW Limited",
      about: "О нас",
      "about-subtitle": "О нашей компании",
      "about-text-1": "Мы — профессиональная компания, специализирующаяся на трудоустройстве в Великобритании и Германии. Наша миссия — помочь вам найти работу вашей мечты за границей с минимальными усилиями. Мы понимаем, что переезд и начало новой карьеры в другой стране могут быть сложными, поэтому мы стремимся сделать этот процесс максимально простым, прозрачным и комфортным для вас.",
      "about-services-title": "Наши услуги",
      "about-service-1": "Индивидуальный подход к вашим предпочтениям: Мы учитываем ваши профессиональные навыки, опыт, интересы и карьерные цели, чтобы подобрать вакансии, которые идеально соответствуют вашим ожиданиям. Независимо от того, ищете ли вы работу в IT, медицине, строительстве, гостиничном бизнесе или другой сфере, мы найдем оптимальные варианты именно для вас.",
      "about-service-2": "Полное сопровождение на всех этапах: Мы берем на себя всю ответственность за оформление необходимых документов, включая визы, разрешения на работу и другие юридические формальности. Наша команда профессионалов тщательно проверяет каждый этап, чтобы вы могли сосредоточиться на подготовке к новой работе, а не на бюрократии.",
      "about-service-3": "Поддержка при возникновении трудностей: Мы не просто находим вам работу — мы рядом на протяжении всего пути. Если возникают вопросы или сложности, будь то адаптация на новом месте, языковой барьер или другие вызовы, наша команда оперативно поможет их решить. Мы предоставляем консультации и поддержку, чтобы вы чувствовали себя уверенно в новой стране.",
      "about-service-4": "Сотрудничество с проверенными работодателями: Мы работаем только с надежными и проверенными компаниями в Великобритании и Германии, что гарантирует вам стабильные условия труда, справедливую оплату и безопасную рабочую среду.",
      "about-why-us": "Почему выбирают нас?",
      "about-why-us-text": "Наша цель — не просто найти вам работу, а обеспечить ваш успех и комфорт за границей. Мы гордимся тем, что помогаем людям реализовать их мечты, предлагая персонализированные решения и полную поддержку. С нами вы можете быть уверены, что каждый шаг на пути к вашей новой карьере будет тщательно спланирован и реализован.",
      "about-cta": "Свяжитесь с нами сегодня, и начнем строить ваше будущее вместе!",
      services: "Наши услуги",
      "services-title": "Подбор вакансий, соответствующих вашим навыкам и ожиданиям",
      "services-subtitle": "Мы понимаем, что поиск работы за границей — это важный шаг, требующий индивидуального подхода. Наша компания разработала комплексный процесс подбора вакансий, чтобы обеспечить идеальное соответствие вашим профессиональным навыкам, опыту и личным ожиданиям. Вот как мы это делаем:",
      "service-1-title": "Персональная консультация",
      "service-1-text": "Мы начинаем с детального обсуждения ваших целей и предпочтений. Наши специалисты проводят консультацию, в ходе которой мы выясняем:",
      "service-1-item-1": "Ваш профессиональный опыт и квалификацию.",
      "service-1-item-2": "Предпочитаемые отрасли (например, IT, медицина, строительство, гостиничный бизнес, инженерия и другие).",
      "service-1-item-3": "Желаемый уровень заработной платы.",
      "service-1-item-4": "Географические предпочтения (например, конкретные города или регионы в Великобритании или Германии).",
      "service-1-item-5": "Ваши ожидания от условий работы, таких как график, карьерный рост или дополнительные льготы.",
      "service-1-item-6": "Уровень владения иностранным языком и готовность к его улучшению, если это необходимо.",
      "service-1-text-2": "Эта информация помогает нам создать ваш уникальный профиль, который станет основой для подбора вакансий.",
      "service-1-alt": "Персональная консультация",
      "service-2-title": "Анализ рынка труда",
      "service-2-text": "Мы проводим глубокий анализ рынка труда в Великобритании и Германии, чтобы найти вакансии, соответствующие вашим навыкам и ожиданиям. Наша команда:",
      "service-2-item-1": "Изучает актуальные предложения от проверенных работодателей.",
      "service-2-item-2": "Учитывает текущие тренды в выбранной вами отрасли.",
      "service-2-item-3": "Оценивает перспективы карьерного роста и стабильности в конкретных компаниях.",
      "service-2-item-4": "Сопоставляет ваши навыки с требованиями работодателей, чтобы предложить вам только те позиции, где вы сможете максимально реализовать свой потенциал.",
      "service-2-alt": "Анализ рынка труда",
      "service-3-title": "Подбор вакансий",
      "service-3-text": "На основе собранной информации мы формируем список вакансий, который включает:",
      "service-3-item-1": "Подробное описание должности, включая обязанности, требования и условия труда.",
      "service-3-item-2": "Информацию о работодателе, его репутации и корпоративной культуре.",
      "service-3-item-3": "Уровень заработной платы и дополнительные бонусы (например, медицинская страховка, оплачиваемый отпуск, корпоративное жилье).",
      "service-3-item-4": "Возможности для профессионального развития, такие как обучение или повышение квалификации.",
      "service-3-text-2": "Мы предоставляем вам несколько вариантов, чтобы вы могли выбрать наиболее подходящий. Если ни один из предложенных вариантов не соответствует вашим ожиданиям, мы продолжаем поиск, пока не найдем идеальную вакансию.",
      "service-3-alt": "Подбор вакансий",
      "service-4-title": "Сопровождение в процессе отбора",
      "service-4-text": "После выбора вакансии мы поддерживаем вас на всех этапах взаимодействия с работодателем:",
      "service-4-item-1": "Помогаем подготовить профессиональное резюме и сопроводительное письмо, адаптированные под стандарты Великобритании и Германии.",
      "service-4-item-2": "Готовим вас к собеседованию, предоставляя советы по ответам на типичные вопросы и культурным особенностям общения с иностранными работодателями.",
      "service-4-item-3": "При необходимости организуем языковые курсы или консультации для улучшения ваших навыков общения на английском или немецком языке.",
      "service-4-alt": "Сопровождение в процессе отбора",
      "service-5-title": "Постоянная обратная связь",
      "service-5-text": "Мы поддерживаем связь с вами на каждом этапе, чтобы убедиться, что процесс подбора вакансий идет гладко. Если ваши предпочтения меняются или вы хотите рассмотреть другие варианты, мы оперативно корректируем поиск. Наша цель — не просто найти вам работу, а обеспечить, чтобы она полностью соответствовала вашим ожиданиям и способствовала вашему профессиональному и личному росту.",
      "service-5-alt": "Постоянная обратная связь",
      "services-why-effective": "Почему наш подход эффективен?",
      "services-why-1": "<b>Качество</b>: Мы сотрудничаем только с проверенными работодателями, что гарантирует надежность и стабильность.",
      "services-why-2": "<b>Индивидуализация</b>: Мы учитываем не только ваши профессиональные навыки, но и личные пожелания, чтобы работа приносила вам удовлетворение.",
      "services-why-3": "<b>Гибкость</b>: Если ваши приоритеты меняются, мы адаптируем поиск под новые требования.",
      "services-why-4": "<b>Экспертиза</b>: Наша команда обладает глубокими знаниями о рынке труда в Великобритании и Германии, что позволяет нам предлагать только актуальные и перспективные вакансии.",
      "services-cta": "С нами вы можете быть уверены, что найдете работу, которая не только соответствует вашим навыкам, но и открывает новые возможности для вашей карьеры за границей. Свяжитесь с нами, чтобы начать путь к работе вашей мечты!",
      managers: "Менеджеры",
      "manager-1-title": "Анна Иванова",
      "manager-1-text": "Специалист по трудоустройству в Великобритании",
      "manager-1-button": "Подробнее",
      "manager-1-alt": "Менеджер 1",
      "manager-2-title": "Михаил Петров",
      "manager-2-text": "Эксперт по немецкому рынку труда",
      "manager-2-button": "Подробнее",
      "manager-2-alt": "Менеджер 2",
      "manager-3-title": "Елена Смирнова",
      "manager-3-text": "Координатор визовых вопросов",
      "manager-3-button": "Подробнее",
      "manager-3-alt": "Менеджер 3",
      "manager-4-title": "Алексей Кузнецов",
      "manager-4-text": "Специалист по сопровождению клиентов",
      "manager-4-button": "Подробнее",
      "manager-4-alt": "Менеджер 4",
      vacancies: "Вакансии",
      "vacancy-1-title": "Программист (Германия)",
      "vacancy-1-salary": "Зарплата: €60,000/год",
      "vacancy-1-requirements": "Требования: Знание Python, опыт 2+ года.",
      "vacancy-2-title": "Медсестра (Великобритания)",
      "vacancy-2-salary": "Зарплата: £35,000/год",
      "vacancy-2-requirements": "Требования: Медицинское образование, знание английского.",
      footer: "© 2025 WorkAbroad. Все права защищены."
    },
    en: {
      title: "Jobs in the UK and Germany",
      logo: "Kosoleth SW Limited",
      about: "About Us",
      "about-subtitle": "About Our Company",
      "about-text-1": "We are a professional company specializing in employment in the UK and Germany. Our mission is to help you find your dream job abroad with minimal effort. We understand that relocating and starting a new career in another country can be challenging, so we strive to make this process as simple, transparent, and comfortable as possible for you.",
      "about-services-title": "Our Services",
      "about-service-1": "Personalized approach to your preferences: We consider your professional skills, experience, interests, and career goals to find vacancies that perfectly match your expectations. Whether you are looking for a job in IT, healthcare, construction, hospitality, or another field, we will find the best options for you.",
      "about-service-2": "Full support at every stage: We take full responsibility for preparing the necessary documents, including visas, work permits, and other legal formalities. Our team of professionals carefully checks every step, allowing you to focus on preparing for your new job rather than dealing with bureaucracy.",
      "about-service-3": "Support with any challenges: We don’t just find you a job — we are with you every step of the way. If you encounter any issues, such as adapting to a new environment, language barriers, or other challenges, our team will promptly help resolve them. We provide consultations and support to ensure you feel confident in your new country.",
      "about-service-4": "Collaboration with trusted employers: We work only with reliable and verified companies in the UK and Germany, ensuring stable working conditions, fair pay, and a safe working environment.",
      "about-why-us": "Why Choose Us?",
      "about-why-us-text": "Our goal is not just to find you a job but to ensure your success and comfort abroad. We take pride in helping people achieve their dreams by offering personalized solutions and comprehensive support. With us, you can be confident that every step toward your new career will be carefully planned and executed.",
      "about-cta": "Contact us today, and let’s start building your future together!",
      services: "Our Services",
      "services-title": "Finding vacancies that match your skills and expectations",
      "services-subtitle": "We understand that finding a job abroad is a significant step that requires a personalized approach. Our company has developed a comprehensive job-matching process to ensure a perfect fit with your professional skills, experience, and personal expectations. Here’s how we do it:",
      "service-1-title": "Personal Consultation",
      "service-1-text": "We start with a detailed discussion of your goals and preferences. Our specialists conduct a consultation to determine:",
      "service-1-item-1": "Your professional experience and qualifications.",
      "service-1-item-2": "Preferred industries (e.g., IT, healthcare, construction, hospitality, engineering, etc.).",
      "service-1-item-3": "Desired salary level.",
      "service-1-item-4": "Geographical preferences (e.g., specific cities or regions in the UK or Germany).",
      "service-1-item-5": "Your expectations for working conditions, such as schedule, career growth, or additional benefits.",
      "service-1-item-6": "Your level of proficiency in a foreign language and willingness to improve it if necessary.",
      "service-1-text-2": "This information helps us create your unique profile, which serves as the basis for job matching.",
      "service-1-alt": "Personal Consultation",
      "service-2-title": "Labor Market Analysis",
      "service-2-text": "We conduct an in-depth analysis of the labor market in the UK and Germany to find vacancies that match your skills and expectations. Our team:",
      "service-2-item-1": "Reviews current offers from trusted employers.",
      "service-2-item-2": "Considers current trends in your chosen industry.",
      "service-2-item-3": "Evaluates career growth opportunities and stability in specific companies.",
      "service-2-item-4": "Matches your skills with employer requirements to offer you positions where you can maximize your potential.",
      "service-2-alt": "Labor Market Analysis",
      "service-3-title": "Job Matching",
      "service-3-text": "Based on the collected information, we compile a list of vacancies that includes:",
      "service-3-item-1": "Detailed job descriptions, including responsibilities, requirements, and working conditions.",
      "service-3-item-2": "Information about the employer, their reputation, and corporate culture.",
      "service-3-item-3": "Salary levels and additional benefits (e.g., health insurance, paid leave, corporate housing).",
      "service-3-item-4": "Opportunities for professional development, such as training or upskilling.",
      "service-3-text-2": "We provide you with several options so you can choose the most suitable one. If none of the proposed options meet your expectations, we continue the search until we find the perfect vacancy.",
      "service-3-alt": "Job Matching",
      "service-4-title": "Support During the Selection Process",
      "service-4-text": "After selecting a vacancy, we support you at every stage of interaction with the employer:",
      "service-4-item-1": "We help prepare a professional resume and cover letter tailored to UK and Germany standards.",
      "service-4-item-2": "We prepare you for interviews by providing tips on answering common questions and understanding cultural nuances of communication with foreign employers.",
      "service-4-item-3": "If needed, we organize language courses or consultations to improve your communication skills in English or German.",
      "service-4-alt": "Support During the Selection Process",
      "service-5-title": "Ongoing Feedback",
      "service-5-text": "We stay in touch with you at every stage to ensure the job-matching process runs smoothly. If your preferences change or you want to explore other options, we promptly adjust the search. Our goal is not just to find you a job but to ensure it fully meets your expectations and supports your professional and personal growth.",
      "service-5-alt": "Ongoing Feedback",
      "services-why-effective": "Why is our approach effective?",
      "services-why-1": "<b>Quality</b>: We collaborate only with trusted employers, ensuring reliability and stability.",
      "services-why-2": "<b>Personalization</b>: We consider not only your professional skills but also your personal preferences to ensure job satisfaction.",
      "services-why-3": "<b>Flexibility</b>: If your priorities change, we adapt the search to meet new requirements.",
      "services-why-4": "<b>Expertise</b>: Our team has deep knowledge of the labor markets in the UK and Germany, allowing us to offer only relevant and promising vacancies.",
      "services-cta": "With us, you can be confident that you’ll find a job that not only matches your skills but also opens new opportunities for your career abroad. Contact us to start your journey to your dream job!",
      managers: "Our Managers",
      "manager-1-title": "Anna Ivanova",
      "manager-1-text": "UK Employment Specialist",
      "manager-1-button": "Learn More",
      "manager-1-alt": "Manager 1",
      "manager-2-title": "Mikhail Petrov",
      "manager-2-text": "German Labor Market Expert",
      "manager-2-button": "Learn More",
      "manager-2-alt": "Manager 2",
      "manager-3-title": "Elena Smirnova",
      "manager-3-text": "Visa Coordinator",
      "manager-3-button": "Learn More",
      "manager-3-alt": "Manager 3",
      "manager-4-title": "Alexey Kuznetsov",
      "manager-4-text": "Client Support Specialist",
      "manager-4-button": "Learn More",
      "manager-4-alt": "Manager 4",
      vacancies: "Vacancies",
      "vacancy-1-title": "Programmer (Germany)",
      "vacancy-1-salary": "Salary: €60,000/year",
      "vacancy-1-requirements": "Requirements: Knowledge of Python, 2+ years of experience.",
      "vacancy-2-title": "Nurse (UK)",
      "vacancy-2-salary": "Salary: £35,000/year",
      "vacancy-2-requirements": "Requirements: Medical education, English proficiency.",
      footer: "© 2025 WorkAbroad. All rights reserved."
    },
    de: {
      title: "Jobs in Großbritannien und Deutschland",
      logo: "Kosoleth SW Limited",
      about: "Über uns",
      "about-subtitle": "Über unser Unternehmen",
      "about-text-1": "Wir sind ein professionelles Unternehmen, das sich auf die Arbeitsvermittlung in Großbritannien und Deutschland spezialisiert hat. Unsere Mission ist es, Ihnen dabei zu helfen, Ihren Traumjob im Ausland mit minimalem Aufwand zu finden. Wir verstehen, dass ein Umzug und der Beginn einer neuen Karriere in einem anderen Land herausfordernd sein können, daher streben wir an, diesen Prozess so einfach, transparent und angenehm wie möglich zu gestalten.",
      "about-services-title": "Unsere Dienstleistungen",
      "about-service-1": "Individueller Ansatz für Ihre Präferenzen: Wir berücksichtigen Ihre beruflichen Fähigkeiten, Erfahrungen, Interessen und Karriereziele, um Stellenangebote zu finden, die perfekt zu Ihren Erwartungen passen. Egal, ob Sie eine Stelle in der IT, im Gesundheitswesen, im Bauwesen, im Gastgewerbe oder in einem anderen Bereich suchen, wir finden die besten Optionen für Sie.",
      "about-service-2": "Umfassende Unterstützung in allen Phasen: Wir übernehmen die volle Verantwortung für die Erledigung der notwendigen Dokumente, einschließlich Visa, Arbeitserlaubnisse und anderer rechtlicher Formalitäten. Unser Team von Fachleuten prüft jeden Schritt sorgfältig, damit Sie sich auf die Vorbereitung Ihrer neuen Stelle konzentrieren können, anstatt sich mit Bürokratie zu beschäftigen.",
      "about-service-3": "Unterstützung bei Herausforderungen: Wir finden nicht nur einen Job für Sie – wir sind während des gesamten Prozesses an Ihrer Seite. Sollten Fragen oder Schwierigkeiten auftreten, sei es bei der Anpassung an eine neue Umgebung, Sprachbarrieren oder anderen Herausforderungen, unser Team hilft Ihnen schnell weiter. Wir bieten Beratungen und Unterstützung, damit Sie sich in Ihrem neuen Land sicher fühlen.",
      "about-service-4": "Zusammenarbeit mit vertrauenswürdigen Arbeitgebern: Wir arbeiten ausschließlich mit zuverlässigen und geprüften Unternehmen in Großbritannien und Deutschland zusammen, was Ihnen stabile Arbeitsbedingungen, faire Bezahlung und eine sichere Arbeitsumgebung garantiert.",
      "about-why-us": "Warum uns wählen?",
      "about-why-us-text": "Unser Ziel ist es, Ihnen nicht nur einen Job zu finden, sondern Ihren Erfolg und Komfort im Ausland zu sichern. Wir sind stolz darauf, Menschen dabei zu helfen, ihre Träume zu verwirklichen, indem wir personalisierte Lösungen und umfassende Unterstützung anbieten. Mit uns können Sie sicher sein, dass jeder Schritt auf dem Weg zu Ihrer neuen Karriere sorgfältig geplant und umgesetzt wird.",
      "about-cta": "Kontaktieren Sie uns noch heute, und lassen Sie uns gemeinsam Ihre Zukunft gestalten!",
      services: "Unsere Dienstleistungen",
      "services-title": "Finden von Stellen, die Ihren Fähigkeiten und Erwartungen entsprechen",
      "services-subtitle": "Wir verstehen, dass die Jobsuche im Ausland ein bedeutender Schritt ist, der einen individuellen Ansatz erfordert. Unser Unternehmen hat einen umfassenden Prozess zur Stellenvermittlung entwickelt, um eine perfekte Übereinstimmung mit Ihren beruflichen Fähigkeiten, Erfahrungen und persönlichen Erwartungen zu gewährleisten. So gehen wir vor:",
      "service-1-title": "Persönliche Beratung",
      "service-1-text": "Wir beginnen mit einer detaillierten Besprechung Ihrer Ziele und Präferenzen. Unsere Spezialisten führen eine Beratung durch, in der wir Folgendes ermitteln:",
      "service-1-item-1": "Ihre berufliche Erfahrung und Qualifikationen.",
      "service-1-item-2": "Bevorzugte Branchen (z. B. IT, Gesundheitswesen, Bauwesen, Gastgewerbe, Ingenieurwesen usw.).",
      "service-1-item-3": "Gewünschtes Gehaltsniveau.",
      "service-1-item-4": "Geografische Präferenzen (z. B. bestimmte Städte oder Regionen in Großbritannien oder Deutschland).",
      "service-1-item-5": "Ihre Erwartungen an die Arbeitsbedingungen, wie Arbeitszeiten, Karrierewachstum oder zusätzliche Vorteile.",
      "service-1-item-6": "Ihr Sprachniveau und die Bereitschaft, es bei Bedarf zu verbessern.",
      "service-1-text-2": "Diese Informationen helfen uns, Ihr einzigartiges Profil zu erstellen, das die Grundlage für die Stellenvermittlung bildet.",
      "service-1-alt": "Persönliche Beratung",
      "service-2-title": "Arbeitsmarktanalyse",
      "service-2-text": "Wir führen eine eingehende Analyse des Arbeitsmarktes in Großbritannien und Deutschland durch, um Stellenangebote zu finden, die Ihren Fähigkeiten und Erwartungen entsprechen. Unser Team:",
      "service-2-item-1": "Prüft aktuelle Angebote von vertrauenswürdigen Arbeitgebern.",
      "service-2-item-2": "Berücksichtigt aktuelle Trends in Ihrer gewählten Branche.",
      "service-2-item-3": "Bewertet Karrierewachstumschancen und Stabilität in bestimmten Unternehmen.",
      "service-2-item-4": "Vergleicht Ihre Fähigkeiten mit den Anforderungen der Arbeitgeber, um Ihnen nur Positionen anzubieten, bei denen Sie Ihr Potenzial voll ausschöpfen können.",
      "service-2-alt": "Arbeitsmarktanalyse",
      "service-3-title": "Stellenvermittlung",
      "service-3-text": "Basierend auf den gesammelten Informationen erstellen wir eine Liste von Stellenangeboten, die Folgendes umfasst:",
      "service-3-item-1": "Detaillierte Stellenbeschreibungen, einschließlich Aufgaben, Anforderungen und Arbeitsbedingungen.",
      "service-3-item-2": "Informationen über den Arbeitgeber, dessen Ruf und Unternehmenskultur.",
      "service-3-item-3": "Gehaltsniveaus und zusätzliche Vorteile (z. B. Krankenversicherung, bezahlter Urlaub, Unternehmenswohnungen).",
      "service-3-item-4": "Möglichkeiten zur beruflichen Weiterentwicklung, wie Schulungen oder Qualifikationsverbesserungen.",
      "service-3-text-2": "Wir bieten Ihnen mehrere Optionen, damit Sie die am besten geeignete auswählen können. Wenn keine der vorgeschlagenen Optionen Ihren Erwartungen entspricht, setzen wir die Suche fort, bis wir die perfekte Stelle finden.",
      "service-3-alt": "Stellenvermittlung",
      "service-4-title": "Unterstützung während des Auswahlprozesses",
      "service-4-text": "Nach der Auswahl einer Stelle unterstützen wir Sie in jeder Phase der Interaktion mit dem Arbeitgeber:",
      "service-4-item-1": "Wir helfen bei der Erstellung eines professionellen Lebenslaufs und Anschreibens, die an die Standards in Großbritannien und Deutschland angepasst sind.",
      "service-4-item-2": "Wir bereiten Sie auf Vorstellungsgespräche vor, indem wir Tipps zu häufig gestellten Fragen und kulturellen Nuancen der Kommunikation mit ausländischen Arbeitgebern geben.",
      "service-4-item-3": "Bei Bedarf organisieren wir Sprachkurse oder Beratungen, um Ihre Kommunikationsfähigkeiten auf Englisch oder Deutsch zu verbessern.",
      "service-4-alt": "Unterstützung während des Auswahlprozesses",
      "service-5-title": "Kontinuierliches Feedback",
      "service-5-text": "Wir bleiben auf jedem Schritt in Kontakt mit Ihnen, um sicherzustellen, dass der Stellenvermittlungsprozess reibungslos verläuft. Wenn sich Ihre Präferenzen ändern oder Sie andere Optionen in Betracht ziehen möchten, passen wir die Suche schnell an. Unser Ziel ist nicht nur, Ihnen einen Job zu finden, sondern sicherzustellen, dass er Ihren Erwartungen voll entspricht und Ihr berufliches und persönliches Wachstum fördert.",
      "service-5-alt": "Kontinuierliches Feedback",
      "services-why-effective": "Warum ist unser Ansatz effektiv?",
      "services-why-1": "<b>Qualität</b>: Wir arbeiten nur mit vertrauenswürdigen Arbeitgebern zusammen, was Zuverlässigkeit und Stabilität garantiert.",
      "services-why-2": "<b>Individualisierung</b>: Wir berücksichtigen nicht nur Ihre beruflichen Fähigkeiten, sondern auch Ihre persönlichen Wünsche, um Ihnen Zufriedenheit zu garantieren.",
      "services-why-3": "<b>Flexibilität</b>: Wenn sich Ihre Prioritäten ändern, passen wir die Suche an neue Anforderungen an.",
      "services-why-4": "<b>Expertise</b>: Unser Team verfügt über tiefgehende Kenntnisse des Arbeitsmarktes in Großbritannien und Deutschland, was es uns ermöglicht, nur relevante und vielversprechende Stellen anzubieten.",
      "services-cta": "Mit uns können Sie sicher sein, dass Sie einen Job finden, der nicht nur Ihren Fähigkeiten entspricht, sondern auch neue Möglichkeiten für Ihre Karriere im Ausland eröffnet. Kontaktieren Sie uns, um Ihre Reise zu Ihrem Traumjob zu beginnen!",
      managers: "Unsere Manager",
      "manager-1-title": "Anna Ivanova",
      "manager-1-text": "Spezialistin für Arbeitsvermittlung in Großbritannien",
      "manager-1-button": "Mehr erfahren",
      "manager-1-alt": "Manager 1",
      "manager-2-title": "Mikhail Petrov",
      "manager-2-text": "Experte für den deutschen Arbeitsmarkt",
      "manager-2-button": "Mehr erfahren",
      "manager-2-alt": "Manager 2",
      "manager-3-title": "Elena Smirnova",
      "manager-3-text": "Visakoordinatorin",
      "manager-3-button": "Mehr erfahren",
      "manager-3-alt": "Manager 3",
      "manager-4-title": "Alexey Kuznetsov",
      "manager-4-text": "Spezialist für Kundenbetreuung",
      "manager-4-button": "Mehr erfahren",
      "manager-4-alt": "Manager 4",
      vacancies: "Stellenangebote",
      "vacancy-1-title": "Programmierer (Deutschland)",
      "vacancy-1-salary": "Gehalt: €60,000/Jahr",
      "vacancy-1-requirements": "Anforderungen: Kenntnisse in Python, 2+ Jahre Erfahrung.",
      "vacancy-2-title": "Krankenschwester (Großbritannien)",
      "vacancy-2-salary": "Gehalt: £35,000/Jahr",
      "vacancy-2-requirements": "Anforderungen: Medizinische Ausbildung, Englischkenntnisse.",
      footer: "© 2025 WorkAbroad. Alle Rechte vorbehalten."
    }
  };
  
  // Получение сохраненного языка или установка русского по умолчанию
  let currentLang = localStorage.getItem('language') || 'ru';
  
  // Функция для обновления текстов на странице
  function updateLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
  
    // Обновляем элементы с атрибутом data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      if (element.tagName === 'TITLE') {
        document.title = translations[lang][key] || key;
      } else {
        element.innerHTML = translations[lang][key] || key; // Используем innerHTML для поддержки тегов <b>
      }
    });
  
    // Обновляем placeholder'ы
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
      const key = element.getAttribute('data-i18n-placeholder');
      element.placeholder = translations[lang][key] || key;
    });
  
    // Обновляем атрибут alt для изображений
    document.querySelectorAll('[data-i18n-alt]').forEach(element => {
      const key = element.getAttribute('data-i18n-alt');
      element.alt = translations[lang][key] || key;
    });
  
    // Обновляем атрибут lang в HTML
    document.documentElement.lang = lang;
  }
  
  // Обработчик события для кнопок переключения языка
  document.addEventListener('DOMContentLoaded', () => {
    const langButtons = document.querySelectorAll('.lang-switch');
    
    langButtons.forEach(button => {
      button.addEventListener('click', () => {
        const lang = button.getAttribute('data-lang');
        updateLanguage(lang);
        
        // Обновляем активное состояние кнопок
        langButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
      });
    });
  
    // Устанавливаем начальный язык
    updateLanguage(currentLang);
    // Устанавливаем активную кнопку
    langButtons.forEach(btn => {
      if (btn.getAttribute('data-lang') === currentLang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  
    // Инициализация Swiper
    const swiper = new Swiper('.swiper-container', {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 20,
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
          spaceBetween: 30,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 40,
        },
      },
    });
  });
  
  // Функция отправки формы (заглушка)
  function submitForm() {
    alert(translations[currentLang]["submit-button"] + ": Form submitted!");
  }