# Korpsprint

Print-lenker for korpsnoter. Folk som har glemt notene sine får en lenke som åpner en side med en stor, rød **PRINT**-knapp.

| Mappe | Hva |
|---|---|
| `apps-script/` | Print-siden (Google Apps Script-webapp): `Code.gs` + `Side.html` |
| `plugins/korpsnoter-print/` | Claude-skillen som finner noten i Drive og lager meldingen |

## Publisere endringer
- **Print-siden:** Publiseres automatisk. En push til `main` som endrer `apps-script/**` kjører `.github/workflows/deploy.yml` (clasp push + ny versjon på samme deployment, så adressen beholdes). Krever secret `CLASPRC_JSON` (innholdet i `~/.clasprc.json` etter `npx @google/clasp@2.4.2 login`). Kan også kjøres manuelt under Actions.
- **Skillen:** Last opp på nytt på claude.ai (eller be Claude i chat oppdatere skillen «korpsnoter-print» fra dette repoet).

Lenkeformat: `<webapp-URL>?id=<Drive-fil-id>[&sider=5-6]`
