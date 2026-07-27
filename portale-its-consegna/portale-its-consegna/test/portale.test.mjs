// Gate di qualità del Portale ITS. Se un controllo fallisce, la pipeline si ferma.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { render, totaleOre } from "../src/build.mjs";

const dati = JSON.parse(readFileSync("data/corsi.json", "utf8"));

test("il catalogo non è vuoto", () => {
  assert.ok(dati.corsi.length > 0, "nessun corso nel catalogo");
});

test("ogni corso ha codice, titolo e ore positive", () => {
  for (const corso of dati.corsi) {
    assert.match(
      corso.codice ?? "",
      /^[A-Z]{3}-[A-Z]{2,3}$/,
      `codice non valido: ${corso.codice}`
    );
    assert.ok((corso.titolo ?? "").length > 2, `titolo mancante per ${corso.codice}`);
    assert.ok(
      Number.isInteger(corso.ore) && corso.ore > 0,
      `ore non valide per ${corso.codice}: ${corso.ore}`
    );
  }
});

test("il totale ore è la somma esatta delle ore dei corsi", () => {
  const atteso = dati.corsi.reduce((acc, corso) => acc + corso.ore, 0);
  assert.equal(totaleOre(dati.corsi), atteso);
});

test("la pagina generata contiene una riga per ogni corso", () => {
  const html = render(dati, "test");
  for (const corso of dati.corsi) {
    assert.ok(html.includes(corso.titolo), `manca il corso ${corso.titolo}`);
    assert.ok(html.includes(`${corso.ore} h`), `mancano le ore di ${corso.codice}`);
  }
});

test("la pagina generata mostra il totale ore corretto", () => {
  const html = render(dati, "test");
  assert.ok(
    html.includes(`${totaleOre(dati.corsi)} h</td>`),
    "totale ore assente o sbagliato"
  );
});

test("nessun segreto finisce nella pagina pubblicata", () => {
  const html = render(dati, "test");
  const sospetti = [
    /AKIA[0-9A-Z]{16}/,
    /password\s*[:=]/i,
    /secret[_-]?key/i,
    /-----BEGIN [A-Z ]*PRIVATE KEY-----/
  ];

  for (const schema of sospetti) {
    assert.ok(!schema.test(html), `stringa sospetta nel sito pubblicato: ${schema}`);
  }
});

test("la CR-1 porta il catalogo a 395 ore", () => {
  assert.equal(totaleOre(dati.corsi), 395);
});
