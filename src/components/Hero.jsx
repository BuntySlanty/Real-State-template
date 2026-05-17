export default function Hero() {
  const scrollToSearch = () => {
    const element = document.getElementById('search')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="relative w-full h-[100vh] overflow-hidden p-0 m-0">
      {/* LAYER 1: Background Landscape (Sky, mountains, forest, grass lawn) */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{ backgroundImage: `url('/hero-bg.jpg')` }}
      />

      {/* LAYER 2: Watermark Text Rising from behind roof */}
      <div className="absolute inset-x-0 top-[20vh] flex items-center justify-center z-10">
        <h1 className="text-white/85 font-bold tracking-tighter text-[16vw] md:text-[14vw] leading-none select-none drop-shadow-lg uppercase animate-watermark">
          DreamHomes
        </h1>
      </div>

      {/* LAYER 3: Foreground House (Clipped transparent house PNG to crop out flat side borders) */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center z-20 house-front-mask"
        style={{ backgroundImage: `url('/hero-house.png')` }}
      />

      {/* Interactive Controls & Cards (z-30 overlay in front) */}
      <div className="absolute inset-0 z-30 flex items-end justify-between px-6 md:px-[80px] pb-12 pointer-events-none">
        
        {/* Left: Explore Button (slides in from left) */}
        <div className="animate-slide-left pointer-events-auto">
          <button 
            onClick={scrollToSearch}
            className="bg-white text-[#1A1A1A] font-semibold text-[13px] px-[24px] py-[10px] rounded-full border border-white hover:bg-transparent hover:text-white transition-all cursor-pointer shadow-lg"
          >
            Explore &rarr;
          </button>
        </div>

        {/* Right: Floating Card (slides in from right, hidden on mobile) */}
        <div className="hidden md:flex animate-slide-right pointer-events-auto">
          <div className="flex flex-col bg-white rounded-[12px] p-[16px] w-[200px] shadow-2xl animate-float border border-[#E5E5E5]/50">
            <img 
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=200" 
              alt="Real Estate" 
              className="w-full h-[80px] object-cover rounded-[6px] mb-[12px]"
            />
            <h3 className="text-[#1A1A1A] text-[12px] font-bold leading-tight mb-[4px]">
              Real Estate in Popular Pakistani Cities
            </h3>
            <p className="text-[#999999] text-[10px] leading-tight">
              Find your perfect home spread across verified local listings.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}
