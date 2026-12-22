# JavaScript i StayPilot

## Od prve linije koda do razumijevanja vlastite aplikacije

**Za tatu, od Alexa**

Božić 2026.

<div style="page-break-after: always;"></div>

## Posveta

Tata, ovaj poklon namijenjen je tebi i projektu na kojem toliko radiš. Želim da ti programiranje postane razumljivije i da ti ovaj vodič pomogne kada naiđeš na problem. Sretan Božić!

## Kako učiti

Čitaj redom, pokreći primjere na izmišljenim podacima i zapisuj pitanja. Cilj nije naučiti sve napamet, nego razumjeti zašto program radi. Priručnik nije odobrenje za izmjene produkcije.

<div style="page-break-after: always;"></div>

## Sadržaj

- 1. Uvod u JavaScript
- 2. Napredniji JavaScript
- 3. Primjeri za StayPilot
- 4. Što treba poboljšati?
- 5. StayPilot: konkretna bilješka iz razvoja R68–R69
- 6. Google Apps Script: od koda do poslovnih podataka
- 7. Dodatne tehnike za samostalno čitanje koda
- 8. Radionica: vježbe i rješenja
- 9. Izvori i daljnje učenje

<div style="page-break-before: always;"></div>

## 1. Uvod u JavaScript

### Kako koristiti ovaj vodič

Tata, ne moraš pamtiti sve naredbe. Najprije pročitaj primjer, pokušaj pogoditi rezultat, zatim ga pokreni u konzoli i promijeni jednu vrijednost. Tako ćeš vidjeti što kod stvarno radi. Svaki blok tretiraj kao zasebnu vježbu, osim ako piše da se nastavlja na prethodni. Konzolu otvori na praznoj testnoj stranici, ne na LIVE aplikaciji.

JavaScript je niz uputa računalu. Primjerice, ako je gost otkazao rezervaciju, program mora odlučiti što napraviti s njezinim statusom. HTML prikazuje status, CSS ga može obojiti, a JavaScript određuje kada se mijenja.

```js
console.log('Pozdrav, tata!');
console.log(2 + 3); // 5
```

`console.log` je poput bilježnice programa: pokazuje što se događa, ali sam po sebi ne mijenja rezervaciju.

Zamisli web stranicu kao ljudsko tijelo: HTML je kostur, CSS određuje izgled, a JavaScript omogućuje ponašanje i interakciju. JavaScript se može izvršavati u pregledniku, na poslužitelju (npr. Node.js) ili u okruženju Google Apps Script. Svako okruženje nudi različite API-je: `document` postoji u pregledniku, a `SpreadsheetApp` u Apps Scriptu.

Tri načina uključivanja JavaScripta u HTML:

```html
<!-- Inline -->
<button onclick="console.log('Pozdrav!')">Klikni</button>
<!-- Internal -->
<script>console.log('Pozdrav!');</script>
<!-- External: preporučeno za veće projekte -->
<script src="script.js" defer></script>
```

Otvori konzolu preglednika tipkom F12, odaberi Console i upiši `console.log('Hello World!')`. Konzola služi za ispis rezultata i dijagnostiku. Za lokalne HTML datoteke s fetch zahtjevima koristi lokalni HTTP poslužitelj, primjerice Live Server u VS Codeu. Vježbe radi izvan produkcijskog StayPilota.

<div style="page-break-before: always;"></div>

### 1.1 Varijable, tipovi i operatori

Zamisli označene kutije: u jednoj je broj noćenja, u drugoj cijena, u trećoj status. Ime varijable govori što se nalazi u kutiji.

```js
const noci = 7;
const cijenaNoci = 120;
let ukupno = noci * cijenaNoci;
console.log(ukupno); // 840
ukupno += 70;
console.log(ukupno); // 910
```

`=` znači spremi vrijednost, a `===` znači provjeri jednakost. To nije ista operacija. Tekst iz obrasca često izgleda kao broj, ali nije broj. Prije računanja provjeri da unos nije prazan i pretvori ga pomoću `Number()`; zatim provjeri `Number.isFinite()`.

Varijabla je imenovana veza s vrijednošću. `let` dopušta ponovno pridruživanje, `const` ne dopušta, a `var` je stariji oblik s funkcijskim, umjesto blokovskog dosega. U novom kodu koristi `const` kao zadani izbor, odnosno `let` kada se vrijednost mijenja.

```js
let brojRezervacija = 5;
brojRezervacija += 1;
const brojApartmana = 5;
console.log(brojRezervacija); // 6
```

| Tip | Primjer | Značenje |

|---|---|---|

| number | `120.5` | Broj |

| string | `"potvrđena"` | Tekst |

| boolean | `true` | Istina ili neistina |

| undefined | `let x;` | Vrijednost nije dodijeljena |

| null | `null` | Namjerno odsutna vrijednost |

| bigint | `123n` | Veliki cijeli broj |

| symbol | `Symbol()` | Jedinstvena primitivna vrijednost |

| object | `{ cijena: 120 }` | Strukturirani podaci |

JavaScript je dinamički tipiziran. `typeof` pomaže pri provjeri tipa, ali `typeof null` povijesno vraća `object`. Polja provjeravamo pomoću `Array.isArray()`.

```js
console.log(5 + '5'); // '55', a ne 10
console.log(5 == '5'); // true: pretvorba tipa
console.log(5 === '5'); // false: stroga usporedba
console.log(Number('120') + 30); // 150
```

