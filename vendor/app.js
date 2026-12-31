const {
  useState,
  useEffect
} = React;

/* ---------- icons (generic line icons, not from any external library) ---------- */
function IconArrowUpRight({
  size = 20
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "7",
    y1: "17",
    x2: "17",
    y2: "7"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "7 7 17 7 17 17"
  }));
}
function IconMoon({
  size = 18
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M21 12.5A9 9 0 1 1 11.5 3a7 7 0 0 0 9.5 9.5Z"
  }));
}
function IconSun({
  size = 18
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
  }));
}
function IconCopy({
  size = 17
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "9",
    y: "9",
    width: "12",
    height: "12",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 15V5a2 2 0 0 1 2-2h10"
  }));
}
function IconCheck({
  size = 17
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "20 6 9 17 4 12"
  }));
}

/* ---------- SectionHeading ---------- */
function SectionHeading({
  code,
  eyebrow,
  title,
  description
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "section-heading"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-code"
  }, /*#__PURE__*/React.createElement("span", {
    className: "line-badge"
  }, code), /*#__PURE__*/React.createElement("span", null, eyebrow)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", null, title), description && /*#__PURE__*/React.createElement("p", null, description)));
}

/* ---------- Header ---------- */
function Header({
  theme,
  onToggle
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "site-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "site-header-inner wrap"
  }, /*#__PURE__*/React.createElement("a", {
    className: "brand",
    href: "#inizio",
    "aria-label": "DepoTrack Solutions, torna all'inizio"
  }, /*#__PURE__*/React.createElement("span", {
    className: "brand-mark"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "32",
    height: "32",
    viewBox: "0 0 96 96",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "72",
    cy: "24",
    r: "7",
    fill: "#C9821E"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "18",
    y1: "78",
    x2: "56",
    y2: "40",
    stroke: "#FBFCF8",
    strokeWidth: "8",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "18,40 56,40 56,78",
    fill: "none",
    stroke: "#FBFCF8",
    strokeWidth: "8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), /*#__PURE__*/React.createElement("span", {
    className: "brand-name"
  }, "DepoTrack ", /*#__PURE__*/React.createElement("span", null, "Solutions"))), /*#__PURE__*/React.createElement("nav", {
    className: "header-nav",
    "aria-label": "Navigazione principale"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#servizi"
  }, "Servizi"), /*#__PURE__*/React.createElement("a", {
    href: "#metodo"
  }, "Come lavoro"), /*#__PURE__*/React.createElement("a", {
    href: "demo/depotrack_demo.html",
    target: "_blank",
    rel: "noopener"
  }, "Demo"), /*#__PURE__*/React.createElement("a", {
    href: "#contatti"
  }, "Contatti ", /*#__PURE__*/React.createElement(IconArrowUpRight, {
    size: 14
  }))), /*#__PURE__*/React.createElement("button", {
    className: "theme-toggle",
    type: "button",
    onClick: onToggle,
    "aria-label": theme === 'light' ? 'Attiva tema scuro' : 'Attiva tema chiaro',
    title: theme === 'light' ? 'Tema scuro' : 'Tema chiaro'
  }, theme === 'light' ? /*#__PURE__*/React.createElement(IconMoon, {
    size: 18
  }) : /*#__PURE__*/React.createElement(IconSun, {
    size: 18
  }))));
}

