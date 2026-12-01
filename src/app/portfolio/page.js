"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import SectionTitle from "../../app/components/SectionTitle";
import ProjectCard from "../../app/components/ProjectCard";
import klassridelogo from "../../../public/klassridelogo.png";
import edisonawardslogo from "../../../public/Edisonawaredslogo.webp";
import provetlogo from "../../../public/provetlogo.png";
import Adsautomationlogo from "../../../public/ADSAUTOMATION.png";
import E_commerce from "../../../public/e-commercelogo.png"
import adminportallogo from "../../../public/ADMINPORTALlogo.png"
import klassrideimage1 from "../../../public/webimage/klassride.jpeg"
import klassrideimage2 from "../../../public/webimage/klassride1.jpeg"
import klassrideimage3 from "../../../public/webimage/klassride2.jpeg"
import klassrideimage4 from "../../../public/webimage/klassride3.jpeg"
import klassrideimage5 from "../../../public/webimage/klassride4.jpeg"
import klassrideimage6 from "../../../public/webimage/klassride5.jpeg"
import klassrideimage7 from "../../../public/webimage/klassride6.jpeg"
import klassrideimage8 from "../../../public/webimage/klassride8.jpeg"
import klassrideimage9 from "../../../public/webimage/klassride9.jpeg"
import klassrideimage10 from "../../../public/webimage//klassride10.png"
import klassrideimage11 from "../../../public/webimage/klassride11.jpeg"
import klassrideimage12 from "../../../public/webimage/klassride12.jpeg"
import provet1 from "../../../public/webimage/provet1.jpeg"
import provet2 from "../../../public/webimage/provet2.jpeg"
import provet3 from "../../../public/webimage/provet3.jpeg"
import provet4 from "../../../public/webimage/provet4.jpeg"
import provet5 from "../../../public/webimage/provet5.jpeg"
import edisonaward from "../../../public/webimage/edisonawards.jpg"
import edisonaward1 from "../../../public/webimage/edisonawards1.jpg"
import edisonaward2 from "../../../public/webimage/edisonawards2.jpg"
import whatsappmarketing4 from "../../../public/webimage/whatsappmarketing4.jpg"
import whatsappmarketing1 from "../../../public/webimage/whatsappmarketing1.jpg"
import whatsappmarketing2 from "../../../public/webimage/whatsappmarketing2.jpg"
import whatsappmarketing3 from "../../../public/webimage/whatsappmarketing3.jpg"
import qmc1 from '../../../public/webimage/qmc1.jpg'
import qmc2 from '../../../public/webimage/qmc2.jpg'
import qmc3 from '../../../public/webimage/qmc3.jpg'
import qmc4 from '../../../public/webimage/qmc4.jpg'
import qmc5 from '../../../public/webimage/qmc5.jpg'
import qmc6 from '../../../public/webimage/qmc6.jpg'
import employeeAtt1 from "../../../public/webimage/employessattendance1.png"
import employeeAtt2 from "../../../public/webimage/employessattendance2.png"
import employeeAtt3 from "../../../public/webimage/employessattendance3.png"
import employeeAtt4 from "../../../public/webimage/employessattendance4.png"
import employeeAtt5 from "../../../public/webimage/employessattendance5.png"
import greendart1 from '../../../public/webimage/green-dart-1.png'
import greendart2 from '../../../public/webimage/green-dart-2.png'
import greendart3 from '../../../public/webimage/green-dart-4.png'
import greendart4 from '../../../public/webimage/green-dart-5.png'
import greendart5 from '../../../public/webimage/green-dart-6.png'
import greendart6 from '../../../public/webimage/green-dart-7.png'
import greendartadmin1 from '../../../public/webimage/greendartadmin-1.png'
import greendartadmin2 from '../../../public/webimage/greendartadmin-2.png'
import greendartadmin3 from '../../../public/webimage/greendartadmin3.png'
import greendartadmin4 from '../../../public/webimage/greendartadmin4.png'
import greendartadmin5 from '../../../public/webimage/greendartadmin5.png'
import greendartadmin6 from '../../../public/webimage/greendartadmin6.png'
import penqueen1 from '../../../public/webimage/penqueen1.png'
import penqueen2 from '../../../public/webimage/penqueen2.png'
import penqueen3 from '../../../public/webimage/penqueen3.png'
import penqueen4 from '../../../public/webimage/penqueen4.png'
import tinnygenius1 from "../../../public/webimage/tinny-genius-1.png"
import tinnygenius2 from "../../../public/webimage/tinny-genius-2.png"
import tinnygenius3 from "../../../public/webimage/tinny-genius-3.png"
import tinnygenius4 from "../../../public/webimage/tinny-genius-4.png"
import tinnygenius5 from "../../../public/webimage/tinny-genius-5.png"
import tinnygenius6 from "../../../public/webimage/tinny-genius-6.png"
import tinnygenius7 from "../../../public/webimage/tinny-genius-7.png"
import tinnygenius8 from "../../../public/webimage/tinny-genius-8.png"
import tinnygenius9 from "../../../public/webimage/tinny-genius-9.png"
import tinnygenius10 from "../../../public/webimage/tinny-genius-10.png"
import react from "../../../public/React.png"
import reactnative from "../../../public/reactnative.png"
import css from "../../../public/css.jpeg"
import html from "../../../public/html.jpeg"
import nodejs from "../../../public/nodejs.jpeg"
import php from "../../../public/php.jpeg"
import firebase from "../../../public/firebase.png"
import bootstrap from "../../../public/bootstrap.jpg"
import angular from "../../../public/angular.jpg"
import nextjs from "../../../public/nextjs.png"
import tailwindcss from "../../../public/tailwindcss.png"
import vite from "../../../public/vite.jpg"
import supabase from "../../../public/supabase.jpg"
import waml from "../../../public/waml.jpg"
import hswnl from "../../../public/hswnl.jpg"
import qmc from "../../../public/qmc.png"
import eas from "../../../public/eal.png"