Operatori: `+ - * / % **` računaju; `=` pridružuje; `=== !== > < >= <=` uspoređuju; `&& || !` povezuju uvjete. `??` koristi zamjensku vrijednost samo za null ili undefined, za razliku od `||` koji zamjenjuje i nulu ili prazan tekst.

```js
const depozit = 0;
console.log(depozit || 100); // 100 — pogrešno ako je nula valjana
console.log(depozit ?? 100); // 0
const apartman = 3;
console.log(`Apartman ${apartman}`);
```

**Vježba:** izračunaj cijenu sedam noći po 120 eura i doplatu od 10 eura po noći. Očekivano: 910 eura.

<div style="page-break-before: always;"></div>

### 1.2 Funkcije i uvjeti

Funkcija je mali stroj: dobije ulaz, obavi posao i vrati izlaz. Ne moraš svaki put pisati isti izračun.

```js
function cijenaBoravka(noci, cijena) {
    return noci * cijena;
}
const iznos = cijenaBoravka(3, 100);
console.log(iznos); // 300
```

Prva linija definira funkciju, druga izračunava rezultat, a poziv s brojevima 3 i 100 pokreće je. `return` nije isto što i `console.log`: rezultat funkcije možeš spremiti i koristiti dalje.

```js
const status = 'stornirana';
if (status === 'stornirana') {
    console.log('Ne prikazuj kao aktivnu');
} else {
    console.log('Provjeri ostala pravila');
}
```

`if` je pitanje, `else` je alternativa. U stvarnom projektu nepoznat status nije automatski potvrđena rezervacija.

Funkcija grupira operacije. Parametri su ulazni podaci, `return` vraća rezultat i prekida izvršavanje funkcije. Funkcija bez eksplicitnog povrata vraća undefined.

```js
function izracunajCijenu(noci, cijenaNoci) {
    if (!Number.isInteger(noci) || noci <= 0 ||
        !Number.isFinite(cijenaNoci) || cijenaNoci < 0) {
        throw new Error('Neispravni podaci');
    }
    return noci * cijenaNoci;
}
console.log(izracunajCijenu(7, 120)); // 840
```

Ovo je čista funkcija: ne mijenja tablicu niti vanjske podatke. Za stvarne financijske izračune koristi cijele cente i definirano pravilo zaokruživanja.

```js
function opisStatusa(status) {
    if (status === 'potvrđena') return 'Aktivna rezervacija';
    else if (status === 'stornirana') return 'Otkazana rezervacija';
    else return 'Potrebna provjera';
}
```

Doseg (scope) određuje gdje je varijabla dostupna. `let` i `const` unutar bloka `{ }` nisu dostupni izvan njega. Funkcija može pristupiti vanjskim varijablama, ali izbjegavaj skrivene ovisnosti: predaj joj potrebne podatke parametrima.

**Vježba:** napiši funkciju koja vraća preostali iznos nakon uplate depozita. Provjeri i depozit od nula eura.

<div style="page-break-before: always;"></div>

### 1.3 Petlje, polja i objekti

Objekt je poput jednog retka evidencije s imenovanim stupcima, a polje poput popisa redaka. Petlja prolazi kroz popis bez ručnog ponavljanja koda.

```js
const iznosi = [100, 200, 300];
let zbroj = 0;
for (const iznos of iznosi) {
    zbroj += iznos;
}
console.log(zbroj); // 600
```

Nakon prvog prolaza zbroj je 100, nakon drugog 300, nakon trećeg 600. Indeks prvog elementa je 0, ne 1.

Objekt povezuje nazive svojstava s vrijednostima. Polje je uređena kolekcija elemenata, s indeksima od nule.

```js
const rezervacije = [
    { id: 'TEST-1', apartman: 1, cijena: 840, status: 'potvrđena' },
    { id: 'TEST-2', apartman: 2, cijena: 500, status: 'stornirana' }
];
console.log(rezervacije[0].cijena); // 840
```

`const` ne zamrzava objekt: njegova svojstva mogu se mijenjati. Kopija pomoću `{ ...objekt }` je plitka; ugniježđeni objekti ostaju dijeljeni.

```js
for (let i = 0; i < rezervacije.length; i++) {
    console.log(rezervacije[i].id);
}
for (const r of rezervacije) {
    if (r.status === 'stornirana') continue;
    console.log(r.cijena);
}
```

`while` ponavlja blok dok uvjet vrijedi, `do...while` izvršava ga barem jednom. `break` prekida petlju, `continue` preskače trenutnu iteraciju. Izbjegavaj beskonačne petlje.

```js
let i = 0;
while (i < rezervacije.length) {
    console.log(rezervacije[i].id);
    i++;
}
```

**Vježba:** zbroji cijene samo potvrđenih rezervacija. Očekivano: 840.

<div style="page-break-before: always;"></div>

### 1.4 Arrow funkcije

Ova dva zapisa rade isti jednostavni izračun:

```js
function duplo(x) { return x * 2; }
const duploArrow = x => x * 2;
console.log(duplo(5), duploArrow(5)); // 10 10
```

Strelica `=>` odvaja ulaz od tijela funkcije. Ako tijelo ima vitičaste zagrade, za povrat vrijednosti napiši `return`. Sljedeći postojeći primjer s metodama `filter`, `find` i `map` nastavlja se na polje `rezervacije` iz 1.3.

Arrow funkcija je sažet zapis funkcijskog izraza. Callback je funkcija predana drugoj funkciji radi kasnijeg poziva (ne mora biti asinkrona).

