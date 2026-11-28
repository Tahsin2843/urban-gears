
"use client"

import { useState } from "react"
import type { ProductReview } from "@/types/product"

const REVIEWS_PER_PAGE = 4

function Stars({
  rating,
  size = "text-xl",
}: {
  rating: number
  size?: string
}) {
  return (
    <div
      className={`flex items-center gap-0.5 ${size}`}
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={
            star <= rating
              ? "text-amber-400"
              : "text-neutral-200"
          }
        >
          ★
        </span>
      ))}
    </div>
  )
}

function RatingSummary({ reviews }: { reviews: ProductReview[] }) {
  const ratedReviews = reviews.filter(
    (review) =>
      typeof review.rating === "number" &&
      review.rating >= 1 &&
      review.rating <= 5
  )

  if (!ratedReviews.length) return null

  const totalRatings = ratedReviews.length

  const average =
    ratedReviews.reduce(
      (sum, review) => sum + review.rating!,
      0
    ) / totalRatings

  const distribution = [5, 4, 3, 2, 1].map((star) => {
    const count = ratedReviews.filter(
      (review) => review.rating === star
    ).length

    return {
      star,
      count,
      percentage: (count / totalRatings) * 100,
    }
  })

  return (
    <div className="grid gap-8 border-b border-neutral-200 py-8 md:grid-cols-2 md:items-center">
      {/* Overall rating */}
      <div className="text-center md:text-left">
        <div className="flex items-baseline justify-center gap-1 md:justify-start">
          <span className="text-6xl font-semibold tracking-tight text-neutral-900">
            {average.toFixed(1)}
          </span>
          <span className="text-3xl text-neutral-400">/5</span>
        </div>

        <div className="mt-2">
          <Stars rating={Math.round(average)} size="text-4xl" />
        </div>

        <p className="mt-3 text-sm text-neutral-500">
          {totalRatings} Ratings
        </p>
      </div>

      {/* Star distribution */}
      <div className="space-y-3">
        {distribution.map((item) => (
          <div
            key={item.star}
            className="flex items-center gap-3"
          >
            <div className="flex w-28 shrink-0 items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={
                    star <= item.star
                      ? "text-lg leading-none text-amber-400"
                      : "text-lg leading-none text-neutral-200"
                  }
                >
                  ★
                </span>
              ))}
            </div>

            <div className="h-3 flex-1 overflow-hidden rounded-sm bg-neutral-100">
              <div
                className="h-full bg-amber-400 transition-all"
                style={{ width: `${item.percentage}%` }}
              />
            </div>

            <span className="w-7 text-right text-sm text-neutral-600">
              {item.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ReviewCard({ review }: { review: ProductReview }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-5">
      {review.rating !== undefined && (
        <Stars rating={review.rating} size="text-xl" />
      )}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-neutral-900">
          {review.name}
        </h3>

        {review.date && (
          <span className="text-xs text-neutral-400">
            {review.date}
          </span>
        )}
      </div>

      {review.verified && (
        <p className="mt-1 text-xs text-green-600">
          ✓ Verified purchase on source marketplace
        </p>
      )}

      <p className="mt-4 flex-1 text-sm leading-7 text-neutral-700">
        {review.text}
      </p>
    </article>
  )
}

export default function ProductReviews({
  reviews,
}: {
  reviews: ProductReview[]
}) {
  const [currentPage, setCurrentPage] = useState(0)

  if (!reviews.length) return null

  const totalPages = Math.ceil(
    reviews.length / REVIEWS_PER_PAGE
  )

  const startIndex = currentPage * REVIEWS_PER_PAGE

  const visibleReviews = reviews.slice(
    startIndex,
    startIndex + REVIEWS_PER_PAGE
  )

  return (
    <section
      id="reviews"
      className="mx-auto max-w-6xl px-4 py-12 md:py-16"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-brand">
          Customer feedback
        </p>

        <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
          Ratings & Reviews
        </h2>

        <p className="mt-3 text-sm text-neutral-500">
          Feedback collected from buyers of the same product
          on another marketplace.
        </p>
      </div>

      {/* Overall rating and star distribution */}
      <RatingSummary reviews={reviews} />

      {/* Individual reviews */}
      <div className="mt-8">
        <h3 className="mb-5 text-xl font-semibold text-neutral-900">
          Product Reviews
        </h3>

        <div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visibleReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>

      {/* Slider controls */}
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-5">
          <button
            onClick={() =>
              setCurrentPage((page) => Math.max(0, page - 1))
            }
            disabled={currentPage === 0}
            aria-label="Previous reviews"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 transition hover:border-brand disabled:opacity-30"
          >
            ←
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index)}
                aria-label={`Go to review page ${index + 1}`}
                aria-current={
                  currentPage === index ? "page" : undefined
                }
                className={`h-2.5 rounded-full transition-all ${
                  currentPage === index
                    ? "w-7 bg-brand"
                    : "w-2.5 bg-neutral-300"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() =>
              setCurrentPage((page) =>
                Math.min(totalPages - 1, page + 1)
              )
            }
            disabled={currentPage === totalPages - 1}
            aria-label="Next reviews"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 transition hover:border-brand disabled:opacity-30"
          >
            →
          </button>
        </div>
      )}

      <p className="mt-3 text-center text-xs text-neutral-400">
        Showing {startIndex + 1}–
        {Math.min(startIndex + REVIEWS_PER_PAGE, reviews.length)}
        {" "}of {reviews.length} reviews
      </p>

      <p className="mt-6 text-center text-xs leading-5 text-neutral-400">
        These reviews are from an external marketplace and are
        not necessarily from Urban Gears customers.
      </p>
    </section>
  )
}
