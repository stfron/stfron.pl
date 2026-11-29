# stfron.pl

Strona-wizytówka Stanisława (**stfron**): oprogramowanie dla firm, działające dema projektów odpalane z animacją terminala, blog z historiami z pracy i formularz kontaktowy.

**Stack:** Next.js 16 (App Router, Cache Components) · TypeScript (strict) · CSS Modules + zmienne CSS · MDX · Zod · Vitest · Playwright + axe · Docker · GitHub Actions · Ploi.

## Uruchomienie lokalne

Wymagania: Node 22+, pnpm 10 (`corepack enable` albo `npm i -g pnpm@10`).

```bash
cp .env.example .env     # opcjonalnie, domyślne wartości działają lokalnie
pnpm install
pnpm dev                 # http://localhost:3000
```

### W Dockerze

```bash
docker compose up --build   # http://localhost:3000 (APP_PORT w .env zmienia port)
```

Obraz jest wieloetapowy (`deps → build → runner`), działa na `node:22-alpine` jako użytkownik bez roota i ma `HEALTHCHECK` na `/api/health`.

## Skrypty

| Komenda                                           | Co robi                                                                                                                                                                      |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm dev` / `pnpm build` / `pnpm start`          | serwer deweloperski / build produkcyjny (`standalone`) / start buildu                                                                                                        |
| `pnpm lint` · `pnpm format` · `pnpm format:check` | ESLint, Prettier                                                                                                                                                             |
| `pnpm typecheck`                                  | `next typegen` + `tsc --noEmit`                                                                                                                                              |
| `pnpm test`                                       | testy jednostkowe (Vitest)                                                                                                                                                   |
| `pnpm test:e2e`                                   | testy e2e i dostępności (Playwright + axe) na buildzie produkcyjnym, desktop i mobile; przed pierwszym uruchomieniem: `pnpm exec playwright install chromium` i `pnpm build` |
| `pnpm blog:index`                                 | odświeża listę opublikowanych wpisów dla `src/proxy.ts` (uruchamia się sam przed `dev` i `build`)                                                                            |

## Struktura

```
content/projects.ts        dane projektów: opis, stack, okładka, demoUrl, skrypt terminala
content/blog/*.mdx         wpisy na blogu (frontmatter + MDX)
src/app/                   strony (App Router), metadane, sitemap, robots, obrazek OG
src/components/            komponenty (home, demo, blog, contact, a11y, layout, ui)
src/i18n/dictionaries/     wszystkie teksty interfejsu (pl; gotowe pod wersję angielską)
src/lib/                   logika: typografia, animacje, terminal, blog, kontakt, SEO, a11y
e2e/                       testy Playwright
design-reference/          prototyp graficzny (tylko podgląd, nie jest częścią builda)
deploy/ploi-deploy.sh      skrypt wdrożenia dla Ploi
```

Polska typografia (twarde spacje po jednoliterowych słowach i między liczbą a słowem) dodaje się automatycznie: helper `typo()` dla tekstów ze słownika i projektów oraz plugin remark dla MDX. Nie wpisuj twardych spacji ręcznie.

## Jak dodać projekt

1. Dopisz obiekt do `content/projects.ts`: `slug`, `title`, `description`, `stack` (klucze technologii), `cover` (`window` / `bars` / `grid` + kolory), `demoUrl`, `terminal` (katalog, URL i linie skryptu: `c` komenda, `o` wyjście, `i` INFO, `g` zielone, `w` białe).
2. Nowa technologia? Dodaj ją do `src/lib/tech.ts` (etykieta + ikona z Devicon w `public/icons/devicon/`). Technologia bez wpisu dostanie chip bez ikony i ostrzeżenie przy buildzie.
3. Lista „Stack” na stronie głównej wygeneruje się sama (posortowana według liczby projektów).

## Jak dodać wpis

1. Utwórz `content/blog/<slug>.mdx`:

   ```mdx
   ---
   title: Tytuł wpisu
   excerpt: Jedno zdanie na listę wpisów.
   lead: Lead na górze wpisu.
   category: experience # albo: project
   tags: [PHP, Laravel]
   date: 2026-12-01 # opcjonalnie; bez daty pokazuje się [data]
   cta: Pytanie w niebieskim bloku na końcu?
   draft: true # opcjonalnie; szkic nie jest publikowany
   ---

   ## Pierwsza sekcja

   Treść…
   ```

2. Uruchom `pnpm blog:index` (albo po prostu `pnpm dev` / `pnpm build`). Czas czytania liczy się automatycznie.

## Wdrożenie (CI/CD)

Workflow `.github/workflows/ci.yml`:

1. **Każdy push i PR:** lint, format, typecheck, testy jednostkowe, build, testy e2e i axe.
2. **Push na `main` po zielonych testach:** budowa obrazu i publikacja w GHCR (`ghcr.io/<owner>/stfron.pl:latest` i `:sha-<commit>`).
3. **Deploy:** wywołanie webhooka Ploi (sekret repozytorium `PLOI_DEPLOY_WEBHOOK`; bez sekretu krok jest pomijany z ostrzeżeniem).

Na serwerze (Ploi) skrypt `deploy/ploi-deploy.sh` robi `git pull` (dla `docker-compose.yml`), `docker compose pull`, `docker compose up -d` i czeka, aż kontener będzie zdrowy. Kontener słucha na `127.0.0.1:3000`, a nginx z Ploi robi do niego proxy.

Jednorazowo na serwerze:

- zainstaluj Dockera z wtyczką compose,
- zaloguj serwer do GHCR (`docker login ghcr.io` z tokenem z uprawnieniem `read:packages`) albo ustaw pakiet jako publiczny,
- w katalogu strony utwórz `.env` na podstawie `.env.example`,
- w Ploi ustaw proxy nginx na `http://127.0.0.1:3000`, SSL (Let's Encrypt), wklej skrypt deploy i dodaj URL webhooka jako sekret `PLOI_DEPLOY_WEBHOOK` w repozytorium.

## Zmienne środowiskowe

Wszystkie są opisane w [`.env.example`](.env.example). Sekretów nie trzymamy w repozytorium.

## Licencje zasobów

Ikony technologii: [Devicon](https://devicon.dev) (MIT, `public/icons/devicon/LICENSE`). Czcionka w obrazku OG: Space Grotesk (SIL OFL 1.1, `assets/fonts/LICENSE-SpaceGrotesk.txt`).
