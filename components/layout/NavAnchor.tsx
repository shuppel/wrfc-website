import Link from 'next/link'
import type { NavItem } from '@/data/navigation'

/** Renders a nav item as an internal Link or a new-tab anchor. */
export default function NavAnchor({ item, className, onClick }: { item: NavItem; className?: string; onClick?: () => void }) {
  return item.external ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
      {item.label}
    </a>
  ) : (
    <Link href={item.href} className={className} onClick={onClick}>
      {item.label}
    </Link>
  )
}
