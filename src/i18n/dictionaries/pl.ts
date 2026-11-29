/**
 * Polish UI copy. Every visible string lives here so an English dictionary can
 * be added later with the same shape (see ../index.ts).
 */
export const pl = {
  common: {
    skipToContent: 'Przejdź do treści',
    copied: '✓ skopiowano do schowka',
    copyManually: 'Schowek jest zablokowany. Skopiuj ręcznie:',
    talk: 'Porozmawiajmy →',
    swipeHint: 'przesuń w bok →',
  },
  nav: {
    label: 'Nawigacja główna',
    home: 'Stanisław',
    blog: 'Blog',
  },
  a11y: {
    button: 'Dostępność',
    panelLabel: 'Ustawienia dostępności',
    title: 'Dostępność',
    close: 'Zamknij ustawienia dostępności',
    theme: 'motyw',
    light: 'Jasny',
    dark: 'Ciemny',
    textSize: 'rozmiar tekstu',
    textSizes: ['A', 'A+', 'A++'],
    textSizeNames: ['Tekst normalny', 'Tekst większy', 'Tekst największy'],
    readability: 'czytelność',
    contrast: 'Wysoki kontrast',
    motion: 'Bez animacji',
    links: 'Podkreśl linki',
    spacing: 'Większe odstępy',
    reset: 'przywróć domyślne',
  },
  console: {
    command: '$ whoami',
    who: 'Stanisław · stfron',
    peek: 'Zaglądasz do konsoli? Kod tej strony:',
  },
  blog: {
    path: '~/stfron/blog',
    title: 'Blog',
    lead: 'Historie z pracy: jaki był problem, co zrobiłem i co z tego wyszło.',
    filterLabel: 'Filtr wpisów',
    filters: { all: 'Wszystko', project: 'Projekty', experience: 'Doświadczenie' },
    categories: { project: 'Projekt', experience: 'Doświadczenie' },
    postsLabel: 'Wpisy',
    empty: 'Brak wpisów w tej kategorii.',
    noDate: '[data]',
    readingTime: '{n} min czytania',
    backToAll: '← wszystkie wpisy',
  },
  contact: {
    path: '~/stfron/kontakt',
    title: 'Kontakt',
    lead: 'Opisz krótko proces albo problem. Wrócę z odpowiedzią, co da się z tym zrobić.',
    emailLabel: 'E-mail',
    emailHint: 'Kliknij, żeby skopiować adres.',
    phoneLabel: 'Telefon',
    phoneHint: 'Kliknij, żeby skopiować numer.',
    formLabel: 'Formularz kontaktowy',
    fields: {
      name: 'Imię',
      company: 'Nazwa firmy',
      email: 'Adres e-mail',
      phone: 'Telefon',
      message: 'Wiadomość',
    },
    optional: '(opcjonalnie)',
    messagePlaceholder: 'Opisz krótko proces albo problem, z którym przychodzisz.',
    consentBefore: 'Znam i akceptuję postanowienia ',
    consentLink: 'polityki prywatności',
    consentAfter: '.',
    honeypot: 'Zostaw to pole puste',
    submit: 'Wyślij wiadomość →',
    sending: 'Wysyłanie…',
    required: '* pole wymagane',
    sentTitle: '✓ wiadomość wysłana',
    sentThanks: 'Dziękuję, {name}.',
    sentReply: 'Odpiszę na adres {email}.',
    sendAnother: 'wyślij kolejną wiadomość',
    failed:
      'Nie udało się wysłać wiadomości. Spróbuj ponownie za chwilę albo napisz bezpośrednio na adres e-mail obok.',
    rateLimited:
      'Wysłano zbyt wiele wiadomości w krótkim czasie. Spróbuj ponownie za kilka minut albo napisz bezpośrednio na adres e-mail obok.',
  },
  privacy: {
    path: '~/stfron/polityka-prywatnosci',
    title: 'Polityka prywatności',
    lead: '[Treść polityki prywatności do uzupełnienia.]',
    placeholder:
      '[Do opisania: kto jest administratorem danych, jakie dane zbiera formularz kontaktowy, w jakim celu i na jakiej podstawie są przetwarzane, jak długo są przechowywane, komu mogą być przekazane (np. dostawcy poczty i hostingu) oraz jakie prawa przysługują osobie, której dane dotyczą. Strona nie używa analityki ani plików cookie śledzących.]',
  },
  notFound: {
    path: '~/stfron/404',
    title: '404',
    lead: 'Tej strony nie ma albo została przeniesiona.',
    terminal: 'zsh: no such file or directory',
    home: '← strona główna',
    blog: 'Blog',
  },
  footer: {
    builtWith: 'Ta strona: Next.js',
    sourceCode: 'kod na GitHubie ↗',
  },
  hero: {
    phrases: ['Zastępuję Excele aplikacjami.', 'Automatyzuję procesy.', 'Projektuję architekturę.'],
    /** Typo made only on the first pass of phrase 2. */
    mistake: { phraseIndex: 1, typed: 'Automatyzuję procsey', erase: 3 },
    secondLine: { before: 'Każdy mój projekt możesz ', highlight: 'zobaczyć', after: ' tutaj.' },
    bio: 'Od ponad 3 lat tworzę oprogramowanie dla firm z branży osłon okiennych. Projekty prowadzę samodzielnie: od pierwszej rozmowy po wdrożenie i utrzymanie.',
    seeProjects: 'Zobacz projekty',
  },
  projects: {
    heading: 'Projekty demonstracyjne',
    sliderLabel: 'Projekty demonstracyjne, przewijane w poziomie',
    runDemo: '>_ uruchom demo',
  },
  demo: {
    terminalLabel: 'Uruchamianie demo',
    browserLabel: 'Podgląd demo',
    skip: 'Pomiń animację',
    close: 'Zamknij',
    openInNewTab: 'Otwórz w nowej karcie ↗',
    placeholder: '[Tu pojawi się działające demo projektu]',
  },
  about: {
    heading: 'O mnie',
    sliderLabel: 'O mnie, przewijane w poziomie',
    photoPlaceholder: '[Twoje zdjęcie]',
    photoLabel: 'Miejsce na zdjęcie',
    expand: 'rozwiń ↓',
    collapse: 'zwiń ↑',
    tiles: [
      {
        title: 'Brownfield i greenfield',
        text: 'Zaczynałem od rozwijania istniejących projektów w e-commerce i branży osłon okiennych. Z czasem przebudowałem je w nowe systemy, które się skalują i są proste w utrzymaniu.',
        link: { label: 'Jak wyprowadziłem projekt legacy na prostą →', href: '/blog/legacy' },
      },
      {
        title: 'Aktualne technologie',
        text: 'Zaktualizowałem projekt z PHP 5.6 do 8.2. Pilnuję, żeby projekty, które prowadzę, nie zostawały na wersjach bez wsparcia.',
        link: {
          label: 'Z PHP 5.6 do 8.2: jak przeprowadziłem migrację →',
          href: '/blog/php-5-6-do-8-2',
        },
      },
      {
        title: 'AI w codziennej pracy',
        text: 'Wdrożyłem agenta AI, który sam dodaje produkty do koszyka. Na co dzień AI jest stałą częścią mojej pracy.',
        link: {
          label: 'Agent AI, który sam dodaje produkty do koszyka →',
          href: '/blog/agent-ai-koszyk',
        },
      },
      {
        title: 'Kontakt z klientem',
        text: 'Biorę udział w spotkaniach jako specjalista techniczny.',
        more: 'Klient wie, co się dzieje na każdym etapie: od zgłoszenia problemu, przez planowanie, implementację i wdrożenie, po prezentację gotowego rozwiązania.',
      },
      {
        title: 'Praca w zespole',
        text: 'Analizuję wymagania klientów i ustalam sposób realizacji z PM-em.',
        more: 'Oprócz własnych zadań przydzielam zadania innym osobom w zespole i nadzoruję ich wykonanie.',
      },
      {
        title: 'Wdrożenia i utrzymanie',
        text: 'Po wdrożeniu dalej odpowiadam za serwery, aktualizacje i poprawki.',
        moreList: [
          'aktualizuję środowiska deweloperskie i produkcyjne,',
          'zarządzam serwerami przez narzędzia takie jak Ploi,',
          'wdrażam zmiany przez CI/CD, w skonteneryzowanych środowiskach,',
          'monitoruję działanie serwerów i reaguję, gdy pojawia się problem,',
          'po wdrożeniu zostaję przy projekcie: poprawki, aktualizacje i dalszy rozwój.',
        ],
      },
    ],
  },
  stack: {
    heading: 'Stack',
  },
  contactLinks: {
    heading: 'Kontakt',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    cv: 'CV (PDF)',
    copyEmail: 'Skopiuj adres e-mail',
  },
  cta: {
    headingBefore: 'Masz proces, który ',
    headingBite: 'zjada',
    headingAfter: ' czas zespołu?',
    text: 'Opowiedz mi o nim w 20 minut. Powiem wprost, co da się zautomatyzować, ile to potrwa i czy w ogóle warto.',
    copyPrefix: 'lub skopiuj adres: ',
  },
};

export type Dictionary = typeof pl;
