import { Phone } from "lucide-react";

export function FloatingButtons() {

  const phone = "918722777367";
  const message = encodeURIComponent(
    "Hi Fiixup, I need roadside assistance for my vehicle in Bangalore."
  );

  return (
    <>
      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${phone}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 bg-green-500 text-white px-4 py-3 rounded-full shadow-lg hover:bg-green-600 transition"
      >
        {/* Pulse effect */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping"></span>

        <img
          src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
          alt="WhatsApp"
          className="w-5 h-5 relative"
        />

        <span className="hidden sm:inline font-semibold relative">
          WhatsApp
        </span>
      </a>

      {/* Call Button */}
      <a
        href="tel:+918722777367"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-full shadow-lg hover:bg-blue-700 transition"
      >
        {/* Pulse effect */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75 animate-ping"></span>

        <Phone className="w-5 h-5 relative" />

        <span className="hidden sm:inline font-semibold relative">
          Call Now
        </span>
      </a>
    </>
  );
}