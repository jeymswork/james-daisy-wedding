import JamesDaisyIcon from '../assets/james-dc-wedding-icon-white.png'
import Image from 'next/image';

export default function Hero() {
  return (
      <section className="relative h-[calc(100vh-56px)] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/james-dc.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/30" /> {/* Darkens image so text is readable */}
        </div>

        {/* Content */}
        <div className="relative flex flex-col justify-center items-center z-10 text-center text-white px-4">
          <p className="uppercase tracking-[0.3em] text-sm mb-4">Save the Date</p>
          
          {/* <h1 className="text-6xl md:text-8xl font-serif mb-6">
            James <span className="text-[#907AD6]">&</span> Daisy
          </h1> */}

          <Image 

            src={JamesDaisyIcon} 
            alt="James and Daisy Wedding Logo" 
            height={150} // Adjust as needed
            width={150}  // Adjust as needed
          />
          
          <div className="flex flex-col items-center gap-2 mb-8">
            <p className="text-xl md:text-2xl font-light">November 12, 2024</p>
            <p className="text-lg italic opacity-90">Tagum City, Davao Region</p>
          </div>

          <button className="bg-[#907AD6] hover:bg-[#7a65c2] text-white px-8 py-3 rounded-full transition-all duration-300 shadow-lg">
            RSVP Now
          </button>
        </div>

        {/* Decorative Bottom Fade */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-white to-transparent" />
      </section>
  );
}