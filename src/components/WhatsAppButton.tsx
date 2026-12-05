import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { waLink } from "@/lib/whatsapp";

export function WhatsAppButton() {
  return (
    <a
      href={waLink("Assalam o Alaikum, I would like to plan a trip with Shaheen Holidays.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Shaheen Holidays on WhatsApp"
      className="fixed right-5 bottom-5 z-30 inline-flex size-14 items-center justify-center rounded-full bg-[#1f9d55] text-white shadow-[0_14px_30px_-10px_rgba(20,80,45,0.6)] transition hover:scale-105 active:scale-95"
    >
      <WhatsappLogo size={30} weight="fill" />
    </a>
  );
}
