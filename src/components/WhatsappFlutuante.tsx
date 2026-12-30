import { conteudo } from '../data/conteudo';

const { whatsappFlutuante } = conteudo;

export default function WhatsappFlutuante({ noCabecalho = false }: { noCabecalho?: boolean }) {
  return (
    <a
      href={whatsappFlutuante.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsappFlutuante.rotulo}
      className={`whatsapp-acao ${noCabecalho ? 'whatsapp-cabecalho' : 'whatsapp-flutuante'} items-center justify-center rounded-full bg-verde-limao text-verde-escuro transition-colors hover:bg-verde-claro hover:text-branco anel-foco`}
    >
      <svg
        width={noCabecalho ? 24 : 30}
        height={noCabecalho ? 24 : 30}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.36A9.9 9.9 0 1 0 12.04 2Zm0 18.1c-1.5 0-2.9-.4-4.1-1.1l-.3-.18-3.08.8.82-3-.2-.31A8.1 8.1 0 1 1 12.04 20.1Zm4.45-6.06c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.8-.2-.47-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.1 3.64.57.25 1.02.4 1.37.5.58.18 1.1.16 1.51.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
      </svg>
    </a>
  );
}
