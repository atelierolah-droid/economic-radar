# ANCPI • comparabilitatea ipotecilor, 16 decembrie 2026

[Reconciliere în GitHub Actions](https://github.com/atelierolah-droid/economic-radar/actions/runs/49676540610) · [Fișiere și amprente SHA-256](mortgage-baseline.json) · [Graficul ANCPI/PCC, p. 17](https://eurogeographics.org/app/uploads/2019/03/Romania-ANCPI-PCC-Bucharest.pdf#page=17)

| An | Excel | Grafic PCC | PCC minus Excel |
|---|---:|---:|---:|
| 2010 | 134874 | 162856 | 27982 |
| 2011 | 170672 | 190244 | 19572 |
| 2012 | 132349 | 199258 | 66909 |
| 2013 | 137117 | 210064 | 72947 |
| 2014 | 151050 | 234219 | 83169 |
| 2015 | 185381 | 289873 | 104492 |
| 2016 | 203808 | 310453 | 106645 |
| 2017 | 254405 | 338762 | 84357 |

Excel însumează înscrierile de ipoteci/privilegii pe județe și București. Cele două ediții coincid pentru ianuarie 2009 – septembrie 2016. În 2016 suma include și trimestrul IV, prezent numai în ediția extinsă, după limita din titlu. Pentru 2017 folosim exclusiv suma anuală pe județe din alt fișier. Graficul folosește eticheta Mortgages. Pagina 17 indexată reproduce valorile arhivate. Descărcarea directă a returnat HTTP 404 în execuția 49676959509.

Diferențele exclud o îmbinare directă. Nu se poate determina doar din totaluri dacă diferă unitatea de numărare, aria sau revizia. Nu aplicăm coeficienți de conversie. Pentru integrare sunt necesare definiții documentate, date verificabile de publicare și informații lunare pentru fiecare perioadă. Nu repartizăm totalul din 2017.

Modulul stress_ancpi_mortgage.js permite numai analiza retrospectivă explicită prin importHistory({mode:'research'}). Cele trei luni suplimentare cer includeOutsideTitle. Importul implicit este gol. Rapoartele nu schimbă scorul și nu adaugă luni eligibile.
