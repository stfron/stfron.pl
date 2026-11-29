# TODO: brakujące materiały

Placeholdery na stronie są w nawiasach kwadratowych, np. `[waga]`. Po uzupełnieniu wykreśl pozycję.

## Treści

- [ ] **Zdjęcie do „O mnie”** (4:5): zastąpić placeholder w `src/components/home/AboutSection.tsx`.
- [ ] **Numer telefonu**: `site.phone` w `src/config/site.ts` (teraz `[+48 000 000 000]`).
- [ ] **Treść polityki prywatności**: `privacy` w `src/i18n/dictionaries/pl.ts` / `src/app/polityka-prywatnosci/page.tsx`.
- [ ] **Treść wpisów** `legacy`, `php-5-6-do-8-2`, `agent-ai-koszyk`: placeholdery w `content/blog/*.mdx` i daty publikacji (`date`).
- [ ] **Wpisy o projektach** (CRM, Panel administratora, Automat zapytań): szkice w `content/blog/{crm,panel-administratora,automat-zapytan}.mdx`; po napisaniu usunąć `draft: true`.
- [ ] **Opisy, okładki i metryczki projektów** w `content/projects.ts` (do potwierdzenia).

## Linki

- [ ] **LinkedIn**: `site.links.linkedin`.
- [ ] **CV (PDF)**: wrzucić plik do `public/` i ustawić `site.links.cv`.
- [ ] **GitHub i repozytorium strony**: ustawione na `github.com/StanislawFron` i `github.com/StanislawFron/stfron.pl`; sprawdzić po utworzeniu repozytorium.

## Dema

- [ ] **Adresy dem** (`demoUrl`) w `content/projects.ts`; bez nich okno pokazuje placeholder w kolorze okładki.
- [ ] **Prawdziwe wersje i logi w skryptach terminala** (Laravel, Next.js, .NET): teraz są przykładowe (`Next.js 15.1.0`, `Ready in 1.8s`, PID-y itp.).

## Grafika

- [ ] **Favicon**: `src/app/icon.svg` to placeholder.
- [ ] **Obrazek OG**: `src/app/opengraph-image.tsx` generuje prosty obrazek z tekstem; można podmienić na zaprojektowany.

## Po wdrożeniu

- [ ] **Waga strony i wynik Lighthouse w stopce**: `site.footer` w `src/config/site.ts`. Pomiar lokalny (Docker, Lighthouse 12, mobile): strona główna ok. 305 KB, wydajność 95–97, dostępność / dobre praktyki / SEO 100 na `/`, `/blog`, `/blog/legacy` i `/kontakt`. Zmierzyć ponownie na produkcji.

## Konfiguracja (do ustalenia)

- [ ] **Dostawca e-maili dla formularza** (np. Resend albo SMTP): dodać w `src/lib/contact/mailer.ts`, ustawić `CONTACT_DELIVERY` i sekrety. Do tego czasu `CONTACT_DELIVERY=log` zapisuje wiadomości w logach serwera; na produkcji bez konfiguracji formularz pokazuje błąd zamiast udawać wysyłkę.
- [ ] **Serwer w Ploi**: dodać serwer, zainstalować Dockera, podpiąć domenę `stfron.pl` (DNS), SSL, proxy na `127.0.0.1:3000`, skrypt `deploy/ploi-deploy.sh`, sekret `PLOI_DEPLOY_WEBHOOK` w repozytorium, dostęp serwera do GHCR (patrz README).
- [ ] **Wersja angielska**: teksty interfejsu są w `src/i18n/dictionaries/pl.ts`; dodać `en.ts`, routing i tłumaczenia treści (projekty, wpisy).
