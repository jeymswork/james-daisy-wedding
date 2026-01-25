import JamesDaisyHero from '../assets/jims-dc-hero-no-text.jpg'
import Image from 'next/image';
import { charm } from '@/app/fonts'

export default function Hero() {
  return (
      <section className="relative h-[calc(100vh-56px)] w-full flex flex-col items-center overflow-hidden relative">
        <div className='h-full w-full relative'>
          <Image className="h-3/4 w-full object-cover bg-red-500" alt='James & Daisy' src={JamesDaisyHero} />
          <div className='absolute bottom-1/4 left-0 w-full h-32 bg-linear-to-t from-white to-transparent' />
          <div className='h-3/4 w-full absolute top-0 left-0 bg-white/20 flex items-center flex-col'>
            <p className='font-black text-3xl text-white mt-5 drop-shadow-[#907AD6] drop-shadow-xl'>SAVE THE DATE</p>
            <p className='text-white font-[charm] mt-1 text-4xl font-bold drop-shadow-[#907AD6] drop-shadow-xl'>James & Daisy</p>
          </div>
        </div>
        <div className='absolute bottom-2 h-1/4 w-full flex text-black/70 flex-col items-center gap-y-2'>
          <p className='text-xl font-[Knewave] font-bold'>APRIL</p>
          <p className='text-6xl font-[Knewave] font-bold'>11</p>
          <p className='text-xl font-[Knewave] font-bold'>2026</p>
          <p className='font-[charm] mt-3 px-5 text-center'>Come celebrate a story years in the making as we step into our future hand in hand as husband and wife.</p>
        </div>
      </section>
  );
} 