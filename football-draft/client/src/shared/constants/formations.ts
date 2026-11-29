// server/src/shared/constants/formations.ts
export interface FormationSlots {
  GK: number   // Porteros
  DEF: number  // Defensas (CB, LB, RB)
  MID: number  // Mediocampistas (CM, DM, AM)
  FWD: number  // Delanteros (ST, LW, RW, CF)
}

export const FORMATIONS: Record<string, FormationSlots> = {
  '4-3-3':   { GK: 1, DEF: 4, MID: 3, FWD: 3 },
  '4-4-2':   { GK: 1, DEF: 4, MID: 4, FWD: 2 },
  '4-2-3-1': { GK: 1, DEF: 4, MID: 5, FWD: 1 },
  '3-5-2':   { GK: 1, DEF: 3, MID: 5, FWD: 2 },
  '3-4-3':   { GK: 1, DEF: 3, MID: 4, FWD: 3 },
  '4-1-4-1': { GK: 1, DEF: 4, MID: 5, FWD: 1 },
};

export const POSITION_NAMES: Record<string, string> = {
  'GK': 'Portero',
  'CB': 'Defensa Central',
  'LB': 'Lateral Izquierdo',
  'RB': 'Lateral Derecho',
  'DM': 'Mediocampista Defensivo',
  'CM': 'Mediocampista Central',
  'AM': 'Mediocampista Ofensivo',
  'LW': 'Extremo Izquierdo',
  'RW': 'Extremo Derecho',
  'CF': 'Delantero Centro',
  'ST': 'Delantero',
}

// Función para obtener el nombre completo en español
export function getPositionName(position: string | null): string {
  if (!position) return ''
  const upper = position.toUpperCase()
  return POSITION_NAMES[upper] || position
}

// Versión para tarjetas: "Mediocampista (CM, DM, AM)"
export function getPositionCategoryLabel(positions: string | null): string {
  if (!positions) return ''
  const list = positions.split(', ').map(p => p.trim().toUpperCase())
  if (list.length === 0) return ''
  
  const category = positionToCategory(list[0])
  const categoryNames: Record<string, string> = {
    GK: 'Portero',
    DEF: 'Defensa',
    MID: 'Mediocampista',
    FWD: 'Delantero',
  }
  
  return `${categoryNames[category]} (${list.join(', ')})`
}

// Versión para modal: "Mediocampista Central, Mediocampista Defensivo, Mediocampista Ofensivo"
export function getPositionsSpanishOnly(positions: string | null): string {
  if (!positions) return ''
  return positions
    .split(', ')
    .map(p => getPositionName(p.trim()))
    .join(', ')
}

export const BENCH_SLOTS = 2;

// Mapeo de posiciones individuales a categorías
export function positionToCategory(position: string): 'GK' | 'DEF' | 'MID' | 'FWD' {
  const p = position.toUpperCase();
  if (p === 'GK') return 'GK';
  if (['CB', 'LB', 'RB'].includes(p)) return 'DEF';
  if (['CM', 'DM', 'AM'].includes(p)) return 'MID';
  if (['ST', 'LW', 'RW', 'CF'].includes(p)) return 'FWD';
  // Fallback: posiciones genéricas
  if (p.includes('GK') || p.includes('GOAL')) return 'GK';
  if (p.includes('DEF') || p.includes('BACK')) return 'DEF';
  if (p.includes('MID') || p.includes('FIELD')) return 'MID';
  if (p.includes('ATT') || p.includes('FORWARD') || p.includes('STRIKER')) return 'FWD';
  return 'MID'; // Default
}

// Obtener slots disponibles dada una formación y el equipo actual
export function getAvailableSlots(
  formation: string,
  myStarters: Array<{ position: string | null }>
): FormationSlots {
  const required = FORMATIONS[formation] || FORMATIONS['4-3-3'];
  
  const used: FormationSlots = { GK: 0, DEF: 0, MID: 0, FWD: 0 };
  
  for (const player of myStarters) {
    if (!player.position) continue;
    const category = positionToCategory(player.position);
    used[category]++;
  }
  
  return {
    GK: Math.max(0, required.GK - used.GK),
    DEF: Math.max(0, required.DEF - used.DEF),
    MID: Math.max(0, required.MID - used.MID),
    FWD: Math.max(0, required.FWD - used.FWD),
  };
}

export function getUsedSlots(
  myStarters: Array<{ position: string | null }>
): FormationSlots {
  const used: FormationSlots = { GK: 0, DEF: 0, MID: 0, FWD: 0 };
  for (const player of myStarters) {
    if (!player.position) continue;
    const category = positionToCategory(player.position);
    used[category]++;
  }
  return used;
}