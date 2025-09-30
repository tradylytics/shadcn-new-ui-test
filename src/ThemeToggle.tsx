// import { useEffect, useState } from "react"
// import { Sun, Moon } from "lucide-react"

// export function ThemeToggle() {
//   const [theme, setTheme] = useState<"light" | "dark">("dark")

//   // On mount, check saved theme or system preference
//   useEffect(() => {
//     const storedTheme = localStorage.getItem("theme") as "dark" | "light" | null

//     if (storedTheme) {
//       setTheme(storedTheme)
//       document.documentElement.classList.toggle("dark", storedTheme === "dark")
//     } else {
//       // fallback to system preference
//     //   const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
//       const prefersDark = true
//       setTheme(prefersDark ? "dark" : "light")
//       document.documentElement.classList.toggle("dark", prefersDark)
//     }
//   }, [])

//   const toggleTheme = () => {
//     const newTheme = theme === "light" ? "dark" : "light"
//     setTheme(newTheme)
//     document.documentElement.classList.toggle("dark", newTheme === "dark")
//     localStorage.setItem("theme", newTheme)
//   }

//   return (
//     <button
//       onClick={toggleTheme}
//       className="flex items-center gap-2 rounded-md border px-3 py-1 text-sm transition-colors hover:bg-muted"
//     >
//       {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
//       {theme === "light" ? "Dark" : "Light"}
//     </button>
//   )
// }
