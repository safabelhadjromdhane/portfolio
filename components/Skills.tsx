// "use client";
// import { useLanguage } from "@/context/LanguageContext";
// import { motion } from "framer-motion";
// import AnimatedSection from "./AnimatedSection";

// const skillsData = {
//   en: {
//     development: {
//       title: "Development",
//       items: [
//         { name: "Next.js / React", level: 90 },
//         { name: "Node.js / Express", level: 85 },
//         { name: "TypeScript", level: 80 },
//         { name: "Tailwind CSS", level: 90 },
//         { name: "Angular", level: 75 },
//       ],
//     },
//     data: {
//       title: "Data & ML",
//       items: [
//         { name: "Power BI (DAX)", level: 85 },
//         { name: "Talend ETL", level: 80 },
//         { name: "SQL (PostgreSQL, MySQL)", level: 90 },
//         { name: "Python (Pandas, Scikit-learn)", level: 75 },
//         { name: "Statistics & KPIs", level: 85 },
//       ],
//     },
//   },
//   fr: {
//     // similar with French titles
//   },
// };

// export default function Skills() {
//   const { language } = useLanguage();
//   const data = skillsData[language];

//   return (
//     <section id="skills" className="py-16 px-4 max-w-6xl mx-auto">
//       <AnimatedSection>
//         <h2 className="text-3xl font-bold text-white dark:text-gray-100 mb-8">
//           {language === "en" ? "Skills" : "Compétences"}
//         </h2>
//       </AnimatedSection>

//       <div className="grid md:grid-cols-2 gap-8">
//         {/* Development */}
//         <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg">
//           <h3 className="text-xl font-semibold text-white dark:text-gray-200 mb-4">
//             💻 {data.development.title}
//           </h3>
//           <div className="space-y-4">
//             {data.development.items.map((skill, idx) => (
//               <div key={idx}>
//                 <div className="flex justify-between text-white dark:text-gray-300">
//                   <span>{skill.name}</span>
//                   <span>{skill.level}%</span>
//                 </div>
//                 <div className="w-full bg-gray-300 dark:bg-gray-600 rounded-full h-2.5 mt-1">
//                   <motion.div
//                     className="h-2.5 rounded-full bg-linear-to-r from-pink-400 to-purple-500"
//                     initial={{ width: 0 }}
//                     whileInView={{ width: `${skill.level}%` }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.8, delay: idx * 0.1 }}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Data & ML */}
//         <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg">
//           <h3 className="text-xl font-semibold text-white dark:text-gray-200 mb-4">
//             📊 {data.data.title}
//           </h3>
//           <div className="space-y-4">
//             {data.data.items.map((skill, idx) => (
//               <div key={idx}>
//                 <div className="flex justify-between text-white dark:text-gray-300">
//                   <span>{skill.name}</span>
//                   <span>{skill.level}%</span>
//                 </div>
//                 <div className="w-full bg-gray-300 dark:bg-gray-600 rounded-full h-2.5 mt-1">
//                   <motion.div
//                     className="h-2.5 rounded-full bg-linear-to-r from-blue-300 to-purple-400"
//                     initial={{ width: 0 }}
//                     whileInView={{ width: `${skill.level}%` }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.8, delay: idx * 0.1 }}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

type SkillItem = { name: string; level: number };
type SkillCategory = { title: string; items: SkillItem[] };
type SkillsData = {
  en: { development: SkillCategory; data: SkillCategory };
  fr: { development: SkillCategory; data: SkillCategory };
};

const skillsData: SkillsData = {
  en: {
    development: {
      title: "Development",
      items: [
        { name: "Next.js / React", level: 90 },
        { name: "Node.js / Express", level: 85 },
        { name: "TypeScript", level: 80 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Angular", level: 75 },
      ],
    },
    data: {
      title: "Data & ML",
      items: [
        { name: "Power BI (DAX)", level: 85 },
        { name: "Talend ETL", level: 80 },
        { name: "SQL (PostgreSQL, MySQL)", level: 90 },
        { name: "Python (Pandas, Scikit-learn)", level: 75 },
        { name: "Statistics & KPIs", level: 85 },
      ],
    },
  },
  fr: {
    development: {
      title: "Développement",
      items: [
        { name: "Next.js / React", level: 90 },
        { name: "Node.js / Express", level: 85 },
        { name: "TypeScript", level: 80 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Angular", level: 75 },
      ],
    },
    data: {
      title: "Données & ML",
      items: [
        { name: "Power BI (DAX)", level: 85 },
        { name: "Talend ETL", level: 80 },
        { name: "SQL (PostgreSQL, MySQL)", level: 90 },
        { name: "Python (Pandas, Scikit-learn)", level: 75 },
        { name: "Statistiques & KPIs", level: 85 },
      ],
    },
  },
};

export default function Skills() {
  const { language } = useLanguage();
  // Fallback to English if language not found
  const data = skillsData[language] || skillsData.en;

  return (
    <section id="skills" className="py-16 px-4 max-w-6xl mx-auto">
      <AnimatedSection>
        <h2 className="text-3xl font-bold text-white dark:text-gray-100 mb-8">
          {language === "en" ? "Skills" : "Compétences"}
        </h2>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Development */}
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg">
          <h3 className="text-xl font-semibold text-white dark:text-gray-200 mb-4">
            💻 {data.development.title}
          </h3>
          <div className="space-y-4">
            {data.development.items.map((skill, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-white dark:text-gray-300">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-300 dark:bg-gray-600 rounded-full h-2.5 mt-1">
                  <motion.div
                    className="h-2.5 rounded-full bg-gradient-to-r from-pink-400 to-purple-500"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: idx * 0.1 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Data & ML */}
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg">
          <h3 className="text-xl font-semibold text-white dark:text-gray-200 mb-4">
            📊 {data.data.title}
          </h3>
          <div className="space-y-4">
            {data.data.items.map((skill, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-white dark:text-gray-300">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-300 dark:bg-gray-600 rounded-full h-2.5 mt-1">
                  <motion.div
                    className="h-2.5 rounded-full bg-gradient-to-r from-blue-300 to-purple-400"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: idx * 0.1 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
