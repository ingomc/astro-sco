import logoNormal from "./media/logo_sco_min.png";

// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = "SCO & OGV Oberfüllbach 1963 e.V.";
export const SITE_DESCRIPTION = "Der SCO & OGV Oberfüllbach 1963 e.V. ist ein offener und familiärer Verein, bei dem neben dem sportlichen Betätigung auch das gesellschaftliche Leben eine wichtige Rolle spielt.";

// ===========================================
// LOGO KONFIGURATION
// ===========================================
// Setze auf true für das Winter-Logo mit Schnee
// Setze auf false für das normale Logo
export const USE_WINTER_LOGO = false;

// Logo-Pfade (nicht ändern, außer die Dateien werden umbenannt)
// Über den Build importiert -> Dateiname mit Hash, wird von Vercel 1 Jahr "immutable" gecacht
// (aus /public käme es mit max-age=0 und würde bei jedem Seitenwechsel neu geprüft).
export const LOGO_NORMAL = logoNormal.src;
export const LOGO_WINTER = "/logos/logo_sco_winter.avif";

// ===========================================
// BUEHNENBILD KONFIGURATION
// ===========================================
// Setze auf true für das Winterbild
// Setze auf false für das Sommerbild
export const USE_WINTER_STAGE = false;
