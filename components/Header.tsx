// "use client";
// import { motion } from "framer-motion";
// import Link from "next/link";

// export default function Header() {
//   return (
//     <motion.header
//       initial={{ y: -100, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       transition={{ duration: 0.5 }}
//       className="fixed top-0 w-full bg-white/80 backdrop-blur-sm shadow-sm z-50"
//     >
//       <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
//         <span className="text-xl font-bold bg-linear-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
//           Safa Belhadj Romdhane
//         </span>
//         <nav className="space-x-6 text-gray-700">
//           <Link href="#experience">Experience</Link>
//           <Link href="#projects">Projects</Link>
//           <Link href="#skills">Skills</Link>
//         </nav>
//       </div>
//     </motion.header>
//   );
// }
"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return (
    <header className="fixed top-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <span className="text-xl font-bold bg-linear-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
          Safa Belhadj Romdhane
        </span>
        <div className="flex items-center gap-4">
          <button className="text-gray-700 dark:text-gray-300">EN/FR</button>
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