```js
const dvostruko = x => x * 2;
const aktivne = rezervacije.filter(r => r.status === 'potvrđena');
const prva = rezervacije.find(r => r.id === 'TEST-1');
const cijene = aktivne.map(r => r.cijena);
const ukupno = cijene.reduce((zbroj, cijena) => zbroj + cijena, 0);
rezervacije.forEach(r => console.log(r.id));
```

| Metoda | Rezultat |

|---|---|

| find | Prvi odgovarajući element ili undefined |

| filter | Novo polje odgovarajućih elemenata |

| map | Novo polje transformiranih elemenata |

| reduce | Akumulirani rezultat |

| forEach | Izvršava callback za svaki element; ne vraća novo polje |

Arrow funkcije nemaju vlastiti `this`; nisu univerzalna zamjena za obične funkcije. `forEach` ne čeka asinkrone callbackove: za uzastopno čekanje koristi `for...of` i `await`.

<div style="page-break-before: always;"></div>

### 1.5 Asinkrono programiranje

Zamisli da pošalješ upit agenciji i dok čekaš odgovor nastaviš raditi druge stvari. To je ideja asinkronosti. `await` zaustavlja nastavak te asinkrone funkcije, ne cijeli preglednik.

```js
async function cekaj() {
    console.log('Početak');
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Gotovo');
}
cekaj();
console.log('Drugi posao');
```

U pregledniku ćeš vidjeti: Početak, Drugi posao, Gotovo. Ovaj primjer koristi preglednički timer; nije namijenjen Apps Scriptu.

Sinkroni kod izvršava se redom. Asinkrone operacije omogućuju čekanje mrežnog odgovora bez blokiranja ostatka preglednika. Promise predstavlja budući rezultat: pending, fulfilled ili rejected. `async` funkcija uvijek vraća Promise, a `await` čeka njegov ishod unutar funkcije.

```js
async function primjer() {
    try {
        const rezultat = await Promise.resolve(840);
        console.log(rezultat);
    } catch (error) {
        console.error(error.message);
    }
}
primjer();
```

`try/catch` obrađuje iznimke; `finally` služi čišćenju resursa. Ne smije se prikazati uspjeh prije nego što je operacija stvarno završila. `Promise.all` koristan je za neovisne operacije, ali ne jamči transakciju niti poništava već izvršene operacije.

<div style="page-break-before: always;"></div>

## 2. Napredniji JavaScript

<div style="page-break-before: always;"></div>

### 2.1 Dohvat podataka

Klijent je onaj koji traži podatke, poslužitelj onaj koji odgovara. Kao kada pitaš agenciju za rezervaciju. HTTP status 200 obično znači uspješan odgovor, 404 da traženi resurs nije pronađen, 500 pogrešku poslužitelja. Čak i odgovor 200 može sadržavati poslovnu grešku, pa treba provjeriti i sadržaj.

Za sljedeću vježbu napravi `rezervacije.json` u istoj mapi kao testni HTML, s ovim sadržajem:

```json
[{"id":"TEST-1","cijena":840}]
```

Nakon definiranja funkcije iz primjera ispod pozovi `dohvatiRezervacije().then(console.log).catch(console.error)` u testnoj stranici.

HTTP povezuje klijenta i poslužitelj. GET obično čita podatke, POST šalje podatke radi obrade. Fetch vraća Promise s objektom Response. HTTP 404 ili 500 ne odbacuju automatski Promise, zato provjeravamo `response.ok`.

```js
async function dohvatiRezervacije() {
    const response = await fetch('./rezervacije.json');
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Očekivano je polje');
    return data;
}
```

Primjer pretpostavlja lokalni HTTP poslužitelj i datoteku koja sadrži JSON polje. U Apps Scriptu serverski dohvat koristi `UrlFetchApp`, dok HTML Service može koristiti `google.script.run` za pozivanje serverskih funkcija. To nisu identični API-ji. CORS, autentifikacija i autorizacija moraju biti riješeni na odgovarajućem sloju; tajni ključevi ne smiju biti u javnom JS-u.

<div style="page-break-before: always;"></div>

### 2.2 Formiranje JSON-a

JSON je poput standardiziranog obrasca koji dvije aplikacije mogu razmijeniti. `stringify` pretvara JS vrijednost u tekst, `parse` čita JSON tekst i pretvara ga u JS vrijednost. Ne koristi `eval` za čitanje JSON-a.

JSON je tekstualni format za razmjenu podataka. Za razliku od JS objekta, zahtijeva dvostruke navodnike oko ključeva i tekstualnih vrijednosti, nema komentara ni završnih zareza.

```json
[
    {"id":"TEST-1","sezona":2027,"apartman":1,"depozit":0}
]
```

```js
const r = { id: 'TEST-1', sezona: 2027, depozit: 0 };
const tekst = JSON.stringify(r);
const kopija = JSON.parse(tekst);
console.log(kopija.depozit); // 0
```

JSON ne može izravno predstavljati funkcije, undefined ili BigInt. Datum se često prenosi kao tekst. Sintaktički valjan JSON ne znači da su poslovni podaci valjani: provjeri obvezna polja, tipove, dopuštene statuse i datume.

<div style="page-break-before: always;"></div>

### 2.3 DOM manipulacija

DOM je način na koji JavaScript vidi HTML. Ako je HTML gumb na ekranu, `getElementById` pronalazi taj gumb, a `addEventListener` određuje što će se dogoditi klikom. Ako element ne postoji, `getElementById` vraća `null`. Provjeri ID i redoslijed učitavanja prije nego zaključiš da je greška u poslovnoj logici.

