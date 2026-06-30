import { sanitizeDisplayText } from '../../utils/sanitize-text'

interface SafeTextProps {
  value: string
  maxLength?: number
  className?: string
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'td'
}

export function SafeText({
  value,
  maxLength = 500,
  className,
  as: Tag = 'span',
}: SafeTextProps) {
  return <Tag className={className}>{sanitizeDisplayText(value, maxLength)}</Tag>
}
