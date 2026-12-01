/* =====================================================================
   MOST-PINN · PARTNERS, PRINCIPAL INVESTIGATORS AND TEAM MEMBERS
   ---------------------------------------------------------------------
   Photos are stored in content/people/ . Write only the file name,
   e.g.  photo: `nava.jpg`,   Leave `` empty to show the initials.
   To add a team member, copy one line of "team" and change it.
   ORDER: coordinator first, then work-package leaders (WP1 ENSAM, WP2 BSC,
   WP3 UPV/EHU, WP4 UTHESSALY, WP5 BCAM), then the industrial partner and the
   associated partners in task order (T2.2 CONICET, T3.1 UNAL, T3.2 PUCV).

   ORDER: the website shows the partners in the order of this list.
   Beneficiaries: coordinator first, then by work package led (WP1 to WP5),
   then the industrial partner. Associated partners: by task led (T2.2, T3.1, T3.2).
   ===================================================================== */

MOSTPINN.partners = [
  {
    acronym: `POLITO`, name: `Politecnico di Torino`, city: `Turin`, country: `Italy`,
    status: `Beneficiary`, coordinator: true, web: `https://www.polito.it`,
    pi: `Vincenzo Nava`, position: `Associate Professor, DIATI`, email: `vincenzo.nava@polito.it`, photo: `nava.jpg`,
    role: `Project coordinator. Leads WP6 (management).`,
    note: `Expert in offshore renewable energy and applications of AI, with 12 years at TECNALIA and BCAM before joining POLITO.`,
    team: [
      { name: `Sofia Fellini`, role: `Assistant Professor, fluid mechanics`, photo: `` },
      { name: `Luca Brandt`,   role: `Full Professor, multiphase turbulence`, photo: `` },
    ],
  },
  {
    acronym: `ENSAM`, name: `Arts et Métiers (ENSAM)`, city: `Paris`, country: `France`,
    status: `Beneficiary`, web: `https://artsetmetiers.fr`,
    pi: `Francisco Chinesta`, position: `Professor of Computational Physics`, email: `francisco.chinesta@ensam.eu`, photo: `chinesta.jpg`,
    role: `Leads WP1 (SHM assessment of ORE structures).`,
    note: `Model order reduction and physics-informed machine learning, combined in the Hybrid Twin concept.`,
    team: [
      { name: `Beatriz Moya`, role: `Associate Professor, physics-enhanced machine learning`, photo: `` },
    ],
  },
  {
    acronym: `BSC`, name: `Barcelona Supercomputing Center`, city: `Barcelona`, country: `Spain`,
    status: `Beneficiary`, web: `https://www.bsc.es`,
    pi: `David Modesto`, position: `Research Scientist`, email: `david.modesto@bsc.es`, photo: `David Modesto.png`,
    role: `Leads WP2 (real-time adaptive control).`,
    note: `Technical coordinator of the Dual-use Technologies group at BSC, leading its Artificial Intelligence line.`,
    team: [
      { name: `Josep de la Puente`, role: `Head of the Wave Phenomena Group`, photo: `` },
      { name: `Andrea Riaño`,       role: `Postdoctoral researcher`,          photo: `` },
      { name: `Carlos Cano`,        role: `Postdoctoral researcher`,          photo: `` },
    ],
  },
  {
    acronym: `UPV/EHU`, name: `University of the Basque Country`, city: `Leioa`, country: `Spain`,
    status: `Beneficiary`, web: `https://www.ehu.eus`,
    pi: `David Pardo`, position: `Ikerbasque Research Professor`, email: `dzubiaur@gmail.com`, photo: `pardo.jpg`,
    role: `Leads WP3 (PINNs for forward and inverse problems).`,
    note: `Numerical methods and deep learning for forward and inverse problems governed by PDEs.`,
    team: [
      { name: `Judit Muñoz-Matute`, role: `Ramón y Cajal and Ikerbasque Research Fellow`, photo: `` },
      { name: `Javier Del Ser`,     role: `Distinguished Research Scientist, AI`,          photo: `` },
    ],
  },
  {
    acronym: `UTHESSALY`, name: `University of Thessaly`, city: `Volos`, country: `Greece`,
    status: `Beneficiary`, web: `https://www.uth.gr`,
    pi: `Costas Papadimitriou`, position: `Professor`, email: `costaspapadi@gmail.com`, photo: `papadimitriou.jpg`,
    role: `Leads WP4 (uncertainty treatment and explainability).`,
    note: `Uncertainty quantification, Bayesian inference, structural dynamics and digital twins.`,
    team: [
      { name: `Konstantinos Ampountolas`, role: `Professor, automatic control and optimisation`, photo: `ampountolas.jpg` },
    ],
  },
  {
    acronym: `BCAM`, name: `Basque Center for Applied Mathematics`, city: `Bilbao`, country: `Spain`,
    status: `Beneficiary`, web: `https://www.bcamath.org`,
    pi: `Ana Fernández-Navamuel`, position: `Postdoctoral researcher`, email: `afernandez@bcamath.org`, photo: `fernandez-navamuel.jpg`,
    role: `Leads WP5 (communication, exploitation and dissemination).`,
    note: `Deep learning for structural health monitoring of bridges and offshore wind energy systems.`,
    team: [
      { name: `Matteo Croci`, role: `Ikerbasque Research Fellow, uncertainty quantification`, photo: `` },
      { name: `Pablo Herrera`, role: `Researcher`, photo: `` },
    ],
  },
  {
    acronym: `TECHFEM`, name: `Techfem S.p.A.`, city: `Fano`, country: `Italy`,
    status: `Beneficiary`, web: `https://www.techfem.com/en/`,
    pi: `Emanuel Muraca`, position: `R&D – Innovation BU Director`, email: `e.muraca@techfem.it`, photo: `muraca.jpg`,
    role: `Industrial partner. Leads tasks T1.1 and T1.4.`,
    note: `Engineering company with over forty years in the energy sector, including offshore design.`,
    team: [
      { name: `Luca Mendicino`,  role: `R&D Energy Specialist`, photo: `` },
      { name: `Giorgia Longhini`, role: `Offshore Renewable Energy Engineering Director`, photo: `` },
    ],
  },
  {
    acronym: `CONICET`, name: `Consejo Nacional de Investigaciones Científicas y Técnicas`, city: `Buenos Aires`, country: `Argentina`,
    status: `Associated partner`, web: `https://www.conicet.gov.ar`,
    pi: `Demian García-Violini`, position: `Researcher, University of Quilmes`, email: `ddgv83@gmail.com`, photo: ``,
    role: `Leads task T2.2.`,
    note: `Control systems and control of wave energy converters.`,
    team: [
      { name: `Alejandro D. Otero`, role: `Researcher, University of Buenos Aires`, photo: `otero.jpg` },
    ],
  },
  {
    acronym: `UNAL`, name: `Universidad Nacional de Colombia`, city: ``, country: `Colombia`,
    status: `Associated partner`, web: `https://unal.edu.co`,
    pi: `Manuela Bastidas`, position: `Professor`, email: `mbastidaso@unal.edu.co`, photo: ``,
    role: `Leads task T3.1.`,
    note: `Development of PINNs and adaptive methods for complex PDE problems.`,
    team: [
      { name: `Diego A. Muñoz`, role: `Associate Professor, applied mathematics`, photo: `` },
    ],
  },
  {
    acronym: `PUCV`, name: `Pontificia Universidad Católica de Valparaíso`, city: `Valparaíso`, country: `Chile`,
    status: `Associated partner`, web: `https://www.pucv.cl`,
    pi: `Ignacio Muga`, position: `Full Professor`, email: `ignacio.muga@pucv.cl`, photo: ``,
    role: `Leads task T3.2.`,
    note: `Leader of the IMA Numerics group: residual minimisation and neural stabilisation for PDEs.`,
    team: [
      { name: `Paulina Sepúlveda`, role: `Researcher`, photo: `` },
    ],
  },
];