/* ---------- DepartureBoard ---------- */
const boardServices = [['01', 'SVILUPPO SU MISURA', 'IN SERVIZIO'], ['02', 'AUDIT SCHEDULING', 'IN SERVIZIO'], ['03', 'MANUTENZIONE & SUPPORTO', 'IN SERVIZIO'], ['04', 'INTEGRAZIONE DATI', 'IN SERVIZIO']];
const boardExtras = [['05', 'CONTROLLO SCADENZE', 'OPERATIVO'], ['05', 'REPORT DI FLOTTA', 'OPERATIVO']];
function DepartureBoard() {
  const [extra, setExtra] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setExtra(i => (i + 1) % 2), 5000);
    return () => window.clearInterval(timer);
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    className: "departure-board",
    "aria-label": "Servizi disponibili"
  }, /*#__PURE__*/React.createElement("div", {
    className: "board-top"
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    className: "board-live"
  }), " DEPO / SERVIZI ATTIVI"), /*#__PURE__*/React.createElement("span", null, "MONITOR 01 ", /*#__PURE__*/React.createElement("span", {
    className: "board-plus"
  }, "+"))), /*#__PURE__*/React.createElement("div", {
    className: "board-head"
  }, /*#__PURE__*/React.createElement("span", null, "LINEA"), /*#__PURE__*/React.createElement("span", null, "SERVIZIO"), /*#__PURE__*/React.createElement("span", null, "STATO")), /*#__PURE__*/React.createElement("div", {
    className: "board-rows"
  }, boardServices.map(([line, service, status], index) => /*#__PURE__*/React.createElement("div", {
    className: "board-row board-boot",
    style: {
      '--row': index
    },
    key: line
  }, /*#__PURE__*/React.createElement("span", null, line), /*#__PURE__*/React.createElement("span", null, service), /*#__PURE__*/React.createElement("span", {
    className: "board-status"
  }, /*#__PURE__*/React.createElement("b", {
    className: "status-dot"
  }), status))), /*#__PURE__*/React.createElement("div", {
    className: "board-row board-extra board-boot",
    style: {
      '--row': 4
    }
  }, /*#__PURE__*/React.createElement("span", null, "05"), /*#__PURE__*/React.createElement("span", {
    key: extra,
    className: "board-flip"
  }, boardExtras[extra][1]), /*#__PURE__*/React.createElement("span", {
    className: "board-status"
  }, /*#__PURE__*/React.createElement("b", {
    className: "status-dot"
  }), "OPERATIVO"))), /*#__PURE__*/React.createElement("div", {
    className: "board-bottom"
  }, /*#__PURE__*/React.createElement("span", null, "\u25CF SISTEMA OPERATIVO"), /*#__PURE__*/React.createElement("span", null, "AGGIORNAMENTO CONTINUO")));
}

/* ---------- Services ---------- */
const serviceItems = [{
  number: '01',
  title: 'Gestionali su misura',
  text: 'Software per mezzi, turni, manutenzioni e scadenze, costruito sul modo in cui lavorate davvero. Non il contrario.',
  tag: 'OPERATIVITÀ'
}, {
  number: '02',
  title: 'Audit organizzativo',
  text: "Un’ora sul campo per capire dove schedulazione e tracciamento fanno perdere tempo, prima di scrivere codice.",
  tag: 'ANALISI'
}, {
  number: '03',
  title: 'Manutenzione e crescita',
  text: 'Il gestionale cresce con l’azienda: nuove viste, nuovi ruoli e nuove integrazioni quando servono.',
  tag: 'CONTINUITÀ'
}];
function Services() {
  return /*#__PURE__*/React.createElement("section", {
    id: "servizi",
    className: "section services-section",
    "data-line": "121"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    code: "121",
    eyebrow: "02 / SERVIZI",
    title: "STRUMENTI FATTI PER IL VOSTRO LAVORO.",
    description: "Niente moduli inutili. Solo quello che serve a far funzionare il deposito, ogni giorno."
  }), /*#__PURE__*/React.createElement("div", {
    className: "service-grid"
  }, serviceItems.map(item => /*#__PURE__*/React.createElement("article", {
    className: "service-card",
    key: item.number
  }, /*#__PURE__*/React.createElement("div", {
    className: "service-card-top"
  }, /*#__PURE__*/React.createElement("span", {
    className: "service-number"
  }, item.number), /*#__PURE__*/React.createElement(IconArrowUpRight, {
    size: 19
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", null, item.title), /*#__PURE__*/React.createElement("p", null, item.text)), /*#__PURE__*/React.createElement("span", {
    className: "service-tag"
  }, "/ ", item.tag))))));
}

