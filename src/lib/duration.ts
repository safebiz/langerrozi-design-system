/**
 * Durata în felul în care o citește un om.
 *
 * „210 perc" e corect și necitibil: peste o oră se citește în ore. Un
 * `egyéni elvonulás` de jumătate de zi trebuie să arate ca jumătate de zi,
 * altfel cititoarea trebuie să împartă în cap înainte să decidă dacă are timp.
 *
 * Stă separat de componente fiindcă îl folosesc și rândul din listă, și bara
 * de redare — dacă ar sta într-una din ele, cealaltă ar importa-o și s-ar
 * închide un cerc între module.
 */
export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} perc`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m === 0 ? `${h} óra` : `${h},${Math.round((m / 60) * 10)} óra`
}
