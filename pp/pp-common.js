/* BMAI Proof Packet: shared settings and helpers */
var PP_API = 'https://script.google.com/macros/s/AKfycbw6P8x4tDr6NBC34pXgy-E64o-nuPpNptV7XxCzabeIgaeL9UXkw-1ILmgoF2gSCzwE3Q/exec';
var PP_PIECES = [
  { k: 'build', name: 'My strongest build', hint: 'What it is and the problem it solves, in one line.', files: true,
    fields: [['title', 'What is it called?', 'text'], ['problem', 'What problem does it solve, and for whom? One line.', 'area'], ['link', 'Link to it (optional)', 'url']] },
  { k: 'workflow', name: 'A workflow I automated', hint: 'What it took before, and what it takes now.', files: true,
    fields: [['before', 'Before: what did this task take? Time, steps, hassle.', 'area'], ['after', 'Now: what does it take with AI?', 'area'], ['link', 'Link to the template or prompt (optional)', 'url']] },
  { k: 'judgment', name: 'A judgment call', hint: 'Something AI got wrong that I caught, and how.', files: true,
    fields: [['wrong', 'What did AI get wrong?', 'area'], ['caught', 'How did you catch it? Which VERIFY step?', 'area']] },
  { k: 'rules', name: 'My five rules for AI', hint: 'Your rules from page 16, sharpened after Saturday.', files: false,
    fields: [['r1', 'What I will never paste', 'text'], ['r2', 'What I always check', 'text'], ['r3', 'What I always disclose', 'text'], ['r4', 'When I stop and ask a human', 'text'], ['r5', 'What I do when AI gets it wrong', 'text']] },
  { k: 'builds', name: 'What I built, and what I learned', hint: 'Apps, sites or tools you made, each with a short reflection. Up to 3.', files: true,
    fields: [['n1', 'Build 1: what is it called?', 'text'], ['l1', 'Build 1: link (optional)', 'url'], ['w1', 'Build 1: what does it do, and for whom?', 'area'], ['u1', 'Build 1: which tool did you use?', 'text'], ['d1', 'Build 1: what would you do differently?', 'text'],
      ['n2', 'Build 2: what is it called? (optional)', 'text'], ['l2', 'Build 2: link', 'url'], ['w2', 'Build 2: what does it do?', 'area'], ['u2', 'Build 2: tool', 'text'], ['d2', 'Build 2: what would you do differently?', 'text'],
      ['n3', 'Build 3: what is it called? (optional)', 'text'], ['l3', 'Build 3: link', 'url'], ['w3', 'Build 3: what does it do?', 'area'], ['u3', 'Build 3: tool', 'text'], ['d3', 'Build 3: what would you do differently?', 'text']] },
  { k: 'pitch', name: 'My AI elevator pitch', hint: 'Thirty seconds on who you are and how you use AI with intention.', files: true,
    fields: [['pitch', 'Your 30-second pitch, written out', 'area'], ['video', 'Video link (optional, or upload a short video below)', 'url']] },
  { k: 'counts', name: 'Why it counts', hint: 'Your badge link and your Google certificate progress.', files: true,
    fields: [['google', 'Google AI Professional Certificate: courses finished so far (0 to 8)', 'text'], ['cert', 'Google certificate link (when you earn it)', 'url'], ['badge', 'BMAI badge link (added at graduation)', 'url']] },
  { k: 'cast', name: 'My cast', hint: 'Which tool plays each role for you, and why you chose it.', files: false,
    fields: [['t1', 'The All-Rounder: my tool', 'text'], ['w1', 'Why', 'text'], ['t2', 'The Editor: my tool', 'text'], ['w2', 'Why', 'text'], ['t3', 'The Researcher: my tool', 'text'], ['w3', 'Why', 'text'], ['t4', 'The Office Assistant: my tool', 'text'], ['w4', 'Why', 'text']] }
];
var PP_STATUS = {
  todo: ['To do', '#eeeae3', '#545455', '#eeeae3', '#545455'],
  draft: ['Draft', '#eeeae3', '#3a3530', '#c9c2b6', '#14110f'],
  submitted: ['In review', '#fff3cc', '#5c4300', '#ffbb00', '#14110f'],
  changes: ['Changes asked', '#f6dcdc', '#4a2023', '#4a2023', '#ffffff'],
  approved: ['Approved', '#d8efe8', '#0b4f41', '#0f6b58', '#ffffff']
};
function ppCall(fn, args) {
  return fetch(PP_API, { method: 'POST', credentials: 'omit', body: JSON.stringify({ fn: fn, args: args || [] }) })
    .then(function (r) { return r.json(); })
    .then(function (j) { if (!j.ok) throw new Error(j.e || 'Something went wrong'); return j.r; });
}
function ppEsc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function ppStore(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
function ppDownload(f) {
  var bin = atob(f.b64), u8 = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  var url = URL.createObjectURL(new Blob([u8], { type: f.mime }));
  var a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener';
  if (!/^image\/|pdf$/.test(f.mime)) a.download = f.name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
}
