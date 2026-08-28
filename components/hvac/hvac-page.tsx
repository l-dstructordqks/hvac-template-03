import {
  areas,
  certifications,
  guides,
  reviews,
  services,
  symptoms,
} from "@/data/hvac";

import { Header } from "./header";
import { Icon } from "./icon";
import { ReviewCard } from "./review-card";
import { SectionHeading } from "./section-heading";
import { ServiceCard } from "./service-card";
import { Hero } from "./hero";
import Testimonials from "./testimonials";
import EichlerSection from "./eichler-section";

export function HvacPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <a
        href="tel:+12145550100"
        className="fixed bottom-10 right-5 md:hidden z-50"
      >
        <div className="bg-[#e51d2a] p-3 rounded-full text-white flex justify-center items-center">
          <Icon name="phone" size={30}/>
        </div>
      </a>

      {/* ============================================================
          HERO
      ============================================================ */}
      <Hero />

      {/* ============================================================
          TRUST
      ============================================================ */}
      {/*<section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
          {certifications.map((item, index) => (
            <div
              key={item}
              className={`flex items-center justify-center gap-3 px-5 py-7 ${
                index !== certifications.length - 1
                  ? "border-r border-slate-200"
                  : ""
              }`}
            >
              <div className="flex h-9 w-9 items-center justify-center bg-[#f5f4f2] text-[#e51d2a]">
                <Icon name={index === 3 ? "clock" : "shield"} size={18} />
              </div>

              <span className="text-center text-[10px] font-bold uppercase tracking-wider text-[#172b3d] sm:text-xs">
                {item}
              </span>
            </div>
          ))}
        </div>
      </section>*/}

      {/* ============================================================
          SERVICES
      ============================================================ */}
      <section id="services" className="scroll-mt-15 md:scroll-mt-24 bg-white px-5 pb-15 pt-10 sm:px-8 sm:pb-24">
        <div className="mx-auto max-w-7xl">
          {/*<SectionHeading
            eyebrow="What We Do"
            title="Complete HVAC Services for Your Home"
            description="From emergency repairs to complete system replacements, our experienced team keeps Dallas homes comfortable all year long."
          />*/}

          <div className="mt-0 grid gap-2 sm:grid-cols-2 lg:grid-cols-6">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                service={service}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          WHY CHOOSE US
      ============================================================ }
      <section id="why-us" className="bg-[#fff] px-5 py-24 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <img
              src="/images/home.avif"
              alt="Comfortable Dallas home"
              className="h-[500px] w-full object-cover"
            />

            <div className="absolute -bottom-7 right-5 bg-[#e51d2a] p-7 text-white shadow-xl sm:right-10 rounded-sm">
              <div className="text-5xl font-bold leading-none">15+</div>
              <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em]">
                Years of Experience
              </div>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow=""
              title="HVAC Service Done the Right Way"
              description="We believe homeowners deserve honest recommendations, quality workmanship and a service experience they can trust."
            />

            <div className="mt-10 grid gap-7 sm:grid-cols-2">
              {[
                ["Experience", "Years of hands-on HVAC expertise."],
                ["Licensed", "Qualified professionals you can trust."],
                ["Upfront Pricing", "Clear pricing before work begins."],
                ["Same-Day", "Fast response when you need us."],
              ].map(([title, text]) => (
                <div key={title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center text-[#172b3d] rounded-full border-1 border-[#172b3d]">
                    <Icon name="check" size={19} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#172b3d]">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#schedule"
              className="mt-10 inline-flex items-center gap-3 bg-[#172b3d] px-7 py-4 text-xs font-bold uppercase tracking-wide text-white"
            >
              Why Homeowners Choose Us
              <Icon name="arrow" size={15} />
            </a>
          </div>
        </div>
      </section>*/}

      <EichlerSection/>

      {/* ============================================================
          SERVICE AREAS
      ============================================================ */}
      <section id="areas" className="scroll-mt-24 relative overflow-hidden bg-[#172b3d] px-5 py-15 sm:py-24 text-white sm:px-8">
        <div className="bg-[url('/images/service-area.png')] bg-cover bg-center absolute h-[90%] min-w-[590px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 md:h-[90%] lg:h-[100%] md:min-w-[440px] md:top-auto md:bottom-10 md:left-[50%] md:translate-x-0 md:translate-y-0 lg:bottom-0 opacity-15 z-10"/>
        <div className="mx-auto px-6 container max-w-screen-xl">
          <div className="grid gap-12 md:grid-cols-[.8fr_1.2fr] md:items-center">
            <div>
              

              <h2 className="text-4xl font-bold leading-tight tracking-[-0.04em] sm:text-5xl">
                Serving Dallas
                <br />
                &amp; Surrounding Areas
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-slate-300">
                Our local HVAC technicians proudly serve homeowners throughout
                the Dallas-Fort Worth area.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-px sm:grid-cols-3">
              {areas.map((area) => (
                <a
                  key={area}
                  href="#schedule"
                  className="flex items-center gap-3 px-5 py-5 text-sm font-semibold transition hover:bg-[#e51d2a] z-11"
                >
                  <Icon name="map" size={16} />
                  {area}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          REVIEWS
      ============================================================ }
      <section id="reviews" className="bg-white px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow=""
              title="Our Clients Speak Highly of Us"
              description="Real feedback from homeowners who trust us with their comfort."
            />

            <div className="shrink-0 border border-slate-200 bg-[#f5f4f2] px-7 py-5">
              <div className="flex items-center gap-3">
                <span className="text-xl font-bold text-[#4285f4]">
                  Google
                </span>

                <div>
                  <div className="flex gap-0.5 text-[#f2b91d]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Icon key={star} name="star" size={12} />
                    ))}
                  </div>

                  <div className="mt-1 text-[9px] text-slate-400">
                    4.9 Stars from Local Customers
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={review.name} review={review} />
            ))}
          </div>
        </div>
      </section>*/}

      {/* componet testimonial.tsx
       */}
      <Testimonials/>

      {/* ============================================================
          AC NOT WORKING
      ============================================================ */}
      {/*<section className="overflow-hidden bg-[#e51d2a]">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
          <div className="flex items-center px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="max-w-xl text-white">
              <div className="mb-4 text-[10px] font-bold uppercase tracking-[0.22em] text-white/70">
                Need Help?
              </div>

              <h2 className="text-4xl font-bold leading-[1.08] tracking-[-0.04em] sm:text-5xl">
                AC Not Working?
              </h2>

              <p className="mt-5 text-sm leading-7 text-white/80">
                Don't sweat it. Here are some common warning signs that mean
                it's time to call an HVAC professional.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {symptoms.map((symptom) => (
                  <div
                    key={symptom}
                    className="flex items-center gap-3 border-b border-white/20 pb-3 text-sm font-medium"
                  >
                    <Icon name="check" size={16} />
                    {symptom}
                  </div>
                ))}
              </div>

              <a
                href="#schedule"
                className="mt-10 inline-flex items-center gap-3 bg-white px-7 py-4 text-xs font-bold uppercase tracking-wide text-[#e51d2a]"
              >
                Get HVAC Service
                <Icon name="arrow" size={15} />
              </a>
            </div>
          </div>

          <div className="min-h-[420px]">
            <img
              src="/images/installation.jpg"
              alt="HVAC technician servicing an AC system"
              className="h-full min-h-[420px] w-full object-cover"
            />
          </div>
        </div>
      </section>*/}

      {/* ============================================================
          HOW IT WORKS
      ============================================================ */}
      <section className="bg-white px-5 py-15 sm:py-24 sm:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <SectionHeading
            eyebrow=""
            title="The Dallas HVAC Way"
            description="Professional service doesn't have to be complicated."
            centered
          />

          <div className="mt-9 sm:mt-16 grid gap-0 md:grid-cols-4">
            {[
              ["01", "Schedule", "Choose a convenient appointment time."],
              ["02", "Diagnose", "We inspect your HVAC system."],
              ["03", "Recommend", "You get clear options and pricing."],
              ["04", "Fix", "We complete the job properly."],
            ].map(([number, title, description], index) => (
              <div
                key={number}
                className={`relative flex flex-col group items-center ${
                  index !== 0 ? "md:border-l-0" : ""
                }`}
              >
                <div className="mb-7 text-4xl font-bold bg-[#f7f7f7] group-hover:text-[#fff] p-4 w-fit group-hover:bg-[#e51d2a] text-[#172b3d]/60">
                  {number}
                </div>

                <h3 className="text-lg font-bold text-[#172b3d]">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ============================================================
          FINANCING
      ============================================================ */}
      {/*<section className="bg-[#f5f4f2] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 border border-slate-200 bg-white p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#e51d2a]">
                Flexible Options
              </div>

              <h2 className="text-3xl font-bold tracking-[-0.04em] text-[#172b3d] sm:text-4xl">
                Comfort Now. Payments That Fit.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
                Ask about available financing options for qualifying HVAC
                repairs and replacement systems.
              </p>
            </div>

            <a
              href="#schedule"
              className="inline-flex items-center justify-center gap-3 bg-[#e51d2a] px-7 py-4 text-xs font-bold uppercase tracking-wide text-white"
            >
              Learn About Financing
              <Icon name="arrow" size={15} />
            </a>
          </div>
        </div>
      </section>*/}

      {/* ============================================================
          GUIDES
      ============================================================ */}
      <section className="scroll-mt-15 md:scroll-mt-24 bg-white px-5 py-15 sm:py-24 sm:px-8" id="guides">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow=""
              title="Helpful Information for Homeowners"
              description="Know what to expect before you call an HVAC professional."
            />

            <a
              href="#"
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#e51d2a]"
            >
              View All Guides
              <Icon name="arrow" size={15} />
            </a>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {guides.map((guide, index) => (
              <article
                key={guide.title}
                className="group border bg-white flex flex-col items-center hover:scale-105 hover:z-12 rounded-lg transition-all border-slate-300 hover:shadow-md shadow-sm"
              >
                <div className="relative h-52 overflow-hidden rounded-t-lg bg-[#172b3d]">
                  <img
                    src={
                      index === 0
                        ? "/images/ac-repair.webp"
                        : index === 1
                          ? "/images/ac-installation.webp"
                          : "/images/ac-maintenance.webp"
                    }
                    alt=""
                    className="h-auto w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute left-5 top-5 bg-[#e51d2a] px-3 py-2 text-[9px] font-bold uppercase tracking-wide text-white">
                    {guide.category}
                  </div>
                </div>

                <div className="p-7">
                  <h3 className="text-xl font-bold leading-tight tracking-[-0.03em] text-[#172b3d]">
                    {guide.title}
                  </h3>

                  <p className="mt-4 text-sm leading-6 text-slate-500">
                    {guide.description}
                  </p>

                  <a
                    href="#"
                    className="mt-7 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#e51d2a]"
                  >
                    Read Article
                    <Icon name="arrow" size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          FAQ
      ============================================================ */}
      {/*<section className="bg-[#f5f4f2] px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Quick answers to common HVAC questions from Dallas homeowners."
            centered
          />

          <div className="mt-14 divide-y divide-slate-200 border-y border-slate-200 bg-white">
            {[
              "How quickly can you repair my AC?",
              "How much does HVAC repair cost?",
              "Should I repair or replace my AC?",
              "Do you offer same-day HVAC service?",
              "How often should my HVAC system be maintained?",
              "What HVAC systems do you service?",
            ].map((question) => (
              <details key={question} className="group px-6 sm:px-8">
                <summary className="flex cursor-pointer list-none items-center justify-between py-6 text-sm font-bold text-[#172b3d]">
                  {question}

                  <span className="ml-5 flex h-8 w-8 shrink-0 items-center justify-center bg-[#f5f4f2] text-[#e51d2a] transition group-open:rotate-180">
                    <Icon name="chevron" size={16} />
                  </span>
                </summary>

                <p className="max-w-3xl pb-6 pr-10 text-sm leading-7 text-slate-500">
                  Our team can inspect your system, identify the underlying
                  issue and provide a clear recommendation before performing
                  any work.
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>*/}

      {/** CONTACT US */}
      

      {/* ============================================================
          FINAL CTA
      ============================================================ */}
      {/*<section id="schedule" className="bg-[#e51d2a] px-5 py-24 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-4xl text-center text-white">
          <div className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-white/70">
            Ready When You Are
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-[-0.04em] sm:text-6xl">
            Need HVAC Service
            <br />
            Today?
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
            Schedule a service appointment with a trusted Dallas HVAC
            professional.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="tel:+12145550100"
              className="flex items-center justify-center gap-3 bg-white px-8 py-4 text-xs font-bold uppercase tracking-wide text-[#e51d2a]"
            >
              <Icon name="phone" size={16} />
              Call (214) 555-0100
            </a>

            <a
              href="#"
              className="flex items-center justify-center gap-3 border border-white/50 px-8 py-4 text-xs font-bold uppercase tracking-wide text-white"
            >
              Schedule Service
              <Icon name="arrow" size={15} />
            </a>
          </div>
        </div>
      </section>*/}


<section
  id="contact"
  className="scroll-mt-15 md:scroll-mt-24 bg-[#f5f4f2] px-5 py-15 sm:px-8 sm:py-24"
>
  <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.9fr_1.1fr]">

    {/* INFO */}
    <div>
      
      <h2 className="text-4xl font-bold leading-tight tracking-[-0.04em] text-[#172b3d] sm:text-5xl">
        Ready to Get
        <br />
        Started?
      </h2>

      <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500">
        Request a free estimate or schedule a visit. We respond quickly during
        business hours.
      </p>

      <div className="mt-10 space-y-6">

        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 items-center justify-center text-[#172b3d]">
            ☎
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#172b3d]">
              Phone
            </p>

            <p className="mt-1 text-sm font-semibold text-[#172b3d]">
              (214) 555-0100
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 items-center justify-center text-[#172b3d]">
            ✉
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#172b3d]">
              Email
            </p>

            <p className="mt-1 text-sm font-semibold text-[#172b3d]">
              contact@company.com
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 items-center justify-center text-[#172b3d]">
            📍
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#172b3d]">
              Service Area
            </p>

            <p className="mt-1 text-sm font-semibold text-[#172b3d]">
              Dallas · Plano · Irving · Garland
            </p>

            <p className="mt-1 text-xs text-slate-500">
              123 Main Street, Dallas, TX 75201
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 items-center justify-center text-[#172b3d]">
            🕒
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#172b3d]">
              Hours
            </p>

            <p className="mt-1 text-sm font-semibold text-[#172b3d]">
              Mon – Fri: 8:00 AM – 6:00 PM
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Emergency Service Available
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 overflow-hidden border border-slate-200 bg-white">
        <div className="flex h-[330px] items-center justify-center bg-slate-100 text-slate-400">
          Google Maps
        </div>
      </div>
    </div>

    {/* FORM */}
    <div className="bg-white p-6 sm:p-8 lg:p-10 rounded-lg border transition-all border-slate-300 hover:shadow-md shadow-sm">

      <div className="mb-8">
        <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#e51d2a]">
          Free Estimate
        </div>

        <h3 className="text-3xl font-bold leading-tight tracking-[-0.04em] text-[#172b3d] sm:text-4xl">
          Request Your
          <br />
          Free Estimate
        </h3>

        <p className="mt-4 text-sm leading-7 text-slate-500">
          Tell us what you need and we'll contact you shortly.
        </p>
      </div>

      <div className="space-y-4">

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#172b3d]">
              Name
            </label>

            <input
              type="text"
              placeholder="John Smith"
              className="w-full border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#172b3d]"
            />
          </div>

          <div>
            <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#172b3d]">
              Phone
            </label>

            <input
              type="text"
              placeholder="(214) 555-0100"
              className="w-full border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#172b3d]"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#172b3d]">
            Email
          </label>

          <input
            type="email"
            placeholder="john@email.com"
            className="w-full border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#172b3d]"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-[1fr_140px]">
          <div>
            <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#172b3d]">
              Address
            </label>

            <input
              type="text"
              placeholder="123 Main Street"
              className="w-full border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#172b3d]"
            />
          </div>

          <div>
            <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#172b3d]">
              ZIP
            </label>

            <input
              type="text"
              placeholder="75201"
              className="w-full border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#172b3d]"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#172b3d]">
            Service Needed
          </label>

          <select className="h-12 w-full border border-slate-300 bg-white px-4 text-sm outline-none">
            <option>Select a service...</option>
            <option>AC Repair</option>
            <option>AC Installation</option>
            <option>Heating Repair</option>
            <option>HVAC Maintenance</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#172b3d]">
            Request Type
          </label>

          <div className="flex flex-wrap gap-2">
            <button className="border border-slate-300 px-4 py-2 text-[10px] font-bold uppercase tracking-wide">
              Installation
            </button>

            <button className="border border-slate-300 px-4 py-2 text-[10px] font-bold uppercase tracking-wide">
              Maintenance
            </button>

            <button className="bg-[#172b3d] px-4 py-2 text-[10px] font-bold uppercase tracking-wide text-white">
              Repair
            </button>

            <button className="border border-slate-300 px-4 py-2 text-[10px] font-bold uppercase tracking-wide">
              Free Estimate
            </button>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#172b3d]">
            Preferred Date
          </label>

          <input
            type="date"
            className="w-full border border-slate-300 px-4 py-3 text-sm outline-none"
          />
        </div>

        <div>
          <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#172b3d]">
            Message
          </label>

          <textarea
            rows={5}
            placeholder="Tell us about your HVAC issue..."
            className="w-full resize-none border border-slate-300 px-4 py-3 text-sm outline-none"
          />
        </div>

        <button className="w-full bg-[#e51d2a] px-7 py-4 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-[#c91b26]">
          Send Request →
        </button>

        <p className="text-center text-xs text-slate-500">
          Or call us:
          <span className="ml-1 font-bold text-[#172b3d]">
            (214) 555-0100
          </span>
        </p>

      </div>
    </div>
  </div>
</section>

      {/* ============================================================
          FOOTER
      ============================================================ */}
      <footer className="bg-[#111b24] px-5 py-16 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center bg-[#e51d2a] text-xl font-extrabold">
                  D
                </div>

                <div>
                  <div className="font-extrabold tracking-tight">
                    DALLAS HVAC
                  </div>

                  <div className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#ff5a65]">
                    Comfort You Can Trust
                  </div>
                </div>
              </div>

              <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
                Trusted HVAC repair, installation and maintenance for
                homeowners throughout Dallas and surrounding communities.
              </p>

              <a
                href="tel:+12145550100"
                className="mt-7 inline-flex items-center gap-3 text-sm font-bold"
              >
                <Icon name="phone" size={17} />
                (214) 555-0100
              </a>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em]">
                Services
              </h3>

              <div className="mt-6 space-y-3">
                {services.slice(0, 4).map((service) => (
                  <a
                    key={service.title}
                    href="#services"
                    className="block text-sm text-slate-400 transition hover:text-white"
                  >
                    {service.title}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em]">
                Service Areas
              </h3>

              <div className="mt-6 space-y-3">
                {areas.slice(0, 5).map((area) => (
                  <a
                    key={area}
                    href="#areas"
                    className="block text-sm text-slate-400 transition hover:text-white"
                  >
                    {area}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em]">
                Company
              </h3>

              <div className="mt-6 space-y-3">
                <a
                  href="#why-us"
                  className="block text-sm text-slate-400 hover:text-white"
                >
                  About Us
                </a>

                <a
                  href="#reviews"
                  className="block text-sm text-slate-400 hover:text-white"
                >
                  Reviews
                </a>

                <a
                  href="#"
                  className="block text-sm text-slate-400 hover:text-white"
                >
                  HVAC Guides
                </a>

                <a
                  href="#schedule"
                  className="block text-sm text-slate-400 hover:text-white"
                >
                  Contact
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-[11px] text-slate-500 sm:flex-row">
            <p>
              © {new Date().getFullYear()} Dallas HVAC Services. All rights
              reserved.
            </p>

            <div className="flex gap-5">
              <a href="#" className="hover:text-white">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white">
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}