/* ---------- Yard ---------- */
const yardSlots = ['occupied', 'occupied', 'empty', 'occupied', 'maintenance', 'occupied', 'empty', 'occupied', 'occupied', 'empty', 'maintenance', 'occupied', 'occupied', 'occupied', 'empty', 'occupied', 'maintenance', 'empty', 'occupied', 'occupied', 'occupied', 'empty', 'occupied', 'maintenance'];
const initialVehicleCount = yardSlots.filter(s => s !== 'empty').length;
const yardStats = [['150+', 'mezzi in flotta'], ['24', 'stalli a piazzale'], ['0', 'scadenze perse']];
function Yard() {
  const vehicleCounter = React.useRef(7010 + initialVehicleCount);
  const [slots, setSlots] = useState(() => {
    let counter = 7010;
    return yardSlots.map((state, i) => ({
      id: i,
      state,
      tick: 0,
      vehicle: state !== 'empty' ? counter++ : null
    }));
  });
  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlots(prev => {
        const idx = Math.floor(Math.random() * prev.length);
        const s = prev[idx];
        let nextState, nextVehicle;
        if (s.state === 'empty') {
          nextState = 'occupied';
          nextVehicle = vehicleCounter.current++;
        } else if (s.state === 'maintenance') {
          nextState = 'occupied';
          nextVehicle = s.vehicle;
        } else if (Math.random() < 0.18) {
          nextState = 'maintenance';
          nextVehicle = s.vehicle;
        } else {
          nextState = 'empty';
          nextVehicle = null;
        }
        const copy = prev.slice();
        copy[idx] = {
          id: s.id,
          state: nextState,
          tick: s.tick + 1,
          vehicle: nextVehicle
        };
        return copy;
      });
    }, 1750);
    return () => window.clearInterval(timer);
  }, []);
  return /*#__PURE__*/React.createElement("section", {
    id: "caso",
    className: "section case-section",
    "data-line": "903"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    code: "903",
    eyebrow: "03 / DAL CAMPO",
    title: "NON \xC8 UNA DEMO. \xC8 LAVORO QUOTIDIANO."
  }), /*#__PURE__*/React.createElement("div", {
    className: "case-layout"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yard-dashboard",
    "aria-label": "Schema illustrativo di un piazzale con stalli occupati, disponibili e fermi, aggiornato in tempo reale"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yard-toolbar"
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "green-pulse"
  }), " DEPOSITO / VISTA PIAZZALE"), /*#__PURE__*/React.createElement("span", null, "MAPPA STALLI \xB7 01")), /*#__PURE__*/React.createElement("div", {
    className: "yard-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "yard-lane"
  }, /*#__PURE__*/React.createElement("span", null, "CORSIA A"), /*#__PURE__*/React.createElement("span", null, "\u2197 ACCESSO MEZZI")), /*#__PURE__*/React.createElement("div", {
    className: "yard-grid"
  }, slots.map(slot => /*#__PURE__*/React.createElement("div", {
    key: `${slot.id}-${slot.tick}`,
    className: `yard-slot ${slot.state} board-flip`
  }, /*#__PURE__*/React.createElement("span", null, String(slot.id + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("span", {
    className: "slot-symbol"
  }, slot.vehicle ?? '—')))), /*#__PURE__*/React.createElement("div", {
    className: "yard-lane"
  }, /*#__PURE__*/React.createElement("span", null, "CORSIA B"), /*#__PURE__*/React.createElement("span", null, "USCITA MEZZI \u2197"))), /*#__PURE__*/React.createElement("div", {
    className: "yard-legend"
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    className: "legend-square blue"
  }), " OCCUPATO"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    className: "legend-square amber"
  }), " FERMO / OFFICINA"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    className: "legend-square outline"
  }), " DISPONIBILE"))), /*#__PURE__*/React.createElement("div", {
    className: "case-aside"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-aside-label"
  }, "/ CASO REALE \u2014 GESTIONE FLOTTA"), /*#__PURE__*/React.createElement("p", null, "Sviluppato e usato quotidianamente in un deposito con oltre 150 mezzi in flotta: stalli, revisioni, fermi e turni assegnati per ruolo, dal piazzale all\u2019officina."), /*#__PURE__*/React.createElement("div", {
    className: "case-stats"
  }, yardStats.map(([value, label]) => /*#__PURE__*/React.createElement("div", {
    key: label
  }, /*#__PURE__*/React.createElement("strong", null, value), /*#__PURE__*/React.createElement("span", null, label)))), /*#__PURE__*/React.createElement("a", {
    className: "demo-link",
    href: "demo/depotrack_demo.html",
    target: "_blank",
    rel: "noopener"
  }, "Provala tu: demo interattiva ", /*#__PURE__*/React.createElement(IconArrowUpRight, {
    size: 15
  }))))));
}

