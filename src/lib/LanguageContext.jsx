import React, { createContext, useContext, useState } from 'react';

const translations = {
  pt: {
    // Navbar
    nav_home: 'Home',
    nav_skills: 'Skills',
    nav_projects: 'Projetos',
    nav_contact: 'Contato',
    nav_cta: 'INITIALIZE CONTACT',

    // Hero
    hero_protocol: 'FULL STACK SOFTWARE ENGINEER // JAVA • SPRING BOOT • REACT',
    hero_h1_line1: 'ENGENHARIA',
    hero_h1_line2: 'DE SOFTWARE',
    hero_h1_line3: '& SOLUÇÕES WEB',
    hero_desc: 'Formado em Análise e Desenvolvimento de Sistemas (UniFavip Wyden), com foco em APIs RESTful, plataformas de e-commerce e sistemas web em produção. Atuo no back-end com Java 21, Spring Boot 3, Spring Security, JWT e MySQL/MariaDB, no front-end com React, TypeScript e Tailwind CSS, e com deploy em VPS na Oracle Cloud (OCI).',
    hero_cta_contact: 'INICIAR CONTATO',
    hero_cta_skills: 'VER SKILLS',
    hero_available: 'DISPONÍVEL',
    home_featured_label: '> PROJETOS EM DESTAQUE',
    home_view_all_projects: 'VER TODOS OS PROJETOS',

    // Skills
    skills_protocol: 'System Protocol 02 // Tech Stack',
    skills_title1: 'SKILLS &',
    skills_title2: 'EXPERTISE',
    skills_desc: 'Tecnologias utilizadas em produção no back-end, front-end, bancos de dados, automação Python e infraestrutura cloud.',

    // Projects
    projects_protocol: 'System Protocol 03 // Portfolio',
    projects_title1: 'PROJETOS EM',
    projects_title2: 'DESTAQUE',
    projects_desc: 'Sistemas em produção, plataformas comerciais, APIs RESTful e ferramentas open source desenvolvidas do zero.',
    project_live: 'ACESSAR',
    project_code: 'GITHUB',
    project_private: 'Repo privado',

    // Contact
    contact_protocol: 'System Protocol 04 // Communication Channel',
    contact_title1: 'INITIALIZE',
    contact_title2: 'CONTACT',
    contact_desc: 'Ficou interessado? Quer tirar alguma dúvida ou discutir uma oportunidade? Se você procura um desenvolvedor focado em resolver problemas reais, vamos conversar — responderei em menos de 24 horas!',
    contact_label_name: '> IDENTIFICADOR',
    contact_label_email: '> ENDEREÇO DE RETORNO',
    contact_label_msg: '> PAYLOAD DA MENSAGEM',
    contact_placeholder_name: 'Mirosmar Oliveira',
    contact_placeholder_email: 'mirosmaroliveira20@gmail.com',
    contact_placeholder_msg: 'Descreva como posso te ajudar ou qual é o seu projeto...',
    contact_submit: 'TRANSMITIR MENSAGEM',
    contact_sent_title: '> MESSAGE_TRANSMITTED',
    contact_sent_desc: 'Mensagem recebida. Conexão estabelecida com sucesso.',
    contact_status_title: '> SYSTEM_STATUS',
    contact_status: 'STATUS',
    contact_status_val: 'DISPONÍVEL (REMOTO)',
    contact_location: 'LOCALIZAÇÃO',
    contact_location_val: 'Vertentes, PE · Brasil',
    contact_response: 'RESPOSTA',
    contact_response_val: '< 24 HORAS',
    contact_lang: 'IDIOMAS',
    contact_lang_val: 'PT-BR · EN (B1/B2)',
    contact_channels: '> CANAIS DE COMUNICAÇÃO',
    contact_cv_label: 'Currículo',
    contact_cv_sub: 'Visualizar PDF atualizado',
  },
  en: {
    nav_home: 'Home',
    nav_skills: 'Skills',
    nav_projects: 'Projects',
    nav_contact: 'Contact',
    nav_cta: 'INITIALIZE CONTACT',

    hero_protocol: 'FULL STACK SOFTWARE ENGINEER // JAVA • SPRING BOOT • REACT',
    hero_h1_line1: 'SOFTWARE',
    hero_h1_line2: 'ENGINEERING',
    hero_h1_line3: '& WEB SOLUTIONS',
    hero_desc: 'Graduated in Systems Analysis and Development (UniFavip Wyden), focused on building production RESTful APIs, e-commerce platforms, and modern web applications. Core stack: Java 21, Spring Boot 3, Spring Security, JWT, MySQL/MariaDB, React, TypeScript, Tailwind CSS, Python, and Oracle Cloud (OCI) VPS.',
    hero_cta_contact: 'INITIALIZE CONTACT',
    hero_cta_skills: 'VIEW SKILLS',
    hero_available: 'AVAILABLE',
    home_featured_label: '> FEATURED PROJECTS',
    home_view_all_projects: 'VIEW ALL PROJECTS',

    skills_protocol: 'System Protocol 02 // Tech Stack',
    skills_title1: 'SKILLS &',
    skills_title2: 'EXPERTISE',
    skills_desc: 'Production technologies across back-end, front-end, relational databases, Python automation, and cloud infrastructure.',

    projects_protocol: 'System Protocol 03 // Portfolio',
    projects_title1: 'FEATURED',
    projects_title2: 'PROJECTS',
    projects_desc: 'Production platforms, commercial web systems, RESTful APIs, and open-source tools built from scratch.',
    project_live: 'LIVE DEMO',
    project_code: 'GITHUB',
    project_private: 'Private repo',

    contact_protocol: 'System Protocol 04 // Communication Channel',
    contact_title1: 'INITIALIZE',
    contact_title2: 'CONTACT',
    contact_desc: 'Interested in working together or discussing an opportunity? If you\'re looking for a Full Stack Software Engineer focused on solving real-world problems, let\'s talk — I\'ll respond within 24 hours!',
    contact_label_name: '> IDENTIFIER',
    contact_label_email: '> RETURN ADDRESS',
    contact_label_msg: '> MESSAGE PAYLOAD',
    contact_placeholder_name: 'Your name or company',
    contact_placeholder_email: 'mirosmaroliveira20@gmail.com',
    contact_placeholder_msg: 'Describe how I can help you or what your project is...',
    contact_submit: 'TRANSMIT MESSAGE',
    contact_sent_title: '> MESSAGE_TRANSMITTED',
    contact_sent_desc: 'Message received. Connection established successfully.',
    contact_status_title: '> SYSTEM_STATUS',
    contact_status: 'STATUS',
    contact_status_val: 'AVAILABLE (REMOTE)',
    contact_location: 'LOCATION',
    contact_location_val: 'Vertentes, PE · Brazil',
    contact_response: 'RESPONSE',
    contact_response_val: '< 24 HOURS',
    contact_lang: 'LANGUAGES',
    contact_lang_val: 'PT-BR · EN (B1/B2)',
    contact_channels: '> COMMUNICATION CHANNELS',
    contact_cv_label: 'Resume',
    contact_cv_sub: 'View updated PDF',
  },
};

const LanguageContext = createContext({ lang: 'pt', t: () => '', toggleLang: () => { } });

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'pt');

  const toggleLang = () => {
    const next = lang === 'pt' ? 'en' : 'pt';
    setLang(next);
    localStorage.setItem('lang', next);
  };

  const t = (key) => translations[lang][key] || key;

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
