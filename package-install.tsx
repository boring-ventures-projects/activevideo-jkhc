// Este script instalará la dependencia necesaria
console.log("Instalando react-youtube...")
const { execSync } = require("child_process")
try {
  execSync("npm install react-youtube", { stdio: "inherit" })
  console.log("✅ react-youtube instalado correctamente")
} catch (error) {
  console.error("❌ Error al instalar react-youtube:", error)
}