DOM je stablo elemenata dokumenta. `getElementById` dohvaća element prema ID-u, `querySelector` prvi element prema CSS selektoru, a `querySelectorAll` kolekciju odgovarajućih elemenata.

```html
<button id="prikazi">Prikaži rezervaciju</button>
<p id="rezultat"></p>
<script src="script.js" defer></script>
```

```js
const gumb = document.getElementById('prikazi');
const rezultat = document.getElementById('rezultat');
gumb.addEventListener('click', () => {
    rezultat.textContent = 'Rezervacija TEST-1';
    rezultat.classList.add('aktivna');
});
```

`textContent` prikazuje tekst bez interpretacije HTML-a. Ne ubacuj nepouzdane podatke preko `innerHTML`. `createElement`, `append` i `remove` omogućuju dodavanje i uklanjanje elemenata. DOM promjena nije upis u bazu: prikaz i trajna pohrana različite su stvari.

**Vježba:** dodaj drugi gumb koji briše tekst rezultata, a zatim prikaži rezervacije iz JSON datoteke pomoću `createElement`.

<div style="page-break-before: always;"></div>

## 3. Primjeri za StayPilot

**Napomena:** sljedeći kod je edukativni model, ne izvadak iz stvarnog repozitorija. Nazivi polja, statusi i poslovna pravila moraju se uskladiti sa stvarnom specifikacijom prije primjene.

<div style="page-break-before: always;"></div>

### 3.1 Identitet rezervacije

```js
function kljucRezervacije(sezona, voucher) {
    if (!Number.isInteger(sezona) || typeof voucher !== 'string' || !voucher.trim()) {
        throw new Error('Neispravan identitet');
    }
    return JSON.stringify([sezona, voucher.trim()]);
}
console.assert(kljucRezervacije(2026, 'A1') !== kljucRezervacije(2027, 'A1'));
```

Sezona mora doći iz provjerenog poslovnog podatka, ne automatski iz trenutnog datuma. Identitet treba biti stabilan pri ponovljenom uvozu.

<div style="page-break-before: always;"></div>

### 3.2 Preklapanje termina

```js
// Pretpostavka: prethodno validirani ISO datumi YYYY-MM-DD.
function preklapanje(a, b) {
    return a.dolazak < b.odlazak && b.dolazak < a.odlazak;
}
const a = { dolazak: '2027-07-03', odlazak: '2027-07-10' };
const b = { dolazak: '2027-07-10', odlazak: '2027-07-17' };
console.assert(preklapanje(a, b) === false);
```

Dan odlaska ne zauzima sljedeću noć. U stvarnom sustavu provjeri i apartman, status rezervacije, valjanost datuma i pravila sezone. Provjera dostupnosti i upis moraju biti zaštićeni od istodobnih zahtjeva.

<div style="page-break-before: always;"></div>

### 3.3 Nepoznata cijena nije nula

```js
function provjeriCijenu(cijena) {
    if (cijena === null || cijena === undefined) {
        return { ok: false, razlog: 'Nepoznata cijena' };
    }
    if (!Number.isFinite(cijena) || cijena < 0) {
        return { ok: false, razlog: 'Neispravna cijena' };
    }
    return { ok: true, cijena };
}
console.assert(provjeriCijenu(null).ok === false);
console.assert(provjeriCijenu(0).ok === true);
```

Nula je ovdje tehnički valjana vrijednost; dopuštenost besplatnog boravka određuje poslovno pravilo. Nepoznata cijena ne smije automatski postati nula.

<div style="page-break-before: always;"></div>

### 3.4 Debugging i testiranje

Reproduciraj grešku na testnim podacima, zapiši očekivani i stvarni rezultat, pronađi prvi korak u kojem se razlikuju. Koristi `console.log`, breakpointove i pregled pozivnog stoga. Ne ispisuj osobne podatke gostiju ni tajne ključeve. `console.assert` je demonstracija; za automatsku zabranu deploymenta potreban je test runner koji vraća neuspješan izlazni status.

<div style="page-break-before: always;"></div>

## 4. Što treba poboljšati?

<div style="page-break-before: always;"></div>

### 4.1 Natuknice

Ovo je prijedlog provjera, ne novi audit izvornog koda.

- Sezona: provjeriti prijelaz godine, vremensku zonu Europe/Zagreb i odabir odgovarajuće knjige.

- Storno: provjeriti ponovljenu poruku, storno prije potvrde i storno neposredno prije upisa.

- Identitet: provjeriti isti voucher u različitim sezonama.

- Cijene: razlikovati nepoznatu cijenu od nule; provjeriti depozite i doplate.

- No-show: provjeriti dopuštene prijelaze statusa prema specifikaciji.

- Blokade: korisničke bilješke ne smiju zaobići sigurnosnu blokadu.

- Backup: dokazati vraćanje kopije u izoliranom okruženju.

- Observability: povezati zapise jedne operacije identifikatorom, bez osjetljivih podataka.

<div style="page-break-before: always;"></div>

### 4.2 Arhitekturalna i strukturalna bilješka

Predložena logička podjela odgovornosti (ne tvrdnja o postojećoj strukturi):

```text
Gmail / ručni unos
        |
        v
Parser -> normalizacija -> validacija
        |
        v
Poslovna pravila i odluka o upisu
        |
        v
Sloj pohrane / Google Sheets
        |
        v
Kalendar, izvještaji, korisničko sučelje
```

Parser pretvara ulaz u strukturirane podatke. Validacija provjerava oblik i sadržaj. Poslovna logika odlučuje što je dopušteno. Sloj pohrane izvršava upise, a sučelje prikazuje potvrđeni rezultat. Ovisno o stvarnoj arhitekturi, kalendar može biti izvedeni prikaz ili zaseban sinkronizirani sustav; treba definirati izvor istine i postupak usklađivanja.

