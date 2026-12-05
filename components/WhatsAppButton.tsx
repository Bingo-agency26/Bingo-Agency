import React from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  className?: string;
  onClick?: () => void;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ className = '', onClick }) => (
  <a
    href="https://wa.me/33668861053"
    target="_blank"
    rel="noopener noreferrer"
    onClick={onClick}
    aria-label="Contacter Bingo Agency sur WhatsApp au +33 6 68 86 10 53 (nouvel onglet)"
    className={`inline-flex items-center gap-2 text-sm text-inherit hover:text-[#D33600] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${className}`}
  >
    <MessageCircle size={20} aria-hidden="true" className="shrink-0" />
    <span>+33 6 68 86 10 53</span>
  </a>
);