/* ---------- Process ---------- */
const processSteps = [['01', 'Audit gratuito', 'Un’ora per vedere come lavorate oggi, dove si perde tempo e cosa vale davvero la pena cambiare.'], ['02', 'Proposta chiusa', 'Definiamo funzioni, tempi e costi prima di partire. Sapete cosa viene realizzato e perché.'], ['03', 'Sviluppo a step', 'Si parte dalle attività più urgenti. Ogni passaggio si verifica con chi userà lo strumento.'], ['04', 'Consegna e formazione', 'Il gestionale entra nel lavoro quotidiano, con formazione per i ruoli coinvolti e supporto dopo il rilascio.']];
function Process() {
  return /*#__PURE__*/React.createElement("section", {
    id: "metodo",
    className: "section process-section",
    "data-line": "66"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    code: "66",
    eyebrow: "04 / COME LAVORO",
    title: "PRIMA IL DEPOSITO. POI IL CODICE.",
    description: "Un percorso semplice, dal problema operativo allo strumento che lo risolve."
  }), /*#__PURE__*/React.createElement("div", {
    className: "process-list"
  }, processSteps.map(([number, title, text]) => /*#__PURE__*/React.createElement("div", {
    className: "process-step",
    key: number
  }, /*#__PURE__*/React.createElement("span", {
    className: "process-index"
  }, "FASE / ", number), /*#__PURE__*/React.createElement("h3", null, title), /*#__PURE__*/React.createElement("p", null, text), /*#__PURE__*/React.createElement("span", {
    className: "process-cross",
    "aria-hidden": "true"
  }, "+"))))));
}

/* ---------- Contact ---------- */
const contactEmail = 'depotrack-solutions@proton.me';
function Contact() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      setError(false);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setError(true);
    }
  }
  return /*#__PURE__*/React.createElement("section", {
    id: "contatti",
    className: "section contact-section",
    "data-line": "00"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    code: "00",
    eyebrow: "05 / CONTATTI",
    title: "PARLIAMO DELLA VOSTRA FLOTTA."
  }), /*#__PURE__*/React.createElement("div", {
    className: "contact-panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "contact-intro"
  }, /*#__PURE__*/React.createElement("div", {
    className: "contact-signal"
  }, /*#__PURE__*/React.createElement("span", {
    className: "green-pulse"
  }), " LINEA DIRETTA / DISPONIBILE"), /*#__PURE__*/React.createElement("h3", null, "Un\u2019ora per capire se posso esservi utile."), /*#__PURE__*/React.createElement("p", null, "Raccontatemi come gestite mezzi, turni e scadenze oggi. L\u2019audit \xE8 gratuito e senza impegno: se non c\u2019\xE8 un problema che un software su misura pu\xF2 risolvere, ve lo dico.")), /*#__PURE__*/React.createElement("div", {
    className: "contact-desk"
  }, /*#__PURE__*/React.createElement("span", {
    className: "desk-label"
  }, "INDIRIZZO EMAIL / CONTATTO DIRETTO"), /*#__PURE__*/React.createElement("a", {
    className: "email-address",
    href: `mailto:${contactEmail}?subject=Audit%20gratuito%20DepoTrack`
  }, contactEmail, " ", /*#__PURE__*/React.createElement(IconArrowUpRight, {
    size: 20
  })), /*#__PURE__*/React.createElement("button", {
    className: "copy-button",
    type: "button",
    onClick: copyEmail
  }, copied ? /*#__PURE__*/React.createElement(IconCheck, {
    size: 17
  }) : /*#__PURE__*/React.createElement(IconCopy, {
    size: 17
  }), copied ? 'Email copiata' : 'Copia email'), error && /*#__PURE__*/React.createElement("p", {
    className: "copy-error",
    role: "status"
  }, "Copia non disponibile. Seleziona l\u2019indirizzo email qui sopra."), /*#__PURE__*/React.createElement("span", {
    className: "desk-foot"
  }, "/ UN\u2019ORA, SENZA IMPEGNO")))));
}

