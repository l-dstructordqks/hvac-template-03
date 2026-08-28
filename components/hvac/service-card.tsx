import { Service } from "@/data/hvac";
import { Icon } from "./icon";

export function ServiceCard({
  service,
}: {
  service: Service;
}) {
  return (
    <article
      className={`group p-5 z-10 flex flex-col items-center hover:scale-105 hover:z-12 rounded-lg border bg-white transition-all border-slate-300 hover:shadow-md shadow-sm`}
    >
      <div
        className={`mb-8 flex h-12 w-12 items-center justify-center`}
      >
        <img
          src={service.icon}
          className="block grayscale"
        />

        {/*<Icon name={service.icon} size={25} />*/}
      </div>

      <h3
        className={`text-lg text-center font-bold text-[#172b3d]`}
      >
        {service.title}
      </h3>

      <p
        className={`mt-3 text-sm leading-5 text-slate-500`}
      >
        {service.description}
      </p>

      <a
        href="#schedule"
        className={`mt-7 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#e51d2a]`}
      >
        Learn More
        <Icon name="arrow" size={13} />
      </a>
    </article>
  );
}