# Projekt: PDF-analys för byggdokument (bid-analyzer)

## Vad vi bygger
En webbapp där man laddar upp en offert som PDF från ett bygge. En AI-modell läser dokumentet och plockar ut strukturerad data. Resultatet visas i en tabell där varje rad visar vilken sida i PDF:en uppgiften kommer från, så att användaren kan kontrollera den.

## Mål
- Version 1 klar och demovideo inspelad senast 10 december: inloggning där varje användare bara ser sina egna dokument, ladda upp en PDF, AI plockar ut leverantör, totalpris, vad som ingår, undantag, förbehåll och giltighetstid med sidnummer, visa i tabell, spara i databasen.
- Bygg kärnan (uppladdning, AI, tabell) först och inloggningen sist.
- Sedan: jämförelse av flera offerter för samma jobb, med avvikelser markerade.

## Stack
- Backend: ASP.NET Core Web API (C#), EF Core, PostgreSQL
- Frontend: React med TypeScript
- AI: Claude API, bakom ett interface så att leverantören kan bytas
- Exakta versioner och bibliotek bestäms i första planeringen

## Viktigast: lär mig medan vi bygger
Jag är student och ska kunna förklara all kod i projektet på en intervju. Det går före fart.
- Förklara kort efter varje steg vad vi gjorde och varför.
- Säg vad best practice är och varför, och när vi väljer bort den.
- Lär mig hur en senior utvecklare jobbar: planering, små steg, testning, felsökning.
- Lär mig använda Claude Code effektivt: när jag ska använda plan mode, när jag ska köra /clear eller /compact, hur jag skriver bra uppgifter.
- Ställ hellre en fråga än att gissa.

## Extra viktigt: kostnad för AI-anrop
Jag betalar AI-anropen själv och har en totalbudget på max 150 kr.
- Under utveckling används fejkade AI-svar (sparade JSON-svar) som standard. Riktiga anrop görs bara när jag uttryckligen ber om det.
- Fejk och riktig leverantör byts via konfiguration.
- Varna mig alltid innan något kan generera många eller dyra anrop.
- API-nyckeln ligger aldrig i koden eller i git, bara i user secrets eller miljövariabler.
- Hjälp mig sätta upp kontot i Anthropic Console steg för steg när vi kommer till AI-delen: förbetalda krediter, ingen automatisk påfyllning, månadsgräns och API-nyckel.
- Påminn mig om budgeten varje gång vi jobbar med något som rör AI-anrop eller kostnader.

## Körning och publicering
- Appen körs bara lokalt. Ingen publik hosting.
- README visar appen med en kort demovideo eller GIF, plus kort instruktion för att köra den med egen API-nyckel.
- Ett testkonto seedas vid start för utveckling.
- Testdata: 3 till 4 fejkade offerter för samma jobb som PDF:er, olika upplägg, minst en med dolda undantag eller förbehåll.

## Arbetssätt
- Planera innan kod. Lägg fram planen och vänta på mitt godkännande.
- En liten uppgift i taget. Stanna när den är klar så att jag kan testa och läsa koden.
- Jag sköter git själv. Kör aldrig commit, push, merge eller reset. Föreslå branchnamn och commitmeddelande (Conventional Commits).
- Branches: feature/, fix/, docs/.
- När en del är klar: uppdatera avsnittet Status nedan, kort.

## Språk
- Kod, README och commit-meddelanden på engelska. Gränssnittet på svenska.
- Svara mig på svenska, kort och konkret. Undvik tankstreck.

## Status
- Plan för V1 godkänd 3 dec: .NET 10, EF Core 10, PostgreSQL 18 i Docker, React 19 + TS + Vite, PdfPig för sidtext, Claude via IBidExtractor (Fake som standard). 15 uppgifter.
- Uppgift 1 klar: BidAnalyzer.slnx, Web API med /health (port 5219), Vite-app med proxy, Postgres 18 via docker-compose. Nästa: uppgift 2 (testofferter).
