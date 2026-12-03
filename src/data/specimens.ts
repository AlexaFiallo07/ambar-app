export type SpecimenArtKind = 'skull' | 'frill' | 'wing' | 'club' | 'egg' | 'claw';

export interface Specimen {
  id: string;
  code: string;
  name: string;
  epithet: string;
  clade: string;
  period: string;
  age: string;
  size: string;
  mass: string;
  diet: string;
  note: string;
  art: SpecimenArtKind;
  /** Ámbar total necesario para desbloquearla. 0 = disponible desde el inicio. */
  unlockAt: number;
  featured?: boolean;
}

export const SPECIMENS: Specimen[] = [
  {
    id: 'trex',
    code: 'AMB-001',
    name: 'Tyrannosaurus',
    epithet: 'rex',
    clade: 'Saurischia · Theropoda',
    period: 'Cretácico tardío',
    age: '68–66 Ma',
    size: '12 m de largo',
    mass: '≈ 8 t',
    diet: 'Carnívoro',
    note: 'La pieza que abre la sala. En la app gira sobre su vitrina, como si el museo estuviera a punto de cerrar y nadie hubiera apagado la luz.',
    art: 'skull',
    unlockAt: 0,
    featured: true,
  },
  {
    id: 'triceratops',
    code: 'AMB-002',
    name: 'Triceratops',
    epithet: 'horridus',
    clade: 'Ornithischia · Ceratopsidae',
    period: 'Cretácico tardío',
    age: '68–66 Ma',
    size: '9 m de largo',
    mass: '≈ 6 t',
    diet: 'Herbívoro',
    note: 'Un tercio del animal era cabeza y gola. La gola servía para exhibirse, intimidar y, de paso, regular la temperatura.',
    art: 'frill',
    unlockAt: 0,
  },
  {
    id: 'pteranodon',
    code: 'AMB-003',
    name: 'Pteranodon',
    epithet: 'longiceps',
    clade: 'Pterosauria · Pteranodontidae',
    period: 'Cretácico tardío',
    age: '86–84 Ma',
    size: '6,5 m de envergadura',
    mass: '≈ 20 kg',
    diet: 'Piscívoro',
    note: 'No era un dinosaurio. Volaba sobre el mar interior que partía Norteamérica y pesaba menos que un perro grande.',
    art: 'wing',
    unlockAt: 0,
  },
  {
    id: 'ankylosaurus',
    code: 'AMB-004',
    name: 'Ankylosaurus',
    epithet: 'magniventris',
    clade: 'Ornithischia · Ankylosauridae',
    period: 'Cretácico tardío',
    age: '68–66 Ma',
    size: '8 m de largo',
    mass: '≈ 6 t',
    diet: 'Herbívoro',
    note: 'Una fortaleza andante: placas óseas, púas laterales y una maza al final de la cola. Hasta el T-Rex lo pensaba dos veces.',
    art: 'club',
    unlockAt: 60,
  },
  {
    id: 'oviraptor',
    code: 'AMB-005',
    name: 'Oviraptor',
    epithet: 'philoceratops',
    clade: 'Saurischia · Oviraptoridae',
    period: 'Cretácico tardío',
    age: '75–71 Ma',
    size: '1,8 m de largo',
    mass: '≈ 40 kg',
    diet: 'Omnívoro',
    note: 'Su nombre significa «ladrón de huevos», pero el nido que llevaba encima era suyo. La paleontología también se equivoca.',
    art: 'egg',
    unlockAt: 150,
  },
  {
    id: 'velociraptor',
    code: 'AMB-006',
    name: 'Velociraptor',
    epithet: 'mongoliensis',
    clade: 'Saurischia · Dromaeosauridae',
    period: 'Cretácico tardío',
    age: '75–71 Ma',
    size: '2 m de largo',
    mass: '≈ 15 kg',
    diet: 'Carnívoro',
    note: 'Del tamaño de un pavo, con plumas y una garra retráctil. El raptor del juego exagera el tamaño a propósito.',
    art: 'claw',
    unlockAt: 320,
    featured: true,
  },
];

export function isUnlocked(specimen: Specimen, amber: number) {
  return amber >= specimen.unlockAt;
}

export function unlockedCount(amber: number) {
  return SPECIMENS.filter((specimen) => isUnlocked(specimen, amber)).length;
}

export function nextLocked(amber: number) {
  return SPECIMENS.filter((specimen) => specimen.unlockAt > amber).sort(
    (a, b) => a.unlockAt - b.unlockAt,
  )[0];
}
