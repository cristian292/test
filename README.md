# Un colț doar al nostru

Site static în română, fără instalare, build, fonturi externe, tracking sau biblioteci de rețea.

## Deschidere
Deschide `index.html` în browser. Păstrează cele patru fișiere ale site-ului împreună:
- index.html — structura și textele de pe pagina principală
- style.css — aspectul și adaptarea pentru telefon
- mesaje.js — cele șase mesaje, scrisoarea și semnătura
- script.js — interacțiunile și cerul animat

## Personalizare
Textele sunt EXEMPLE, nu amintiri reale despre voi. Editează `mesaje.js` înainte de publicare: `semnatura`, titlurile, mesajele și scrisoarea. Păstrează coordonatele și cele șase stele pentru a se alinia cu liniile desenate. Pentru textele de la intrare și de pe pagina principală, editează `index.html`.

Textele lungi sunt între backticks (`). Nu introduce un backtick neescapat în interiorul lor. Diacriticele și rândurile noi sunt acceptate. Progresul stelelor este numai pentru vizita curentă; reîncărcarea îl resetează.

## GitHub Pages
1. Creează un repository și încarcă în rădăcina lui `index.html`, `style.css`, `mesaje.js`, `script.js` și `.nojekyll`. Fișierul index.html nu trebuie să fie într-un subfolder.
2. Deschide Settings → Pages.
3. La Build and deployment → Source selectează Deploy from a branch.
4. Selectează branch-ul main (sau cel în care ai pus fișierele), folderul /(root), apoi Save.
5. După publicare, adresa apare în pagina de setări Pages.

Sursa pașilor: documentația oficială GitHub, „Configuring a publishing source for your GitHub Pages site”.

Nu e nevoie să publici folderul tests sau capturile PNG. Nu s-a făcut nicio publicare automată.

## Intimitate
Titlul este romantic, nu o promisiune de acces privat. Site-ul nu are autentificare. Cine primește adresa poate citi mesajele; într-un repository public se poate citi și sursa. Nu include adrese, date sensibile, fotografii intime sau lucruri pe care nu vreți să le faceți publice. Un ecran cu parolă implementat doar în JavaScript nu ar proteja aceste fișiere.

## Verificare
Testele Playwright au fost rulate pe Chromium: intrare, deschiderea mesajelor, închidere cu Escape și buton, progres, scrisoare și dimensiuni desktop/telefon. Desenul decorativ respectă prefers-reduced-motion; animația se oprește când fila este ascunsă. Butoanele pot fi utilizate cu tastatura.

Testele necesită separat Node.js, pachetul playwright și Chromium la /bin/chromium:
`node tests/site.cjs`
Acestea sunt dependențe doar de dezvoltare, nu de publicare.
