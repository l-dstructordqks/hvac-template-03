import { Icon } from "./icon";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto grid min-h-[600px] max-w-[1440px] grid-cols-[65%_35%] md:grid-cols-[52%_48%]">

        {/* ============================================================
            LEFT — CONTENT
        ============================================================ */}
        <div className="relative z-22 flex items-center px-6 pt-10 sm:py-10 lg:py-20 sm:px-10 lg:px-16 xl:px-20">
          <div className="max-w-[570px]">

            <h1 className="text-[48px] font-bold leading-[0.98] tracking-[-0.045em] text-[#172b3d] sm:text-[58px] lg:text-[62px] xl:text-[68px]">
              Maintain First
              <br />
              Repair Second
              <br />
              Replace Last
            </h1>

            <p className="mt-7 max-w-[500px] text-sm leading-[1.8] text-slate-500 sm:text-base">
              <span
                className="
                  bg-[linear-gradient(to_bottom,transparent_20%,#ffffff_20%,#ffffff_85%,transparent_85%)]
                  box-decoration-clone
                "
              >
                Reliable Heating, Air And Conditioning Services For A House Into A Home.
                With Locations In Dallas And Surrounding Areas, We Are Here To Provide
                Fast, Reliable HVAC Service And Comfortable Solutions.
              </span>
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              {/*<a
                href="#schedule"
                className="group inline-flex h-[48px] items-center gap-4 bg-[#e51d2a] px-6 text-[10px] font-bold uppercase tracking-wide text-white transition hover:bg-[#c91622]"
              >
                Book Now
                <span className="flex h-5 w-5 items-center justify-center border border-white/50 transition group-hover:translate-x-1">
                  <Icon name="arrow" size={11} />
                </span>
              </a>*/}
              <a
              href="tel:+12145550100"
              className="group inline-flex items-center gap-2 text-sm font-semibold bg-[#e51d2a] px-6 py-3 rounded-sm text-[10px] font-bold uppercase tracking-wide text-white transition hover:bg-[#c91622]"
            >
              <Icon name="phone" size={17} />
              (214) 555-0100
            </a>

              <a
                href="#quote"
                className="group inline-flex items-center gap-2 text-[10px] px-6 py-3 font-bold uppercase tracking-wide text-[#e51d2a]"
              >
                Get A Free Quote

                <span className="transition group-hover:translate-x-1">
                  <Icon name="arrow" size={14} />
                </span>
              </a>
            </div>

            {/* Mobile trust row */}
            {/*<div className="mt-5 flex flex-wrap gap-4 lg:hidden">
              <TrustBadge
                icon="clock"
                title="Same Day"
                subtitle="Service Available"
              />

              <TrustBadge
                icon="star"
                title="4.9 Stars"
                subtitle="500+ Reviews"
              />
            </div>*/}
          </div>
        </div>

        {/* ============================================================
            RIGHT — TECHNICIAN COMPOSITION
        ============================================================ */}
        <div className="relative min-h-[500px] sm:min-h-[620px] md:min-h-[620px]">

          {/* Red vertical panel */}
          <div className="absolute right-0 top-0 h-full w-[30%] bg-[#e51d2a] sm:w-[28%]" />

          {/* Navy circle */}
          <div className="absolute left-[13%] top-[13%] h-[330px] w-[330px] rounded-full bg-[#173149] sm:h-[420px] sm:w-[420px] md:left-[11%] md:top-[9%] md:h-[470px] md:w-[470px]" />

          {/* Secondary white/red decorative block */}
          <div className="absolute bottom-0 right-[30%] hidden h-[34%] w-[17%] bg-white md:block" />

          {/* Technician image */}
          <div className="absolute bottom-0 left-[-60%] min-w-[255px] sm:min-w-[300px] h-[95%] md:w-[98%] lg:w-[72%] sm:left-[-15%] sm:w-[68%] md:left-[10%] md:h-[100%] z-21">
            <img
              src="/images/technician-hero.png"
              alt="Professional HVAC technician"
              className="h-full w-full object-contain object-bottom grayscale"
            />
          </div>

          {/* ========================================================
              SAME DAY SERVICE CARD
          ======================================================== */}
          {/*<div className="absolute bottom-[3%] right-2 z-30 sm:right-7 lg:right-[2%] lg:bottom-[2%]">
            <div className="hidden sm:flex min-w-[205px] items-center gap-3 bg-white px-3 py-2 shadow-[0_10px_35px_rgba(0,0,0,0.16)] sm:min-w-[225px] sm:px-3 sm:py-3">

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e51d2a]/10 text-[#e51d2a]">
                <Icon name="clock" size={19} />
              </div>

              <div>
                <div className="text-[11px] font-bold text-[#172b3d] sm:text-xs">
                  Same Day Service
                </div>

                <div className="mt-0.5 text-[8px] text-slate-400">
                  Fast &amp; Reliable HVAC Service
                </div>
              </div>
            </div>
          </div>*/}

          {/* ========================================================
              REVIEW CARD
          ======================================================== */}
          {/*<div className="absolute bottom-[14%] right-2 z-30 sm:right-7 lg:right-[2%] lg:bottom-[13%]">
            <div className="hidden sm:flex items-center gap-3 bg-white px-3 py-2 shadow-[0_10px_35px_rgba(0,0,0,0.16)] sm:px-3 sm:py-3">

              
              <div className="flex -space-x-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#d5a17b] text-[9px] font-bold text-white">
                  A
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#8ba78b] text-[9px] font-bold text-white">
                  M
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#c68b78] text-[9px] font-bold text-white">
                  J
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[18px] font-bold leading-none text-[#172b3d]">
                    4.9
                  </span>

                  <div className="flex gap-0.5 text-[#f4b928]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Icon key={star} name="star" size={10} />
                    ))}
                  </div>
                </div>

                <div className="mt-1 text-[8px] text-slate-400">
                  500+ Reviews on Google
                </div>
              </div>
            </div>
          </div>*/}

          {/* Small floating accent */}
          <div className="absolute bottom-0 left-0 z-20 hidden h-20 w-20 bg-white lg:block" />
        </div>
      </div>
    </section>
  );
}


/* ================================================================
   REUSABLE TRUST BADGE
   ================================================================ */

function TrustBadge({
  icon,
  title,
  subtitle,
}: {
  icon: "clock" | "star";
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-center gap-2 border border-slate-200 bg-white px-3 py-2">
      <div className="text-[#e51d2a]">
        <Icon name={icon} size={16} />
      </div>

      <div>
        <div className="text-[10px] font-bold text-[#172b3d]">
          {title}
        </div>

        <div className="text-[8px] text-slate-400">
          {subtitle}
        </div>
      </div>
    </div>
  );
}