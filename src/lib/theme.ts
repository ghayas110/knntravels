// Runs in <head> before paint: applies a stored dark choice. Light is the default.
export const themeInitScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;
