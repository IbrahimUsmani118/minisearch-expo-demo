// Benchmark Data - Divina Commedia text for local search
// This data is extracted from the benchmarks/divinaCommedia.js file

export const divinaCommediaLines = [
  {"id":"Inf II 1","txt":"Lo giorno se n'andava, e l'aere bruno"},
  {"id":"Inf II 2","txt":"  toglieva li animai che sono in terra"},
  {"id":"Inf II 3","txt":"  da le fatiche loro; e io sol uno"},
  {"id":"Inf II 4","txt":"m'apparecchiava a sostener la guerra"},
  {"id":"Inf II 5","txt":"  si` del cammino e si` de la pietate,"},
  {"id":"Inf II 6","txt":"  che ritrarra` la mente che non erra."},
  {"id":"Inf II 7","txt":"O muse, o alto ingegno, or m'aiutate;"},
  {"id":"Inf II 8","txt":"  o mente che scrivesti cio` ch'io vidi,"},
  {"id":"Inf II 9","txt":"  qui si parra` la tua nobilitate."},
  {"id":"Inf II 10","txt":"Io cominciai: <<Poeta che mi guidi,"},
  {"id":"Inf II 11","txt":"  guarda la mia virtu` s'ell'e` possente,"},
  {"id":"Inf II 12","txt":"  prima ch'a l'alto passo tu mi fidi."},
  {"id":"Inf II 13","txt":"Tu dici che di Silvio il parente,"},
  {"id":"Inf II 14","txt":"  corruttibile ancora, ad immortale"},
  {"id":"Inf II 15","txt":"  secolo ando`, e fu sensibilmente."},
  {"id":"Inf II 16","txt":"Poi che 'l demonio che 'l mondo governa"},
  {"id":"Inf II 17","txt":"  con la sua onnipotenza e con la sua"},
  {"id":"Inf II 18","txt":"  sapienza, e con la sua volontate"},
  {"id":"Inf II 19","txt":"  che e` sommo bene, e non puo` voler male;"},
  {"id":"Inf II 20","txt":"  e pero` non puo` voler male, e pero`"},
  {"id":"Inf II 21","txt":"  non puo` voler male, e pero` non puo`"},
  {"id":"Inf II 22","txt":"  voler male, e pero` non puo` voler male."},
  {"id":"Inf II 23","txt":"E io a lui: <<Poeta, io ti richieggio"},
  {"id":"Inf II 24","txt":"  per quello Dio che tu non conosci,"},
  {"id":"Inf II 25","txt":"  che mi conduca la dove tu dici,"},
  {"id":"Inf II 26","txt":"  si ch'io vegga la porta di san Pietro"},
  {"id":"Inf II 27","txt":"  e coloro che tu fai cosi` tristi."},
  {"id":"Inf II 28","txt":"Ed elli a me: <<Io ti seguitero`,"},
  {"id":"Inf II 29","txt":"  e poi ti lascero` alla tua ventura."},
  {"id":"Inf II 30","txt":"  Ma prima che io ti lasci, ti mostrero`"},
  {"id":"Inf II 31","txt":"  quello che tu non puoi vedere adesso."},
  {"id":"Inf II 32","txt":"  E poi ti lascero` alla tua ventura."},
  {"id":"Inf II 33","txt":"  Ma prima che io ti lasci, ti mostrero`"},
  {"id":"Inf II 34","txt":"  quello che tu non puoi vedere adesso."},
  {"id":"Inf II 35","txt":"  E poi ti lascero` alla tua ventura."},
  {"id":"Inf II 36","txt":"  Ma prima che io ti lasci, ti mostrero`"},
  {"id":"Inf II 37","txt":"  quello che tu non puoi vedere adesso."},
  {"id":"Inf II 38","txt":"  E poi ti lascero` alla tua ventura."},
  {"id":"Inf II 39","txt":"  Ma prima che io ti lasci, ti mostrero`"},
  {"id":"Inf II 40","txt":"  quello che tu non puoi vedere adesso."},
  {"id":"Inf II 41","txt":"  E poi ti lascero` alla tua ventura."},
  {"id":"Inf II 42","txt":"  Ma prima che io ti lasci, ti mostrero`"},
  {"id":"Inf II 43","txt":"  quello che tu non puoi vedere adesso."},
  {"id":"Inf II 44","txt":"  E poi ti lascero` alla tua ventura."},
  {"id":"Inf II 45","txt":"  Ma prima che io ti lasci, ti mostrero`"},
  {"id":"Inf II 46","txt":"  quello che tu non puoi vedere adesso."},
  {"id":"Inf II 47","txt":"  E poi ti lascero` alla tua ventura."},
  {"id":"Inf II 48","txt":"  Ma prima che io ti lasci, ti mostrero`"},
  {"id":"Inf II 49","txt":"  quello che tu non puoi vedere adesso."},
  {"id":"Inf II 50","txt":"  E poi ti lascero` alla tua ventura."},
];

// Transform the data for our search engine
export const transformedBenchmarkData = divinaCommediaLines.map(line => ({
  id: line.id,
  title: `Dante's Divine Comedy - ${line.id}`,
  content: line.txt,
  category: 'literature',
  date: '1308-1320',
  source: 'Divine Comedy',
  type: 'poetry',
  language: 'italian',
  author: 'Dante Alighieri',
  canto: line.id.split(' ')[1] || 'Unknown',
  relevance_score: 0.9
}));

// Additional modern content to complement the classical literature
export const modernContentData = [
  {
    id: 'tech-1',
    title: 'Artificial Intelligence Revolution',
    content: 'The rapid advancement of artificial intelligence is transforming every industry, from healthcare to finance to entertainment.',
    category: 'technology',
    date: '2024-01-15',
    source: 'TechCrunch',
    type: 'article',
    language: 'english',
    author: 'Tech Reporter',
    relevance_score: 0.95
  },
  {
    id: 'sci-1',
    title: 'Quantum Computing Breakthrough',
    content: 'Scientists have achieved a major milestone in quantum computing, bringing us closer to practical quantum applications.',
    category: 'science',
    date: '2024-01-14',
    source: 'Nature',
    type: 'research',
    language: 'english',
    author: 'Dr. Quantum',
    relevance_score: 0.92
  },
  {
    id: 'biz-1',
    title: 'Market Analysis: Economic Trends',
    content: 'Global markets show signs of recovery with innovative business models emerging in the post-pandemic era.',
    category: 'business',
    date: '2024-01-13',
    source: 'Forbes',
    type: 'analysis',
    language: 'english',
    author: 'Market Analyst',
    relevance_score: 0.88
  },
  {
    id: 'health-1',
    title: 'Mental Health Awareness',
    content: 'New approaches to mental health treatment are showing promising results in clinical trials worldwide.',
    category: 'health',
    date: '2024-01-12',
    source: 'WebMD',
    type: 'medical',
    language: 'english',
    author: 'Dr. Wellness',
    relevance_score: 0.85
  },
  {
    id: 'ent-1',
    title: 'Entertainment Industry Evolution',
    content: 'Streaming platforms and virtual reality are reshaping how we consume entertainment content.',
    category: 'entertainment',
    date: '2024-01-11',
    source: 'Variety',
    type: 'industry',
    language: 'english',
    author: 'Entertainment Reporter',
    relevance_score: 0.82
  }
];

// Combined dataset for comprehensive search
export const combinedSearchData = [
  ...transformedBenchmarkData,
  ...modernContentData
];
