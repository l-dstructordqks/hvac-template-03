"use client";

import { useState } from "react";
import { Star, ArrowRight } from "lucide-react";
import { SectionHeading } from "./section-heading";


const reviews = [
  {
    id: 1,
    name: "Isabel Cortes",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    reviewCount: 5,
    title: "Very Polite, I Liked His Demeanor.",
    content:
      "Chris arrived before the time we set. He did a great job and was very professional throughout the process. Communication was clear and everything went smoothly.",
  },
  {
    id: 2,
    name: "ETC Hub",
    avatar: null,
    reviewCount: 5,
    title: "Excellent Service",
    content:
      "Outstanding support from start to finish. Everything was explained clearly and completed on time.",
  },
  {
    id: 3,
    name: "Barbara Pruitt",
    avatar: null,
    reviewCount: 5,
    title: "Highly Recommended",
    content:
      "Very friendly and professional. The whole experience exceeded expectations.",
  },
];

export default function Testimonials() {
  const [activeReview, setActiveReview] = useState(reviews[0]);

  return (
    <section className="scroll-mt-15 md:scroll-mt-24 bg-[#f7f7f7] px-5 sm:px-8 py-15 sm:py-24" id="reviews">
      <div className="mx-auto container max-w-screen-xl">
        <div className="grid gap-10 sm:gap-20 md:grid-cols-2">
          {/* Left Side */}
          <div>
            <SectionHeading
              eyebrow=""
              title="Our Clients Speak Highly of Us"
              description=""
            />

            <div className="space-y-4 mt-10 sm:mt-20">
              {reviews.map((review) => (
                <button
                  key={review.id}
                  onClick={() => setActiveReview(review)}
                  className={`flex w-full items-center gap-4 rounded-lg border bg-white p-5 text-left transition-all ${
                    activeReview.id === review.id
                      ? "border-slate-300 shadow-md"
                      : "border-gray-100 hover:shadow-sm"
                  }`}
                >
                  {review.avatar ? (
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-200 font-semibold text-white">
                      {review.name.charAt(0)}
                    </div>
                  )}

                  <div>
                    <h3 className="font-semibold text-slate-800">
                      {review.name}
                    </h3>
                    <p className="text-sm text-gray-400">
                      Reviewed {review.reviewCount} stars on Google
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Side */}
          <div className="flex flex-col justify-center">
            <div className="mb-15">
              <div className="mb-2 text-5xl font-semibold tracking-tight">
                <span className="text-blue-500">G</span>
                <span className="text-red-500">o</span>
                <span className="text-yellow-500">o</span>
                <span className="text-blue-500">g</span>
                <span className="text-green-500">l</span>
                <span className="text-red-500">e</span>
              </div>

              <p className="text-sm text-gray-500">
                4.8 Star of 500 Reviews
                <br />
                On Our Average Rating
              </p>
            </div>

            <h3 className="mb-4 max-w-md text-4xl font-bold text-slate-900">
              {activeReview.title}
            </h3>

            <div className="mb-6 flex gap-1">
              {[...Array(5)].map((_, index) => (
                <Star
                  key={index}
                  size={20}
                  className="fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>

            <p className="max-w-lg leading-6 text-gray-600 text-base">
              {activeReview.content}
            </p>

            <button className="mt-8 flex items-center gap-2 font-semibold uppercase tracking-wide text-red-500 text-sm">
              Read More
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}