Čiste funkcije odvoji od operacija koje pišu u Sheets, šalju e-mail ili mijenjaju kalendar. Koristi jasne ugovore između modula. Idempotentnost znači da ponavljanje iste operacije ne stvara dodatne poslovne posljedice. Zaključavanje u Apps Scriptu može pomoći protiv konkurentnih upisa, ali samo ako svi relevantni putevi koriste odgovarajuću zajedničku zaštitu. Više vanjskih servisa ne čini automatski jednu atomsku transakciju.

<div style="page-break-before: always;"></div>

### 4.3 Predloženi plan akcija

| Faza | Aktivnost | Dokaz završetka |

|---|---|---|

| 1 | Utvrditi točnu verziju, specifikaciju i poznate blokade | Popis otvorenih nalaza i reprodukcija |

| 2 | Izolirati testno okruženje i pripremiti kopije | Nema stvarnih poslovnih upisa; provjeren restore |

| 3 | Popraviti kritične greške pojedinačno | Regresijski i negativni testovi |

| 4 | Provjeriti cjelokupan tok rezervacije i storna | Usklađeni podaci u svim relevantnim sustavima |

| 5 | Provjeriti autorizaciju, konkurentnost i logove | Dokumentirani sigurnosni testovi |

| 6 | Pripremiti kontrolirani deployment i rollback | Odobrenje i dokaz povratka prethodne verzije |

Nemoj koristiti produkciju za učenje. Od AI alata traži konkretan diff, objašnjenje uzroka, test koji prije popravka pada i nakon popravka prolazi te popis rizika. Ne prihvaćaj tvrdnju da je aplikacija spremna samo zato što je generiran kod ili zato što nekoliko testova prolazi.

<div style="page-break-before: always;"></div>

## 5. StayPilot: konkretna bilješka iz razvoja R68–R69

**Stanje prema dostupnim izvještajima razgovora „68 Willy – Aplikacija za rezervacije IstriaSun 68”, 22.12.2026.** Ovo nije pregled repozitorija ni novi audit. Izvještaji su povijesni presjek; prije rada provjeri aktualni status u glavnom razgovoru.

| Nalaz | Što znači običnim jezikom | Što treba dokazati |

|---|---|---|

| R68.1: 44 PASS / 1 FAIL; negativni testovi 12/12 | Lokalni kandidat je poboljšan, ali to nije objava | Ponovljivi testovi na točnoj verziji |

| v199: pogrešan odabir sezone pri promjeni sata | Rezervacija može završiti u krivoj knjizi | Ispravna knjiga neovisno o datumu izvršavanja |

| Storno 03.–10.07.2027. na granici upisa | Otkazivanje može stići dok se potvrda obrađuje | Stornirana rezervacija ne postaje aktivna |

| STAYPILOT_PAZNJA / ownerAttention | Bilješka ili ručni pregled ne smiju ukloniti blokadu | Blokada se ne može zaobići |

| R69.2 | Prethodni nalazi zatvoreni lokalno prema izvještaju; odbijeni upis, ručni pregled i rollback ostaju blokade | Dokaz sigurnog ponašanja prije odobrenja |

| T2: 39/36 poziva, ukupno PARTIAL | Odstupanje od očekivanog broja poziva | Objasniti odstupanje i ponoviti odobreni test |

| RC1.2-W | Lokalni razvoj Sandbox pisača i brava za 2027. | Odvojena provjera i odobrenje prije bilo kakvog upisa |

LIVE, MASTER i FIN26 ostaju netaknuti. Testni pozivi i LIVE deployment nisu odobreni. Privremeni ručni postupak V2 prihvaćen je lokalno samo za pregled i evidenciju, ne za upise. Ne otvaraj novi staging račun niti mijenjaj postojeći Sandbox bez provjere aktualnog plana.

<div style="page-break-before: always;"></div>

### 5.1 Zašto se greške ponavljaju?

Nije dovoljno da pojedinačna funkcija radi. Ako parser ispravno pročita storno, ali drugi modul naknadno upiše staru potvrdu, rezultat je i dalje pogrešan. Zato treba pratiti cijeli tok od poruke do knjige, kalendara i izvještaja.

Primjer edukativnog pravila (nije stvarni kod):

```js
function odlukaOUpisu(r) {
    if (r.blokada !== false) return 'HOLD';
    if (r.status !== 'potvrđena') return 'HOLD';
    if (!Number.isInteger(r.sezona)) return 'HOLD';
    return 'KANDIDAT_ZA_PROVJERU';
}
console.log(odlukaOUpisu({blokada:true,status:'potvrđena',sezona:2027})); // HOLD
```

Ovo je samo jedna lokalna provjera. Ne izvršava upis, ne provjerava voucher, dostupnost ni konkurentnost i nije zamjena za stvarnu specifikaciju. Važno je da bilješka operatera ne može sama promijeniti odluku.

<div style="page-break-before: always;"></div>

### 5.2 Kako čitati stvarni kod kad ga otvoriš

U VS Codeu koristi Ctrl+Shift+F i traži `ownerAttention`, `STAYPILOT_PAZNJA`, `getFullYear`, `LockService`, `setValues`, `appendRow`. Prva dva naziva pojavljuju se u izvještajima; ostalo su predloženi pojmovi za pretraživanje, ne potvrđene funkcije projekta. Prati tko poziva funkciju, koje podatke dobiva, što vraća i može li pisati u vanjski sustav. Zapiši naziv datoteke i redak prije predlaganja promjene.

