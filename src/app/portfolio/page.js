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
import provet1 from "../../../public/webimage/provet1.jpeg"
import provet2 from "../../../public/webimage/provet2.jpeg"
import provet3 from "../../../public/webimage/provet3.jpeg"
import provet4 from "../../../public/webimage/provet4.jpeg"
import provet5 from "../../../public/webimage/provet5.jpeg"
import reactnative from "../../../public/reactnative.png"
import css from "../../../public/css.jpeg"
import html from "../../../public/html.jpeg"
import nodejs from "../../../public/nodejs.jpeg"
import php from "../../../public/php.jpeg"
import Firebase from "../../../public/firebase.png"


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
          name:"Node js",
          icon:nodejs
        },
        {
          name:"Fire Base",
          icon:Firebase
        },
      ],
      desc: `Klass Ride is a smart ride-booking mobile application that helps users compare ride fares between multiple transportation providers such as Uber and Bolt, allowing them to choose the most affordable option for their journey.
            
            The application provides a seamless user experience with secure authentication methods. Google and Facebook Sign-In are implemented using Firebase Authentication, while Phone Number and Email authentication are managed through a Node.js backend server. Firebase Cloud Messaging (FCM) is integrated to deliver real-time notifications and booking updates.
            
            Users can easily enter their origin and destination locations to view available ride options and fare estimates from supported providers. After selecting the most affordable ride, payments are processed securely through Netopia, and booking confirmation is provided instantly.
            
            Once a ride is confirmed, users can view driver details and track the driver's live location. Drivers can also access the rider's pickup location, ensuring smooth coordination and an estimated arrival time of 5–8 minutes.`, 
      difficuties:`During the development of Klass Ride, I encountered several technical challenges related to dependency and environment compatibility. One of the major issues was version mismatches between React Native, Gradle, Kotlin, and various third-party packages. These conflicts caused build failures, dependency resolution errors, and application instability during development.

            A critical challenge occurred near the final delivery stage when the Android build process failed due to Gradle configuration and package compatibility issues. This required extensive debugging, version alignment, dependency updates, and configuration adjustments across the project.`,
      Solution:`To resolve the build and compatibility issues, I conducted extensive research using Google, YouTube tutorials, and official documentation. I analyzed the root causes of the errors and identified compatibility conflicts between React Native, Gradle, Kotlin, and third-party packages.",

                Upgrading the Gradle plugin to a compatible version.Updating the Kotlin version to match the project requirements.Resolving package dependency conflicts by upgrading or downgrading libraries based on compatibility.Aligning React Native with supported package versions to ensure a stable build environment.Reviewing official documentation and community resources to apply best practices and fixes.Performing multiple build tests and validations to confirm the issues were fully resolved.`,
      responsibilities:`As the lead developer of Klass Ride, I was responsible for designing and developing the core application features, integrating authentication systems, implementing push notifications, managing payment gateway integration, developing ride-booking workflows, and ensuring a smooth and user-friendly mobile experience. I also coordinated with team members, guided trainees, and contributed to the overall architecture and performance optimization of the application.`,
      link: "#" ,
      image:[klassrideimage1,klassrideimage2,klassrideimage3,klassrideimage4,klassrideimage5,klassrideimage6],
    },
    { 
      logo:edisonawardslogo,
      title: "Edison Awards", 
      application:"Mobile Application",
      shortdes: "React Native mobile app for public voting",
      date: "01/2025 - 04/2025",
      Location:"Chennai,Tamilnadu",
      // technologies:  [reactnative],
      desc: "Developed a React Native mobile application for the Edison Awards to facilitate public voting.Implemented features allowing organizations to create nominees under specific award categories.Enabled users to vote for their preferred nominees with a simple and intuitive interface.", 
      Solution:"",
      difficuties:"google maping getting harder bottomsheet getting harder then Rest API will be slowed",
      link: "#",
      image:[adminportallogo,Adsautomationlogo,klassridelogo,provetlogo,E_commerce],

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
    { 
      logo:Adsautomationlogo,
      title: "ADS Automation", 
      shortdes: "set budget rules for ad campaigns",
       application:"Mobile Application",
      // technologies:  [reactnative],
      desc: "Designed and developed the Budget Rule Optimizer module using React.js to automate ad campaign budgeting for customers.Implemented functionality to create and manage budget rules tailored to customer requirements.Developed features to automatically generate and maintain ad campaigns based on the defined rules.Integrated meeting scheduling functionality to help organize and manage client interactions efficiently.Focused on delivering a dynamic, interactive frontend experience for smooth campaign and rule management.", 
      Solution:"",
      link: "#" ,
      date: "12/2024- 01/2025",
      Location:"Chennai,Tamilnadu",
      image:[adminportallogo,Adsautomationlogo,klassridelogo,provetlogo,E_commerce],
      difficuties:"google maping getting harder bottomsheet getting harder then Rest API will be slowed"

    },
    { 
      logo:E_commerce,
      title: "E-Commerce", 
      shortdes: "Mobile phone sales web application",
       application:"Mobile Application",
      // technologies:  [reactnative],
      desc: "Developed a web-based e-commerce application focused on mobile phone sales using React.js.Built three key modules to handle customer data listing, mobile inventory management, and product display.Implemented filtering and sorting features to enhance product browsing and user experience.Enabled efficient customer detail management and real-time updates to mobile stock information.Focused on creating a responsive, user-friendly interface with dynamic data handling.", 
      Solution:"",
      link: "#" ,
      date: "08/2024- 09/2024",
      Location:"Coimbatore, Tamilnadu",
      image:[adminportallogo,Adsautomationlogo,klassridelogo,provetlogo,E_commerce],
      difficuties:"google maping getting harder bottomsheet getting harder then Rest API will be slowed"

    },
    { 
      logo:adminportallogo,
      title: "Admin Portal", 
      shortdes: "Job application management",
       application:"Mobile Application",
      // technologies:  [reactnative],
      desc: "Developed an admin portal using React.js to manage job applications and company vacancies.Implemented functionality to capture and store resumes submitted by visitors through the company website.Enabled real-time syncing of posted job vacancies, ensuring they are displayed automatically on the company site.Designed admin features to create, update, and manage job postings efficiently.Focused on streamlining the recruitment process and improving communication between applicants and HR.", 
      Solution:"",
      link: "#" ,
      date: "05/2024- 07/2024",
      Location:"Chennai, Tamilnadu",
      image:[adminportallogo,Adsautomationlogo,klassridelogo,provetlogo,E_commerce],
      difficuties:"google maping getting harder bottomsheet getting harder then Rest API will be slowed"

    },
    { 
      logo:adminportallogo,
      title: "Whats App Marketing", 
      shortdes: "Job application management",
       application:"Mobile Application",
      // technologies:  [reactnative],
      desc: "Developed an admin portal using React.js to manage job applications and company vacancies.Implemented functionality to capture and store resumes submitted by visitors through the company website.Enabled real-time syncing of posted job vacancies, ensuring they are displayed automatically on the company site.Designed admin features to create, update, and manage job postings efficiently.Focused on streamlining the recruitment process and improving communication between applicants and HR.", 
      Solution:"",
      link: "#" ,
      date: "05/2024- 07/2024",
      Location:"Coimbatore, Tamilnadu",
      image:[adminportallogo,Adsautomationlogo,klassridelogo,provetlogo,E_commerce],
      difficuties:"google maping getting harder bottomsheet getting harder then Rest API will be slowed"

    },
    { 
      logo:adminportallogo,
      title: "Ticket System", 
      shortdes: "Job application management",
       application:"Mobile Application",
      // technologies:  [reactnative],
      desc: "Developed an admin portal using React.js to manage job applications and company vacancies.Implemented functionality to capture and store resumes submitted by visitors through the company website.Enabled real-time syncing of posted job vacancies, ensuring they are displayed automatically on the company site.Designed admin features to create, update, and manage job postings efficiently.Focused on streamlining the recruitment process and improving communication between applicants and HR.", 
      Solution:"",
      link: "#" ,
      date: "05/2024- 07/2024",
      Location:"Chennai, Tamilnadu",
      image:[adminportallogo,Adsautomationlogo,klassridelogo,provetlogo,E_commerce],
      difficuties:"google maping getting harder bottomsheet getting harder then Rest API will be slowed"

    },
    { 
      logo:adminportallogo,
      title: "Qatar medical center", 
      shortdes: "Job application management",
       application:"Mobile Application",
      // technologies: [reactnative],
      desc: "Developed an admin portal using React.js to manage job applications and company vacancies.Implemented functionality to capture and store resumes submitted by visitors through the company website.Enabled real-time syncing of posted job vacancies, ensuring they are displayed automatically on the company site.Designed admin features to create, update, and manage job postings efficiently.Focused on streamlining the recruitment process and improving communication between applicants and HR.", 
      Solution:"",
      link: "#" ,
      date: "05/2024- 07/2024",
      Location:"Chennai, Tamilnadu",
      image:[adminportallogo,Adsautomationlogo,klassridelogo,provetlogo,E_commerce],
      difficuties:"google maping getting harder bottomsheet getting harder then Rest API will be slowed"

    },
    { 
      logo:adminportallogo,
      title: "Employee Attendance", 
      shortdes: "Job application management",
       application:"Mobile Application",
      technologies: "Web Application",
      
      desc: "Developed an admin portal using React.js to manage job applications and company vacancies.Implemented functionality to capture and store resumes submitted by visitors through the company website.Enabled real-time syncing of posted job vacancies, ensuring they are displayed automatically on the company site.Designed admin features to create, update, and manage job postings efficiently.Focused on streamlining the recruitment process and improving communication between applicants and HR.", 
      Solution:"",
      link: "#" ,
      date: "05/2024- 07/2024",
      Location:"Chennai, Tamilnadu",
      image:[adminportallogo,Adsautomationlogo,klassridelogo,provetlogo,E_commerce],
      difficuties:"google maping getting harder bottomsheet getting harder then Rest API will be slowed"

    },
    { 
      logo:adminportallogo,
      title: "HS wondernest", 
      shortdes: "Job application management",
       application:"Mobile Application",
      // technologies: "Web Application",
      desc: "Developed an admin portal using React.js to manage job applications and company vacancies.Implemented functionality to capture and store resumes submitted by visitors through the company website.Enabled real-time syncing of posted job vacancies, ensuring they are displayed automatically on the company site.Designed admin features to create, update, and manage job postings efficiently.Focused on streamlining the recruitment process and improving communication between applicants and HR.", 
      Solution:"",
      link: "#" ,
      date: "05/2024- 07/2024",
      Location:"Chennai, Tamilnadu",
      image:[adminportallogo,Adsautomationlogo,klassridelogo,provetlogo,E_commerce],
      difficuties:"google maping getting harder bottomsheet getting harder then Rest API will be slowed"

    },
    { 
      logo:adminportallogo,
      title: "Tinny Genius", 
      shortdes: "Job application management",
       application:"Mobile Application",
      // technologies: "Web Application",
      desc: "Developed an admin portal using React.js to manage job applications and company vacancies.Implemented functionality to capture and store resumes submitted by visitors through the company website.Enabled real-time syncing of posted job vacancies, ensuring they are displayed automatically on the company site.Designed admin features to create, update, and manage job postings efficiently.Focused on streamlining the recruitment process and improving communication between applicants and HR.", 
      Solution:"",
      link: "#" ,
      date: "05/2024- 07/2024",
      Location:"Chennai, Tamilnadu",
      image:[adminportallogo,Adsautomationlogo,klassridelogo,provetlogo,E_commerce],
      difficuties:"google maping getting harder bottomsheet getting harder then Rest API will be slowed"

    },
    { 
      logo:adminportallogo,
      title: "pen Queen", 
      shortdes: "Job application management",
       application:"Mobile Application",
      // technologies: "Web Application",
      desc: "Developed an admin portal using React.js to manage job applications and company vacancies.Implemented functionality to capture and store resumes submitted by visitors through the company website.Enabled real-time syncing of posted job vacancies, ensuring they are displayed automatically on the company site.Designed admin features to create, update, and manage job postings efficiently.Focused on streamlining the recruitment process and improving communication between applicants and HR.", 
      Solution:"",
      link: "#" ,
      date: "05/2024- 07/2024",
      Location:"Chennai, Tamilnadu",
      image:[adminportallogo,Adsautomationlogo,klassridelogo,provetlogo,E_commerce],
      difficuties:"google maping getting harder bottomsheet getting harder then Rest API will be slowed"

    },
    { 
      logo:adminportallogo,
      title: "Green Drat Portfolio", 
      shortdes: "Job application management",
       application:"Mobile Application",
      // technologies: "Web Application",
      desc: "Developed an admin portal using React.js to manage job applications and company vacancies.Implemented functionality to capture and store resumes submitted by visitors through the company website.Enabled real-time syncing of posted job vacancies, ensuring they are displayed automatically on the company site.Designed admin features to create, update, and manage job postings efficiently.Focused on streamlining the recruitment process and improving communication between applicants and HR.", 
      Solution:"",
      link: "#" ,
      date: "05/2024- 07/2024",
      Location:"Chennai, Tamilnadu",
      image:[adminportallogo,Adsautomationlogo,klassridelogo,provetlogo,E_commerce],
      difficuties:"google maping getting harder bottomsheet getting harder then Rest API will be slowed"

    },
    { 
      logo:adminportallogo,
      title: "Green Drat Admin", 
      shortdes: "Job application management",
       application:"Mobile Application",
      // technologies: "Web Application",
      desc: "Developed an admin portal using React.js to manage job applications and company vacancies.Implemented functionality to capture and store resumes submitted by visitors through the company website.Enabled real-time syncing of posted job vacancies, ensuring they are displayed automatically on the company site.Designed admin features to create, update, and manage job postings efficiently.Focused on streamlining the recruitment process and improving communication between applicants and HR.", 
      Solution:"",
      link: "#" ,
      date: "05/2024- 07/2024",
      Location:"Chennai, Tamilnadu",
      image:[adminportallogo,Adsautomationlogo,klassridelogo,provetlogo,E_commerce],
      difficuties:"google maping getting harder bottomsheet getting harder then Rest API will be slowed"

    },
  ];

  return (
    <section className="py-12 space-y-8">
      <SectionTitle title="Portfolio" />

      <motion.div
        className="grid md:grid-cols-3 gap-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.5 }}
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
