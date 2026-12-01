/* =====================================================================
   MOST-PINN · NEWS, EVENTS AND SECONDMENTS
   ---------------------------------------------------------------------
   HOW TO ADD SOMETHING
     1. Put its photos in the folder content/news_events/photos/
     2. Copy the TEMPLATE block below, paste it right after the line
        "MOSTPINN.items = [", and fill it in. (New items go on top.)

   The website decides by itself where to show each item:
     - "Upcoming and in progress" until its end date has passed,
       then "Latest". Items of type `News` always go to "Latest".
     - Announcing a secondment here does NOT add it to the Secondments
       section: completed secondments go in content/secondments/secondments.js

   RULES: values between backticks ` `, a comma at the end of each line,
   dates as YYYY-MM-DD, an empty line between paragraphs of "text".
   Do not use the backtick character inside the texts.

   ---------------- TEMPLATE (copy from { to }, ) ----------------
  {
    type:    `Event`,               // News, Event, Workshop, Fortnight, Conference or Secondment
    title:   `Title in English`,
    start:   `YYYY-MM-DD`,
    end:     `YYYY-MM-DD`,          // optional: last day
    place:   `City, Country`,       // for secondments: the host city
    who:     ``,                    // secondments only: Name Surname (HOME INSTITUTION)
    from:    ``,                    // secondments only: home institution, e.g. POLITO
    to:      ``,                    // secondments only: host institution, e.g. BCAM
    task:    ``,                    // optional, e.g. T1.1
    photos:  [`photo-name.jpg`],    // files in content/news_events/photos/ ; [] if none
    caption: ``,                    // optional photo caption
    link:    ``,                    // optional web link
    summary: `One or two sentences shown on the card.`,
    text: `
Full text. Leave an empty line between paragraphs.
`,
  },
   ===================================================================== */

MOSTPINN.items = [

  {
    type:    `Secondment`,
    title:   `Vincenzo Nava starts the work on mooring-line monitoring at BCAM`,
    start:   `2026-12-02`,
    end:     `2026-12-06`,
    place:   `Bilbao`,
    who:     `Vincenzo Nava (POLITO)`,
    from:    `POLITO`,
    to:      `BCAM`,
    task:    `T1.1`,
    photos:  [`2026-12-02_nava-bcam.jpg`],
    caption: `BCAM – Basque Center for Applied Mathematics, Bilbao`,
    link:    ``,
    summary: `Project coordinator Vincenzo Nava visits the Basque Center for Applied Mathematics in Bilbao to work on Task 1.1 of MOST-PINN with the BCAM team.`,
    text: `
From 2 to 6 December 2026, Vincenzo Nava, Associate Professor at Politecnico di Torino and coordinator of MOST-PINN, is visiting BCAM – Basque Center for Applied Mathematics in Bilbao, hosted by Ana Fernández-Navamuel, leader of WP5.

The visit is devoted to Task T1.1, “SHM of mooring lines of FOWTs: problem definition and data generation and collection”. Together with the BCAM team, Vincenzo will define the goals of the structural health monitoring of mooring lines in floating offshore wind turbines and plan how the data used in the project will be generated and collected.

This is the first research stay of MOST-PINN.
`,
  },

  {
    type:    `Secondment`,
    title:   `Pablo Herrera starts a secondment at PUCV in Chile`,
    start:   `2026-12-01`,
    end:     `2027-01-12`,
    place:   `Valparaíso`,
    who:     `Pablo Herrera (BCAM)`,
    from:    `BCAM`,
    to:      `PUCV`,
    task:    ``,
    photos:  [`logo_IMA_PUCV.png`],
    caption: ``,
    link:    ``,
    summary: `Pablo Herrera, researcher at BCAM, spends six weeks at the Institute of Mathematics of the Pontificia Universidad Católica de Valparaíso, one of the associated partners of MOST-PINN.`,
    text: `
From 1 December 2026 to 12 January 2027, Pablo Herrera, researcher at BCAM – Basque Center for Applied Mathematics, is on secondment at the Institute of Mathematics of the Pontificia Universidad Católica de Valparaíso (PUCV), in Chile.

PUCV is one of the three Latin American associated partners of MOST-PINN, and hosts secondments of European researchers within the project.
`,
  },

  {
    type:    `News`,
    title:   `The MOST-PINN website is online`,
    start:   `2026-12-01`,
    end:     ``,
    place:   ``,
    who:     ``,
    from:    ``,
    to:      ``,
    task:    ``,
    photos:  [],
    caption: ``,
    link:    ``,
    summary: `The new website of MOST-PINN reports the secondments, events and results of the network.`,
    text: `
MOST-PINN, Monitoring Offshore Structures using Physics-Informed Neural Networks, is a Marie Skłodowska-Curie Staff Exchanges project bringing together ten institutions from Europe and Latin America.

This website reports the research stays, Fortnight events, workshops and results of the network.
`,
  },

];
