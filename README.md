# Korpsprint

Print-lenker for korpsnoter. Folk som har glemt notene sine får en lenke som åpner en side med en stor, rød **PRINT**-knapp.

| Mappe | Hva |
|---|---|
| `apps-script/` | Print-siden (Google Apps Script-webapp): `Code.gs` + `Side.html` |
| `plugins/korpsnoter-print/` | Claude-skillen som finner noten i Drive og lager meldingen |

## Publisere endringer
- **Print-siden:** Lim inn `Code.gs` og `Side.html` i Apps Script-prosjektet «Korpsprint» → Deploy → Manage deployments → ✏️ → New version → Deploy. Adressen beholdes.
- **Skillen:** Last opp på nytt på claude.ai (eller be Claude i chat oppdatere skillen «korpsnoter-print» fra dette repoet).

Lenkeformat: `<webapp-URL>?id=<Drive-fil-id>[&sider=5-6]`