<div style="page-break-before: always;"></div>

### 5.3 Testovi koji stvarno otkrivaju grešku

```js
function test(naziv, uvjet) {
    if (!uvjet) throw new Error('FAIL: ' + naziv);
    console.log('PASS: ' + naziv);
}
test('Nulti depozit ostaje nula', (0 ?? 100) === 0);
test('Sezone su različite', JSON.stringify([2026,'A1']) !== JSON.stringify([2027,'A1']));
```

Ovo su mali testovi jezika, ne StayPilot regresijski testovi. U projektu treba koristiti stvarne funkcije na izoliranim podacima, dokazati da test pada prije popravka i prolazi nakon njega. Za odbijeni upis provjeri da nema djelomične promjene, za ručni pregled da blokada ostaje, a za rollback da se kopija stvarno može vratiti. Testiraj i dvostruku obradu istog događaja.

<div style="page-break-before: always;"></div>

### 5.4 Kako zadati zadatak AI alatu

Model: GPT-6.2 Sol, High reasoning za složenu sigurnosnu analizu; Medium za rutinske lokalne zadatke. Primjer zahtjeva za analizu, bez odobrenja upisa:

> Pregledaj lokalni kandidat i aktualnu specifikaciju. Pronađi sve puteve koji mogu upisati rezervaciju nakon storna ili zaobići blokadu. Navedi datoteku, funkciju, redak, uzrok i minimalan prijedlog popravka. Pripremi negativni test. Ne mijenjaj LIVE, MASTER ni FIN26, ne pozivaj vanjske servise i ne radi deployment. Ako nema dovoljno dokaza, označi nalaz kao nepotvrđen.

<div style="page-break-before: always;"></div>

### 5.5 Mali plan učenja

| Dan | Vježba |

|---|---|

| 1 | Varijable, tipovi, računanje cijena |

| 2 | Funkcije, uvjeti, statusi |

| 3 | Polja, objekti, filtriranje rezervacija |

| 4 | JSON, HTTP, asinkronost |

| 5 | DOM, prikaz i obrada grešaka |

| 6 | Čitanje lokalnog StayPilot koda, bez izmjena |

| 7 | Pisanje izoliranih testova i pregled rezultata |

Ne moraš sve završiti u tjedan dana. Cilj je razumjeti svaki korak prije sljedećeg.

<div style="page-break-before: always;"></div>

## 6. Google Apps Script: od koda do poslovnih podataka

<div style="page-break-before: always;"></div>

### 6.1 Tri okruženja, tri odgovornosti

JavaScript je jezik, a preglednik, Apps Script i Cloudflare Worker su okruženja koja mu daju dodatne mogućnosti. Zamislimo isti automobil na tri različite ceste: pravila upravljanja ostaju slična, ali prometni uvjeti nisu isti. U pregledniku radi DOM, u Apps Scriptu Googleovi servisi, a u Workeru mrežni zahtjevi. Nemoj očekivati da će se svaki primjer moći kopirati iz jednog okruženja u drugo.

| Okruženje | Primjer API-ja | Namjena |
|---|---|---|
| Preglednik | `document`, `fetch` | Sučelje i komunikacija |
| Apps Script | `SpreadsheetApp`, `LockService` | Googleovi servisi |
| Worker | `Request`, `Response`, `fetch` | Obrada HTTP zahtjeva |

Prvo utvrdi gdje se funkcija izvršava. Ako dobiješ `ReferenceError: document is not defined`, možda pokušavaš koristiti preglednički API na poslužitelju. To nije razlog za prepisivanje cijele aplikacije.

<div style="page-break-before: always;"></div>

### 6.2 Čitanje tablice

Google Sheets ima knjigu, radne listove, retke i stupce. `getValues()` vraća dvodimenzionalno polje: svaki element vanjskog polja je jedan redak, a svaki element retka jedna ćelija. U običnom JavaScriptu možemo simulirati takav rezultat bez povezivanja s Googleom.

```js
const redovi = [
  ['Voucher', 'Sezona', 'Depozit'],
  ['TEST-1', 2027, 0],
  ['TEST-2', 2027, 100]
];
const [zaglavlje, ...podaci] = redovi;
const rezervacije = podaci.map(red => ({
  voucher: red[0], sezona: red[1], depozit: red[2]
}));
console.log(rezervacije[0].depozit); // 0
```

Tri točke ovdje prikupljaju preostale retke. `map` pretvara svaki redak u objekt s imenovanim svojstvima. Ako netko promijeni raspored stupaca, fiksni indeksi mogu postati pogrešni. Zato stvarni adapter treba provjeriti zaglavlje i ugovor formata prije obrade.

Primjer isključivo za zasebnu testnu Google knjigu, s ručno unesenim izmišljenim podacima:

```js
function procitajTestnuKnjigu() {
  const knjiga = SpreadsheetApp.getActiveSpreadsheet();
  const list = knjiga.getSheetByName('VJEZBA');
  if (!list) throw new Error('Nedostaje VJEZBA');
  return list.getDataRange().getValues();
}
```

Ova funkcija samo čita. U samostalnom Apps Script projektu aktivna knjiga možda nije dostupna; tada se koristi eksplicitno odabrana testna knjiga. Ne pokreći primjer u StayPilotu. Za upise je potreban zaseban odobren postupak.

<div style="page-break-before: always;"></div>

### 6.3 Datumi i vremenske zone

