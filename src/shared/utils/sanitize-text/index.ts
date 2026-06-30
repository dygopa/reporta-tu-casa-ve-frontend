const CONTROL_CHARS = /[\0-\x08\x0B\x0C\x0E-\x1F\x7F]/g
const HTML_TAG_CHARS = /[<>]/g

export function sanitizeTextInput(value: string, maxLength = 500): string {
  return value
    .replace(CONTROL_CHARS, '')
    .replace(HTML_TAG_CHARS, '')
    .trim()
    .slice(0, maxLength)
}

export function sanitizeDisplayText(value: string, maxLength = 500): string {
  return sanitizeTextInput(value, maxLength)
}
