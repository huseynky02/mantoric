// Roman/Greek name components for unique alias generation
// Total combinations: 45 x 45 x 45 = 91,125 unique names

export const NAME_PREFIXES = [
  // Roman Emperors & Nobles
  "Aurelius", "Maximus", "Claudius", "Tiberius", "Gaius", "Marcus", "Lucius",
  "Quintus", "Decimus", "Septimus", "Octavius", "Julius", "Flavius", "Hadrian",
  "Trajan", "Nero", "Titus", "Domitian", "Antoninus", "Commodus", "Septimius",
  "Caracalla", "Diocletian", "Constantine", "Valerian", "Gallienus", "Aurelian",
  "Probus", "Numerian", "Honorius", "Arcadius", "Theodosius", "Justinian",
  // Greek Philosophers & Leaders
  "Plato", "Socrates", "Aristotle", "Pythagoras", "Heraclitus", "Democritus",
  "Epicurus", "Zeno", "Cleanthes", "Chrysippus", "Seneca", "Cicero", "Cato",
  "Brutus", "Cassius", "Pompey", "Crassus", "Lepidus", "Agrippa", "Maecenas",
  // Mythological
  "Apollo", "Mercury", "Mars", "Jupiter", "Neptune", "Pluto", "Vulcan",
  "Bacchus", "Janus", "Saturn", "Cupid", "Aeneas", "Romulus", "Remus",
  "Numa", "Tullus", "Ancus", "Servius", "Tarquin", "Coriolanus", "Scipio",
  // Greek Gods & Heroes
  "Zeus", "Hades", "Poseidon", "Hermes", "Ares", "Hephaestus", "Dionysus",
  "Prometheus", "Perseus", "Theseus", "Heracles", "Orpheus", "Achilles",
  "Odysseus", "Ajax", "Diomedes", "Patroclus", "Hector", "Paris", "Priam",
  "Agamemnon", "Menelaus", "Nestor", "Idomeneus", "Philoctetes", "Neoptolemus"
] as const;

export const NAME_MIDDLES = [
  // Roman Virtues & Concepts
  "Felix", "Fortuna", "Victor", "Pius", "Magnus", "Superbus", "Nobilis",
  "Clemens", "Prudens", "Justus", "Constans", "Severus", "Fidelis",
  "Invictus", "Eternalis", "Divinus", "Caelestis", "Immortalis", "Aeternus",
  "Verus", "Sincerus", "Purus", "Clarus", "Illustris", "Famosus", "Celeber",
  "Nobilis", "Generosus", "Magnanimus", "Fortis", "Strenuus", "Robustus",
  "Audax", "Intrepidus", "Ferox", "Impetuosus", "Vehemens", "Ardens",
  // Greek Virtues & Concepts
  "Sophos", "Kalos", "Agathos", "Andreios", "Sokratikos", "Platonikos",
  "Aristotelikos", "Stoikos", "Epikoureios", "Kynikos", "Skeptikos",
  "Logikos", "Ethikos", "Physikos", "Metaphysikos", "Ontologikos",
  "Teleologikos", "Eschatologikos", "Cosmikos", "Chronikos", "Topikos",
  "Analytikos", "Dialectikos", "Rhetorikos", "Politikos", "Oeconomikos",
  "Ethikos", "Arete", "Eudaimon", "Ataraxia", "Apatheia", "Episteme",
  // Abstract Qualities
  "Serenus", "Tranquillus", "Quietus", "Pacificus", "Harmonios", "Concordius",
  "Aequus", "Balans", "Stabilis", "Firmus", "Solidus", "Certus", "Securus",
  "Tutus", "Salvus", "Sanus", "Integer", "Perfectus", "Absolutus", "Summus",
  // Light & Dark
  "Lux", "Lumen", "Sol", "Aurora", "Dawn", "Dusk", "Umbra", "Nox", "Tenebris",
  "Obscurus", "Mysticus", "Arcanus", "Secretus", "Occultus", "Crypticus",
  // Greek Numbers & Order
  "Protos", "Deuteros", "Tritos", "Tetartos", "Pemptos", "Hektos", "Hebdomos",
  "Ogdooos", "Enatos", "Dekatos", "Protos", "Archegos", "Hegemon", "Koryphaios"
] as const;

