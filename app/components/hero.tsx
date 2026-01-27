import JamesDaisyHero from '../assets/jims-dc-hero-no-text.jpg'
import Image from 'next/image';
import { charm } from '@/app/fonts'

export default function Hero() {
  return (
      // <section className="relative h-[calc(100vh-56px)] w-full flex flex-col items-center overflow-hidden relative">
      //   <div className='h-full w-full relative'>
      //     <Image className="h-full w-full object-cover bg-red-500" alt='James & Daisy' src={JamesDaisyHero} />
      //     <div className='absolute h-full inset-0 bg-linear-to-b from-black/50 via-black/10 to-transparent' />
      //     <div className='absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-white via-white/90 to-transparent' />
      //     <div className='h-3/4 w-full absolute z-20 top-0 left-0 bg-white/20 flex items-center flex-col'>
      //       <p className='font-black text-3xl text-white mt-5 drop-shadow-[#907AD6] drop-shadow-xl'>SAVE THE DATE</p>
      //       <p className='text-white font-[charm] mt-1 text-4xl font-bold drop-shadow-[#907AD6] drop-shadow-xl'>James & Daisy</p>
      //       <p className='text-white italic font-[charm] mt-1'>April 11, 2026</p>
      //     </div>
      //   </div>
      //   <div className='absolute bottom-2 h-1/4 w-full z-30 flex flex text-black/70 flex-col items-center gap-y-2'>
      //     <p className='font-[charm] mt-3 px-5 text-center'>Join as we write</p>
      //   </div>
      // </section>
      <section className="relative h-[calc(100vh-56px)] w-full flex flex-col bg-white overflow-hidden">
  
        {/* 1. IMAGE CONTAINER - Set to 70% or 75% height */}
        <div className='relative h-[70%] w-full'>
          <Image 
            className="h-full w-full object-cover" 
            alt='James & Daisy' 
            src={JamesDaisyHero} 
            priority 
          />

          {/* 2. TOP SHADOW (For text readability) */}
          <div className='absolute inset-0 bg-gradient-to-b from-black/50 to-transparent h-1/2' />

          {/* 3. THE "DREAMY" BLEND (The Secret Sauce) */}
          {/* We use 3 colors here: Transparent -> White/80 -> Full White */}
          {/* This makes the 'line' where the image ends completely invisible */}
          <div className='absolute -bottom-1 left-0 w-full h-48 bg-gradient-to-t from-white via-white/80 to-transparent z-10' />
          
          {/* 4. OVERLAY TITLES */}
          <div className='absolute inset-0 flex items-center flex-col z-20'>
            <p className='font-black text-3xl text-white mt-4 drop-shadow-[#907AD6] drop-shadow-xl'>SAVE THE DATE</p>
            <p className='text-white font-[charm] mt-1 text-4xl font-bold drop-shadow-[#907AD6] drop-shadow-xl'>James & Daisy</p>
            <p className='text-white italic font-[charm] mt-1'>April 11, 2026</p>
          </div>
        </div>

        {/* 5. BOTTOM CONTENT - Now safely on a solid white background */}
        <div className='flex-1 w-full bg-white flex flex-col items-center justify-center px-6'>
          <p className='font-[charm] text-gray-800 text-xl text-center leading-relaxed italic'>
            Join as we write the <br/>
            <span className="text-[#907AD6] not-italic">first page of our forever.</span>
          </p>
          <button className='rounded bg-[#907AD6] text-white w-32 h-8 mt-5 font-medium cursor-pointer hover:bg-[#907AD6]/80'>RSVP</button>
        </div>
      </section>
  );
} 