export default function VideoPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight max-w-5xl mb-16">
          EN 90 DÍAS O MENOS, EL MÉTODO ACTIVE TE CONECTA CON TUS PACIENTES IDEALES Y TE AYUDAN A MULTIPLICAR TUS INGRESOS MÉDICOS
        </h1>
        
        {/* Video de VTurb */}
        <div className="w-full max-w-4xl mx-auto">
          <div 
            id="vid-689b747b579492990994ba12" 
            data-vturb="smartplayer"
            style={{ display: "block", margin: "0 auto", width: "100%", minHeight: "400px" }}
          />
        </div>
      </div>
    </div>
  )
}
