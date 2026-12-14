export default function IconeAnimado({
  nome,
  size = 24,
}: {
  nome: 'seta' | 'pino';
  size?: number;
}) {
  return (
    <svg
      className={`icone-${nome}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {nome === 'seta' ? (
        <path d="M5 19 19 5M5 5h14v14" />
      ) : (
        <>
          <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      )}
    </svg>
  );
}
