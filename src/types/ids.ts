export const houseIds = [
  'stark',
  'lannister',
  'targaryen',
  'baratheon',
  'greyjoy',
  'tyrell',
  'martell',
  'tully',
  'arryn',
] as const
export type HouseId = (typeof houseIds)[number]
export const characterIds = [
  'jon-snow',
  'daenerys-targaryen',
  'tyrion-lannister',
  'cersei-lannister',
  'jaime-lannister',
  'arya-stark',
  'sansa-stark',
  'bran-stark',
  'eddard-stark',
  'catelyn-stark',
  'robb-stark',
  'theon-greyjoy',
  'samwell-tarly',
  'sandor-clegane',
  'petyr-baelish',
  'varys',
  'brienne-of-tarth',
  'davos-seaworth',
  'stannis-baratheon',
  'melisandre',
  'rickon-stark',
  'benjen-stark',
  'lyanna-stark',
  'tywin-lannister',
  'kevan-lannister',
  'lancel-lannister',
  'viserys-targaryen',
  'aerys-ii-targaryen',
  'rhaegar-targaryen',
  'maester-aemon',
  'jorah-mormont',
  'khal-drogo',
  'robert-baratheon',
  'renly-baratheon',
  'shireen-baratheon',
  'selyse-baratheon',
  'joffrey-baratheon',
  'tommen-baratheon',
  'myrcella-baratheon',
  'gendry',
  'balon-greyjoy',
  'yara-greyjoy',
  'euron-greyjoy',
  'margaery-tyrell',
  'loras-tyrell',
  'olenna-tyrell',
  'mace-tyrell',
  'oberyn-martell',
  'doran-martell',
  'trystane-martell',
  'elia-martell',
  'ellaria-sand',
  'obara-sand',
  'nymeria-sand',
  'tyene-sand',
  'edmure-tully',
  'brynden-tully',
  'lysa-arryn',
  'roslin-frey',
  'jon-arryn',
  'robin-arryn',
  'yohn-royce',
  'maester-luwin',
  'rodrik-cassel',
  'bronn',
  'gregor-clegane',
  'randyll-tarly',
  'dagmer-cleftjaw',
  'walder-frey',
  'talisa-maegyr',
] as const
export type CharacterId = (typeof characterIds)[number]
export type AffiliationId =
  | HouseId
  | 'nights-watch'
  | 'independent'
  | 'tarth'
  | 'lord-of-light'
  | 'mormont'
  | 'dothraki'
  | 'frey'
  | 'royce'
  | 'tarly'
  | 'clegane'
  | 'seaworth'
  | 'citadel'
  | 'cassel'
  | 'ironborn'
