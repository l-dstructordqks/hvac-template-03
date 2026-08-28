import { Review } from "@/data/hvac";
import { Icon } from "./icon";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="border border-slate-200 bg-white p-7">
      <div className="mb-5 flex gap-1 text-[#f2b91d]">
        {[1, 2, 3, 4, 5].map((star) => (
          <Icon key={star} name="star" size={14} />
        ))}
      </div>

      <p className="text-sm leading-7 text-slate-600">
        “{review.text}”
      </p>

      <div className="mt-7 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e51d2a] text-sm font-bold text-white">
          {review.name.charAt(0)}
        </div>

        <div>
          <div className="text-sm font-bold text-[#172b3d]">
            {review.name}
          </div>
          <div className="text-xs text-slate-400">{review.location}</div>
        </div>
      </div>
    </article>
  );
}