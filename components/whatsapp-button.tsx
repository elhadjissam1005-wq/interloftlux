'use client'

import { MessageCircle } from 'lucide-react'

export default function WhatsappButton() {
    // Replace with the actual phone number
    const phoneNumber = '212660252070'
    const message = "Bonjour, je souhaite avoir plus d'informations."

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 left-6 z-50 flex items-center justify-center w-12 h-12 bg-[#25D366] text-white rounded-full shadow-lg hover:scale-110 transition-transform duration-300"
            aria-label="Contactez-nous sur WhatsApp"
        >
            <MessageCircle size={24} strokeWidth={1.5} />
        </a>
    )
}
