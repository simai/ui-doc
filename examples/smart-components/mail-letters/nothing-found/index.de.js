const day = 24 * 60 * 60 * 1000;
const ago = (span) => new Date(Date.now() - span).toISOString();
document.getElementById('mail-letters-nothing-found').letters = [
  {id: 'prj_2', title: 'Einladung', at: ago(day), blocks: 4},
  {id: 'prj_3', title: 'Webinar-Ankündigung', at: ago(9 * day), blocks: 11},
];
