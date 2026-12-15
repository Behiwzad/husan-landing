// English content — taken from husan.ir/en (light copy-edits only).
import type { Site } from "./site";

export const siteEn: Site = {
  company: {
    name: "Husan",
    nameEn: "Husan",
    tagline: "Takin Software Innovators",
    since: "2020",
    email: "info@husan.ir",
    phone: "+98 41 3383 0728",
    phoneHref: "tel:+984133830728",
    mobile: "+98 912 798 3569",
    mobileHref: "tel:+989127983569",
    address: "Growth Center, University of Tabriz, 29 Bahman St., Tabriz, Iran",
    instagram: { handle: "@husanco", href: "https://www.instagram.com/husanco?igsi=Z3pscXl6Ynp3Mnd4" },
    linkedin: { handle: "Husan Co.", href: "https://www.linkedin.com/company/husanco/" },
    support: "We are available 24/7 to provide services to our customers!",
    copyright:
      "All rights to the products and content of this site belong to Husan, and any unauthorized copying of site content and products is prohibited without our consent.",
  },
  nav: [
    { href: "/", label: "Home" },
    { href: "/services", label: "Our Services" },
    { href: "/products", label: "Our Products" },
    { href: "/contact-us", label: "Contact Us" },
  ],
  home: {
    hero:
      "Husan Company operates in the field of executing large software projects, customizing software, infrastructure and software consulting, IT services sales, participation in the implementation and deployment of smart systems, research and development of advanced software and intelligent technologies, and providing innovative automation and IoT solutions to its customers to improve their efficiency and reduce their costs.",
    servicesIntro:
      "Husan Company offers a variety of consulting services to help organizations, institutions, government and private companies based on the experience and knowledge of its senior managers in various software and artificial intelligence fields, including preparing RFPs, system analysis and design, assisting in software system deployment, process automation, and designing IoT-based systems. Also, in collaboration with organizations and companies, it has developed a number of smart software systems. The company is also ready to share these systems, customize various software and smart systems, and jointly invest with companies and organizations to develop products.",
    services: [
      {
        icon: "brain",
        title: "Automation Services",
        text: "Given the increasing importance of AI adoption in organizations, this company declares its readiness to design intelligent systems to predict the future status of organizations.",
      },
      {
        icon: "consult",
        title: "Consulting Services",
        text: "Offering specialized and personalized consultations focusing on your needs, preparing RFPs, deploying new systems, consulting on system automation, and improving your business performance.",
      },
      {
        icon: "code",
        title: "Custom Software Services",
        text: "Designing and implementing high-quality custom software with various capabilities based on your needs to provide the best user experience.",
      },
      {
        icon: "data",
        title: "Big Data Services",
        text: "Big data solutions and data analysis using advanced artificial intelligence technologies, implemented by experienced specialists, to enhance performance and increase your productivity.",
      },
    ],
    productsLead: "Our most developed products",
    productBlurbs: {
      satak:
        "This system detects the consumption figures of subscribers by receiving images from various types of meters, both mechanical and digital. Initially, this system learns from the collected images to provide maximum detection accuracy. In the next stage it learns using new machine learning techniques developed by this company, such as deep neural networks. The resulting model is ultimately embedded in a mobile application to detect subscriber consumption after an image of a mechanical meter is taken.",
      robov:
        "The remote medical system 'RoboV' is a comprehensive system for providing various medical services to patients, doctors, medical centers, and clinics. This system includes various accesses and user panels for managing clinics and hospitals. Its main features include managing medical records, managing patient histories, online and in-person appointments, managing tests, financial management, message and notification management, and wallet management. In this system, doctors can schedule online and in-person visits, and patients can reserve based on the type of visit. The system also sends various notifications for patient follow-ups and referrals and can receive and record results from various medical devices in patient medical records.",
      yadina:
        "'Electronic Learning' refers to a set of educational activities carried out using electronic tools such as audio, visual, computer, network, virtual, etc. In other words, all programs that lead to learning through computer networks, especially the Internet, are called electronic learning. The term e-learning includes a wide range of applications and functions, including web-based training, computer-based training, virtual classes, and electronic collaborations. E-learning is a practical example of distance learning...",
      sap:
        "The comprehensive user portal platform (SAP) is an intelligent platform that automatically collects users' research works from various repositories, displays them in the user panel and, with the user's approval, publishes them on their profile. This system can connect to various related systems for data transmission, includes various accesses and user panels, and provides services in multiple languages. The portal builds profiles for all its users and offers external pages in several languages. Internal panels are used for validation and information entry. Users can share all the information they need to present, including files, with their clients. Messaging and notification systems are also integrated into this system.",
      decov:
        "DecoV is an intelligent interior decoration system that enables users to visualize the interior decoration of their homes using virtual and augmented reality and artificial intelligence. This system allows users to visualize their interiors using images taken from the desired location and recommended products. Manufacturers of tiles, parquet, stone, and paint can display their products in it. Customers can photograph the desired spaces in their homes to select and place products online and make precise decisions about color and design. This system is also usable on mobile phones to easily meet user needs.",
      "yadina-portal":
        "Yadina Platform is a comprehensive content portal system that manages, markets, and presents educational and specialized content. Its main objectives include increasing the efficiency of the private sector and improving the level of professional education through online audiences.",
      samab:
        "In this system, our focus is on designing an intelligent monitoring system for comprehensive water distribution. This technology allows us to monitor and efficiently manage the water distribution network using the Internet of Things and artificial intelligence. The goal of this system is intelligent control and monitoring of the water distribution network and automatic actions and notifications in emergencies. This system includes various accesses and panels for network management. Various reports and charts have been included to display the distribution trend for managers. This system also includes a smart board designed and built by company experts.",
      robomed:
        "RoboMed Remote Medical System is a comprehensive system for providing remote medical services to patients. This system uses robots containing a number of remotely controllable medical equipment and cameras that can send online tests, including vital signs and various medical images, to the attending physician.",
    },
    homeProducts: ["satak", "robov", "yadina", "sap", "decov", "yadina-portal", "samab", "robomed"],
    about:
      "Our company officially started its activities in the field of information technology, artificial intelligence, and software engineering in 2020 (1399 SH). We take pride in being a knowledge-based company. The main goal of our company includes participating in large-scale software projects, infrastructure and software consulting, IT services sales, implementation of intelligent systems, big data analytics, offering business models based on data, microservices architecture consulting, and various consulting and implementation services. Leveraging our knowledge and expertise, this company dedicates all efforts to providing innovative and advanced solutions to our customers to help improve their efficiency and business.",
    certificates:
      "We are delighted to have developed and implemented a variety of products in the fields of information technology and artificial intelligence over the past few years, thanks to the efforts of our specialized teams and excellent collaborations with companies and organizations. Our products include e-learning, virtual classrooms, remote medicine, energy management, user profile management in IT, smart monitoring, medical robot design, intelligent decoration design, and smart meter reading in AI. Recently, we have also reached good agreements with several organizations and companies to collaborate on designing smart systems and software. We hope to provide more services to our valued customers in the near future.",
    certificateImages: [
      "https://s3.husan.ir/husan-static/certificate1.webp",
      "https://s3.husan.ir/husan-static/certificate2.webp",
      "https://s3.husan.ir/husan-static/certificate3.webp",
    ],
  },
  customers: [
    {
      name: "Asia Watt Tehran Company",
      short: "Asia Watt Tehran",
      period: "2021",
      project: "Baseline",
      text: "Husan is proud to have the Baseline project for Asia Watt Tehran in its portfolio. The project started in 2021 and was completed the same year, delivering a web system and a mobile system to the client. It is an AI-based intelligent system for identifying and measuring electricity consumption patterns, designed to implement pattern matching and recognition in electrical energy management systems. The system monitors and analyzes information online with a response time under 5 seconds and has been piloted and evaluated in an industrial unit.",
    },
    {
      name: "Center for Academic Publishing (Ministry of Science, Research and Technology)",
      short: "Center for Academic Publishing",
      period: "2021 – 2022",
      project: "Yadina content portal",
      text: "The joint project of the Yadina content portal with the Center for Academic Publishing began in 2021 and was completed and delivered to the center in 2022. The aim of this project was to create, manage, market, and provide a repository of various educational, professional, and specialized contents at the national level. This system emphasized professional, specialized, and academic contents. The features of this system include content uploading, creating user accounts, creating a shopping cart, ranking contents based on user reviews, and various user panels.",
    },
    {
      name: "Tabriz Electricity Distribution Company",
      short: "Tabriz Electricity Distribution",
      period: "2022 – present",
      project: "SATAK",
      text: "Husan is proud to have collaborated with Tabriz Electricity Distribution Company since 2022. The SATAK system, the result of this collaboration, has led to a knowledge-based product. It includes a mobile application and a web system for user management. Its goal is to detect and identify the readings of mechanical electricity meters from images. It extracts the meter reading, transfers the results to other systems for customer billing, and recognizes the figures without needing the internet — using only the phone's own resources.",
    },
    {
      name: "East Azerbaijan Province Water and Wastewater Company",
      short: "East Azerbaijan Water & Wastewater",
      period: "2023 – 2024",
      project: "Smart water transmission",
      text: "Husan proudly announces the initiation and completion of the smart water transmission project with East Azerbaijan Province Water and Wastewater Company. The purpose of this project was to design an intelligent monitoring system for water distribution as a comprehensive system. This technology allows precise and efficient monitoring of the water distribution network using the Internet of Things (IoT) and artificial intelligence. In this system, we aim for smart control and monitoring of the water distribution network, with automatic actions and notifications when necessary.",
    },
    {
      name: "Tabriz University of Medical Sciences",
      short: "Tabriz University of Medical Sciences",
      period: "",
      project: "Remote visit",
      text: "The remote visit project is the result of collaboration between this company and Tabriz University of Medical Sciences. This system employs a collection of remote communication technologies including video visits, email, smartphones, wireless tools, and other technologies to allow patients to remotely access their desired physician and be examined. In this system, the patient and physician are in different geographical locations, and information and communication technologies enable this interaction. Telemedicine, in general, involves providing real clinical services to patients remotely using information and communication technologies.",
    },
    {
      name: "GAT Company, Turkey",
      short: "GAT · Turkey",
      period: "2021 – 2022",
      project: "Madrich",
      text: "In line with its international collaborations, this company is proud of its partnership with GAT on developing clinic robots and related web systems under the project Madrich. In this project, a clinic robot equipped with various medical devices was built for use in physicians' clinics. The goal is to conduct remote patient visits so that all vital signs and necessary tests are performed by the robot with the assistance of a nurse during the visit, while the physician reviews the results in real time and records the diagnosis in the system. The project started in 2021 and was delivered in 2022.",
    },
    {
      name: "LINES Global, Turkey",
      short: "LINES Global · Turkey",
      period: "2022 – 2023",
      project: "Medical robots for care centers",
      text: "In line with the development of telemedicine and the use of medical robots, this company started a joint collaboration with LINES Global Turkey in 2022 and completed it in 2023. In this project, healthcare centers and their branches can register in the system, with all necessary elements of a healthcare center recorded. Any healthcare center equipped with a medical robot can provide services to patients with access to a physician. This successful project includes several user panels and has been deployed in Turkey and the UAE.",
    },
  ],
  faq: [
    {
      q: "Is an RFP necessary for software projects?",
      a: "Based on the experience of its managers, this company recommends that the requirements of every project be stated completely and clearly before it starts, so that the project scope is transparent for both the client and the contractor.",
    },
    {
      q: "Is it mandatory to use a specific methodology for software project implementation?",
      a: "Using an agile methodology for designing a software system is a requirement for system implementation by a professional team. Also, having analysis and design documentation should be considered a fundamental requirement for software deployment to the client.",
    },
    {
      q: "Is using a consulting team effective for a software project?",
      a: "A consulting team for a software and artificial intelligence project serves as a guarantee for system deployment in an operational environment. Therefore, it is recommended to use specialized consulting teams for medium and large projects.",
    },
    {
      q: "Can support for a system deployed in a company or organization be outsourced to a company other than the software developer?",
      a: "In general, this is possible but carries a very high risk. However, in emergencies, if the existing software has sufficient documentation, with some risk, its implementation is feasible.",
    },
  ],
  servicesPage: {
    intro:
      "Husan Company offers a variety of consulting services based on the experience and knowledge of its senior managers in various software and AI domains, aiming to assist organizations, institutions, governmental and private companies in achieving their technology and digital transformation goals. These services include RFP preparation, system analysis and design, assistance in deploying software systems, software customization, process and system automation, design and implementation of intelligent systems, and IoT-based system design.",
    groups: [
      {
        id: "consulting",
        kicker: "Consultancy",
        title: "Services",
        lead: "Providing technical and specialized consultancy tailored to organizational needs, problems, and processes.",
        items: [
          {
            icon: "file",
            title: "Requirements Analysis Consultancy",
            text: "Today, one of the most important requirements for most organizations and companies is preparing RFPs for the development and improvement of their current status. Preparing an RFP requires experts with practical experience, technical expertise, high systemic vision, and necessary scientific and technical knowledge. To meet these needs, our company, with the help of prominent professors and graduates from top universities in the country and Europe, declares its readiness to prepare various organizational and corporate RFPs for software systems and process automation.",
          },
          {
            icon: "layout",
            title: "System Analysis and Design Consultancy",
            text: "One of the issues between software companies and organizations is the lack of project scope transparency during contract definition. Therefore, software delivery often reveals problems caused by this lack of transparency. Our company, leveraging the experience of its managers and experts, declares its readiness to design and prepare the documents needed for standard analysis and design, so that organizations can be confident their processes are documented. In turn, the executing company keeps the real project scope and the client's expectations in view during implementation.",
          },
          {
            icon: "rocket",
            title: "Consultancy for Software Deployment",
            text: "The delivery and deployment of new systems by software companies in organizations is a persistent issue often faced with strong resistance that in many cases leads to project failure. Leveraging years of experience, our company has developed various software and infrastructure tests to ensure the stability of the new system. Subsequently, we define clear stages alongside organizations and provide the consultancy needed for this transition.",
          },
        ],
      },
      {
        id: "software",
        kicker: "Software",
        title: "Services",
        lead: "Husan Company has developed several systems in collaboration with organizations. The company declares its readiness to share these systems with companies and organizations, as well as customize software. The most important systems ready for joint service offering are as follows:",
        items: [
          {
            icon: "school",
            title: "Conducting Specialized Online Courses",
            text: "This company has developed a comprehensive system for conducting specialized online and offline training courses. This system can assist companies and organizations in conducting specialized training courses without the need to purchase software licenses. The system includes subsystems for training management, content management, exam management, online classes, and course certification. By defining the organizational manager and the desired course, this system provides the necessary access for the organizational manager to register learners and course instructors. Various training scenarios are among the advantages of this system.",
          },
          {
            icon: "health",
            title: "Clinic and Hospital Management",
            text: "This service has been developed for managing medical records, prescribing medications, conducting tests, and scheduling both in-person and online appointments. The company declares its readiness to share this service with physicians and hospitals. This service includes various user panels covering all aspects related to patients, clinics, and hospitals.",
          },
          {
            icon: "puzzle",
            title: "Product Customization",
            text: "In line with interacting with organizations and companies, this company declares its readiness to customize its products and any desired custom software for organizations and companies. The company also announces its readiness for joint investment to develop any type of software with other organizations and companies.",
          },
        ],
      },
      {
        id: "smart",
        kicker: "Smart",
        title: "Services",
        lead: "",
        items: [
          {
            icon: "data",
            title: "Big Data Services",
            text: "One of Husan Company's capabilities lies in data and big data analysis. Leveraging a group of postgraduate students and faculty members of the University of Tabriz and its own R&D team, the company has established a big data analysis center. This center is engaged in research and development on various platforms for intelligent data analysis. Preprocessing platforms for Persian, English, and image data are among the outputs of this center. The center also declares its readiness to analyze organizational data for developing management dashboards for decision-making in organizations. Organizational data analysis can also be very beneficial in improving organizational processes.",
          },
          {
            icon: "flow",
            title: "Process Automation",
            text: "Given the increasing importance of AI deployment in organizations, this company declares its readiness to design intelligent systems for predicting the future state of organizations and companies. Existing organizational data is a hidden wealth; learning from it can pave the way for a bright future for the organization.",
          },
          {
            icon: "brain",
            title: "AI-Based Services",
            text: "This company has developed several products based on artificial intelligence, most notably SATAK, the smart reading system for mechanical electricity, gas and water meters, and DecoV, the intelligent home decoration system. We declare our readiness to provide any service based on these products to organizations and companies. These products can power various intelligent monitoring for production lines and other industries, and the company announces its readiness to participate in such projects.",
          },
        ],
      },
    ],
    other: {
      title: "Other Services",
      text: "In line with serving companies and organizations, this company announces its readiness to support and consult on maintaining current systems of organizations. Services in this section include server maintenance, assistance in system load balancing, and consultancy to improve service delivery of current systems of organizations and companies.",
    },
  },
  productsPage: {
    intro:
      "Husan's products page brings you a beautiful and efficient world. With Husan, you enter a world of smart and innovative products that make life easier and more enjoyable. From advanced technologies to attractive designs, Husan enables you to experience something unique. With a wide range of products from smart devices to technology accessories, Husan aims to achieve a modern and optimal lifestyle for you.",
    brochureLead: "Discover the power of data, elevate your business",
  },
  contactPage: {
    intro:
      "We always listen to your opinions and suggestions and strive to improve the quality of our services. Therefore, if you have any questions, comments, or suggestions, please contact us. We look forward to collaborating with you and hearing good news from you.",
    formTitle: "Send Contact Us Form",
    formLead:
      "Thank you for your interest in our company. Please carefully complete the form below and send it to us. Our team will respond to your message as soon as possible.",
  },
};
