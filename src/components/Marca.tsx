/** Releitura vetorial da assinatura original: três arcos e tipografia condensada. */
export default function Marca() {
  return (
    <span className="marca" aria-label="Manocchio Team Sports">
      <svg viewBox="0 0 112 62" aria-hidden="true" className="marca-simbolo">
        <path d="M5 56C20 29 43 8 68 4c15-3 16 4 6 8C46 19 25 32 5 56Z" />
        <path d="M18 45C46 19 79 16 106 31c10 6 3 11-6 7C71 27 45 29 18 45Z" />
        <path d="M21 49c28-13 51-10 68 1 12 8 6 14-4 8-20-13-40-15-64-9Z" />
      </svg>
      <span className="marca-type">
        <strong>MANOCCHIO</strong>
        <span>TEAM SPORTS</span>
      </span>
    </span>
  );
}
