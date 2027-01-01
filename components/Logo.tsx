import Image from 'next/image'
import { WRFC_LOGO } from '@/utils/logoHelper'

/**
 * The club crest. To change the logo site-wide, replace the file behind
 * WRFC_LOGO (and the favicon/app icons in /public/logos).
 */
export default function Logo({ className = 'h-14 w-14', priority = false }: { className?: string; priority?: boolean }) {
  return (
    <span className={`relative block shrink-0 ${className}`}>
      <Image src={WRFC_LOGO} alt="Washington Rugby Football Club" fill sizes="128px" className="object-contain" priority={priority} />
    </span>
  )
}
