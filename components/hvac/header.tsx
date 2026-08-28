"use client";

import { useState } from "react";
import { Icon } from "./icon";

const navigation = [
  { label: "Services", href: "#services" },
  { label: "Areas", href: "#areas" },
  { label: "About", href: "#why-us" },
  { label: "Reviews", href: "#reviews" },
  { label: "Guides", href: "#guides" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky bg-[#173149] top-0 z-50 shadow-2xs backdrop-blur">
      <div className="bg-white w-full shadow-xl">
        <div className="max-w-screen-xl flex justify-between py-4 mx-auto px-5">
          <a href="#" className="flex items-center">
            
            <div className="text-3xl font-extrabold leading-none tracking-[-0.04em] text-[#e51d2a]">
                J DALLAS HVAC SERVICES
                
                
            </div>
          </a>
          <a
            href="tel:+12145550100"
            className="hidden md:flex items-center gap-2 text-sm font-semibold text-[#172b3d]"
          >
            <div className="bg-[#e51d2a] p-1.5 rounded-full text-white">
              <Icon name="phone" size={17}/>
            </div>
                
            (214) 555-0100
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="md:hidden text-[#172b3d]"
            aria-label="Open menu"
          >
            <Icon name="menu" size={25} />
          </button>
        </div>
        
          
      </div>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="hidden md:flex h-14 items-center justify-between">
          

          <nav className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[13px] font-semibold text-slate-100 transition hover:text-[#e51d2a]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="#contact"
              className="flex items-center gap-2 px-5 py-3 text-[11px] font-bold uppercase tracking-wide text-white transition rounded-sm"
            >
              Schedule Service
              <Icon name="arrow" size={15} />
            </a>
            
          </div>

          
        </div>

        {open && (
          <div className="border-t border-slate-100 py-5 lg:hidden">
            <nav className="flex flex-col gap-4">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-semibold text-slate-100"
                >
                  {item.label}
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="bg-[#e51d2a] px-5 py-3 text-center text-xs font-bold uppercase text-white"
              >
                Schedule Service
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}