// import container from "./container.svg";

import { RoadIcon } from "lucide-react";

const discoverLinks = [
  { label: "About Us", href: "#" },
  { label: "Eco-Tourism Guide", href: "#" },
  { label: "Cultural Etiquette", href: "#" },
];

const supportLinks = [
  { label: "Contact Support", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Privacy Policy", href: "#" },
];

export const TravelFooterSection = () => {
  return (
    <footer className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto] bg-[#e5e2d9]">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 xl:grid-rows-[148px] max-w-screen-xl h-fit gap-6 px-6 md:px-10 xl:px-16 py-20 mx-auto w-full">
        <div className="relative w-full h-fit flex flex-col items-start gap-6 pt-0 pb-5 px-0">
          <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
            <div className="relative flex items-center self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Bold',Helvetica] font-bold text-[#00513f] text-2xl tracking-[0] leading-8">
              GOGO
            </div>
          </div>
          <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
            <p className="relative self-stretch mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#3e4944] text-base tracking-[0] leading-6">
              Curating the most authentic and
              <br />
              high-end travel experiences across
              <br />
              Cambodia.
            </p>
          </div>
        </div>
        <nav
          aria-label="Discover"
          className="relative w-full h-fit flex flex-col items-start gap-6"
        >
          <div className="items-start flex flex-col relative self-stretch w-full flex-[0_0_auto]">
            <h2 className="relative flex items-center self-stretch mt-[-1.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#1c1c16] text-sm tracking-[0.14px] leading-5">
              Discover
            </h2>
          </div>
          <ul className="flex flex-col items-start gap-4 relative self-stretch w-full flex-[0_0_auto]">
            {discoverLinks.map((link) => (
              <li
                key={link.label}
                className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]"
              >
                <a
                  href={link.href}
                  className="relative flex items-center self-stretch mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#3e4944] text-base tracking-[0] leading-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00513f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e5e2d9] rounded-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav
          aria-label="Support"
          className="relative w-full h-fit flex flex-col items-start gap-6"
        >
          <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
            <h2 className="relative flex items-center self-stretch mt-[-1.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#1c1c16] text-sm tracking-[0.14px] leading-5">
              Support
            </h2>
          </div>
          <ul className="flex flex-col items-start gap-4 relative self-stretch w-full flex-[0_0_auto]">
            {supportLinks.map((link) => (
              <li
                key={link.label}
                className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]"
              >
                <a
                  href={link.href}
                  className="relative flex items-center self-stretch mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#3e4944] text-base tracking-[0] leading-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00513f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e5e2d9] rounded-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="relative w-full h-fit flex flex-col items-start gap-6 pt-0 pb-16 px-0">
          <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
            <h2 className="relative flex items-center self-stretch mt-[-1.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#1c1c16] text-sm tracking-[0.14px] leading-5">
              Follow Us
            </h2>
          </div> 
        
          {/* <img
            className="relative self-stretch w-full flex-[0_0_auto] object-cover"
            alt="Social media links"
            src={container}
          /> */}
        </div>
      </div>
      <div className="flex flex-col max-w-screen-xl items-start px-6 md:px-10 xl:px-16 py-8 relative w-full flex-[0_0_auto] border-t [border-top-style:solid] border-[#6f7a741a] mx-auto">
        <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
          <p className="relative flex items-center self-stretch mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#3e4944] text-base tracking-[0] leading-6">
            © 2024 GOGO Travel Cambodia. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
