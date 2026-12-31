// Indstillinger for quizzen. Ret frit i tallene.
var CFG = {
  title: 'Nytårsquizzen',
  seconds: 30,       // tid til at svare
  readSeconds: 5,    // tid til at læse spørgsmålet, før svarene kommer frem
  revealSeconds: 9,  // så længe vises det rigtige svar, før stillingen kommer
  maxPoints: 1000,   // point for et lynhurtigt rigtigt svar
  minPoints: 500,    // point for et rigtigt svar i sidste sekund

  // Rummet og værtens offentlige nøgle. Den hemmelige nøgle ligger IKKE her.
  room: '12bb20b261ee5d45',
  hostPublicKey: 'OV1wrlpzg1sZ+P3+n7vtrEpivqzUozqki9TZqquicco=',

  // Gratis, åbne beskedservere. Begge bruges på én gang, så quizzen
  // fortsætter, hvis den ene falder ud.
  brokers: ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt']
};
