import {
  BookOpen, Briefcase, ClipboardCheck, FileText,
  Receipt, ShieldCheck, Users,
  type LucideIcon,
} from 'lucide-react'
import type { ServiceIconName } from '../content/services'

const SERVICE_ICONS: Record<ServiceIconName, LucideIcon> = {
  BookOpen, Users, Receipt, FileText, ShieldCheck, ClipboardCheck, Briefcase,
}

export function ServiceIcon({ name, className }: { name: ServiceIconName; className?: string }) {
  const Icon = SERVICE_ICONS[name]
  return <Icon className={className} aria-hidden="true" />
}

