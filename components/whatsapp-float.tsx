import { MessageCircle } from "lucide-react"

export function WhatsAppFloat({
  phone = "15551234567",
}: {
  phone?: string
}) {
  const href = `https://wa.me/${phone}`
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-500 text-white shadow-lg transition hover:bg-amber-600"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  )
}