import pql from "../../../public/pql.jpg"
import gdl from "../../../public/gdl.jpg"
import tgl from "../../../public/tgl.jpg"


export default function Portfolio(setIsModalOpen,isModalOpen) {
  
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const projects = [
    { 
      logo:klassridelogo,
      title: "Klass Ride", 
      application:"Mobile Application",
      shortdes: "Ride-sharing mobile app",
      date: "10/2024 - present",
      Location:"Chennai,Tamilnadu",
      technologies: [
        {
          name:"React Native",
          icon:reactnative
        },
        {
          name:"CSS",
          icon:css
        },
        {
          name:"Node Js",
          icon:nodejs
        },
        {
          name:"Fire Base",
          icon:firebase
        },
      ],
      desc: `Klass Ride is a smart ride-booking mobile application that helps users compare ride fares between multiple transportation providers such as Uber and Bolt, allowing them to choose the most affordable option for their journey.
            
            The application provides a seamless user experience with secure authentication methods. Google and Facebook Sign-In are implemented using Firebase Authentication, while Phone Number and Email authentication are managed through a Node.js backend server. Firebase Cloud Messaging (FCM) is integrated to deliver real-time notifications and booking updates.
            
            Users can easily enter their origin and destination locations to view available ride options and fare estimates from supported providers. After selecting the most affordable ride, payments are processed securely through Netopia, and booking confirmation is provided instantly.
            
            Once a ride is confirmed, users can view driver details and track the driver's live location. Drivers can also access the rider's pickup location, ensuring smooth coordination and an estimated arrival time of 5–8 minutes.`, 
      difficuties:`During the development of Klass Ride, I encountered several technical challenges related to dependency and environment compatibility. One of the major issues was version mismatches between React Native, Gradle, Kotlin, and various third-party packages. These conflicts caused build failures, dependency resolution errors, and application instability during development.

            A critical challenge occurred near the final delivery stage when the Android build process failed due to Gradle configuration and package compatibility issues. This required extensive debugging, version alignment, dependency updates, and configuration adjustments across the project.`,
      Solution:`To resolve the build and compatibility issues, I conducted extensive research using Google, YouTube tutorials, and official documentation. I analyzed the root causes of the errors and identified compatibility conflicts between React Native, Gradle, Kotlin, and third-party packages.,

                Upgrading the Gradle plugin to a compatible version.Updating the Kotlin version to match the project requirements.Resolving package dependency conflicts by upgrading or downgrading libraries based on compatibility.Aligning React Native with supported package versions to ensure a stable build environment.Reviewing official documentation and community resources to apply best practices and fixes.Performing multiple build tests and validations to confirm the issues were fully resolved.`,
      responsibilities:`As the lead developer of Klass Ride, I was responsible for designing and developing the core application features, integrating authentication systems, implementing push notifications, managing payment gateway integration, developing ride-booking workflows, and ensuring a smooth and user-friendly mobile experience. I also coordinated with team members, guided trainees, and contributed to the overall architecture and performance optimization of the application.`,
      link: "#" ,
      image:[klassrideimage11,klassrideimage12,klassrideimage1,klassrideimage2,klassrideimage3,klassrideimage4,klassrideimage5,klassrideimage6,klassrideimage7,klassrideimage8,klassrideimage9,klassrideimage10],
    },
    { 
      logo:edisonawardslogo,
      title: "Edison Awards", 
      application:"Mobile Application",
      shortdes: "React Native mobile app for public voting",
      date: "01/2025 - 04/2025",
      Location:"Chennai,Tamilnadu",
      technologies: [
        {
          name:"React Native",
          icon:reactnative
        },
        {
          name:"CSS",
          icon:css
        },
        
      ],
      desc: `Edison Awards is a mobile voting application developed to allow users to vote for their favorite actors, actresses, and other award categories. The application provides a simple and user-friendly experience by allowing users to access the voting platform directly without requiring registration or login.

            Users can browse various award categories, view nominee lists, watch category-related videos, and cast their votes for their preferred candidates. The application focuses on delivering a seamless voting experience while ensuring voting integrity and fairness.
            
            Direct Access Without Login or Registration.Award Category Listings.Actor and Actress Voting,Multiple Voting Categories.Video Content Integration.Real-Time Vote Submission.User-Friendly Interface`, 
      Solution:`To address this issue, I researched different approaches and identified device-based validation as a practical solution. I utilized the device's unique identifier (Device ID) to track voting activity. Once a user submitted a vote, the voting information was stored locally on the device using local storage.

            When a user attempted to vote again in the same category, the application checked the stored voting data and prevented duplicate submissions. This approach helped maintain voting integrity and significantly reduced the possibility of repeated voting without requiring user registration or authentication.`,
      difficuties:`A major challenge was preventing duplicate voting. Since the application did not require user authentication, registration, or login, there was no direct way to identify users and restrict multiple votes from the same device. This created a risk of users casting repeated votes and affecting the fairness of the voting process.`,
      responsibilities:`Developed and maintained the mobile application using React Native.Implemented category listing and voting modules.Integrated video content within selected categories.Managed API integration and vote submission workflows.Ensured smooth performance and responsive user experience across devices.`,
      link: "#",
      image:[edisonaward,edisonaward1,edisonaward2],

    },
    { 
      logo:provetlogo,
      title: "Provet Pharma", 
      application:"Mobile Application",
      shortdes: "Pharmaceutical mobile app",
      date: "01/2025- 03/2025",
      Location:"Chennai,Tamilnadu",
       technologies: [
        {
          name:"React Native",
          icon:reactnative
        },
        {
          name:"CSS",
          icon:css
        },
        {
          name:"PHP",
          icon:php
        },
      ],
      desc: `Provet Pharma is a mobile application developed for veterinary medical representatives to provide quick access to animal healthcare products, dosage calculations, and company updates. The application helps representatives recommend appropriate medications and calculate dosages based on different animal species and treatment requirements.

          The platform contains a comprehensive catalog of 50–100 veterinary products, including Avinova and Blunova product ranges. It also provides information about company events, promotions, and industry news, enabling representatives to stay updated with the latest developments.
          
          Developed and maintained the mobile application using React Native.Implemented authentication and user management features.Built the dosage calculation module for different animal species.Integrated APIs with the PHP backend.Developed product listing and product detail modules.Implemented news and event management features.Tested and optimized application performance across Android devices.`, 
      Solution:`To resolve the issue, I thoroughly analyzed the application architecture and researched potential solutions through Google, official documentation, and developer communities. I also collaborated with senior developers to understand compatibility limitations and best practices.

          After several attempts and extensive testing, I identified that many newer packages were incompatible with the project's React Native version. Instead of relying entirely on external packages, I manually implemented certain functionalities and customized solutions to meet the project requirements. This approach reduced dependency conflicts, improved application stability, and allowed the project to be completed successfully.`,
      difficuties:"One of the major challenges was working with an older React Native version that was not fully compatible with newer Node.js packages and third-party libraries. Whenever new packages were installed, the application frequently crashed or generated dependency conflicts, making development and maintenance difficult.",
      responsibilities: `Developed and maintained the mobile application using React Native.Implemented authentication and user management features.Built the dosage calculation module for different animal species.Integrated APIs with the PHP backend.Developed product listing and product detail modules.Implemented news and event management features.Tested and optimized application performance across Android devices.`,
      link: "#" ,
      image:[provet1,provet2,provet3,provet4,provet5],
    },
    // { 
    //   logo:Adsautomationlogo,
    //   title: "ADS Automation", 
    //   shortdes: "set budget rules for ad campaigns",
    //    application:"Mobile Application",
    //   // technologies:  [reactnative],
    //   desc: "Designed and developed the Budget Rule Optimizer module using React.js to automate ad campaign budgeting for customers.Implemented functionality to create and manage budget rules tailored to customer requirements.Developed features to automatically generate and maintain ad campaigns based on the defined rules.Integrated meeting scheduling functionality to help organize and manage client interactions efficiently.Focused on delivering a dynamic, interactive frontend experience for smooth campaign and rule management.", 
    //   Solution:"",
    //   link: "#" ,
    //   date: "12/2024- 01/2025",
    //   Location:"Chennai,Tamilnadu",
    //   image:[adminportallogo,Adsautomationlogo,klassridelogo,provetlogo,E_commerce],
    //   difficuties:"google maping getting harder bottomsheet getting harder then Rest API will be slowed"

    // },
    // { 
    //   logo:E_commerce,
    //   title: "E-Commerce", 
    //   shortdes: "Mobile phone sales web application",
    //    application:"Mobile Application",
    //   // technologies:  [reactnative],
    //   desc: "Developed a web-based e-commerce application focused on mobile phone sales using React.js.Built three key modules to handle customer data listing, mobile inventory management, and product display.Implemented filtering and sorting features to enhance product browsing and user experience.Enabled efficient customer detail management and real-time updates to mobile stock information.Focused on creating a responsive, user-friendly interface with dynamic data handling.", 
    //   Solution:"",
    //   link: "#" ,
    //   date: "08/2024- 09/2024",
    //   Location:"Coimbatore, Tamilnadu",
    //   image:[adminportallogo,Adsautomationlogo,klassridelogo,provetlogo,E_commerce],
    //   difficuties:"google maping getting harder bottomsheet getting harder then Rest API will be slowed"

    // },
    { 
      logo:adminportallogo,
      title: "Admin Portal", 
      shortdes: "Job application management",
      application:"Web Application",
      date: "05/2024- 07/2024",
      Location:"Chennai, Tamilnadu",
       technologies: [
        {
          name:"React",
          icon:react
        },
        {
          name:"CSS",
          icon:css
        },
        {
          name:"Bootstrap",
          icon:bootstrap
        },
        
      ],
      desc: `Admin Portal is a web-based recruitment management system developed to streamline the hiring process for both job seekers and HR teams. The platform allows developers and candidates to view available job openings on the company website and apply directly through the portal. Submitted applications are automatically synchronized with the admin portal, enabling HR teams to efficiently review, filter, and manage candidates.

          The system also allows administrators to create and manage job postings, update candidate information, and monitor inquiries submitted through the company website.
          
          Secure Admin Sign-In.Dashboard with Recruitment Overview.Job Creation and Management,Real-Time Website Content Updates.Candidate Application Management.Candidate Filtering and Review.Manual Candidate Data Management.Website Inquiry Integration,API-Based Data Synchronization.Responsive User Interface`, 
      Solution:`To overcome these challenges, I dedicated time to learning React fundamentals and modern development practices. I studied React Hooks, state management concepts, API integration techniques, and Bootstrap's responsive grid system.
      
                Learning and implementing React Hooks such as useState and useEffect.Creating reusable functions for API calls and data handling.Understanding state management and component communication.Practicing Bootstrap grid layouts and responsive design principles.Collaborating with senior developers and reviewing existing codebases.`,
      difficuties:`This was my first project, and it was assigned to me during my trainee period. At that time, I had limited experience with React.js development, project configuration, API integration, state management, and responsive design. Understanding the existing project structure and implementing new features was initially challenging.
      
            Understanding React project architecture.Managing component state effectively.Creating and integrating API functions.Working with Bootstrap grid systems and responsive layouts.Configuring project dependencies and development environments.`,
      responsibilities:`Created the Admin Portal using React.tsx.Built job creation and job management modules.Implemented candidate listing and filtering functionality.Integrated APIs to synchronize website and portal data.Developed forms and validation for job postings and candidate management.Worked on dashboard components and responsive layouts using Bootstrap.Collaborated with team members to maintain and enhance portal functionality.`,
      link: "#" ,
      image:[adminportallogo,Adsautomationlogo,klassridelogo,provetlogo,E_commerce],
      

    },
    { 
      logo:waml,
      title: "Whats App Marketing", 
      shortdes: "Job application management",
      date: "05/2024- 07/2024",
      Location:"Chennai, Tamilnadu",
      application:"Web Application",
       technologies: [
        {
          name:"React",
          icon:react
        },
        {
          name:"CSS",
          icon:css
        },
        {
          name:"Bootstrap",
          icon:bootstrap
        },
        
      ],
      desc: `WhatsApp Marketing is a web-based platform designed to help businesses promote their products and services through WhatsApp marketing campaigns. The platform enables business owners to create, schedule, and manage promotional messages, advertisements, and customer engagement campaigns efficiently.
      
          It provides an intuitive interface for managing contact lists, creating reusable message templates, scheduling campaigns, and tracking campaign performance through analytics. Built using modern web technologies, the application delivers fast performance, reliability, and a responsive experience across desktop and mobile devices.
          
          The platform helps businesses strengthen customer relationships, improve engagement, and increase conversions through personalized WhatsApp communication`, 
      difficuties:`Managing large contact lists while maintaining high message delivery success was one of the biggest challenges. Designing an automated messaging system that delivered personalized content without overwhelming users required careful planning. Ensuring application stability during high-volume campaigns and integrating accurate analytics for campaign performance were also challenging. Additionally, maintaining secure data handling and complying with WhatsApp messaging policies required careful implementation.`,

      Solution:`To overcome these challenges, I implemented efficient contact management and optimized the application's performance for handling large-scale campaigns. I developed automated messaging workflows with personalization features to improve customer engagement while reducing unnecessary messaging. Analytics dashboards were integrated to monitor campaign performance, including delivery status, engagement, and conversions. I also followed secure data management practices and ensured compliance with WhatsApp communication guidelines, resulting in a reliable and scalable marketing platform.`,
      responsibilities:`Developed the web application using React.tsx.Built campaign creation and scheduling modules.Implemented contact management functionality.Integrated APIs for campaign processing and analytics.Developed reusable UI components for improved maintainability.Created responsive layouts compatible with desktop, tablet, and mobile devices.Collaborated with the team to improve application performance and user experience.`,
      link: "#" ,
      image:[whatsappmarketing4,whatsappmarketing1,whatsappmarketing2,whatsappmarketing3],

    },
    // { 
    //   logo:adminportallogo,
    //   title: "Ticket System", 
    //   shortdes: "Job application management",
    //   date: "05/2024- 07/2024",
    //   Location:"Chennai, Tamilnadu",
    //    application:"Wen Application",
    //   // technologies:  [reactnative],
    //   desc: "Developed an admin portal using React.js to manage job applications and company vacancies.Implemented functionality to capture and store resumes submitted by visitors through the company website.Enabled real-time syncing of posted job vacancies, ensuring they are displayed automatically on the company site.Designed admin features to create, update, and manage job postings efficiently.Focused on streamlining the recruitment process and improving communication between applicants and HR.", 
    //   Solution:"",
    //   link: "#" ,
      
    //   image:[adminportallogo,Adsautomationlogo,klassridelogo,provetlogo,E_commerce],
    //   difficuties:"google maping getting harder bottomsheet getting harder then Rest API will be slowed"

    // },
    { 
      logo:qmc,
      title: "Qatar medical center", 
      shortdes: "Job application management",
      date: "05/2024- 07/2024",
      Location:"Chennai, Tamilnadu",
      application:"Web Application",
        technologies: [
        {
          name:"Angular",
          icon:angular
        },
        {
          name:"CSS",
          icon:css
        },
        {
          name:"Bootstrap",
          icon:bootstrap
        },
        
      ],
      desc:`Qatar Medical Center (QMC) is a web-based healthcare platform developed to simplify the medical appointment process for individuals requiring medical examinations for visa approval. The system enables users to register securely, book medical appointments online, upload required documents, track application status, and access medical reports through a centralized platform.

            The website provides an intuitive and responsive user experience, allowing patients to complete the entire appointment process digitally. Built using modern web technologies, the platform ensures speed, reliability, and secure handling of sensitive patient information while improving the efficiency of healthcare service delivery.`, 
      Solution:`To address these challenges, I implemented secure authentication and followed best practices for protecting patient information during data transmission and storage. I developed a responsive and user-friendly interface that simplified the registration and appointment process across multiple devices. The backend integration was optimized to support appointment scheduling, document management, real-time status tracking, and notifications. Comprehensive testing was performed to ensure the application's performance, accuracy, reliability, and smooth user experience before deployment.`,
      difficuties:`One of the biggest challenges was handling sensitive patient information while ensuring data security and confidentiality. Integrating the appointment booking system with doctor availability and backend services required careful planning. Ensuring compliance with healthcare workflows and visa medical requirements added additional complexity. Designing a simple and accessible interface for users from different backgrounds and maintaining reliable performance during high appointment volumes were also key challenges.`,
      responsibilities:`Developed responsive user interface components using Angular.Built appointment booking and registration modules.Integrated backend APIs for patient registration, appointment scheduling, and status tracking.Implemented document upload and report viewing functionality.Developed reusable components to improve maintainability.Optimized application performance across desktop and mobile devices.Collaborated with backend developers to ensure seamless API integration and data flow`,
      link: "#" ,
      image:[qmc1,qmc2,qmc3,qmc4,qmc5,qmc6],

    },
    { 
      logo:eas,
      title: "Employee Attendance", 
      shortdes: "Job application management",
      date: "05/2024- 07/2024",
      Location:"Chennai, Tamilnadu",
      application:"Web Application",
       technologies: [
        {
          name:"Next Js",
          icon:nextjs
        },
        {
          name:"CSS",
          icon:css
        },
        {
          name:"Tailwind Css",
          icon:tailwindcss
        },
        
      ],
      desc: `The Employee Attendance & Task Management System is an internal web application designed to improve employee productivity, attendance tracking, and team collaboration. The platform enables organizations to monitor daily tasks, calculate employee working hours, and facilitate communication between team members from a single dashboard.

          The system helps managers track completed tasks, monitor employee performance, and calculate daily and weekly working hours automatically. It also includes an internal chat feature for seamless communication between teammates and an email notification system to keep employees informed about task updates and important activities.`, 
      Solution:`After evaluating the available options, we decided to migrate the backend from Node.js to Java for better compatibility with the project requirements and deployment environment. To support this transition, I independently learned Java backend development, including its architecture, REST API development, and project structure. Once I completed my learning, I was prepared to begin rebuilding the backend services using Java, ensuring a more stable, scalable, and maintainable solution for the project.`,
      difficuties:`Initially, the backend was developed using Node.js, and the API services were successfully completed. However, during deployment, we encountered compatibility and infrastructure issues while hosting the Node.js application on AWS. Due to project and deployment constraints, the existing backend approach could not be continued, requiring the team to reconsider the technology stack.`,
      responsibilities: `Developed the frontend using next.jsDesigned and implemented attendance and task management modules.Built dashboard components for employee tracking.Developed chat and team collaboration features.Integrated email sending functionality for notifications.Worked on API integration between frontend and backend services.Collaborated with the team to improve application performance and user experience.`,
      link: "#" ,
      image:[employeeAtt5,employeeAtt1,employeeAtt2,employeeAtt3,employeeAtt4],

    },
    { 
      logo:hswnl,
      title: "HS wondernest", 
      shortdes: "Job application management",
       application:"Mobile Application",
      // technologies: "Web Application",
      desc: "Developed an admin portal using React.js to manage job applications and company vacancies.Implemented functionality to capture and store resumes submitted by visitors through the company website.Enabled real-time syncing of posted job vacancies, ensuring they are displayed automatically on the company site.Designed admin features to create, update, and manage job postings efficiently.Focused on streamlining the recruitment process and improving communication between applicants and HR.", 
      Solution:"",
      responsibilities:"",
      link: "#" ,
      date: "05/2024- 07/2024",
      Location:"Chennai, Tamilnadu",
      image:[adminportallogo,Adsautomationlogo,klassridelogo,provetlogo,E_commerce],
      difficuties:"google maping getting harder bottomsheet getting harder then Rest API will be slowed"

    },
    { 
      logo:tgl,
      title: "Tinny Genius", 
      shortdes: "Job application management",
       application:"Mobile Application",
        technologies: [
        {
          name:"Vite Js",
          icon:vite
        },
        {
          name:"Tailwind Css",
          icon:tailwindcss
        },
        {
          name:"Supabase",
          icon:supabase
        },
        
      ],
      desc: `Tiny Genius is an interactive educational application designed for children aged 6 to 9 years, combining learning with fun through engaging games and activities. The platform helps children improve their mathematical, logical, visual, and cognitive skills in an interactive and enjoyable environment.

            The application is built using Vite.js and Tailwind CSS, with UI development accelerated using Lovable AI. It is packaged as a mobile application using Capacitor, allowing it to run smoothly on Android devices while maintaining a responsive experience across different screen sizes. The backend is powered by Supabase, providing authentication, database management, and real-time data synchronization.
            
            Interactive Math Games.Picture Recognition Games.Sound & Audio Learning Games.Pattern Recognition Games,Earth & Space Educational Games.Mobile App Support using Capacitor.Responsive Design.Supabase Backend Integration.Real-Time Data Management`, 
      Solution:"To address these challenges, I developed reusable and responsive components using Tailwind CSS and optimized the application for mobile performance with Capacitor. I leveraged Lovable AI to speed up UI development while maintaining consistency across the application. Supabase was integrated for efficient backend services, enabling secure data management and real-time synchronization. Continuous testing and optimization ensured a smooth, interactive, and enjoyable learning experience for young users.",
      difficuties:`One of the key challenges was creating an engaging and responsive user experience suitable for children while ensuring the application worked seamlessly across both web and mobile platforms. Another challenge was integrating multiple interactive game types and maintaining smooth performance on mobile devices through Capacitor.`,
      responsibilities:"Developed the application using Vite.js and Tailwind CSS.Utilized Lovable AI to accelerate UI development and prototyping.Integrated Supabase for backend services and data management.Converted the web application into a mobile app using Capacitor.Built responsive and reusable UI components.Implemented educational game modules and interactive learning experiences.Optimized the application for mobile performance and usability.",
      link: "#" ,
      date: "05/2024- 07/2024",
      Location:"Chennai, Tamilnadu",
      image:[tinnygenius1,tinnygenius2,tinnygenius3,tinnygenius4,tinnygenius5,tinnygenius6,tinnygenius7,tinnygenius8,tinnygenius9,tinnygenius10],

    },
    { 
      logo:pql,
      title: "pen Queen", 
      shortdes: "Job application management",
      date: "05/2024- 07/2024",
      Location:"Chennai, Tamilnadu",
       application:"Web Application",
     technologies: [
        {
          name:"Next js",
          icon:nextjs
        },
        {
          name:"CSS",
          icon:css
        },
        {
          name:"Bootstrap",
          icon:bootstrap
        },
        
      ],
      desc: `PenQueen is a web-based billing and business management application developed using Next.js. The application provides a modern and responsive interface for managing business operations, including purchases, inventory, manufacturing, sales, and reporting. It is designed to simplify daily business workflows through organized modules and reusable UI components.

            The project focuses on delivering a clean, scalable frontend architecture that can be easily integrated with backend services. My responsibility was to develop the complete frontend, while the client handled backend development and API integration.`, 
      Solution:`I developed the entire frontend using Next.js, CSS, and Bootstrap, with an emphasis on reusable components and modular architecture. Once the frontend implementation was completed and thoroughly tested, I delivered it to the client, who integrated it with their backend services. This approach ensured a smooth development process and enabled seamless frontend-backend integration.`,
      difficuties:`This project primarily involved frontend development and followed a well-defined design and architecture. Since the project requirements were clear and the application logic was straightforward, there were no major technical challenges during development. The main focus was on writing clean, reusable, and maintainable code while ensuring responsiveness across different devices`,
      responsibilities:"Developed the complete frontend using Next.js.Created reusable components such as buttons, input fields, tables, and forms.Built all application modules, including Login, Dashboard, Master, Purchase, Inventory, Manufacturing, Sales, and Reports.Implemented responsive layouts using Bootstrap and CSS.Ensured a clean and maintainable component structure.Delivered the completed frontend to the client for backend integration.",
      link: "#",
      image:[penqueen1,penqueen2,penqueen3,penqueen4],

    },
    { 
      logo:gdl,
      title: "Green Drat Website", 
      shortdes: "Job application management",
      date: "05/2024- 07/2024",
      Location:"Chennai, Tamilnadu",
       application:"Web Application",
      technologies: [
        {
          name:"React",
          icon:react
        },
        {
          name:"CSS",
          icon:css
        },
        {
          name:"Bootstrap",
          icon:bootstrap
        },
        
      ],
      desc: `BuildConnect is a web-based workforce management platform designed to simplify construction project recruitment and workforce coordination. The platform connects contractors with skilled construction workers, enabling employers to post job opportunities, review worker profiles, verify skills and certifications, and hire qualified candidates efficiently.

            Workers can create and manage their profiles, showcase their experience and certifications, apply for available jobs, and track their application status. By providing a centralized recruitment platform, BuildConnect improves project planning, workforce management, and overall operational efficiency.
            
            Secure User Authentication Job Posting and Management Worker Profile Management Skills and Certification Verification Job Application Management Employer Dashboard Worker Dashboard Responsive Multi-Device Design`, 
      Solution:`Implemented a robust platform for job postings, worker profiles, and skill verification to streamline recruitment. Designed an intuitive interface for both employers and workers to manage projects and applications efficiently. Automated notifications and workflow tracking to ensure fast hiring and updates on workforce deployment. Integrated real-time dashboards to monitor project staffing, track worker availability, and improve overall operational efficiency.`,
      difficuties:`Coordinating construction projects with the right workforce was a major challenge. Ensuring timely hiring of skilled workers while maintaining compliance with safety and labor regulations required strong backend systems. Simplifying the process for workers to showcase skills and for contractors to review profiles efficiently also needed careful planning. Managing multiple projects, applications, and updates in real-time added further complexity.`,
      responsibilities:`Developed responsive frontend components using React.js.Built job posting and workforce management modules.Implemented worker profile and job application features.Integrated backend APIs for project and workforce management.Developed dashboards for employers and workers.Created reusable UI components for better maintainability.Collaborated with the team to deliver a scalable and user-friendly platform.`,
      link: "#" ,
      image:[greendart1,greendart2,greendart3,greendart4,greendart5,greendart6],

    },
    { 
      logo:gdl,
      title: "Green Drat Admin", 
      shortdes: "Job application management",
      date: "05/2024- 07/2024",
      Location:"Chennai, Tamilnadu",
       application:"Web Application",
       technologies: [
        {
          name:"React",
          icon:react
        },
        {
          name:"CSS",
          icon:css
        },
        {
          name:"Bootstrap",
          icon:bootstrap
        },
        {
          name:"PHP",
          icon:php
        },
        
      ],
      desc: `Green Admin Portal is a web-based content management system (CMS) developed to simplify the management of a company's portfolio website. The platform enables administrators to manage website content dynamically, including banners, images, projects, team members, client information, and contact details, without modifying the source code.

            All updates made through the admin portal are reflected instantly on the public portfolio website, allowing the company to keep its content up to date through a centralized and user-friendly interface.`, 
      Solution:`Initially, the project was developed using a pre-built admin theme. During development, we encountered multiple build and compatibility issues that prevented the application from compiling and functioning correctly. Since the theme had several dependency conflicts and was difficult to customize, continuing with it became impractical.`,
      difficuties:`To overcome these challenges, we decided to build the Admin Portal from scratch instead of relying on the pre-built theme. I manually developed the complete admin interface, including responsive layouts, animated UI components, data tables, and forms. This approach eliminated the build issues, improved performance, provided greater flexibility for future enhancements, and resulted in a clean, maintainable, and scalable content management system.`,
      responsibilities:`Developed the Admin Portal using React.js.Created responsive dashboards, forms, and data tables.Built modules for managing projects, team members, clients, images, and contact information.Integrated backend APIs for dynamic content management.Developed reusable UI components and animations.Ensured all admin updates were reflected on the portfolio website in real time.Collaborated with the team to improve usability and application performance.`,
      link: "#" ,
      image:[greendartadmin1,greendartadmin2,greendartadmin3,greendartadmin4,greendartadmin5,greendartadmin6],

    },
  ];

  return (
    <section className="relative isolate py-12 space-y-8">
      {/* Full-width backdrop: soft brand glows + fine grid, fading out at the top and bottom */}
      {/* <div className="portfolio-bg" aria-hidden="true" style={{ margin: 0 }}>
        <span className="pf-glyph text-4xl md:text-5xl" style={{ top: "9%", left: "6%" }}>{"</>"}</span>
        <span className="pf-glyph pf-hide-sm text-3xl md:text-4xl" style={{ top: "18%", right: "8%", animationDelay: "-3s" }}>{"{ }"}</span>
        <span className="pf-glyph text-2xl md:text-3xl" style={{ top: "46%", left: "3%", animationDelay: "-5s" }}>01</span>
        <span className="pf-glyph pf-hide-sm text-3xl md:text-4xl" style={{ top: "58%", right: "5%", animationDelay: "-2s" }}>{"=>"}</span>
        <span className="pf-glyph text-2xl md:text-3xl" style={{ bottom: "12%", left: "10%", animationDelay: "-7s" }}>API</span>
        <span className="pf-glyph pf-hide-sm text-3xl md:text-4xl" style={{ bottom: "9%", right: "12%", animationDelay: "-4s" }}>{"</ >"}</span>
      </div> */}

      <SectionTitle title="Portfolio" />

      <motion.div
        className="grid grid-cols-1 min-[480px]:grid-cols-3 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
        variants={{
          visible: { transition: { staggerChildren: 1 } }
        }}
      >
        {projects.map((p, i) => (
          <ProjectCard
            key={i}
            {...p}
            index={i}
            isBlurred={hoveredIndex !== null && hoveredIndex !== i}
            onHoverStart={() => setHoveredIndex(i)}
            onHoverEnd={() => setHoveredIndex(null)}
            setIsModalOpen={setIsModalOpen}
          isModalOpen={isModalOpen}
          />
        ))}
      </motion.div>
    </section>
  );
}
