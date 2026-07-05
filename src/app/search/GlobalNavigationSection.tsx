import Link from "next/link";

const navItems = [
  { label: "Destinations", to: "/search-page", isActive: true },
  { label: "Recommendations", to: "#", isActive: false },
  { label: "Planner", to: "#", isActive: false },
];

const actionItems = [
  {
    label: "Sign In",
    variant: "ghost",
  },
  {
    label: "Join GOGO",
    variant: "primary",
  },
];

export const GlobalNavigationSection = () => {
  return (
    <header className="flex flex-col w-[1280px] items-start top-0 left-0 bg-[#fcf9eff2] shadow-[0px_1px_2px_#0000000d] backdrop-blur backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(8px)_brightness(100%)]">
      <div className="flex max-w-screen-xl items-center justify-between px-16 py-4 relative w-full flex-[0_0_auto]">
        <Link
          href="/"
          aria-label="GOGO home"
          className="inline-flex flex-col items-start relative flex-[0_0_auto] focus:outline-none"
        >
          <div className="flex items-center mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Bold',Helvetica] font-bold text-[#00513f] text-[32px] tracking-[-0.80px] leading-10 whitespace-nowrap relative w-fit">
            GOGO
          </div>
        </Link>
        <nav
          aria-label="Global"
          className="inline-flex items-center gap-8 relative flex-[0_0_auto]"
        >
          {navItems.map((item) =>
            item.to !== "#" ? (
              <Link
                key={item.label}
                className={`inline-flex flex-col items-start relative flex-[0_0_auto] ${
                  item.isActive ? "pt-0 pb-1 px-0" : ""
                } focus:outline-none`}
                href={item.to}
                aria-current={item.isActive ? "page" : undefined}
              >
                <div
                  className={`flex items-center ${
                    item.isActive
                      ? "mt-[-2.00px] text-[#00513f]"
                      : "mt-[-1.00px] text-[#3e4944]"
                  } [font-family:'Inter-Regular',Helvetica] font-normal text-base tracking-[0] leading-6 whitespace-nowrap relative w-fit`}
                >
                  {item.label}
                </div>
              </Link>
            ) : (
              <button
                key={item.label}
                type="button"
                className="inline-flex flex-col items-start relative flex-[0_0_auto] focus:outline-none"
                aria-label={item.label}
              >
                <div className="relative flex items-center w-fit mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#3e4944] text-base tracking-[0] leading-6 whitespace-nowrap">
                  {item.label}
                </div>
              </button>
            ),
          )}
        </nav>
        <div className="inline-flex items-center gap-[15.99px] relative flex-[0_0_auto]">
          {actionItems.map((item) => (
            <button
              key={item.label}
              type="button"
              className={`box-border inline-flex flex-col justify-center items-center relative flex-[0_0_auto] rounded-full px-6 py-2.5 focus:outline-none ${
                item.variant === "primary" ? "bg-[#00513f]" : ""
              }`}
              aria-label={item.label}
            >
              <div
                className={`flex items-center justify-center mt-[-1.00px] [font-family:'Inter-Medium',Helvetica] font-medium text-sm text-center tracking-[0.14px] leading-5 whitespace-nowrap relative w-fit ${
                  item.variant === "primary" ? "text-white" : "text-[#00513f]"
                }`}
              >
                {item.label}
              </div>
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
