import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "~/lib/utils"

const styles = cva(
  "relative inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full border border-transparent px-6 py-2.5 text-center font-ui text-sm font-medium tracking-wide transition duration-300 ease-silk before:absolute before:inset-y-0 before:-left-3/4 before:w-1/2 before:-skew-x-[20deg] before:bg-linear-to-r before:from-transparent before:via-[#FFF4D6]/55 before:to-transparent before:transition-[left] before:duration-700 hover:-translate-y-0.5 hover:before:left-[135%] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold active:scale-[0.98] disabled:cursor-progress [&_svg]:size-[18px] [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        wine: "bg-wine text-cream shadow-[0_12px_26px_-12px_rgb(122_18_32/0.75)] hover:bg-wine-bright",
        gold: "bg-linear-to-r from-[#C29439] via-[#EED593] to-[#C29439] text-[#3A0710] shadow-[0_12px_26px_-12px_rgb(0_0_0/0.55)]",
        ghost: "border-wine/35 bg-ivory/60 text-wine hover:border-wine",
      },
    },
  }
)

type Tone = VariantProps<typeof styles>

export function PillButton({
  tone,
  className,
  ...props
}: React.ComponentProps<"button"> & Tone) {
  return (
    <button
      type="button"
      className={cn(styles({ tone }), className)}
      {...props}
    />
  )
}

export function PillLink({
  tone,
  className,
  ...props
}: React.ComponentProps<"a"> & Tone) {
  return <a className={cn(styles({ tone }), className)} {...props} />
}
