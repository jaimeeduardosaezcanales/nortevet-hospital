/** Plano esquemático: dos recorridos que nunca se cruzan. */
export function PlanoSalas() {
  const sala = "fill-surface stroke-primary";
  const t = "fill-on-surface text-[15px] font-semibold";
  const d = "fill-on-surface-variant text-[13px]";
  return (
    <figure>
      <svg viewBox="0 0 640 430" role="img" aria-labelledby="plano-t plano-d" className="h-auto w-full">
        <title id="plano-t">Plano de circulación separada</title>
        <desc id="plano-d">
          Los gatos entran por la izquierda a su sala, box y hospitalización. Los perros, por la derecha. Urgencias tiene acceso propio al centro.
        </desc>
        <g strokeWidth="2">
          <rect x="20" y="20" width="185" height="110" className={sala} />
          <rect x="20" y="130" width="185" height="110" className={sala} />
          <rect x="20" y="240" width="185" height="110" className={sala} />
          <rect x="435" y="20" width="185" height="110" className={sala} />
          <rect x="435" y="130" width="185" height="110" className={sala} />
          <rect x="435" y="240" width="185" height="110" className={sala} />
          <rect x="205" y="20" width="230" height="110" className="fill-surface-alt stroke-primary" />
          <rect x="205" y="130" width="230" height="110" className="fill-surface-alt stroke-primary" />
          <rect x="205" y="240" width="230" height="110" className="fill-urgent-surface stroke-urgent" />
        </g>
        <g textAnchor="middle">
          <text x="112" y="70" className={t}>Hospital gatos</text>
          <text x="112" y="91" className={d}>Sin ladridos</text>
          <text x="112" y="180" className={t}>Box felino</text>
          <text x="112" y="201" className={d}>Luz baja y mantas</text>
          <text x="112" y="290" className={t}>Espera gatos</text>
          <text x="112" y="311" className={d}>Repisas altas</text>
          <text x="527" y="70" className={t}>Hospital perros</text>
          <text x="527" y="91" className={d}>Salida a patio</text>
          <text x="527" y="180" className={t}>Box canino</text>
          <text x="527" y="201" className={d}>Mesa regulable</text>
          <text x="527" y="290" className={t}>Espera perros</text>
          <text x="527" y="311" className={d}>Espacio entre bancas</text>
          <text x="320" y="70" className={t}>Pabellón</text>
          <text x="320" y="91" className={d}>Anestesia inhalatoria</text>
          <text x="320" y="180" className={t}>Laboratorio e imágenes</text>
          <text x="320" y="201" className={d}>Resultados aquí mismo</text>
          <text x="320" y="290" className="fill-urgent text-[15px] font-semibold">Urgencias 24/7</text>
          <text x="320" y="311" className={d}>Acceso directo y oxígeno</text>
        </g>
        <g fill="none" strokeWidth="3" strokeLinecap="round">
          <path d="M112 395V356m-7 8 7-8 7 8" className="stroke-primary" />
          <path d="M527 395V356m-7 8 7-8 7 8" className="stroke-primary" />
          <path d="M320 395V356m-7 8 7-8 7 8" className="stroke-urgent" />
        </g>
        <g textAnchor="middle" className="text-[14px] font-semibold">
          <text x="112" y="418" className="fill-primary">Entrada gatos</text>
          <text x="320" y="418" className="fill-urgent">Entrada urgencias</text>
          <text x="527" y="418" className="fill-primary">Entrada perros</text>
        </g>
      </svg>
      <figcaption className="mt-3 text-sm text-outline">Plano esquemático, sin escala.</figcaption>
    </figure>
  );
}