Datum dolaska predstavlja kalendarski dan, a vrijeme primitka poruke predstavlja trenutak. To nisu isti podaci. `new Date()` daje trenutak izvršavanja, ne poslovnu sezonu rezervacije. `getFullYear()` ovisi o lokalnoj vremenskoj zoni okruženja. Za prikaz trenutka u Istri možeš koristiti `Intl.DateTimeFormat` u pregledniku ili odgovarajući API Apps Scripta.

```js
const trenutak = new Date('2026-12-31T23:30:00Z');
const prikaz = new Intl.DateTimeFormat('hr-HR', {
  timeZone: 'Europe/Zagreb', dateStyle: 'medium',
  timeStyle: 'short'
});
console.log(prikaz.format(trenutak));
```

U Zagrebu je tada već 1. siječnja 2027. Ako se knjiga bira prema trenutnom satu umjesto provjerenoj sezoni rezervacije, isti ulaz može dati različit rezultat prije i poslije ponoći. To je konkretna vrsta greške koju treba testirati. Sezona nije nužno ni godina dolaska ako specifikacija određuje drukčije.

<div style="page-break-before: always;"></div>

### 6.4 Konkurentnost i zaključavanje

Zamisli dva operatera koja istodobno vide slobodan apartman. Obojica mogu pročitati isto stanje, a zatim pokušati upisati rezervaciju. Samo provjera prije upisa nije dovoljna ako se između provjere i upisa stanje može promijeniti.

U Apps Scriptu `LockService` može koordinirati izvršavanja unutar odgovarajućeg opsega. Zaključavanje treba obuhvatiti ponovno čitanje, provjeru i upis. Ne štiti automatski ručne izmjene u Sheetsu ni druge sustave koji ne koriste istu zaštitu. Ako se zaključavanje ne dobije, operacija mora završiti bez neodobrenog upisa. `finally` služi otpuštanju dobivene brave čak i kada nastane greška.

<div style="page-break-before: always;"></div>

## 7. Dodatne tehnike za samostalno čitanje koda

<div style="page-break-before: always;"></div>

### 7.1 Ugniježđeni objekti i opcionalna svojstva

```js
const r = { gost: { ime: 'Test' }, uplata: null };
console.log(r.gost.ime); // Test
console.log(r.uplata?.iznos ?? 'Nepoznato'); // Nepoznato
```

Točka pristupa svojstvu. `?.` zaustavlja pristup ako je vrijednost lijevo null ili undefined. `??` zatim daje zamjensku vrijednost. To je korisno za prikaz, ali ne smije sakriti nedostajuće obvezno polje pri upisu. Ako je iznos obvezan, prijavi grešku umjesto izmišljanja nule.

<div style="page-break-before: always;"></div>

### 7.2 Destrukturiranje i kopiranje

```js
const r = { voucher: 'TEST-1', sezona: 2027, depozit: 0 };
const { voucher, sezona } = r;
const kopija = { ...r, depozit: 100 };
console.log(voucher, sezona); // TEST-1 2027
console.log(r.depozit, kopija.depozit); // 0 100
```

Destrukturiranje izvlači imenovana svojstva. Spread (`...`) kopira površinska svojstva. Ako objekt sadrži drugi objekt, njegova referenca ostaje zajednička. Zato promjena ugniježđenog objekta u kopiji može promijeniti i original. Za poslovne podatke radije izradi jasno definiranu novu strukturu nego neprimjetno mijenjaj ulaz.

<div style="page-break-before: always;"></div>

### 7.3 Moduli i odgovornosti

Modul je skup povezanih funkcija. Primjerice, računanje cijena ne treba znati kako se otvara Google knjiga. U standardnim JavaScript modulima `export` izlaže funkciju, a `import` je uvozi. Apps Script ima drugačiji način organizacije datoteka, pa ovaj primjer vrijedi za standardno modularno okruženje.

```js
// cijene.js
export function cijena(noci, iznos) {
  return noci * iznos;
}
```

```js
// main.js
import { cijena } from './cijene.js';
console.log(cijena(7, 120)); // 840
```

U pregledniku učitaj `main.js` s `<script type="module" src="main.js"></script>` preko lokalnog HTTP poslužitelja. Prednost je što možeš testirati računanje bez pokretanja cijelog sustava. Refaktoriranje znači promjenu strukture uz očuvanje ponašanja; nije isto što i promjena poslovnih pravila.

<div style="page-break-before: always;"></div>

### 7.4 Greške i dijagnostika

| Poruka | Tipičan uzrok |
|---|---|
| SyntaxError | Neispravna sintaksa ili JSON |
| ReferenceError | Nepostojeće ime ili pogrešan doseg |
| TypeError | Operacija nad neprikladnom vrijednošću |
| HTTP 500 | Greška na poslužitelju |

```js
try {
  JSON.parse('{neispravan JSON}');
} catch (error) {
  console.log(error.name); // SyntaxError
}
```

Nemoj samo uhvatiti grešku i nastaviti kao da je operacija uspjela. `catch` mora ili sigurno obraditi problem ili ga proslijediti višem sloju. U poslovnom sustavu zabilježi identifikator operacije, fazu i vrstu greške, ali ne tajne i osobne podatke. Breakpoint u pregledniku omogućuje zaustavljanje izvršavanja i pregled lokalnih varijabli. Step over izvršava trenutnu naredbu, step into ulazi u pozvanu funkciju, a step out izlazi iz nje.

<div style="page-break-before: always;"></div>

### 7.5 Autentifikacija i autorizacija

