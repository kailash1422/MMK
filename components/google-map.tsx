export function GoogleMap() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200">
      <iframe
        title="MMK Services Location"
        className="h-72 w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31508.223!2d72.871!3d19.076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3AMMK%20Services!2sMMK%20Services!5e0!3m2!1sen!2sus!4v1710000000000"
      />
    </div>
  )
}