/* ---------- Home ---------- */
function Home() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('depotrack-theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('depotrack-theme', theme);
    } catch {}
  }, [theme]);
  return /*#__PURE__*/React.createElement("div", {
    className: "site-shell",
    id: "inizio"
  }, /*#__PURE__*/React.createElement(Header, {
    theme: theme,
    onToggle: () => setTheme(t => t === 'light' ? 'dark' : 'light')
  }), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    className: "hero",
    "data-line": "01"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-topline"
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    className: "green-pulse"
  }), " SISTEMI OPERATIVI PER LA LOGISTICA"), /*#__PURE__*/React.createElement("div", {
    className: "hero-topline-cta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "hero-topline-label"
  }, "DEPO / 001 \u2014 ITALIA"), /*#__PURE__*/React.createElement("a", {
    className: "primary-cta primary-cta--compact",
    href: "#contatti"
  }, "Prenota un audit gratuito ", /*#__PURE__*/React.createElement(IconArrowUpRight, {
    size: 16
  })), /*#__PURE__*/React.createElement("span", null, "UN\u2019ORA, SENZA IMPEGNO"))), /*#__PURE__*/React.createElement("div", {
    className: "hero-copy"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-kicker"
  }, /*#__PURE__*/React.createElement("span", {
    className: "line-badge"
  }, "01"), " SOLUZIONI DAL CAMPO"), /*#__PURE__*/React.createElement("h1", null, "SOFTWARE GESTIONALE", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("em", null, "SU MISURA"), " PER AZIENDE", /*#__PURE__*/React.createElement("br", {
    className: "desktop-break"
  }), " DI TRASPORTO E LOGISTICA", /*#__PURE__*/React.createElement("span", {
    className: "hero-period"
  }, ".")), /*#__PURE__*/React.createElement("div", {
    className: "hero-bottom"
  }, /*#__PURE__*/React.createElement("p", null, "Progetto e sviluppo strumenti per la gestione di mezzi, turni, manutenzioni e scadenze, basati su anni di esperienza diretta nella gestione operativa di un deposito."), /*#__PURE__*/React.createElement("div", {
    className: "hero-action"
  }, /*#__PURE__*/React.createElement("a", {
    className: "primary-cta",
    href: "demo/depotrack_demo.html",
    target: "_blank",
    rel: "noopener"
  }, "Prova la demo interattiva ", /*#__PURE__*/React.createElement(IconArrowUpRight, {
    size: 16
  })), /*#__PURE__*/React.createElement("span", null, "DATI DI ESEMPIO \xB7 NESSUN DATO RACCOLTO")))), /*#__PURE__*/React.createElement(DepartureBoard, null))), /*#__PURE__*/React.createElement("section", {
    className: "positioning",
    "data-line": "66"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap positioning-inner"
  }, /*#__PURE__*/React.createElement("span", {
    className: "positioning-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "line-badge"
  }, "66"), " / IL PUNTO DI PARTENZA"), /*#__PURE__*/React.createElement("p", null, "Quando la flotta cresce, ", /*#__PURE__*/React.createElement("strong", null, "Excel non basta pi\xF9."), " E un gestionale generico non conosce il vostro piazzale."), /*#__PURE__*/React.createElement("span", {
    className: "positioning-end"
  }, "DAL FOGLIO DI CALCOLO", /*#__PURE__*/React.createElement("br", null), "AL CONTROLLO OPERATIVO \u2197"))), /*#__PURE__*/React.createElement(Services, null), /*#__PURE__*/React.createElement(Yard, null), /*#__PURE__*/React.createElement(Process, null), /*#__PURE__*/React.createElement(Contact, null)), /*#__PURE__*/React.createElement("footer", {
    className: "site-footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap footer-inner"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "footer-terminus"
  }), " ", /*#__PURE__*/React.createElement("strong", null, "DepoTrack Solutions"), /*#__PURE__*/React.createElement("span", null, " / SOFTWARE DAL CAMPO")), /*#__PURE__*/React.createElement("span", null, "\xA9 ", new Date().getFullYear(), " DEPOTRACK SOLUTIONS \xB7 MAURO BARAVAGLIO \xB7 PROGETTO IN FASE DI AVVIO, NESSUNA VENDITA IN CORSO"), /*#__PURE__*/React.createElement("span", {
    className: "footer-links"
  }, /*#__PURE__*/React.createElement("a", {
    href: "privacy.html"
  }, "PRIVACY"), /*#__PURE__*/React.createElement("a", {
    href: "#inizio"
  }, "TORNA SU \u2191")))));
}
ReactDOM.createRoot(document.getElementById('root')).render( /*#__PURE__*/React.createElement(Home, null));