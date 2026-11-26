export function reservar(e){if(e.ocupadas>=e.capacidade)return false;e.ocupadas++;return true}
