
import type { ProductReview } from "@/types/product"

type ProductRatingProps = {
  reviews?: ProductReview[]
}

export default function ProductRating({
  reviews = [],
}: ProductRatingProps) {
  const ratedReviews = reviews.filter(
    (review) =>
      typeof review.rating === "number" &&
      review.rating >= 1 &&
      review.rating <= 5
  )

  if (ratedReviews.length === 0) return null

  const averageRating =
    ratedReviews.reduce(
      (total, review) => total + review.rating!,
      0
    ) / ratedReviews.length

  return (
    <a
  href="#reviews"
  aria-label={`Rated ${averageRating.toFixed(1)} out of 5 based on ${ratedReviews.length} reviews. View reviews.`}
  className="mb-1 inline-flex w-fit items-center gap-2 transition-opacity hover:opacity-75"
>
  <div className="flex items-center gap-0.5 text-base leading-none text-yellow-400">
    {[1, 2, 3, 4, 5].map((star) => (
  <span
    key={star}
    className={
      star <= Math.floor(averageRating)
        ? "text-yellow-400"
        : "text-neutral-300"
    }
  >
    {star <= Math.floor(averageRating) ? "★" : "☆"}
  </span>
))}
  </div>

  <span className="text-sm font-medium text-neutral-900">
    {averageRating.toFixed(1)} ({ratedReviews.length} reviews)
  </span>
</a>
  )
}