export const NAME_SUFFIXES = [
  // Roman Titles & Honorifics
  "Caesar", "Augustus", "Imperator", "Consul", "Senator", "Patricius",
  "Plebeius", "Tribunus", "Praetor", "Quaestor", "Aedilis", "Censor",
  "Pontifex", "Augur", "Flamen", "Vestalis", "Legatus", "Centurio",
  "Decurio", "Primus", "Princeps", "Optimas", "Populares", "Eques",
  "Pedes", "Signifer", "Aquilifer", "Imaginifer", "Cornicen", "Tubicen",
  "Beneficiarius", "Tesserarius", "Custos", "Speculator", "Explorator",
  // Greek Titles & Roles
  "Basileus", "Tyrannos", "Strategos", "Polemarchos", "Archon", "Hyparchos",
  "Nomarchos", "Epistates", "Epimeletes", "Oikonomos", "Grammateus",
  "Keryx", "Hierokeryx", "Thesmothetes", "Heliast", "Bouleutes", "Ekklesiastes",
  "Demiourgos", "Technites", "Sophistes", "Philosophos", "Rhetor", "Poietes",
  "Kitharodos", "Aulodos", "Choragos", "Choreutes", "Hupokrites", "Didaskalos",
  // Philosophical Titles
  "Stoicus", "Epicureus", "Academicus", "Peripateticus", "Cynicus", "Scepticus",
  "Pyrrhonius", "Eleaticus", "Megaricus", "Eretriacus", "Cyrenaicus",
  // Greek Military
  "Hoplites", "Peltastes", "Toxotes", "Hipparchos", "Prodromos", "Hetaireia",
  "Somatophylax", "Hypaspistes", "Argyraspides", "Chalkaspides", "Pezhetairos",
  // Roman Military Units
  "Legionarius", "Auxiliaris", "Cohors", "Ala", "Numerus", "Vexillatio",
  "Cunei", "Cataphractus", "Eques", "Sagittarius", "Funditor", "Ballistarius",
  // Other Roles
  "Mystes", "Epoptes", "Telestes", "Hierophantes", "Dadouchos", "Hierokeryx",
  "Pyrphoros", "Phaidyntes", "Zacorus", "Melissaios", "Thallophoros", "Kanephoros",
  "Arrephoros", "Arkteia", "Bears", "Deer", "Wolves", "Eagles", "Lions",
  // Greek Nature
  "Dendrites", "Oreiades", "Hamadryas", "Meliai", "Dryades", "Naiades",
  "Nereides", "Okeanides", "Hyades", "Pleiades", "Hesperides", "Atlantides"
] as const;

// Type definitions
export type NamePrefix = typeof NAME_PREFIXES[number];
export type NameMiddle = typeof NAME_MIDDLES[number];
export type NameSuffix = typeof NAME_SUFFIXES[number];

// Generate full alias
export function generateAlias(prefix: NamePrefix, middle: NameMiddle, suffix: NameSuffix): string {
  return `${prefix} ${middle} ${suffix}`;
}

// Get random combination
export function getRandomCombination(): { prefix: NamePrefix; middle: NameMiddle; suffix: NameSuffix; full: string } {
  const prefix = NAME_PREFIXES[Math.floor(Math.random() * NAME_PREFIXES.length)];
  const middle = NAME_MIDDLES[Math.floor(Math.random() * NAME_MIDDLES.length)];
  const suffix = NAME_SUFFIXES[Math.floor(Math.random() * NAME_SUFFIXES.length)];
  return { prefix, middle, suffix, full: generateAlias(prefix, middle, suffix) };
}

// Calculate total combinations
export const TOTAL_COMBINATIONS = NAME_PREFIXES.length * NAME_MIDDLES.length * NAME_SUFFIXES.length;
