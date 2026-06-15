import { Star } from "lucide-react"

export function StarRating({
  rating,
  reviews,
  size = 14,
}: {
  rating: number
  reviews?: number
  size?: number
}) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            width={size}
            height={size}
            className={
              i < Math.round(rating)
                ? "fill-amber-400 text-amber-400"
                : "fill-muted text-muted"
            }
          />
        ))}
      </div>
      {reviews !== undefined && (
        <span className="text-xs text-muted-foreground">
          {rating.toFixed(1)} ({reviews})
        </span>
      )}
    </div>
  )
}
