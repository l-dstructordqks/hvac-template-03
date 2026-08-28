import Image from "next/image";
import { CheckCircle } from "lucide-react";
import { SectionHeading } from "./section-heading";

export default function EichlerSection() {
  const features = [
    "Prompt, Efficient Services Every Time",
    "Fully Stocked Trucks",
    "Extensive Industry Experience",
    "We Finish Most Jobs In One Visit",
  ];

  return (
    <section className="scroll-mt-15 md:scroll-mt-24 bg-white py-15 sm:py-24" id="why-us">
      <div className="container mx-auto px-6 max-w-screen-xl">
        <div className="grid items-center gap-16 md:grid-cols-2">
          {/* LEFT */}
          <div className="relative mx-auto h-[500px] w-full max-w-[500px]">
            {/* Main image */}
            <div className="absolute left-0 top-0 overflow-hidden h-[70%]">
              <Image
                src="/images/img3.jpg"
                alt="House"
                width={380}
                height={420}
                className="object-cover"
              />
            </div>

            {/* Secondary image */}
            <div className="absolute bottom-0 left-34 sm:left-44 overflow-hidden shadow-xl">
              <Image
                src="/images/technician.jpg"
                alt="Technician"
                width={260}
                height={260}
                className="object-cover"
              />
            </div>

            {/* Badge */}
            <div className="absolute bottom-20 left-6 bg-red-600 px-6 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-lg">
              Helping Since 1986
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <SectionHeading
              eyebrow=""
              title="HVAC Service Done the Right Way"
              description=""
              centered
            />
            


            <p className="mt-6 max-w-xl text-base leading-8 text-gray-500">
              J Dallas Hvac. is Dallas' top choice
              for quality plumbing, heating, and air conditioning services.
              Since 1986, our local company has helped many homeowners achieve a
              more functional, reliable, and comfortable home.
            </p>

            <div className="mt-10 flex">
              {/* Experience Card }
              <div className="flex min-w-[180px] flex-col items-center justify-center border bg-gray-50 px-8 py-10">
                <span className="text-7xl font-extrabold text-red-600">
                  35
                </span>

                <span className="mt-3 text-center font-semibold text-gray-700">
                  Years Of
                  <br />
                  Experience
                </span>
              </div>*/}

              {/* Features */}
              <div className="flex flex-1 flex-col justify-between">
                <ul className="space-y-5">
                  {features.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-gray-700"
                    >
                      <CheckCircle
                        size={20}
                        className="text-gray-400"
                      />
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>

                <button className="mt-8 w-fit bg-red-600 px-8 py-4 font-semibold uppercase tracking-wider text-sm text-white transition hover:bg-red-700 rounded-lg">
                  Learn More →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}