Autentifikacija odgovara na pitanje tko je korisnik, autorizacija na pitanje što smije učiniti. Skrivanje gumba nije autorizacija: korisnik može pokušati izravno poslati zahtjev. Poslužitelj mora provjeriti ovlasti prije svake zaštićene operacije. Tajni ključevi ne smiju biti u javnim datotekama ni logovima. Validacija na klijentu poboljšava iskustvo, ali serverska validacija štiti podatke.

<div style="page-break-before: always;"></div>

## 8. Radionica: vježbe i rješenja

<div style="page-break-before: always;"></div>

### 8.1 Od jednostavnog izračuna do funkcije

Zadatak: sedam noći po 120 eura, doplata 10 eura po noći, depozit 200 eura. Izračunaj ukupno i preostalo. Najprije napiši na papir što su ulazi i očekivani rezultat.

```js
const noci = 7;
const ukupno = noci * (120 + 10);
const preostalo = ukupno - 200;
console.log(ukupno, preostalo); // 910 710
```

Sada pretvori izračun u funkciju. Za produkciju novac predstavljaj u centima i provjeri dopuštene vrijednosti.

```js
function preostalo(ukupnoCent, depozitCent) {
  if (![ukupnoCent, depozitCent].every(Number.isSafeInteger) ||
      ukupnoCent < 0 || depozitCent < 0) {
    throw new Error('Neispravan iznos');
  }
  return ukupnoCent - depozitCent;
}
console.log(preostalo(91000, 20000)); // 71000
console.log(preostalo(91000, 0)); // 91000
```

Negativan rezultat ovdje predstavlja preplatu, a način njezine obrade treba definirati poslovnim pravilom. Ne pretvaraj je automatski u nulu.

<div style="page-break-before: always;"></div>

### 8.2 Filtriranje rezervacija

Zadatak: iz tri rezervacije izdvoji samo potvrđene, zatim zbroji njihove cijene.

```js
const r = [
  { status: 'potvrđena', cijena: 840 },
  { status: 'stornirana', cijena: 500 },
  { status: 'potvrđena', cijena: 300 }
];
const aktivne = r.filter(x => x.status === 'potvrđena');
const zbroj = aktivne.reduce((s, x) => s + x.cijena, 0);
console.log(zbroj); // 1140
```

`filter` odlučuje što ostaje, `reduce` skuplja rezultat. U stvarnom sustavu najprije provjeri cijene; zbroj nepoznatih vrijednosti ne smije izgledati kao pouzdan financijski izvještaj.

<div style="page-break-before: always;"></div>

### 8.3 Testiranje pravila

Zadatak: napiši funkciju koja prihvaća samo poznate statuse i testiraj nepoznati status. Ovo je pojednostavljen model, ne stvarni popis StayPilot statusa.

```js
function poznatStatus(s) {
  return ['potvrđena', 'stornirana'].includes(s);
}
function test(naziv, uvjet) {
  if (!uvjet) throw new Error('FAIL: ' + naziv);
  console.log('PASS: ' + naziv);
}
test('Potvrda', poznatStatus('potvrđena'));
test('Nepoznat status', !poznatStatus('nepoznato'));
test('Nedostaje status', !poznatStatus(undefined));
```

Negativni test provjerava da sustav odbija ono što ne smije prihvatiti. Regresijski test čuva već popravljenu grešku od ponovnog pojavljivanja. Integracijski test provjerava suradnju modula. End-to-end test prati cijeli poslovni tok. Svaka razina ima svoju svrhu.

<div style="page-break-before: always;"></div>

### 8.4 Završna provjera znanja

1. Zašto `0 || 100` vraća 100, a `0 ?? 100` vraća 0?
2. Koja je razlika između `return` i `console.log`?
3. Zašto `fetch` mora provjeriti `response.ok`?
4. Zašto dva ista vouchera mogu pripadati različitim sezonama?
5. Zašto promjena teksta u DOM-u nije dokaz upisa u knjigu?
6. Što mora dokazati rollback?

**Rješenja:** 1. `||` zamjenjuje falsy vrijednosti, `??` samo null i undefined. 2. Prvi vraća rezultat pozivatelju, drugi ga ispisuje. 3. HTTP greška ne mora odbaciti Promise. 4. Identitet uključuje sezonu prema poslovnom ugovoru. 5. DOM je prikaz, ne trajna pohrana. 6. Da se prethodno ispravno stanje stvarno može vratiti i provjeriti, uključujući relevantne povezane sustave.

<div style="page-break-before: always;"></div>

## 9. Izvori i daljnje učenje

- Nikola Tanković, Luka Blašković i Alesandro Žužić, **Programiranje u skriptnim jezicima**, Fakultet informatike u Puli, materijal ažuriran 2. 8. 2024. Poglavlja [1] osnove (str. 1–18), [2] funkcije i kontrolne strukture (19–56), [3] objekti i polja (57–102), [4] ugniježđene strukture i napredne funkcije (103–167), [5] DOM, JSON i asinkrono programiranje (168–240).

- Marijn Haverbeke, [Eloquent JavaScript, 4. izdanje (2024)](https\\://eloquentjavascript.net/). Preporučena poglavlja za dodatno čitanje: 1–5 (jezik i podaci), 8 (greške), 10–11 (moduli i asinkronost), 14–15 (DOM i događaji), 18 (HTTP i forme). Preporučena literatura iz prethodne verzije vodiča; ovaj vodič nije prijevod knjige.

- Praktični primjeri i plan provjera napisani su posebno za ovaj vodič; nisu potvrđeni izvatci ni rezultati testiranja StayPilota.
