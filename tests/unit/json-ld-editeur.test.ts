import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readFileSync } from "node:fs";

// Le nœud éditeur des données structurées doit rester la même entité que sur allianceconsultants.net.
const read = (rel: string) => readFileSync(new URL(`../../${rel}`, import.meta.url), "utf8");
const jsonLd = read("src/components/json-ld.tsx");
const site = read("src/lib/site.ts");
const llms = read("src/app/llms.txt/route.ts");

describe("identité de l'éditeur", () => {
  it("déclare l'identifiant d'entité, la raison sociale et l'année de création de l'éditeur", () => {
    assert.match(site, /publisherEntityId: "https:\/\/allianceconsultants\.net#organization"/);
    assert.match(site, /publisherLegalName: "Alliance Computer Consultants"/);
    assert.match(site, /publisherFounded: "2003"/);
  });

  it("liste les quatre profils officiels de l'éditeur", () => {
    for (const url of [
      "https://www.linkedin.com/company/alliance-consultants-rci/",
      "https://www.facebook.com/ACC225",
      "https://www.youtube.com/@Envol_IA",
      "https://x.com/acc_225",
    ]) {
      assert.ok(site.includes(url), url);
    }
  });

  it("émet le nœud éditeur avec cet identifiant et ces attributs", () => {
    assert.match(jsonLd, /const PUBLISHER_ID = legal\.publisherEntityId;/);
    assert.match(jsonLd, /legalName: legal\.publisherLegalName/);
    assert.match(jsonLd, /foundingDate: legal\.publisherFounded/);
    assert.match(jsonLd, /sameAs: legal\.publisherProfiles/);
  });

  it("garde la référence parentOrganization vers l'éditeur et le sameAs propre à CliniquePro", () => {
    assert.match(jsonLd, /parentOrganization: \{ "@id": PUBLISHER_ID \}/);
    assert.match(jsonLd, /sameAs: \[social\.facebook\]/);
  });

  it("présente la raison sociale et l'année dans llms.txt", () => {
    assert.match(llms, /raison sociale : \$\{legal\.publisherLegalName\}/);
    assert.match(llms, /créée en \$\{legal\.publisherFounded\}/);
  });
});

describe("adresse postale publiée", () => {
  it("déclare la rue et la boîte postale exactes dans site.ts, sans code postal inventé", () => {
    assert.match(site, /streetAddress: "23 BP 880 Abidjan 23"/);
    assert.match(site, /postOfficeBoxNumber: "23 BP 880"/);
    assert.match(site, /locality: "Abidjan"/);
    assert.match(site, /country: "CI"/);
    assert.doesNotMatch(site, /postalCode: "/);
  });

  it("émet la boîte postale dans le PostalAddress des données structurées", () => {
    assert.match(jsonLd, /postOfficeBoxNumber: contact\.address\.postOfficeBoxNumber/);
    assert.match(jsonLd, /addressLocality: contact\.address\.locality/);
    assert.match(jsonLd, /addressCountry: contact\.address\.country/);
  });

  it("affiche l'adresse complète sur le contact, à propos, le pied de page et llms.txt", () => {
    const contactPage = read("src/app/contact/page.tsx");
    const aPropos = read("src/app/a-propos/page.tsx");
    const finalCta = read("src/components/final-cta.tsx");
    assert.match(site, /postalLine: "23 BP 880 Abidjan 23, Côte d'Ivoire"/);
    assert.match(contactPage, /contact\.postalLine/);
    assert.match(aPropos, /Adresse : \{contact\.postalLine\}/);
    assert.match(finalCta, /\{contact\.postalLine\}/);
    assert.match(llms, /contact\.postalLine/);
  });
});
