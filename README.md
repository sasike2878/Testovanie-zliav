# Testovanie zliav v e-shopoch
---

## O projekte

**Kontrola zliav** je jednoduchý nástroj vytvorený v jazyku JavaScript, ktorý slúži na overovanie matematickej správnosti zliav v internetových obchodoch.

Používateľ označí na stránke produktu pôvodnú cenu, zľavnenú cenu a percentuálnu výšku zľavy. Po spustení nástroja sa údaje automaticky spracujú, vypočíta sa skutočná výška zľavy a porovná sa s hodnotou uvedenou v e-shope.

Výsledok kontroly sa zobrazí v oznamovacom okne.

## Funkcie

- Automatické rozpoznanie cien a percentuálnej zľavy z označeného textu.
- Výpočet skutočnej percentuálnej zľavy.
- Porovnanie vypočítanej a uvedenej zľavy.
- Výpočet očakávanej zľavnenej ceny.
- Kontrola rozdielov so zohľadnením zaokrúhľovania.
- Zobrazenie výsledku kontroly v prehliadači.

## Ako nástroj funguje?

1. Otvorí sa internetový obchod a vyberie sa produkt so zľavou.
2. Používateľ označí text obsahujúci ceny a percento zľavy.
3. Kliknutím na záložku **Kontrola zliav** sa spustí JavaScript.
4. Skript vykoná potrebné výpočty a porovná výsledky.
5. Zobrazí sa informácia, či zľava matematicky súhlasí alebo bol zistený nesúlad.

## Príklad kontroly

| Parameter | Hodnota |
|---|---:|
| Pôvodná cena | 100 € |
| Zľavnená cena | 80 € |
| Uvedená zľava | 20 % |
| Vypočítaná zľava | 20 % |
| Výsledok | Zľava súhlasí |

**Vzorec na výpočet:**

`((Pôvodná cena - Zľavnená cena) / Pôvodná cena) × 100`

## Spustenie nástroja

1. V prehliadači vytvor novú záložku s názvom Kontrola zliav.
2. Do URL vlož JavaScript kód zo súboru `bookmarklet-URL.txt`.
3. Otvor internetový obchod a označ potrebné údaje o produkte.
4. Klikni na vytvorenú záložku.
5. Zobrazí sa výsledok kontroly.

## Typy testovania

- **Black-box** – kontrola údajov bez prístupu k zdrojovému kódu e-shopu.
- **Manuálne** – používateľ vyberá produkt a označuje údaje.
- **Automatizované** – skript automaticky vykonáva výpočet a porovnanie.
- **Funkčné** – overenie správnosti jednotlivých funkcií.
- **Exploračné** – skúšanie nástroja na rôznych e-shopoch.

## Obmedzenia

Nástroj kontroluje matematickú správnosť zľavy, ale neoveruje historickú pravdivosť pôvodnej ceny. Správnosť výsledku závisí aj od toho, či používateľ označí správne údaje. Pri nejednoznačnom texte môže dôjsť k nesprávnemu výberu cien.

---

**Verzia 0.5 – vývojová verzia**

Projekt vytvorený v rámci predmetu Testovanie webových aplikácií.
