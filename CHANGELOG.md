# Istorija izmena

Stare verzije (1 do 16) nisu sačuvane kao posebni commitovi; ovo je pregled onoga što je ušlo u aplikaciju do sada.

## Verzija 32
- Tamna tema ponovo koristi stare zelene boje; svetla ostaje indigo
- U obe teme: male oznake su opet velikim slovima, vraćena je stara traka tajmera za pauzu, a obojene tačke uz šablone i vežbe su uklonjene
- Strelice i × na karticama vežbi u aktivnom treningu su vidljiviji: jača boja, nešto veće ikonice i tanak okvir

## Verzija 31
- Novi izgled u stilu `/graph`: indigo umesto zelene, svetla indigo pozadina, bele kartice sa blagom senkom, font Inter
- Tamna tema koristi iste boje kao `/graph`; tema i dalje prati podešavanje telefona
- Obojene tačke uz šablone i vežbe, „Ova nedelja“ u dve pločice, istaknut današnji šablon, obojena površina ispod linije u Napretku
- Font se učitava sa sopstvenog servera, ne sa Google Fonts
- Ikonica u tabu browsera je indigo umesto zelene (i na `/graph`)

## Verzija 30
- Grafikon `/graph`: „Dips telesna kg“ i „Max asistencija kg“ su spojeni u jedno polje „Telesna težina (kg)“ (podrazumevano 91), koje važi za Dips i Assisted Pull Up

## Verzija 29
- Grafikon `/graph` se otvara sa vežbama poslednjeg treninga i prikazom „% rasta od 1. izvođenja“
- Telesna težina za Dips i maksimalna asistencija za Assisted Pull Up su podrazumevano 91 kg

## Verzija 28
- Nova stranica `/graph`: uporedni grafikon napretka svih vežbi (bodovi, % rasta, apsolutno); otvara se dugmetom „Uporedni grafikon svih vežbi“ u tabu Napredak
- Grafikon sam učitava treninge iz baze pri otvaranju i osvežava se na 60 s, bez ručnog učitavanja fajla; izabrane vežbe i podešavanja ostaju posle osvežavanja

## Verzija 27
- Incline Dumbbell Bench Press ima nivoe (1RM po bučici): Beginner 16, Novice 24, Intermediate 33, Advanced 44, Elite 56 kg

## Verzija 26
- Predlozi pri dodavanju vežbe (trening, novi šablon, izmena šablona): posle 2 slova nudi do 3 postojeće vežbe; prvo one koje počinju unetim slovima, pa one koje ih sadrže, abecedno; vežbe koje su već dodate se ne nude
- U treningu jedan dodir na predlog dodaje vežbu sa serijama iz poslednjeg treninga (ako ga nema, iz šablona); u šablonu predlog popunjava kilažu i ponavljanja iz najlakše serije poslednjeg treninga
- Naziv vežbe ne zavisi od velikih slova, kvačica i razmaka: „pec DECK“ i „Pec deck“, „Cucanj“ i „Čučanj“ su ista vežba, a ukucan naziv preuzima postojeći oblik; ista vežba se ne može dodati dvaput
- Kilaža i ponavljanja vežbe su ista u svim šablonima: izmena ili dodavanje vežbe u jednom šablonu prenosi vrednosti u ostale šablone sa tom vežbom
- Šabloni čuvaju kilažu kao broj, kao i treninzi (postojeći šabloni se jednom sami ujednače); prikaz je uvek sa zarezom

## Verzija 25
- Aplikacija ima ikonicu u tabu browsera (favicon): bela bučica na zelenoj pozadini

## Verzija 24
- Podsetnik „Prošli put“ tokom treninga ima razmake oko „×“: „12,5kg × 7“ umesto „12,5kg×7“

## Verzija 23
- Serije u Istoriji, Napretku i podsetniku „Prošli put“ prikazuju jedinicu: „55kg × 7“ umesto „55 × 7“

## Verzija 22
- Pregled šablona prikazuje kilažu i ponavljanja svake vežbe (npr. „50kg × 7“) umesto serija × ponavljanja, jer je serija uvek 3; za Dips i vežbe bez kilaže samo broj ponavljanja

## Verzija 21
- Tajmer pauze ostaje posle odlaska sa stranice ili ponovnog učitavanja (npr. dugme Home u Chrome-u) i nastavlja da odbrojava
- Pauza koja je istekla dok stranica nije bila otvorena prikazuje se kao „Pauza prošla“, bez zvuka

## Verzija 20
- Zapis koji server odbije više ne blokira slanje ostalih izmena; pojavljuje se poruka, a zapis ostaje samo na uređaju
- Server i aplikacija proveravaju oblik serija (kg i ponavljanja), pa pokvaren zapis ne može da obori prikaz
- Vrednosti serija se u Istoriji i Napretku prikazuju bezbedno (kao tekst)

## Verzija 19
- Sinhronizacija preko sopstvenog servera (Cloudflare Worker + D1, zaštita Cloudflare Access): isti treninzi, šabloni i podešavanja na svim uređajima
- Promene se čuvaju u redu za slanje dok server ne potvrdi; podaci koji postoje samo na uređaju šalju se na server; obrisano na jednom uređaju briše se i na ostalima
- Oznaka stanja čuvanja u zaglavlju
- Izvoz u fajl radi i van Claude-a

## Verzija 18
- Ispravan prikaz srpskih slova i prikaz na telefonu kada se stranica otvara van Claude-a (doctype, UTF-8, viewport)

## Verzija 17
- Izvoz i uvoz podataka (treninzi i šabloni) u JSON fajl

## Verzije 1 do 16
- Početna PWA aplikacija: beleženje serija, šabloni, istorija, grafici, tajmer pauze
- Tri šablona sa početnim težinama (Ponedeljak PUSH, Sreda MIX, Petak PULL), uvek 3 serije
- Zasebna kartica sa štopericom (krugovi)
- Premeštanje kartica vežbi, skupljanje i spuštanje završenih vežbi na dno
- Tema „Šuma" (zelena, tamna), manje kartice i font
- Tajmer pauze: crven ispod nule, upozorenje u poslednjih 10 s, deblja traka, posebna kartica
- Polje za ponavljanja uz težinu (jedna vrednost za sve serije), izmena težine i ponavljanja u šablonima
- Čuvanje podataka u nalogu (db), sa lokalnom kopijom na uređaju
- Isticanje samo prve vežbe na vrhu
- Napredak: nivoi vežbi (Beginner do Elite) iz referentne 1RM tabele, pregled nivoa
- Dips: nivo iz procenjenog maksimuma ponavljanja (3×6, prve dve serije oko 85%, poslednja do otkaza)
