import Logo from '../assets/james-dc-wedding-logo-v2.png'
import Image from 'next/image';
import { GiHamburgerMenu } from "react-icons/gi";

export default function Page({}) {
    return (
        <div className="w-full flex justify-between items-center px-5 drop-shadow bg-white h-14 sbg-[#907AD6]">
          <Image 
            src={Logo} 
            alt="James and Daisy Wedding Logo" 
            height={100} // Adjust as needed
            width={100}  // Adjust as needed
          />
          <GiHamburgerMenu className='text-[#907AD6]' size={25} />
        </div>
    );
}