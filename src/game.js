/* ---------------- Corner Rx game logic ---------------- */
(function () {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const SAVE_KEY = 'cornerRx.v1';
  const CATS = [
    ['BG', 'Brand / Generic'], ['CL', 'Drug classes'], ['MOA', 'Mechanisms'], ['AE', 'Adverse effects'],
    ['DDI', 'Interactions'], ['CN', 'Counseling'], ['AD', 'Antidotes'], ['SIG', 'Sig & law'],
    ['KIN', 'Kinetics (PHAR 432)'], ['MB1', 'Microbes \u00B7 Science of microbiology'], ['MB2', 'Microbes \u00B7 Human microbiota'], ['MB3', 'Microbes \u00B7 Killing, growing, microscopy'], ['MB4', 'Microbes \u00B7 Identification and classification'], ['MB5', 'Microbes \u00B7 Immune response'], ['MB6', 'Microbes \u00B7 Vaccines'], ['MB7', 'Microbes \u00B7 Introduction to antibiotics'], ['MB8', 'Microbes \u00B7 Cell structure'], ['MB9', 'Microbes \u00B7 Metabolism, genetics, persistence'], ['MB10', 'Microbes \u00B7 Pathogenesis'], ['MB11', 'Microbes \u00B7 ESKAPE pathogens'], ['MB12', 'Microbes \u00B7 Beta-lactam basics'], ['MB13', 'Microbes \u00B7 Penicillins'], ['MB14', 'Microbes \u00B7 Cephalosporins'], ['MB15', 'Microbes \u00B7 Carbapenems and aztreonam'], ['MB16', 'Microbes \u00B7 Upper respiratory infections'], ['MB17', 'Microbes \u00B7 Staphylococci and streptococci'], ['MB18', 'Microbes \u00B7 Skin infection treatment'], ['MB19', 'Microbes \u00B7 Aminoglycosides'], ['MB20', 'Microbes \u00B7 Macrolides, clindamycin, chloramphenicol'], ['MB21', 'Microbes \u00B7 Tetracyclines, oxazolidinones, streptogramins'], ['MB22', 'Microbes \u00B7 Fluoroquinolones'], ['MB23', 'Microbes \u00B7 Vancomycin, lipoglycopeptides, daptomycin'], ['MB24', 'Microbes \u00B7 Metronidazole, fidaxomicin, urinary agents'], ['MB25', 'Microbes \u00B7 General virology'], ['MB26', 'Microbes \u00B7 Viral pathogenesis'], ['MB27', 'Microbes \u00B7 Herpesviruses and hepatitis'], ['MB28', 'Microbes \u00B7 Medical mycology'], ['MB29', 'Microbes \u00B7 Antifungal agents'], ['MB30', 'Microbes \u00B7 Sexually transmitted infections'], ['MB31', 'Microbes \u00B7 Ear and oral infections'], ['MB32', 'Microbes \u00B7 Bone and joint infections'], ['MB33', 'Microbes \u00B7 GI infections'], ['MB34', 'Microbes \u00B7 Lower respiratory infections'], ['MB35', 'Microbes \u00B7 Urinary tract infections'], ['MB36', 'Microbes \u00B7 Infective endocarditis'], ['MB37', 'Microbes \u00B7 Intra-abdominal infections'], ['MB38', 'Microbes \u00B7 CNS infections and meningitis'], ['MB39', 'Microbes \u00B7 HIV and antiretrovirals'], ['MB40', 'Microbes \u00B7 COVID-19 and influenza antivirals'], ['MB41', 'Microbes \u00B7 Hepatitis, herpes and CMV antivirals'], ['PPE', 'Pharmacy Practice \u00B7 Medication errors and ADRs'], ['PPL', 'Pharmacy Practice \u00B7 Pharmacy law review'], ['PY1', 'Pathophysiology \u00B7 Pituitary and growth hormone'], ['PY2', 'Pathophysiology \u00B7 Thyroid and parathyroid'], ['PY3', 'Pathophysiology \u00B7 Adrenal cortex'], ['PY4', 'Pathophysiology \u00B7 Diabetes and glucose control'], ['PY5', 'Pathophysiology \u00B7 Obesity and appetite'], ['PY6', 'Pathophysiology \u00B7 Male anatomy and spermatogenesis'], ['PY7', 'Pathophysiology \u00B7 Male hormones, erection and disease'], ['PY8', 'Pathophysiology \u00B7 Female anatomy and menstrual cycle'], ['PY9', 'Pathophysiology \u00B7 Pregnancy, menopause and female disease'], ['PY10', 'Pathophysiology \u00B7 Genetics and inheritance'], ['PY11', 'Pathophysiology \u00B7 Pharmacogenomics and genomics'], ['PY12', 'Pathophysiology \u00B7 Diets'], ['PY13', 'Pathophysiology \u00B7 CNS overview and electrophysiology'], ['PY14', 'Pathophysiology \u00B7 Somatosensory system and pain'], ['PY15', 'Pathophysiology \u00B7 Motor system'], ['PY16', 'Pathophysiology \u00B7 Visual system'], ['PY17', 'Pathophysiology \u00B7 Auditory system'], ['PY18', 'Pathophysiology \u00B7 Autonomic nervous system'], ['PY19', 'Pathophysiology \u00B7 Hypertension'], ['PY20', 'Pathophysiology \u00B7 Cardiovascular I: heart and cardiac cycle'], ['PY21', 'Pathophysiology \u00B7 Cardiovascular II: stroke and conduction'], ['PY22', 'Pathophysiology \u00B7 Metabolic diseases in CVD'], ['PHB1', 'Pharmaceutics \u00B7 Drug delivery'], ['PHB2', 'Pharmaceutics \u00B7 Distribution'], ['PHB3', 'Pharmaceutics \u00B7 Excretion'], ['PHB4', 'Pharmaceutics \u00B7 Metabolism'], ['PHB5', 'Pharmaceutics \u00B7 Absorption'], ['PHB6', 'Pharmaceutics \u00B7 Pharmacokinetic concepts'], ['PHC1', 'Pharmaceutics \u00B7 Compounding'], ['PHC2', 'Pharmaceutics \u00B7 Preformulation and formulation'], ['PHC3', 'Pharmaceutics \u00B7 Solutions, suspensions, emulsions'], ['PHC4', 'Pharmaceutics \u00B7 Inhalation'], ['PHC5', 'Pharmaceutics \u00B7 Parenterals'], ['PHC6', 'Pharmaceutics \u00B7 Biologics'], ['PHC7', 'Pharmaceutics \u00B7 Eye, nose, ear'], ['PHD1', 'Pharmaceutics \u00B7 Semisolids'], ['PHD2', 'Pharmaceutics \u00B7 Transdermal'], ['PHD3', 'Pharmaceutics \u00B7 Suppositories and inserts'], ['PHD4', 'Pharmaceutics \u00B7 Modified release'], ['PHD5', 'Pharmaceutics \u00B7 Powders and granules'], ['PHD6', 'Pharmaceutics \u00B7 Capsules and tablets'], ['PHA1', 'Pharmaceutics \u00B7 Drug targets'], ['PHA2', 'Pharmaceutics \u00B7 Ionization'], ['PHA3', 'Pharmaceutics \u00B7 Buffers'], ['PHA4', 'Pharmaceutics \u00B7 Colligative properties'], ['PHA5', 'Pharmaceutics \u00B7 Isotonicity'], ['PHA6', 'Pharmaceutics \u00B7 Solubility'], ['PHA7', 'Pharmaceutics \u00B7 Membrane transport'], ['TOP', 'Weekly drugs'], ['TP3', 'Weekly drugs \u00B7 P3'], ['TP1', 'Weekly drugs \u00B7 P1'], ['B4D', 'Biochem \u00B7 digestion and energy carriers'], ['B4C', 'Biochem \u00B7 pyruvate dehydrogenase and citric acid cycle'], ['B4E', 'Biochem \u00B7 electron transport'], ['B4G', 'Biochem \u00B7 gluconeogenesis and Cori cycle'], ['B4PD', 'Biochem place \u00B7 digestion and energy carriers'], ['B4PC', 'Biochem place \u00B7 citric acid cycle and PDH'], ['B4PE', 'Biochem place \u00B7 electron transport'], ['B4PG', 'Biochem place \u00B7 gluconeogenesis'], ['BIOG', 'Biochemistry \u00B7 transcription and translation'], ['BIO4', 'Biochemistry \u00B7 metabolism and DNA replication'], ['B4X', 'Biochemistry \u00B7 practice exam'], ['PT4Q', 'PharmTox \u00B7 psychiatric and pain drugs question bank'], ['PT4S', 'PharmTox \u00B7 antidepressants, serotonin, pain and stimulants'], ['SG1', 'PharmTox \u00B7 pituitary hormones and GH excess'], ['SG2', 'PharmTox \u00B7 GH deficiency and prolactin'], ['SG3', 'PharmTox \u00B7 reproductive axes and posterior pituitary'], ['SG4', 'PharmTox \u00B7 estrogens and progestogens'], ['SG5', 'PharmTox \u00B7 androgens and gender-affirming therapy'], ['SG6', 'PharmTox \u00B7 calcium, PTH and bone'], ['CALC', 'Calculations'], ['PT3', 'PharmTox \u00B7 adrenergic and CNS drugs'], ['PT3G', 'PharmTox \u00B7 adrenergic and CNS drug practice'], ['PT4', 'PharmTox \u00B7 mania and psychosis drugs'], ['TH3', 'Therapeutics \u00B7 IBD, ulcers, hemorrhoids'], ['ASD', 'Med Chem \u00B7 antiseizure drugs'], ['CHO', 'Med Chem \u00B7 cholinergic drugs'], ['MET3', 'Med Chem \u00B7 metabolism (tap the site)'], ['MCF', 'Med Chem \u00B7 multiple choice and true/false review'], ['MCS', 'Med Chem \u00B7 structures (tap the site, experimental)'], ['EX3', 'Med Chem \u00B7 sedatives, seizure and cholinergic cram set'], ['TH3F', 'Therapeutics \u00B7 IBS, constipation, diarrhea'], ['TH3C', 'Therapeutics \u00B7 Contraceptives'], ['GER', 'Therapeutics \u00B7 Geriatrics'], ['T553', 'Therapeutics III \u00B7 Syllabus topics'], ['HIM', 'Andy \u00B7 Heart failure'], ['MY', 'My studies']
  ];
  const CATNAME = {}; CATS.forEach(c => CATNAME[c[0]] = c[1]);
  /* The Topics menu is built from this table. A new category needs a CATS entry above and a slot in one course here
     (or a new course). Order here is the order on screen. `sched` attaches a weekly drug schedule (WKCFG key). */
  const COURSES = [
    { id: 'core', name: 'Core skills', tag: 'Every year', year: 'all', sem: 'all', cats: ['BG', 'CL', 'MOA', 'AE', 'DDI', 'CN', 'AD', 'SIG', 'CALC', 'HIM'], note: 'The everyday counter questions: names, classes, mechanisms, side effects, interactions, counseling, antidotes, sig and law, calculations, and Andy’s heart failure questions.' },
    { id: 'p443', name: 'PharmTox', code: 'PHAR 443', tag: 'P2', year: 'P2', sem: 'F26', cats: ['PT3', 'PT3G', 'PT4Q', 'PT4S', 'SG1', 'SG2', 'SG3', 'SG4', 'SG5', 'SG6', 'PT4'], groups: [['Adrenergic and CNS drugs', ['PT3', 'PT3G']], ['Psychiatry, pain and stimulants', ['PT4', 'PT4S', 'PT4Q']], ['Endocrine drugs', ['SG1', 'SG2', 'SG3', 'SG4', 'SG5', 'SG6']]], note: 'PharmTox by subject: adrenergic and CNS drugs, psychiatry and pain, and the endocrine drugs.' },
    { id: 'p451', name: 'Therapeutics', code: 'PHAR 451', tag: 'P2', year: 'P2', sem: 'F26', cats: ['TH3F', 'TH3', 'TH3C', 'GER'], groups: [['Gastrointestinal', ['TH3F', 'TH3']], ['Women\u2019s health', ['TH3C']], ['Older adults', ['GER']]], note: 'Gastrointestinal topics, contraception and geriatrics.' },
    { id: 'p421', name: 'Medicinal Chemistry', code: 'PHAR 421', tag: 'P2', year: 'P2', sem: 'F26', cats: ['ASD', 'CHO', 'MET3', 'MCS', 'EX3', 'MCF'], groups: [['Nervous system drugs', ['ASD', 'CHO']], ['Structures and metabolism (tap the site)', ['MET3', 'MCS']], ['Review sets', ['EX3', 'MCF']]], note: 'Antiseizure and cholinergic drugs, then structure and metabolism questions where you tap the site. Review sets mix several topics for cramming.' },
    { id: 'p432', name: 'Clinical Pharmacokinetics', code: 'PHAR 432', tag: 'P2', year: 'P2', sem: 'F26', cats: ['KIN'], note: 'Review questions: select-all-that-apply and true/false questions, no timer. The math problems from the same exams are in the compounding lab (menu > Switch to compounding, then Settings > Compounding pharmacy > Exam math), where you can open the exam equation sheets beside the bench.' },
    { id: 'p2top', name: 'Weekly drugs', code: 'PHAR 443', tag: 'P2', year: 'P2', sem: 'both', cats: ['TOP'], sched: 'p2', nochip: 1, note: 'Weekly drug sheets for PharmTox, one set per week.' },
    { id: 'p1bio', name: 'Biochemistry', tag: 'P1', year: 'P1', sem: 'F26', cats: ['B4D', 'B4PD', 'B4C', 'B4PC', 'B4E', 'B4PE', 'B4G', 'B4PG', 'BIOG', 'BIO4', 'B4X'], groups: [['Digestion and energy carriers', ['B4D', 'B4PD']], ['Citric acid cycle', ['B4C', 'B4PC']], ['Electron transport', ['B4E', 'B4PE']], ['Gluconeogenesis', ['B4G', 'B4PG']], ['Genes and metabolism', ['BIOG', 'BIO4']], ['Review sets', ['B4X']]], note: 'Biochemistry by pathway: digestion, citric acid cycle, electron transport and gluconeogenesis (questions plus drag-and-place pathway cards), then gene expression, metabolism and DNA replication.' },
    { id: 'p1mm', name: 'Microbes and Medicines', tag: 'P1', year: 'P1', sem: 'S27', cats: ['MB1', 'MB2', 'MB3', 'MB4', 'MB5', 'MB6', 'MB7', 'MB8', 'MB9', 'MB10', 'MB11', 'MB12', 'MB13', 'MB14', 'MB15', 'MB16', 'MB17', 'MB18', 'MB19', 'MB20', 'MB21', 'MB22', 'MB23', 'MB24', 'MB25', 'MB26', 'MB27', 'MB28', 'MB29', 'MB30', 'MB31', 'MB32', 'MB33', 'MB34', 'MB35', 'MB36', 'MB37', 'MB38', 'MB39', 'MB40', 'MB41'], groups: [['Exam 1 categories', ['MB1', 'MB2', 'MB3', 'MB4', 'MB5', 'MB6', 'MB7']], ['Exam 2 categories', ['MB8', 'MB9', 'MB10', 'MB11', 'MB12', 'MB13', 'MB14', 'MB15']], ['Exam 3 categories', ['MB16', 'MB17', 'MB18', 'MB19', 'MB20', 'MB21', 'MB22', 'MB23', 'MB24']], ['Exam 4 categories', ['MB25', 'MB26', 'MB27', 'MB28', 'MB29', 'MB30', 'MB31', 'MB32', 'MB33', 'MB34', 'MB35', 'MB36', 'MB37', 'MB38']], ['Final exam categories', ['MB39', 'MB40', 'MB41']]] },
    { id: 'p1path', name: 'Pathophysiology II', tag: 'P1', year: 'P1', sem: 'S27', cats: ['PY1', 'PY2', 'PY3', 'PY4', 'PY5', 'PY12', 'PY10', 'PY11', 'PY8', 'PY9', 'PY6', 'PY7', 'PY13', 'PY14', 'PY15', 'PY16', 'PY17', 'PY18', 'PY19', 'PY20', 'PY21', 'PY22'] },
    { id: 'p1pcs', name: 'Pharmaceutics', code: 'PHAR 331', tag: 'P1', year: 'P1', sem: 'S27', cats: ['PHA1', 'PHA2', 'PHA3', 'PHA4', 'PHA5', 'PHA6', 'PHA7', 'PHB1', 'PHB2', 'PHB3', 'PHB4', 'PHB5', 'PHC1', 'PHC2', 'PHC3', 'PHC4', 'PHC5', 'PHC6', 'PHC7', 'PHD1', 'PHD2', 'PHD3', 'PHD4', 'PHD5', 'PHD6', 'PHB6'], groups: [['Exam 1 categories', ['PHA1', 'PHA2', 'PHA3', 'PHA4', 'PHA5', 'PHA6', 'PHA7']], ['Exam 2 categories', ['PHB5', 'PHB1', 'PHB2', 'PHB3', 'PHB4', 'PHB6']], ['Exam 3 categories', ['PHC1', 'PHC2', 'PHC3', 'PHC4', 'PHC5', 'PHC6', 'PHC7']], ['Final exam categories', ['PHD1', 'PHD2', 'PHD3', 'PHD5', 'PHD6', 'PHD4']]], note: 'Math problems are in the compounding pharmacy.' },
    { id: 'p1prac', name: 'Pharmacy Practice', tag: 'P1', year: 'P1', sem: 'S27', cats: ['PPE', 'PPL'] },
    { id: 'p1top', name: 'Top 300 weekly drugs', short: 'Top 300', tag: 'P1', year: 'P1', sem: 'S27', cats: ['TP1'], sched: 'p1', note: 'Brand, generic and indication for the Top 300, most prescribed first. Starts Jan 12: top 20, 35, 50, 65, 80, 90, 100 and on to 300. Each week adds new drugs and the earlier weeks stay on for review.' },
    { id: 'p3top', name: 'Top 300 weekly drugs', short: 'Top 300', tag: 'P3', year: 'P3', sem: 'F26', cats: ['TP3'], sched: 'p3', note: 'Drug list sheets by system, one set per week.' },
    { id: 'p553', name: 'Therapeutics III', code: 'PHAR 553', tag: 'P3', year: 'P3', sem: 'F26', cats: ['T553'], note: 'Syllabus topics: asthma, COPD, renal, diabetes, gout, migraine, RA and SLE, thyroid, liver, hepatitis, blood pressure, lipids, pain, nutrition, fluids and electrolytes.' },
    { id: 'my', name: 'My studies', tag: 'Yours', year: 'all', sem: 'all', cats: ['MY'], note: 'Decks you wrote or imported from Quizlet. Add and manage them on the My studies tab.' }
  ];
  const CHIP = { MB1: 'Science of microbiology', MB2: 'Human microbiota', MB3: 'Kill, grow, microscopy', MB4: 'Identification and classification', MB5: 'Immune response', MB6: 'Vaccines', MB7: 'Introduction to antibiotics', MB8: 'Cell structure', MB9: 'Metabolism, genetics, persistence', MB10: 'Pathogenesis', MB11: 'ESKAPE pathogens', MB12: 'Beta-lactam basics', MB13: 'Penicillins', MB14: 'Cephalosporins', MB15: 'Carbapenems and aztreonam', MB16: 'Upper respiratory infections', MB17: 'Staphylococci and streptococci', MB18: 'Skin infection treatment', MB19: 'Aminoglycosides', MB20: 'Macrolides, clindamycin, chloramphenicol', MB21: 'Tetracyclines, oxazolidinones, streptogramins', MB22: 'Fluoroquinolones', MB23: 'Vancomycin, lipoglycopeptides, daptomycin', MB24: 'Metronidazole, fidaxomicin, sulfonamides, urinary agents, polymyxins', MB25: 'General virology', MB26: 'Viral pathogenesis and immunity', MB27: 'Herpesviruses and hepatitis viruses', MB28: 'Medical mycology', MB29: 'Antifungal agents', MB30: 'Sexually transmitted infections', MB31: 'Ear and oral infections', MB32: 'Bone and joint infections', MB33: 'GI infections', MB34: 'Lower respiratory infections', MB35: 'Urinary tract infections', MB36: 'Infective endocarditis', MB37: 'Intra-abdominal infections', MB38: 'CNS infections and meningitis', MB39: 'HIV and antiretrovirals', MB40: 'COVID-19 and influenza antivirals', MB41: 'Hepatitis, herpes and CMV antivirals', PPE: 'Medication errors and ADRs', PPL: 'Pharmacy law review', PY1: 'Pituitary and growth hormone', PY2: 'Thyroid and parathyroid', PY3: 'Adrenal cortex', PY4: 'Diabetes and glucose control', PY5: 'Obesity and appetite', PY6: 'Male anatomy and spermatogenesis', PY7: 'Male hormones, erection and disease', PY8: 'Female anatomy and menstrual cycle', PY9: 'Pregnancy, menopause and female disease', PY10: 'Genetics and inheritance', PY11: 'Pharmacogenomics and genomics', PY12: 'Diets', PY13: 'CNS overview and electrophysiology', PY14: 'Somatosensory system and pain', PY15: 'Motor system', PY16: 'Visual system', PY17: 'Auditory system', PY18: 'Autonomic nervous system', PY19: 'Hypertension', PY20: 'Cardiovascular I: heart and cardiac cycle', PY21: 'Cardiovascular II: stroke and conduction', PY22: 'Metabolic diseases in CVD', PHD1: 'Ointments, creams, pastes, gels', PHD2: 'Transdermal systems', PHD3: 'Suppositories and inserts', PHD4: 'Modified release (ER and DR)', PHD5: 'Powders and granules', PHD6: 'Capsules and tablets', PHB6: 'Pharmacokinetic concepts', PHB5: 'Absorption', PHC1: 'Compounding', PHC2: 'Preformulation and formulation', PHC3: 'Solutions, suspensions, emulsions', PHC4: 'Inhalation', PHC5: 'Parenterals and fluids', PHC6: 'Biologics and vaccines', PHC7: 'Ophthalmic, nasal and otic', PHB1: 'Drug delivery and release', PHB2: 'Distribution', PHB3: 'Excretion and clearance', PHB4: 'Metabolism', PHA1: 'Drug targets', PHA2: 'Ionization and pKa', PHA3: 'Buffers and pH', PHA4: 'Colligative properties', PHA5: 'Isotonicity', PHA6: 'Solubility and partition', PHA7: 'Membrane transport', KIN: 'Select all and true/false review', B4X: 'Practice exam (all 40 questions)', B4D: 'Digestion and energy carriers', B4C: 'Pyruvate dehydrogenase and citric acid cycle', B4E: 'Electron transport', B4G: 'Gluconeogenesis and Cori cycle', B4PD: 'Digestion and energy carriers (drag and place)', B4PC: 'Citric acid cycle and PDH (drag and place)', B4PE: 'Electron transport (drag and place)', B4PG: 'Gluconeogenesis (drag and place)', EX3: 'Sedatives, seizure and cholinergic drugs: cram set', ASD: 'Antiseizure drugs', CHO: 'Cholinergic drugs', MET3: 'Metabolism: where the liver acts (tap the site)', MCF: 'Multiple choice and true/false (all topics)', MCS: 'Chemical structures (tap the site, experimental)', TOP: 'Weekly drugs', PT3: 'Adrenergic and CNS drugs: mixed questions', PT3G: 'Adrenergic and CNS drugs: drug-list practice', BIOG: 'Transcription and translation', BIO4: 'Metabolism and DNA replication', PT4Q: 'Psychiatric and pain drugs: question bank', PT4S: 'Antidepressants, serotonin, pain and stimulants', SG1: 'Pituitary hormones and GH excess', SG2: 'GH deficiency and prolactin', SG3: 'Reproductive axes and posterior pituitary', SG4: 'Estrogens and progestogens', SG5: 'Androgens and gender-affirming therapy', SG6: 'Calcium, PTH and bone', PT4: 'Mania and psychosis drugs', TP1: 'Top 300: brand, generic, indication', TH3: 'IBD, ulcers, hemorrhoids and bowel prep', TH3F: 'IBS, constipation and diarrhea', TH3C: 'Contraceptives', GER: 'Geriatrics: aging, polypharmacy, deprescribing', HIM: 'Heart failure: Andy’s questions', T553: 'Therapeutics III topics', TP3: 'Top 300 weekly drugs', MY: 'My studies' };
  /* the subject names inside a category, so the Topics find box matches material ("opioid") and not only the chip label */
  let secKwC = null;
  const secKw = (k) => { if (!secKwC) { secKwC = {}; BANK.forEach(q => { if (q.t) (secKwC[q.c] = secKwC[q.c] || {})[q.t] = 1; }); } return secKwC[k] ? Object.keys(secKwC[k]).join(' ') : ''; };
  const courseCats = (c) => c.cats.filter(k => k !== 'MY' || S.decks.length);
  const YEARS = ['P1', 'P2', 'P3'];
  const curYear = () => YEARS.indexOf(S.set.year) >= 0 ? S.set.year : 'P2';
  /* Semesters (v192): the Topics menu shows one semester at a time. A course has sem 'F26', 'S27', 'all' (every semester) or 'both' (its weekly schedule is split by date). Add a semester here and tag courses with its id. */
  const SEMS = [{ id: 'F26', name: 'Fall 2026', short: 'Fall', from: '2026-07-01', to: '2026-12-19' }, { id: 'S27', name: 'Spring 2027', short: 'Spring', from: '2026-12-20', to: '2027-06-30' }];
  const semOfDate = (d) => { const s = SEMS.find(x => d >= x.from && d <= x.to); return s ? s.id : (d < SEMS[0].from ? SEMS[0].id : SEMS[SEMS.length - 1].id); };
  const curSem = () => SEMS.some(x => x.id === S.set.sem) ? S.set.sem : semOfDate(todayStr());
  const semInfo = (id) => SEMS.find(x => x.id === id) || SEMS[0];
  const semHas = (c, sem) => !c.sem || c.sem === 'all' || c.sem === 'both' || c.sem === sem;
  const wkInSem = (w, sem) => semOfDate(w.from) === sem;
  const courseIn = (c, sem) => semHas(c, sem) && (!c.sched || WKCFG[c.sched].L.some(w => wkInSem(w, sem)));
  const inYear = (c, y) => c.year === 'all' || c.year === y;
  const yearCats = (y, sem) => { const o = [], sm = sem || curSem(); COURSES.forEach(c => { if (inYear(c, y) && courseIn(c, sm)) o.push.apply(o, courseCats(c)); }); return o; };
  const FLAVOR = {
    SG1: ['Which hormone makes the pituitary release growth hormone?', 'The endocrine consult asked me to explain the GH axis.', 'Quick check on the pituitary before the exam.'],
    SG2: ['I have a question about growth hormone and prolactin drugs.', 'My preceptor asked me about a prolactin level.', 'Can you explain this pituitary drug?'],
    SG3: ['I am reviewing the reproductive hormone axes.', 'Can you check my understanding of LH and FSH?', 'Quick question on oxytocin and vasopressin.'],
    SG4: ['A patient asked about hormone therapy.', 'I need to check the estrogen options for a patient.', 'Can you explain this contraception question?'],
    SG5: ['A patient asked about testosterone and fertility.', 'Quick check on the androgen drugs.', 'Can you review gender-affirming therapy with me?'],
    SG6: ['I am reviewing calcium, PTH and bone.', 'A patient asked about her osteoporosis drug.', 'Quick check on the mineral drugs.'],
    PHA1: ['A drug rep asked how this drug finds its target.','Quick question on why this drug works at all.','The student pharmacist wants a pharmaceutics refresher.','Walk me through how this molecule binds.'],
    PHA2: ['Is this drug an acid or a base? The patient wants to know.','What charge does it carry in the stomach?','Check the pKa before you answer.','Does it ionize at this pH?'],
    PHA3: ['This eye drop needs the right buffer.','Why is this injection buffered?','Henderson-Hasselbalch before you answer, please.','What pH does this solution end up at?'],
    PHA4: ['The compounding tech asked about particles in solution.','Which property depends on the number of particles?','A quick colligative properties check.','Does this solute change the freezing point?'],
    PHA5: ['The ophthalmology clinic needs an isotonic solution.','Is this solution safe to put in the eye?','The nurse asked about tonicity.','Check the E value before you adjust it.'],
    PHA6: ['Why does this drug dissolve poorly?','The prescriber asked about the partition coefficient.','Will this one cross a membrane?','A solubility question from the lab.'],
    PHB1: ['Can this tablet dissolve in time?','The patient asks why the tablet looks different.','Release rate question from the counter.','A formulation question for the pharmacist.'],
    PHB2: ['Where does this drug go in the body?','The patient asks about protein binding.','A distribution question from the floor.','How much of it stays in the blood?'],
    PHB3: ['How does the kidney clear this drug?','The patient asks why urine pH matters.','A clearance question from the counter.','Is this drug reabsorbed or secreted?'],
    PHB5: ['How does this drug get absorbed?','A question about absorption.','Where does this one get into the blood?'],
    PHD1: ['Which base is this ointment?','Cream or ointment?','How much should I apply?'],
    PHD2: ['How does this patch work?','Where do I put the patch?','How long does the patch last?'],
    PHD3: ['How do I use this suppository?','Is this rectal or vaginal?','Where do I store these?'],
    PHD4: ['Is this tablet extended release?','Can I crush this?','Why take it only once a day?'],
    PHD5: ['How fine is this powder?','Do I mix this by geometric dilution?','Is this a powder or a granule?'],
    MB1: ['Is this a virus or a bacterium?','What is a prion?','Do microbes make antibiotics?'],
    MB2: ['Are my gut bacteria good for me?','Why did antibiotics upset my stomach?','What is an opportunistic pathogen?'],
    MB3: ['Is hand sanitizer a disinfectant?','Is this sterile?','How do you grow bacteria?'],
    MB4: ['How do they test for this?','What is a Gram stain?','What does PCR do?'],
    MB5: ['How does my immune system fight this?','What do antibodies do?','Why does a fever happen?'],
    MB6: ['Is this vaccine safe?','How does an mRNA vaccine work?','What is in a DTaP shot?'],
    MB7: ['Why this antibiotic?','What is an MIC?','Do I need this antibiotic?'],
    MB8: ['Is my gram stain purple or pink?','Why is the cell wall so important?','What is an endospore?'],
    MB9: ['How do resistance genes spread?','What is persistence?','Why does fermentation matter?'],
    MB10: ['What makes a germ virulent?','How do bacteria stick around?','What is a siderophore?'],
    MB11: ['Which bug is resistant to everything?','What is an ESBL?','Why are hospital bugs so tough?'],
    MB12: ['What does a beta-lactam hit?','What is a beta-lactamase?','Is this penicillin safe for me?'],
    MB13: ['Which penicillin is this?','Do I need the clavulanate too?','Is nafcillin the same as amoxicillin?'],
    MB14: ['Which generation is this?','Does cefepime cover Pseudomonas?','Why is ceftriaxone once a day?'],
    MB15: ['Why is imipenem given with cilastatin?','Does ertapenem cover Pseudomonas?','What is aztreonam for?'],
    MB16: ['Do I really need an antibiotic for this?','Is it strep or a virus?','Why does my sinus hurt?'],
    MB17: ['Is this staph or strep?','What is MRSA?','What does the D-test mean?'],
    MB18: ['Which antibiotic for this skin infection?','Is it MRSA?','Do I need the clavulanate?'],
    MB19: ['Why does gentamicin need blood levels?','Is this safe for my kidneys?','Why do I need two antibiotics?'],
    MB20: ['Does azithromycin interact with my other pills?','Why does clindamycin cause diarrhea?','What is a Z-pack?'],
    MB21: ['Can I take doxycycline with milk?','Why does linezolid interact with my antidepressant?','Is this safe in kids?'],
    MB22: ['Why did my tendon hurt after cipro?','Which quinolone covers pneumonia?','Can I take this with an antacid?'],
    MB23: ['Why is oral vancomycin used for C. diff?','What is red man syndrome?','Why is my CPK being checked?'],
    MB24: ['Can I drink with metronidazole?','Why take TMP-SMX with lots of water?','Does nitrofurantoin treat a kidney infection?'],
    MB25: ['Can a virus be treated with antibiotics?', 'What is an enveloped virus?', 'Why does the flu shot change every year?'],
    MB26: ['Why do I feel sick if the virus is the problem?', 'What does interferon do?', 'How long until antibodies show up?'],
    MB27: ['Why do cold sores keep coming back?', 'Is there a vaccine for hepatitis C?', 'Is shingles the same virus as chickenpox?'],
    MB28: ['Is this rash a fungus?', 'What is Valley fever?', 'Why is thrush back after my antibiotics?'],
    MB29: ['Why does amphotericin need saline?', 'Can I take fluconazole with my other pills?', 'Which antifungal is safe in pregnancy?'],
    MB30: ['Do I need treatment for chlamydia too?', 'What is doxy PEP?', 'Why is the shot for gonorrhea an injection?'],
    MB31: ['Does my child need antibiotics for an ear ache?', 'Why take amoxicillin before dental work?', 'How much amoxicillin for an ear infection?'],
    MB32: ['Why does a bone infection need IV antibiotics?', 'Why did my knee replacement get infected years later?', 'What are antibiotic beads?'],
    MB33: ['Why did I get C. diff after antibiotics?', 'Why four drugs for an ulcer?', 'Does food poisoning need antibiotics?'],
    MB34: ['Is this pneumonia typical or atypical?', 'Why add azithromycin to my pneumonia drug?', 'Do I need antibiotics for bronchitis?'],
    MB35: ['Why did the UTI come back?', 'Does this cover enterococcus?', 'What is the new UTI pill?'],
    MB36: ['Why weeks of IV antibiotics?', 'Why vancomycin first?', 'Which valve is infected?'],
    MB37: ['Why do I need anaerobe coverage?', 'Why pip/tazo for a perforation?', 'I am allergic to penicillin, now what?'],
    MB38: ['Why vancomycin plus ceftriaxone?', 'Did my teen need the meningitis shot?', 'How do newborns get meningitis?'],
    MB39: ['Is the U=U thing really true?', 'Why does my pill need a big meal?', 'Can I take this with my antacid?'],
    MB40: ['Is Paxlovid safe with my other pills?', 'Do I need the five day course?', 'Why is everything tasting metallic?'],
    MB41: ['Does the cold sore cream actually work?', 'Do I need the hepatitis B shot?', 'Is hep C really curable?'],
    PPE: ['Did you check the label three times?', 'Is this a side effect or a mistake?', 'My pills look different this time.'],
    PPL: ['Can I get this refilled early?', 'Why do you need my ID for this?', 'Is it legal for you to fill this?'],
    PY1: ['My son is much shorter than his friends.', 'Why are my hands and feet getting bigger?', 'Could my pituitary be the problem?'],
    PY2: ['I am always cold and tired lately.', 'My heart races and I cannot sleep.', 'Do I need to take this on an empty stomach?'],
    PY3: ['I was told to never stop my steroid suddenly.', 'Why is my face so round on this medicine?', 'I feel dizzy and weak all the time.'],
    PY4: ['My sugar was high again this morning.', 'What is the difference between my insulin types?', 'Why is my thirst so strong lately?'],
    PY5: ['I am always hungry after I diet.', 'Will this shot help me lose weight?', 'Does it matter what I drink with meals?'], PY6: ["My son has pain in his scrotum.", "Can this drug affect sperm count?", "Is it okay if one testicle hangs lower?"], PY7: ["Does this pill help with erections?", "My prostate is enlarged and I keep going to the bathroom.", "Can I take this with my heart medicine?"], PY8: ["My periods are all over the place.", "When am I most fertile?", "Is it normal to bleed this long?"], PY9: ["I am pregnant and feel awful.", "I get hot flashes every night.", "Will hormone therapy raise my risk?"], PY10: ["Does my family history matter for this drug?", "What does it mean to be a carrier?", "Can a genetic test pick my dose?"], PY11: ["My doctor ordered a gene test for this medicine.", "Why does this drug work for my friend but not me?", "Is this tailored to my genes?"], PY12: ["Is the keto diet safe for me?", "Should I fast every day?", "What diet is best for my blood pressure?"], PY13: ["My head feels foggy after bad sleep.", "Does this drug cross into the brain?", "What does this do to my nerves?"], PY14: ["I get a shooting pain down my leg.", "Why does my migraine start with flashing lights?", "Can I take something for this nerve pain?"], PY15: ["My hands shake when I rest.", "Will this help my muscle stiffness?", "Does this slow down ALS?"], PY16: ["My eye pressure is high.", "These drops sting. Is that normal?", "Why is it hard for me to see at night?"], PY17: ["I keep hearing a ringing in my ears.", "My ear hurts after my cold.", "Could my pills affect my hearing?"], PY18: ["Why does this make my mouth so dry?", "I get dizzy when I stand up fast.", "Will this slow my heart rate?"], PY19: ["My pressure was high at the clinic again.", "I stopped my pill and feel awful.", "Why do I cough since starting this?"], PY20: ["My heart races sometimes.", "What does my ECG show?", "Why do I feel tired climbing stairs?"], PY21: ["My dad had a stroke last year.", "Is this chest pain serious?", "Can I take a clot buster pill?"], PY22: ["My doctor says I have metabolic syndrome.", "My sugar and cholesterol are both high.", "How much exercise do I really need?"],
    PHD6: ['Can I open this capsule?','Is this a hard or soft capsule?','What is this tablet coating for?'],
    PHB6: ['How long does this drug stay in my blood?','What is half-life?','Why is my level checked?'],
    PHC1: ['Can you compound this?','A compounding question.','The master formula is on the desk.'],
    PHC2: ['A formulation question.','What do the excipients do here?','Preformulation check.'],
    PHC3: ['What kind of liquid is this?','A solution or a suspension?','Shake well, right?'],
    PHC4: ['How do I use this inhaler?','An inhalation question.','Which device is this?'],
    PHC5: ['A parenteral question.','Which IV fluid is this?','Is this sterile?'],
    PHC6: ['A question about vaccines.','Which biologic is this?','Where do I keep this vaccine?'],
    PHC7: ['A question about eye drops.','Nasal spray or otic drops?','How many drops?'],
    PHB4: ['What does the liver do to this drug?','The patient asks about an interaction.','A metabolism question from the floor.','Which enzyme handles this one?'],
    PHA7: ['How does this drug get across the membrane?','A transporter question from the floor.','Is this passive or carrier-mediated?','The patient asked how the drug gets in.'],
    KIN: ['The pharmacokinetics consult service sent me with a question.', 'Can you check my reasoning on this drug level?', 'My preceptor asked me to explain this.', 'Quick check before the exam.'],
    EX3: ['I have a test coming up on my medicines. Can you quiz me?', 'Can you help me understand how my sleep and seizure medicines work?', 'Quick question about how this drug acts.'],
    ASD: ['My neurologist changed my seizure medicine, can you explain it?', 'I want to understand how my seizure drug is handled by the body.', 'Quick question about my antiseizure prescription.'],
    CHO: ['My doctor said this one acts on acetylcholine. What does that mean?', 'Can you explain how this nerve and muscle drug works?', 'I keep hearing about cholinergic drugs. Help?'],
    MCF: ['Quick check on medicinal chemistry.', 'Can you test me on structure and activity?', 'My professor asked me to explain this.'],
    MCS: ['Can you show me what the liver does to this molecule?', 'Where on this structure does the enzyme act?', 'I need to know which group matters here.'],
    MET3: ['Can you show me where my medicine is broken down?', 'I was told my liver changes this drug. Where on the molecule?', 'Show me what the liver does to it.'],
    BG: ['Doc wrote the brand name, can you match it?', 'My insurance wants the generic.', 'The label on my bottle looks different.'],
    CL: ['What type of medicine is this one?', 'I want to understand what I am taking.', 'The last pharmacist called it a class, which one?'],
    MOA: ['How does this actually work in the body?', 'My doctor said it blocks something, what?', 'Quick one about how it works.'],
    AE: ['Is this side effect normal?', 'What should I watch out for?', 'I read something scary online.'],
    DDI: ['Can I take this with my other pills?', 'Is this combo safe?', 'My other doctor added a new one.'],
    CN: ['How should I take this exactly?', 'Any tips before I leave?', 'What do I tell my family about this?'],
    AD: ['Poison control wants a quick answer.', 'The ER is on the phone, what is the antidote?', 'We need a reversal agent, fast.'],
    SIG: ['I cannot read the doctor handwriting.', 'The prescription is confusing, can you check?', 'The auditor stopped by, quick question.'],
    CALC: ['The nurse needs this calculation checked.', 'Please double-check this dose.', 'Compounding order just came in.'],
    TOP: ['This one is on this week\'s drug list.', 'Quiz week! Do you know this one?', 'Straight off the Top 300 sheet.'],
    B4D: ['Biochem: how food is digested.', 'Digestion and energy carriers.', 'Enzymes, hormones and vitamins.'],
    B4C: ['Biochem: the citric acid cycle.', 'Pyruvate to CO2: what is made?', 'Around the cycle.'],
    B4E: ['Biochem: electron transport.', 'Complexes, carriers and protons.', 'From NADH to oxygen.'],
    B4G: ['Biochem: making glucose.', 'Gluconeogenesis and the Cori cycle.', 'Bypass the irreversible steps.'],
    B4PD: ['Drag and place: digestion.', 'Place each enzyme, hormone and carrier.'],
    B4PC: ['Drag and place: the citric acid cycle.', 'Place molecules, enzymes and products.'],
    B4PE: ['Drag and place: electron transport.', 'Place the complexes, carriers and protons.'],
    B4PG: ['Drag and place: gluconeogenesis.', 'Place the bypass steps and the Cori cycle.'],
    BIOG: ['Biochem time: from DNA to protein.', 'Transcription or translation?', 'Gene expression check.'],
    B4X: ['Practice exam time.', 'Forty questions, the real thing.', 'Test day rehearsal.'],
    BIO4: ['Biochem time: metabolism and DNA replication.', 'Pathways and polymerases.', 'Biochem test practice.'],
    TP1: ['Top 300 time: brand, generic or what it treats?', 'Quiz week! Do you know this one?', 'Straight off the Top 300 list.'],
    TP3: ['P3 drug list: this one is on the sheet.', 'Quiz week! Do you know this one?', 'Straight off the Top 300 sheet.'],
    T553: ['My doctor changed my plan, can you explain?', 'Quick therapy question before I go.', 'Is this the right treatment for me?'],
    HIM: ['*high knees* Quick heart failure question!', 'Is my ejection fraction a problem?', 'Which pills do I take for my heart?'],
    TH3C: ['I have a question about birth control.', 'My doctor mentioned contraception, can you explain?', 'Quick question about my pill.'],
    GER: ['My mom takes a lot of pills now, can you check them?', 'My grandfather has been confused lately, is it his medicine?', 'Quick question about medicines for older adults.'],
    TH3F: ['My stomach has been off for days.', 'Is this bowel problem normal?', 'Which one should I take for my gut?'],
    TH3: ['Quick gut and stomach question.', 'My doctor mentioned this, can you explain?', 'Is this the right treatment for me?'],
    MY: ['A question from your own notes.', 'Straight from your study sheet.', 'This one is on your exam list.']
  };
  const KAREN_LINES = ['I WANT TO SPEAK TO YOUR MANAGER!', 'This is UNACCEPTABLE. Answer me right now!', 'I have been coming here for twenty years!', 'Do you even know what you are doing?!'];
  const NAMES = ['Marcus', 'Priya', 'Mrs. Alvarez', 'Devon', 'Mei', 'Mr. Okafor', 'Sofia', 'Grandpa Joe', 'Hannah', 'Luis', 'Dr. Patel', 'Aisha', 'Tom', 'Nadia', 'Ben', 'Ms. Lindqvist'];
  const RANKS = [[0, 'Pharmacy Intern'], [20, 'Pharmacy Technician'], [60, 'Staff Pharmacist'], [130, 'Clinical Pharmacist'], [250, 'Residency Preceptor'], [450, 'Chief of Pharmacy'], [700, 'Director of Pharmacy'], [1000, 'Pharmacy Legend']];
  const MODES = [
    ['mixed', 'Smart mix', 'Recommended. After each answer you rate how sure you were, and the game schedules reviews with the SM-2 spaced repetition method. New and missed questions come up most, a miss returns within 3 cards, questions you were certain about but missed return first, and mastered ones fade out.'],
    ['review', 'Individual review', 'Your daily review. Only questions whose review date has arrived, from every topic you have studied, with the same confidence rating. Skip it on days you are focusing on something else and it just waits.'],
    ['missed', 'Review misses', 'Only questions on your Review Shelf. No confidence rating or review scheduling.'],
    ['new', 'New only', 'Only questions you have never answered. No confidence rating or review scheduling.']
  ];
  const UPS = [
    { id: 'shelf', short: 'Shelves', name: 'Stocked Shelves', max: 20, cost: l => Math.round(40 * Math.pow(1.55, l)), desc: l => `Each sale pays +25% more. Now +${l * 25}%.` },
    { id: 'tech', short: 'Techs', name: 'Pharmacy Technician', max: 20, cost: l => Math.round(80 * Math.pow(1.6, l)), desc: l => `Techs earn tips on their own, about ${money(techRate())}/s each right now. Hired: ${l}.` },
    { id: 'train', short: 'Training', name: 'Tech Training', max: 10, cost: l => Math.round(150 * Math.pow(1.7, l)), desc: l => `Technicians earn +40% per level. Techs now also gain from Stocked Shelves. Now +${l * 40}%. Needs hired techs.` },
    { id: 'counsel', short: 'Counseling', name: 'Counseling Room', max: 10, cost: l => Math.round(120 * Math.pow(1.8, l)), desc: l => `Streak bonus (+5% per answer) caps at ${5 + 3 * l} in a row. ${Math.min(60, l * 10)}% chance to talk Karen down.` },
    { id: 'robot', short: 'Robot', name: 'Dispensing Robot', max: 5, cost: l => Math.round(300 * Math.pow(2, l)), desc: l => `${l * 6}% chance that a correct fill pays double.` }
  ];
  const ICON_GEAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>';
  const ICON_BOOK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M9 7h6"/></svg>';

  function hash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return 'q' + (h >>> 0).toString(36); }
  BANK.forEach(q => { q.k = hash((q.kx || '') + q.q); });
  let BYKEY = {};

  /* ---- state ---- */
  function defaults() {
    const topics = {}; CATS.forEach(c => topics[c[0]] = true);
    return { cash: 0, earned: 0, rep: 50, streak: 0, best: 0, correct: 0, wrong: 0, served: 0, franchises: 0,
      pw: { hint: 0, second: 0, binder: 0 }, daily: null, quest: { on: {}, done: {}, seen: [] }, recall: [], reg: {}, calcOK: 0, mastery: {}, missed: [], karenCd: 0, karenWin: 0, karenLoss: 0, sweatyCd: 0, jimWin: 0, jimLoss: 0, phoneOK: 0, phoneBad: 0, phoneMiss: 0, lastShelve: 0, retired: 0, shelveOK: 0, shelveBad: 0, priorN: 0, decks: [],
      me: { done: false, style: 'poly', body: 'normal', gender: 'n', hair: 0, hairColor: 0, skin: 1, scrub: 0, shirt: 0, shoes: 3 }, awards: { frames: [], pets: [] },
      set: { topics: topics, diffs: [1, 2, 3], mode: 'mixed', timer: true, focus: false, conf: true, p2fold: true, p3fold: true, p1fold: true },
      vial: [], cosm: [], cosmOn: {}, pillN: 0, store: { own: [], walls: 'w0', floor: 'f0', uni: '', deco: [], rug: { off: false, c: '#F2A516', p: 'solid' }, pos: {}, tape: 't1' },
      up: { shelf: 0, tech: 0, train: 0, counsel: 0, robot: 0 } };
  }
  let S = load();
  if (/[?&]noconf=1/.test(location.search)) S.set.conf = false; // tests: skip the confidence prompt
  try { document.body.classList.toggle('nograde', S.set.grade === false); } catch (_) { /* cosmetic */ }
  if (S.playSec === undefined) S.playSec = S.served > 0 ? 300 : 0; // people who already play skip the slow start
  if (S.tutDone === undefined && S.served > 0) S.tutDone = true;
  function load() {
    const f = defaults();
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const o = JSON.parse(raw); Object.assign(f, o);
        f.up = Object.assign(defaults().up, o.up || {});
        f.me = Object.assign(defaults().me, o.me || {});
        f.pw = Object.assign({ hint: 0, second: 0, binder: 0 }, o.pw || {});
        if (!o.pw && o.hintsLeft) f.pw.hint = Math.min(9, o.hintsLeft);
        if (f.up.library) { let r = 0; for (let l = 0; l < f.up.library; l++) r += Math.round(150 * Math.pow(1.9, l)); f.cash = (f.cash || 0) + r; f.libRefund = (f.libRefund || 0) + r; }
        delete f.up.library; delete f.hintsLeft; delete f.sinceHint;
        f.store = Object.assign(defaults().store, o.store || {}); f.store.own = (f.store.own || []).slice(); f.store.deco = (f.store.deco || []).slice(); f.store.rug = Object.assign({ off: false, c: '#F2A516', p: 'solid' }, f.store.rug || {}); f.store.pos = Object.assign({}, f.store.pos || {}); f.store.tape = f.store.tape || 't1'; f.store.rot = Object.assign({}, f.store.rot || {}); f.store.petOn = Object.assign({}, f.store.petOn || {}); if (f.store.own.indexOf('neon') >= 0) { f.store.own = f.store.own.filter(x => x !== 'neon'); f.store.deco = f.store.deco.filter(x => x !== 'neon'); f.cash = (f.cash || 0) + 700; delete f.store.pos.neon; f.neonRefund = 700; }
        f.awards = { frames: ((o.awards || {}).frames || []).slice(), pets: ((o.awards || {}).pets || []).slice(), calW: (o.awards || {}).calW || 0, wkDone: (o.awards || {}).wkDone ? o.awards.wkDone.slice() : null };
        const d = defaults().set, os = o.set || {};
        f.set = Object.assign(d, os); f.set.topics = Object.assign(defaults().set.topics, os.topics || {});
        if (os.topics && os.topics.TH3 === false) { if (os.topics.TH3F === undefined) f.set.topics.TH3F = false; if (os.topics.TH3C === undefined) f.set.topics.TH3C = false; }
        if (!Array.isArray(f.set.diffs) || !f.set.diffs.length) f.set.diffs = [1, 2, 3];
        if (!f.set.year && (os.folder === 'P1' || os.folder === 'P3')) f.set.year = os.folder; delete f.set.folder;
        if (os.p2fold === undefined) f.set.p2fold = true; if (os.p3fold === undefined) f.set.p3fold = true; if (os.p1fold === undefined) f.set.p1fold = true; // v120: schedules start collapsed inside the course cards
        if (!MODES.some(m => m[0] === f.set.mode)) f.set.mode = 'mixed'; // Even shuffle / Linear was removed
        if (!Array.isArray(f.decks)) f.decks = [];
      }
    } catch (e) { /* storage unavailable */ }
    return f;
  }
  let saveTimer = null;
  function save() {
    if (window.__rxLoading) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => { if (window.__rxLoading) return; try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }, 300);
  }

  /* ---- weekly drugs: questions built from the Top 300 alignment (drugs.js) ---- */
  const TOPQ = [];
  /* a drug can list several brands; the last listed (usually the current one) is asked, any listed brand is never a wrong option, and the card shows them all */
  const brandList = (b) => { const out = []; String(b || '').split(/[,;]/).forEach(x => { x = x.replace(/\([^)]*\)/g, '').replace(/^[^:]*:/, '').trim(); if (!x || /multiple|^n\/a$|^vitamin|^d\d$/i.test(x) || out.indexOf(x) >= 0) return; out.push(x); }); return out; };
  const brandPick = (d) => { const l = brandList(d.b); return l.length ? l[l.length - 1] : ''; };
  const WK = {}; WEEKS.forEach(w => { WK[w.n] = w; });
  /* P3 folder: its own weekly schedule (Top Drug List sheets by system). Drug copies carry p3:1 and ids offset by 100000 so their progress stays separate. */
  const WK3 = {}; P3WEEKS.forEach(w => { WK3[w.n] = w; });
  const D3 = []; P3WEEKS.forEach(w => w.ids.forEach(id => { const b = DRUGS.find(x => x.id === id); if (b) D3.push(Object.assign({}, b, { id: 100000 + id, w: w.n, p3: 1 })); }));
  /* P1 folder: Top 300 by rank (descending), brand, generic and indication only. Copies carry p1:1 and ids offset by 200000. */
  const WK1 = {}; P1WEEKS.forEach(w => { WK1[w.n] = w; });
  const D1 = []; P1WEEKS.forEach(w => w.ids.forEach(id => { const b = DRUGS.find(x => x.id === id); if (b) D1.push(Object.assign({}, b, { id: 200000 + id, w: w.n, p1: 1 })); }));
  const wkOfN = (n) => n > 200 ? WK1[n] : n > 100 ? WK3[n] : WK[n];
  const ALLD = DRUGS.concat(D3, D1), baseId = (d) => d.id % 100000;
  (function buildTop() {
    const rngOf = (str) => { let h = 1779033703 ^ str.length; for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); } return () => { h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; };
    const shuf = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const nz = (x) => String(x || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const cut = (t, n) => { t = String(t || '').trim(); if (t.length <= n) return t; const c = t.slice(0, n); const sp = c.lastIndexOf(' '); return c.slice(0, sp > n * 0.6 ? sp : n).replace(/[,;:\s-]+$/, '') + '...'; };
    const firstSent = (t, n) => { t = String(t || '').replace(/\s+/g, ' ').trim(); const m = t.match(/^.*?[.;](?=\s|$)/); return cut(m && m[0].length >= 40 ? m[0].replace(/[.;]$/, '') : t, n); };
        const words = (t) => (String(t).toLowerCase().match(/[a-z]{5,}/g) || []);
    // Distractor screening: reject wrong answers that could also be right for this drug.
    const GENW = new Set('treatment therapy prophylaxis infection infections disease diseases management adjunct acute chronic syndrome symptoms symptom relief other with without associated due moderate severe mild adults adult patients patient used also including include primary secondary prevention reduce reduction control disorder disorders condition conditions type types agent agents antibiotic antibiotics inhibitor inhibitors receptor receptors blocker blockers antagonist antagonists agonist agonists tract soft tissue derivative semisynthetic bacterial protein synthesis active against most organisms that inhibits binds cell wall which thus effects effect result results causing cause produces leading used deficit deficiency vaccine vaccines topical nasal transdermal patch inhaler inhaled oral ophthalmic toxoid extended release salts injection'.split(' '));
    const SYN = { uti: 'urinary tract infection', htn: 'hypertension', gerd: 'gastroesophageal reflux', bph: 'benign prostatic hyperplasia', copd: 'chronic obstructive pulmonary', adhd: 'attention deficit hyperactivity', ra: 'rheumatoid arthritis', t2dm: 'type 2 diabetes', mi: 'myocardial infarction', chf: 'heart failure', hf: 'heart failure', afib: 'atrial fibrillation', dvt: 'deep vein thrombosis', ocd: 'obsessive compulsive', ptsd: 'posttraumatic stress', genitourinary: 'urinary', cystitis: 'urinary', pyelonephritis: 'urinary' };
    const sig = (t) => { t = String(t || '').toLowerCase().replace(/\b[a-z0-9]{2,14}\b/g, w => SYN[w] || w); return (t.match(/[a-z]{4,}/g) || []).filter(w => !GENW.has(w)).map(w => w.slice(0, 6)).filter((w, i, a) => a.indexOf(w) === i); };
    const ovl = (a, b) => a.filter(w => b.indexOf(w) >= 0);
    const bare = (t) => sig(t).length === 0;
    const ABST = new Set(['and', 'the', 'for', 'with', 'not', 'use', 'due', 'any', 'off', 'its', 'all', 'may', 'can', 'are', 'who']);
    const abOvl = (a, b) => { const f = (t) => (String(t).toLowerCase().match(/\b[a-z][a-z0-9]{1,2}\b/g) || []).filter(w => !ABST.has(w)); const B = f(b); return f(a).filter(w => B.indexOf(w) >= 0); };
    const classClash = (d, x) => { const a = String(d.c || ''), b = String(x.c || ''); if (!a || !b) return false; if (nz(a) === nz(b)) return true; if ((bare(a) || bare(b)) && ovl((a.toLowerCase().match(/[a-z]{4,}/g) || []), (b.toLowerCase().match(/[a-z]{4,}/g) || [])).length) return true; return ovl(sig(a), sig(b)).length > 0; };
    // Related-use screening: an indication that sits in the same clinical neighborhood as anything the drug (or its class) is used for cannot be a wrong choice.
    const IND_CLUS = [
      ['pain', /pain|analges|headache|migraine|arthrit|osteoarth|\boa\b|\bra\b|gout|spasm|fever|dysmenorr|inflamm|neuralg|neuropath|musculoskel|spondyl|bursit|tendin|sprain|fibromyalg|cluster/],
      ['cardiac', /hypertens|\bhtn\b|heart failure|\bhf\b|\bchf\b|angina|\bcad\b|coronary|\baf\b|atrial|arrhythm|tachycard|edema|myocardial|\bmi\b|stroke|thrombo|\bdvt\b|\bvte\b|embol|clot|anticoag|pulmonary arterial|raynaud|cardiovascular|ventricular/],
      ['lipid', /lipid|cholesterol|\bhld\b|triglycer|hyperlip/],
      ['mood', /depress|anxiety|panic|\bocd\b|obsessive|\bptsd\b|posttraumatic|insomnia|sleep|smoking|bipolar|mania|manic|premenstrual|bulimia|binge|alcohol/],
      ['psychosis', /schizo|psychos|psychotic|bipolar|mania|manic|agitation|tourette|tic disorder|irritability/],
      ['attention', /adhd|attention deficit|narcolep|binge|obesity|weight/],
      ['seizure', /seizure|epilep|convuls|lennox|status epil/],
      ['neuro', /parkinson|alzheimer|dementia|restless leg|spastic|vertigo|motion sick|huntington|myasthenia|multiple sclerosis|neuropath|neuralg/],
      ['diabetes', /diabet|\bt1dm\b|\bt2dm\b|glycem|insulin|weight|obesity/],
      ['resp', /asthma|\bcopd\b|cough|rhinitis|allerg|urticaria|bronch|congestion|\bcold\b|anaphyl|hay fever|sinus|wheez|pulmonary|respiratory|hives|pruritus|itch/],
      ['gi', /gerd|reflux|ulcer|pylori|nausea|vomit|emesis|\bn\/v\b|pancreat|steatorrh|malabsorp|gastropar|diarrhea|constipat|\bibs\b|\bibd\b|crohn|colitis|hemorrhoid|dyspep|heartburn|bowel|gastr|motion sick|hepatic enceph/],
      ['immune', /psoria|arthrit|\bra\b|lupus|\bsle\b|crohn|colitis|\bibd\b|spondyl|eczema|atopic|dermatitis|transplant|rejection|multiple sclerosis|uveitis|vasculitis/],
      ['gu', /\bbph\b|prostat|\bed\b|erectile|overactive bladder|incontinence|urinary|bladder|enuresis/],
      ['hormone', /contracept|menopaus|endometri|hypogonad|testosterone|menstru|uterine bleeding|infertil|hormone|hirsut|pcos|polycystic|prostat/],
      ['thyroid', /thyroid/],
      ['bone', /osteopor|\bop\b|calcium|vitamin d|parathyroid|hypocalc|hypoparathyroid|bone|paget|rickets|hypophosph|phosphat/],
      ['lytes', /potassium|hypokal|magnesium|hypomag|electrolyte|sodium|phosph/],
      ['anemia', /anemi|iron|b12|folic|folate|cobalamin|pernicious|neural tube/],
      ['cancer', /cancer|carcinoma|leukemi|lymphoma|malignan|tumor|chemo|myeloma|oncolog/],
      ['vzv', /varicella|zoster|shingles|chickenpox|herpes zoster/],
      ['tdap', /tetanus|diphtheria|pertussis|whooping|lockjaw/],
      ['hep', /hepatitis/],
      ['eye', /glaucoma|dry eye|conjunctiv|ocular|intraocular|\beye\b|uveitis/],
      ['spasm', /spasm|spastic|cramp/],
      ['derm', /psoria|eczema|acne|dermatitis|rosacea|alopecia|hair loss|skin|pruritus|itch|hives|urticaria/]
    ];
    const CLS_BAN = [
      [/nsaid|cox|salicylate|acetaminophen|analges|paracetamol|ketorolac|ibuprofen|naproxen/, ['pain', 'immune', 'spasm']],
      [/opioid/, ['pain', 'resp', 'gi']],
      [/corticosteroid|glucocorticoid|steroid|\bics\b|prednis|dexameth|cortisone/, ['pain', 'resp', 'immune', 'gi', 'derm', 'eye', 'cancer', 'hormone']],
      [/alpha.?2|clonidine|guanfacine|tizanidine|methyldopa/, ['cardiac', 'spasm', 'attention']],
      [/erythropoie|esa\b|iron|vitamin b|folate|folic|cobalamin|supplement/, ['anemia']],
      [/vitamin d|calcitriol|bisphosphonate|calcium|parathyroid|raloxifene|estrogen|supplement/, ['bone']],
      [/cancer|antimetabolite|aromatase|antiestrogen|selective estrogen/, ['cancer']],
      [/beta.?block|\bace\b|ace inhib|angiotensin|\barb\b|diuretic|calcium channel|alpha.?block|vasodilat|nitrate|antiarrhythm/, ['cardiac', 'pain', 'eye', 'gu', 'mood']],
      [/ssri|snri|tricyclic|antidepress|mirtazapine|bupropion|trazodone|serotonin/, ['mood', 'pain', 'seizure', 'psychosis', 'attention', 'gi']],
      [/anticonvuls|antiepilep|gaba|valpro|lamotrig|carbamaz|topiramate|phenytoin/, ['seizure', 'pain', 'mood', 'psychosis', 'neuro']],
      [/antipsychotic|neuroleptic/, ['psychosis', 'mood', 'neuro', 'gi']],
      [/benzodiaz|sedative|hypnotic|barbiturate/, ['mood', 'seizure', 'neuro', 'pain']],
      [/antihistamine|h1/, ['resp', 'mood', 'gi', 'derm', 'eye']],
      [/muscle relax|spasmolytic|gaba-b/, ['pain', 'neuro', 'spasm']],
      [/triptan|cgrp|ergot/, ['pain']],
      [/proton pump|h2 |histamine-2|antiemetic|5-ht3|antidiarrheal|laxative|prokinetic|dopamine receptor antag|stool|enzyme/, ['gi']],
      [/anticoag|antiplatelet|thrombin|factor xa|heparin/, ['cardiac']],
      [/statin|fibrate|lipid|cholesterol/, ['lipid', 'cardiac']],
      [/insulin|metformin|sulfonylurea|sglt|glp|dpp|thiazolidinedione|biguanide|incretin|amylin/, ['diabetes', 'cardiac', 'attention', 'lipid']],
      [/estrogen|progest|contracept|androgen|testosterone|selective estrogen|aromatase|5-alpha/, ['hormone', 'gu']],
      [/anticholinergic|antimuscarinic|antispasmodic|atropine/, ['gu', 'neuro', 'resp', 'gi', 'spasm']],
      [/dopamine|monoamine oxidase|mao/, ['neuro', 'mood', 'hormone']],
      [/stimulant|amphetamine|methylphenidate/, ['attention', 'mood']],
      [/bronchodilat|laba|lama|saba|sama|leukotriene|methylxanthine|inhaled|\bics\b/, ['resp', 'spasm']],
      [/tnf|biologic|interleukin|dmard|immunosuppress|jak|monoclonal/, ['immune', 'derm', 'gi', 'pain', 'resp']],
      [/pde.?5|phosphodiesterase/, ['gu', 'cardiac']],
      [/carbonic anhydrase|prostaglandin analog|miotic/, ['eye']]
    ];
    const clusOf = (t) => { t = String(t || '').toLowerCase(); const o = {}; IND_CLUS.forEach(c => { if (c[1].test(t)) o[c[0]] = 1; }); return o; };
    const relatedUse = (d, text) => {
      const w = clusOf(text), mine = clusOf(d.i.join(' ; '));
      if (Object.keys(w).some(k => mine[k])) return true;
      const cs = String(d.c || '').toLowerCase() + ' ' + String(d.g || '').toLowerCase();
      return CLS_BAN.some(r => r[0].test(cs) && r[1].some(k => w[k]));
    };
    // drugs in the same hormone family share receptor-level mechanisms (a progestin and progesterone both bind progesterone receptors), so one's mechanism is never a wrong option for the other
    const MOA_FAM = [/estrogen|estradiol|progest|contracept|norethin|gestrel|gestimate|gestrel|drospir|etonogestrel|desogestrel/i];
    const moaFam = (d, x) => MOA_FAM.some(re => re.test(d.g + ' ' + d.c + ' ' + d.m) && re.test(x.g + ' ' + x.c + ' ' + x.m));
    const conflict = (type, d, x, text) => {
      if (type === 'ind') return relatedUse(d, text) || ovl(sig(text), sig(d.i.join(' '))).length > 0 || abOvl(text, d.i.join(' ')).length > 0 || ovl(sig(text), sig(d.c + ' ' + d.g)).length > 0;
      if (type === 'class') return classClash(d, x) || abOvl(x.c, d.c).length > 0 || nz(d.c).indexOf(nz(x.c)) >= 0 || nz(x.c).indexOf(nz(d.c)) >= 0 || (nz(x.c).length > 3 && (nz(d.m).indexOf(nz(x.c)) >= 0 || nz(d.i.join(' ')).indexOf(nz(x.c)) >= 0));
      if (type === 'moa') return moaFam(d, x) || nz(d.c) === nz(x.c) || ovl(sig(x.m), sig(d.m)).length >= 3 || (sig(d.c).length > 0 && sig(d.c).join() === sig(x.c).join());
      if (type === 'gen') { const A = nz(d.g).split(' ').filter(w => w.length > 4), W = nz(x.g).split(' ').filter(w => w.length > 4); return ovl(A, W).length > 0; }
      if (type === 'brand') return nz(d.b).split(' ').indexOf(nz(text)) >= 0 || nz(d.b).indexOf(nz(text)) >= 0;
      return false;
    };
    const byWeek = {}; ALLD.forEach(d => { (byWeek[d.w] = byWeek[d.w] || []).push(d); });
    const rowsOf = (d) => {
      const r = [];
      const bl = brandList(d.b); r.push(['Drug', d.g + (bl.length ? ' (' + bl.join(', ') + ')' : '')]);
      if (d.c) r.push(['Class', cut(d.c, 90)]);
      if (d.m && d.m.length >= 40 && !/^n\/a/i.test(d.m)) r.push(['How it works', firstSent(d.m, 170)]);
      if (d.i && d.i.length) r.push(['Used for', d.i.slice(0, 3).map(x => cut(x, 70)).join('; ')]);
      return r;
    };
    const ref = (d) => rowsOf(d).map(x => x[0] + ': ' + x[1]).join('. ') + '.';
    // 3 wrong answers: other drugs from the same week first, then any drug. `field` returns the candidate text (or '').
    const wrongs = (d, field, r, reject, type, nWant) => {
      nWant = nWant || 3;
      const same = shuf((byWeek[d.w] || []).filter(x => x !== d), r), rest = shuf(ALLD.filter(x => x !== d && x.w !== d.w && baseId(x) !== baseId(d)), r);
      const out = [], seen = {}, usedCl = {}; const ok = field(d);
      seen[nz(ok)] = 1;
      same.concat(rest).forEach(x => { if (out.length >= nWant) return; const t = field(x); if (!t) return; const n = nz(t); if (!n || seen[n]) return; if (reject && reject(t, x)) return; if (type && conflict(type, d, x, t)) return; if (type === 'ind') { const cl = Object.keys(clusOf(t)); if (cl.some(k => usedCl[k]) || out.some(o => ovl(sig(o), sig(t)).length > 0)) return; cl.forEach(k => usedCl[k] = 1); } seen[n] = 1; out.push(t); });
      return out.length === nWant ? out : null;
    };
    // ---- counseling (select all that apply): right answers are the workbook points, wrong answers contradict a point or belong to other drugs ----
    const cpt = {}; DRUGS.forEach(x => (x.cl || []).forEach(p => { const k = nz(p); cpt[k] = (cpt[k] || 0) + 1; }));
    const FLIPS = [
      [/^(do not (stop|abruptly)|avoid abrupt|do not abruptly|don.t stop)/i, 'Safe to stop suddenly at any time without tapering'],
      [/^take with (food|meals)/i, 'Take on an empty stomach for best absorption'],
      [/empty stomach/i, 'Take with a large, high-fat meal'],
      [/(take|dose)[^.]*in the morning|^morning/i, 'Take at bedtime so any urination does not bother the day'],
      [/at bedtime/i, 'Take first thing in the morning'],
      [/^complete (the )?(full|all)/i, 'Stop once symptoms improve and save the rest for later'],
      [/swallow[^.]*whole/i, 'Crush or chew to get a faster effect'],
      [/^avoid alcohol|avoid.*alcohol/i, 'Alcohol is safe in moderation'],
      [/^lowers blood pressure/i, 'Raises blood pressure; check for hypertension'],
      [/^lowers heart rate/i, 'Raises heart rate (tachycardia)'],
      [/hyperkalemia/i, 'Risk of hypokalemia (low potassium)'],
      [/rinse mouth/i, 'Swallow the rinse water; no need to rinse after use'],
      [/^shake/i, 'Never shake before use'],
      [/sun/i, 'Sun exposure is not a concern, no sunscreen needed'],
      [/weight gain/i, 'Associated with weight loss'],
      [/weight loss/i, 'Associated with weight gain'],
      [/^causes constipation/i, 'Causes diarrhea'],
      [/^schedule (ii|iii|iv|v)\b/i, 'Not a controlled substance, no special prescription rules'],
      [/do not share (pens|needles)/i, 'Pens may be shared with family if the needle is changed'],
      [/rotate injection sites/i, 'Inject in the same spot every time'],
      [/sharps container/i, 'Used needles can go in the household trash'],
      [/inform all providers before surgery/i, 'No need to tell the surgeon or dentist'],
      [/lowest effective dose/i, 'Use the highest dose you can tolerate for the longest time'],
      [/many weeks/i, 'Full effect is seen within the first day or two']
    ];
    const flipOf = (p) => { for (const f of FLIPS) if (f[0].test(p)) return f[1]; return ''; };
    // generic effects (sedation, low BP, GI upset, boxed warnings...) can be true of many drugs, so they are never used as wrong options
    const GENPT = /sedat|drows|dizz|orthostat|hypotens|hypertens|nausea|vomit|diarr|headache|constipat|\bgi\b|gastro|fatigue|weight|tachy|brady|side effect|adverse|most common|lowest effective|abrupt|full course|with food|empty stomach|\bsun|alcohol|pregnan|dry mouth|rash|bleed|hypoglyc|hyperglyc|blood sugar|blood pressure|heart rate|suicid|boxed|mortality|renal|kidney|liver|hepat|angioedema|cough|edema|sexual|mood|confus|tremor|insomnia|anxiety|palpitat|\bpain|allerg|skin|eye|vision|infection|fever|dose|dosing|monitor|toxicity|dependence|withdraw|brand|apply|clean|area|layer|amount|improv|days|wash|hands|store|keep|refrigerat|as needed|daily|weekly|twice|once|before|after|minutes|hours|meal|breakfast|first line|second line|alternative|preferred|not for|avoid use|same time|every day|everyday|adherence|absorption|dietary|diet|interaction|onset|effect|water|glass|crush|chew|swallow|hypersensitiv|hydrat|report any|\.\.\./i;
    // a wrong option that names the same medical term as a real point (for example hyperkalemia) reads as a duplicate, so it is never used
    const longW = (t) => String(t).toLowerCase().match(/[a-z]{8,}/g) || [], longShare = (a, b) => { const B = longW(b); return longW(a).some(w => B.indexOf(w) >= 0); };
    const cnSim = (a, b) => { const A = sig(a), B = sig(b); if (!A.length || !B.length) return nz(a) === nz(b); const i = ovl(A, B).length; return i >= 2 || i / Math.min(A.length, B.length) >= 0.5; };
    ALLD.forEach(d => {
      const p3 = !!d.p3, p1 = !!d.p1, CAT = p1 ? 'TP1' : p3 ? 'TP3' : 'TOP', wk = wkOfN(d.w), r = rngOf('top' + d.id), label = p1 ? 'P1 · ' + wk.d + ' · ' + wk.topic : p3 ? 'P3 · ' + wk.d + ' · ' + wk.topic : 'Week ' + wk.n + (wk.t === 'PHAR 444' ? ' (spring)' : '') + ' · ' + wk.d;
      const mk = (type, diff, q, a, w, extra) => {
        if (!w) return;
        TOPQ.push({ wt: (type === 'brand' || type === 'gen') ? 'bg' : type, c: CAT, d: diff, q: q, a: a, w: w, e: ref(d), t: label, from: wk.from, wk: d.w, ref: d.id, rows: rowsOf(d), k: hash(CAT + '|' + d.id + '|' + type) });
      };
      const uniqB = brandList(d.b).find(b0 => !ALLD.some(x => baseId(x) !== baseId(d) && brandList(x.b).some(y => nz(y) === nz(b0))));
      const brand = uniqB || '';
      if (brand && nz(brand) !== nz(d.g)) {
        mk('brand', 1, 'Which is a brand name for ' + d.g + '?', brand, wrongs(d, x => brandPick(x), r, (t) => nz(d.b).indexOf(nz(t)) >= 0, 'brand'));
        mk('gen', 1, brand + ' is the brand name of which drug?', d.g, wrongs(d, x => x.g, r, null, 'gen'));
      }
      if (!p1 && d.c) mk('class', 2, d.g + ' belongs to which drug class?', cut(d.c, 90), wrongs(d, x => cut(x.c, 90), r, null, 'class'));
      if (d.i && d.i.length) {
        const mine = words(d.i.join(' ')), first = cut(d.i[0], 100);
        // two or more indications: select all that apply (right answers are the workbook list, wrong ones belong to unrelated drugs); one indication stays a single-answer card
        let multi = false;
        if (d.i.length >= 2) {
          const seenI = {}, uniq = d.i.map(t => cut(t, 100)).filter(t => { const n = nz(t); if (!n || seenI[n]) return false; seenI[n] = 1; return true; });
          if (uniq.length >= 2) {
            const shownI = shuf(uniq, r).slice(0, 4), nWi = shownI.length === 2 ? 3 : 6 - shownI.length;
            const badI = wrongs(d, x => x.i && x.i.length ? cut(x.i[0], 100) : '', r, (t, x) => words(x.i.join(' ')).some(w => mine.indexOf(w) >= 0) || shownI.some(o => nz(o) === nz(t)) || t.length > Math.max(...shownI.map(o => o.length)) + 25, 'ind', nWi);
            if (badI) {
              multi = true;
              TOPQ.push({ wt: 'ind', c: CAT, d: 3, ms: true, q: 'Select all that apply: which are indications for ' + d.g + '?', a: shownI[0], as: shownI, w: badI, e: 'Indications for ' + d.g + ': ' + d.i.join('; ') + '.', t: label, from: wk.from, wk: d.w, ref: d.id, rows: rowsOf(d), k: hash(CAT + '|' + d.id + '|indms') });
            }
          }
        }
        if (!multi) mk('ind', 2, d.g + ' is indicated for:', first, wrongs(d, x => x.i && x.i.length ? cut(x.i[0], 100) : '', r, (t, x) => words(x.i.join(' ')).some(w => mine.indexOf(w) >= 0), 'ind'));
      }
      if (!p1 && String(d.p || '').replace(/\s+/g, ' ').trim().length >= 30) { const pr = cut(String(d.p).replace(/\s+/g, ' ').trim(), 150); mk('pearl', 2, 'Which is a clinical pearl for ' + d.g + '?', pr, wrongs(d, x => String(x.p || '').trim().length >= 30 ? cut(String(x.p).replace(/\s+/g, ' ').trim(), 150) : '', r, (t) => ovl(sig(t), sig(pr)).length >= 3 || t.toLowerCase().indexOf(String(d.g).toLowerCase().split(/[ ,\/]/)[0]) >= 0, null)); }
      if (!p1 && d.m && d.m.length >= 40 && !/^n\/a/i.test(d.m)) mk('moa', 3, 'Which statement describes the mechanism of action of ' + d.g + '?', firstSent(d.m, 170), wrongs(d, x => x.m && x.m.length >= 40 && !/^n\/a/i.test(x.m) ? firstSent(x.m, 170) : '', r, null, 'moa'));
      if (!p1 && d.cl && d.cl.length) {
        const pts = d.cl.slice(), total = Math.min(pts.length, 2 + Math.floor(r() * 3)), shown = shuf(pts, r).slice(0, Math.max(1, total));
        const nW = shown.length >= 3 ? 6 - shown.length : shown.length === 2 ? 3 : 3;
        const seen = {}; shown.forEach(p => { seen[nz(p)] = 1; });
        const bad = [];
        const addW = (t) => { const n = nz(t); if (!t || seen[n] || bad.length >= nW) return false; seen[n] = 1; bad.push(t); return true; };
        // contradictions of the points the player can see first, then of any other point (at most 2)
        let nFlip = 0;
        shown.concat(pts.filter(p => shown.indexOf(p) < 0)).forEach(p => { if (nFlip >= 2) return; const f = flipOf(p); if (f && !pts.some(o => o !== p && cnSim(f, o)) && addW(f)) nFlip++; });
        const own = nz(String(d.g).split(/[ ,\/(]/)[0]);
        const pool = shuf((byWeek[d.w] || []).filter(x => x !== d), r).concat(shuf(ALLD.filter(x => x !== d && x.w !== d.w && baseId(x) !== baseId(d)), r));
        pool.forEach(x => {
          if (bad.length >= nW) return;
          if (ovl(sig(x.i.join(' ')), sig(d.i.join(' '))).length || classClash(d, x)) return;
          shuf(x.cl || [], r).forEach(p => {
            if (bad.length >= nW) return; const t = p.length > 110 ? '' : p;
            if ((cpt[nz(p)] || 0) > 3 || t.length < 12 || GENPT.test(t) || nz(t).indexOf(own) >= 0 || pts.some(o => cnSim(t, o) || longShare(t, o))) return;
            addW(t);
          });
        });
        if (bad.length >= 2 && (shown.length >= 2 || bad.length >= 3)) {
          const all = d.cl.join(' • ');
          TOPQ.push({ wt: 'cn', c: CAT, d: 3, ms: true, q: 'Select all that apply: which are counseling points for ' + d.g + '?', a: shown[0], as: shown, w: bad, e: 'Counseling points for ' + d.g + ': ' + all, t: label, from: wk.from, wk: d.w, ref: d.id, rows: [['Drug', d.g + (brandList(d.b).length ? ' (' + brandList(d.b).join(', ') + ')' : '')], ['Counseling points', all]], k: hash(CAT + '|' + d.id + '|cn') });
        }
      }
    });
  })();
  const curWeek = () => { const t = todayStr(); let n = 0; WEEKS.forEach(w => { if (w.from <= t) n = w.n; }); return n; };
  const curWeek3 = () => { const t = todayStr(); let n = 0; P3WEEKS.forEach(w => { if (w.from <= t) n = w.n; }); return n; };
  const curWeek1 = () => { const t = todayStr(); let n = 0; P1WEEKS.forEach(w => { if (w.from <= t) n = w.n; }); return n; };
  const isTop = (q) => q.c === 'TOP' || q.c === 'TP3' || q.c === 'TP1';
  const wkNow = (q) => q.c === 'TP1' ? curWeek1() : q.c === 'TP3' ? curWeek3() : curWeek();
  const wkAhead = (q) => q.c === 'TP1' ? !!S.set.ahead1 : q.c === 'TP3' ? !!S.set.ahead3 : !!S.set.ahead;
  function rebuildIndex() {
    BYKEY = {}; BANK.forEach(q => BYKEY[q.k] = q); TOPQ.forEach(q => { BYKEY[q.k] = q; });
    S.decks.forEach(d => d.items.forEach(q => { BYKEY[q.k] = q; }));
  }
  rebuildIndex();

  /* ---- helpers ---- */
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function money(n) {
    n = Math.floor(n);
    if (n < 10000) return '$' + n.toLocaleString('en-US');
    if (n < 1e6) return '$' + (n / 1e3).toFixed(1) + 'k';
    if (n < 1e9) return '$' + (n / 1e6).toFixed(2) + 'M';
    if (n < 1e12) return '$' + (n / 1e9).toFixed(2) + 'B';
    if (n < 1e15) return '$' + (n / 1e12).toFixed(2) + 'T';
    return '$' + (n / 1e15).toFixed(2) + 'Qa';
  }
  const franchiseMult = () => 1 + 0.25 * S.franchises + 0.5 * (S.retired || 0);
  /* event pay: units of 10 (one easy question) scaled by Stocked Shelves, franchises, retirements and pay buffs, so events stay worth the stop as the shop grows */
  const evtPay = (u) => Math.max(1, Math.round(u * 10 * (1 + 0.25 * S.up.shelf) * franchiseMult() * buffPay()));
  const shopOwn = id => !!id && ((S.store || {}).own || []).indexOf(id) >= 0;
  const uniOf = () => SHOP_UNI.find(u => u[0] === (S.store || {}).uni);
  const uniBuff = () => { const u = uniOf(); return u && S.up.tech >= 1 ? u[5] : {}; };
  const techRate = () => 0.4 * (0.5 + S.rep / 100) * franchiseMult() * (1 + 0.25 * S.up.shelf) * (1 + 0.4 * S.up.train) * (1 + (uniBuff().tech || 0) + gearBuff().tech);
  const passive = () => S.up.tech * techRate();
  /* power-ups: consumables bought in the Shop (Power-ups). Counts live in S.pw. */
  const PW_MAX = 9;
  const PW = {
    hint: { name: 'Hint pill', emoji: '💊', base: 60, note: 'Removes two wrong answers on one question. Pays half.' },
    second: { name: 'Second chance', emoji: '🔁', base: 120, note: 'Arm it on a question. If your first pick is wrong, you get one more try. No streak or reputation loss, pays half, and it still counts as a miss for mastery.' },
    binder: { name: 'Reference binder', emoji: '📘', base: 90, note: 'Shows where this question comes from (week, topic and study source). Pays 15% less.' }
  };
  const pwCost = (k) => shopPx(Math.round(PW[k].base * franchiseMult()));
  const pwAdd = (k, n) => { S.pw[k] = Math.min(PW_MAX, (S.pw[k] || 0) + n); };
  const upTotal = () => Object.keys(S.up).reduce((a, k) => a + S.up[k], 0);
  const customCount = () => S.decks.reduce((a, d) => a + d.items.length, 0);
  const shopName = () => (S.shop && S.shop.trim()) || 'Corner Rx';
  function tierName() { const n = upTotal(); return n < 3 ? 'Corner shop' : n < 8 ? 'Neighborhood pharmacy' : n < 15 ? 'Community pharmacy' : n < 25 ? 'Hospital pharmacy' : 'Pharmacy campus'; }
  function rankInfo() {
    let i = 0; for (let k = 0; k < RANKS.length; k++) if (S.correct >= RANKS[k][0]) i = k;
    const next = RANKS[i + 1];
    return { name: RANKS[i][1], from: RANKS[i][0], to: next ? next[0] : null };
  }

  /* ---- avatar (HTML card) ---- */
  const JIM_LINES = ['Sorry, sorry, can I ask something quick? *mops forehead*', 'It is a little warm in here, right? Anyway, question...', 'I am not nervous. You are nervous. Okay, question:'];
  const JIM_BREAK = ['Hey, uh, is my prescription ready yet?', 'Is my prescription ready? I have been here forever.', 'Excuse me, quick thing, is my prescription done?'];
  const CALLER_LINES = ['I TRIED TO CALL and nobody picked up!', 'I called three times! Where is the manager?', 'Your phone just rang and rang. Unacceptable!'];
  function avatar(seed, mood, karen, sweaty, elder, him) {
    const url = World.ok && World.portrait ? World.portrait(seed, karen, sweaty, elder, him) : null;
    if (url) return '<img class="avatar lp ' + (karen ? 'k' : sweaty ? 's' : '') + ' ' + (mood || '') + '" src="' + url + '" alt="" width="64" height="64" aria-hidden="true">';
    const skins = ['#F2C9A5', '#E0A97E', '#C48A5E', '#8D5A3B', '#F6D7BD', '#6F4429'];
    const hairs = ['#2B1B12', '#6B3A1E', '#B5651D', '#D9B25A', '#A8A8A8', '#1E1E2E'];
    const shirts = ['#0E9A8E', '#F1A20E', '#E04F3A', '#5B7FD1', '#8A63C9', '#3E8E41'];
    const s = seed, skin = karen ? '#E8745F' : sweaty ? '#D4DAAE' : skins[s % 6], hair = elder ? '#E6E6EE' : karen ? '#E8C766' : sweaty ? '#2E2420' : hairs[(s >> 3) % 6], shirt = karen ? '#D9467A' : sweaty ? '#8A97A8' : shirts[(s >> 5) % 6], style = karen ? 3 : sweaty ? 4 : (s >> 7) % 3;
    const hairSvg = style === 4 ? `<path d="M18 28c0-10 6-15 14-15s14 5 14 15c-3-4-8-6-14-6s-11 2-14 6z" fill="${hair}"/><path d="M22 14l-2-7 6 5M32 11v-8l4 7M40 14l5-6-1 8" stroke="${hair}" stroke-width="3" fill="${hair}" stroke-linecap="round"/>`
      : style === 3 ? `<path d="M15 40c-3-18 6-28 17-28s20 10 17 28h-6c1-9-3-14-11-14s-12 5-11 14z" fill="${hair}"/>`
      : style === 0 ? `<path d="M17 30c0-12 7-18 15-18s15 6 15 18c-4-6-10-8-15-8s-11 2-15 8z" fill="${hair}"/>`
      : style === 1 ? `<path d="M16 32c-2-14 7-21 16-21s18 7 16 21c-3-7-8-11-16-11s-13 4-16 11z" fill="${hair}"/><circle cx="32" cy="9" r="5" fill="${hair}"/>`
      : `<path d="M20 24c3-8 8-10 12-10s9 2 12 10c-5-3-8-3-12-3s-7 0-12 3z" fill="${hair}"/>`;
    const face = sweaty ? (mood === 'ok' ? '<path d="M27 41q5 4 10 0" stroke="#3a1f12" stroke-width="2.2" fill="none" stroke-linecap="round"/>' : '<path d="M25 44q3-3 6 0t7 0" stroke="#3a1f12" stroke-width="2.2" fill="none" stroke-linecap="round"/>')
      : karen && mood !== 'ok'
      ? '<path d="M22 27l8 3M42 27l-8 3" stroke="#3a1f12" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="32" cy="42" rx="5" ry="3.4" fill="#3a1f12"/>'
      : mood === 'ok' ? '<path d="M26 40q6 7 12 0" stroke="#3a1f12" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
      : mood === 'bad' ? '<path d="M26 44q6-6 12 0" stroke="#3a1f12" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
      : '<path d="M27 41q5 3 10 0" stroke="#3a1f12" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    const steam = sweaty ? '<g fill="#8FD8FF"><path d="M46 20q3 5 0 8q-3-3 0-8z"/><path d="M14 26q2.5 4 0 7q-2.5-3 0-7z"/><path d="M50 36q2 4 0 6q-2-2 0-6z"/></g>' : karen && mood !== 'ok' ? '<g fill="#fff" opacity=".85"><circle cx="10" cy="14" r="3"/><circle cx="54" cy="12" r="3.5"/><circle cx="6" cy="24" r="2"/></g>' : '';
    return `<svg class="avatar" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="18" style="fill:${karen ? 'var(--coral-soft)' : sweaty ? 'var(--amber-soft)' : 'var(--surface2)'}"/>${steam}<path d="M8 64c2-12 12-17 24-17s22 5 24 17z" fill="${shirt}"/><circle cx="32" cy="32" r="15" fill="${skin}"/>${hairSvg}${sweaty ? '<circle cx="26" cy="33" r="4.2" fill="#fff"/><circle cx="38" cy="33" r="4.2" fill="#fff"/>' : ''}<circle cx="26" cy="33" r="2" fill="#2b1b12"/><circle cx="38" cy="33" r="2" fill="#2b1b12"/>${face}</svg>`;
  }

  /* ---- question selection ---- */
  let cur = null, lastKey = null, view = 'q', dirty = false, armed = null, armedDeck = null, sweatyOwed = false;
  const draft = { name: '', text: '', from: '' }, qz = { name: '', url: '', text: '', dir: 'td' };
  let studyMsg = '';

  const todayStr = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  function eligible(q) {
    const st = S.set;
    if (st.mode === 'review') return !(q.from && q.from > todayStr()) && srDue(S.mastery[q.k]);
    if (q.c === 'TP1') { if (!p1On(q.wk)) return false; } else if (q.c === 'TP3') { if (!p3On(q.wk)) return false; } else if (q.c === 'TOP') { if (!p2On(q.wk)) return false; if (finalOn() && !FINAL_IDS.has(q.ref)) return false; } else if (q.from && q.from > todayStr()) return false;
    if (isTop(q) && wkTypeOff(q)) return false;
    if (!st.topics[q.c] || st.diffs.indexOf(q.d) < 0) return false;
    if (st.mode === 'missed') return S.missed.indexOf(q.k) >= 0;
    if (st.mode === 'new') return !S.mastery[q.k];
    return true;
  }
  function poolQs() {
    const arr = [];
    BANK.forEach(q => { if (eligible(q)) arr.push(q); });
    TOPQ.forEach(q => { if (eligible(q)) arr.push(q); });
    S.decks.forEach(d => { if (d.enabled) d.items.forEach(q => { if (eligible(q)) arr.push(q); }); });
    return arr;
  }
  const WK_TYPES = [['bg', 'Brand / generic'], ['ind', 'Indications (select all if several)'], ['moa', 'Mechanism'], ['cn', 'Counseling (select all)'], ['class', 'Drug class']];
  /* P3 week picker: S.set.p3sel = { weekNumber: true } once the player has chosen. Before that, the old rules apply (open weeks, Study ahead, This week only, p3off). */
  /* Week pickers for the weekly drug lists. k is 'p2' (WEEKS) or 'p3' (P3WEEKS). Selection is saved in S.set[k + 'sel'] = { weekNumber: true } once the player has chosen.
     Before that, the old rules apply (started weeks, Study ahead, This week only, p3off) so older saves behave the same. */
  const WKCFG = {
    p2: { L: WEEKS, M: WK, cur: curWeek, only: 'wkOnly', ahead: 'ahead', topic: 'TOP' },
    p3: { L: P3WEEKS, M: WK3, cur: curWeek3, only: 'wkOnly3', ahead: 'ahead3', topic: 'TP3' },
    p1: { L: P1WEEKS, M: WK1, cur: curWeek1, only: 'wkOnly1', ahead: 'ahead1', topic: 'TP1', auto: true }
  };
  const wkOn = (k, n) => { const st = S.set, c = WKCFG[k], sel = st[k + 'sel']; if (sel) { const w0 = c.M[n]; if (c.auto && sel[n] === undefined && w0 && st[k + 'selAt'] && w0.from > st[k + 'selAt'] && w0.from <= todayStr()) return true; return !!sel[n]; } /* cumulative lists (P1): a week that starts after the player's last pick joins automatically */ if (st[c.only]) return n === c.cur(); const w = c.M[n]; return !!w && (w.from <= todayStr() || !!st[c.ahead]) && !(st[k + 'off'] && st[k + 'off'][n]); };
  const wkSel = (k) => { const o = {}; WKCFG[k].L.forEach(w => { if (wkOn(k, w.n)) o[w.n] = true; }); return o; };
  const wkOpenSel = (k) => { const o = {}, t = todayStr(); WKCFG[k].L.forEach(w => { if (w.from <= t) o[w.n] = true; }); return o; };
  const wkOnlyNow = (k) => { const c = WKCFG[k].cur(), ks = Object.keys(wkSel(k)); return !!c && ks.length === 1 && +ks[0] === c; };
  const FINAL_IDS = new Set([7,82,115,164,205,229,239,296,38,40,41,55,63,100,165,181,9,60,71,78,101,183,214,284,95,167,175,184,15,51,76,128,107,199,11,14,17,18,21,32,44,52,72,90,99,185,25,37,50,93,157,201,243,253,258,271,127,146,195,203,254]), finalOn = () => !!S.set.p2final;
  const p1On = (n) => wkOn('p1', n), p3On = (n) => wkOn('p3', n), p2On = (n) => wkOn('p2', n);
  /* a week counts as unlocked once it has started or the player picked it */
  const wk2Open = (w) => w.from <= todayStr() || p2On(w.n);
  function wkPick(k, v, a) {
    const st = S.set, c = WKCFG[k];
    if (k === 'p2' && a !== 'final') st.p2final = false;
    if (a === 'final') {
      if (st.p2final) { st.p2final = false; return true; }
      const o = {}; DRUGS.forEach(d => { if (FINAL_IDS.has(d.id) && WK[d.w]) o[d.w] = true; }); st.p2sel = o; st.topics[c.topic] = true; st.p2final = true; st[c.only] = false; st.p2selAt = todayStr(); return true;
    }
    if (a === 'toggle') { const o = wkSel(k); if (o[v]) delete o[v]; else { o[v] = true; st.topics[c.topic] = true; } st[k + 'sel'] = o; }
    else if (a === 'all') { const o = wkSel(k); c.L.filter(w => wkInSem(w, curSem())).forEach(w => { o[w.n] = true; }); st[k + 'sel'] = o; st.topics[c.topic] = true; }
    else if (a === 'none') { const o = wkSel(k); c.L.filter(w => wkInSem(w, curSem())).forEach(w => { delete o[w.n]; }); st[k + 'sel'] = o; }
    else if (a === 'first15') { const o = {}; c.L.slice(0, 15).forEach(w => { o[w.n] = true; }); st[k + 'sel'] = o; st.topics[c.topic] = true; }
    else if (a === 'sofar') { if (!c.cur()) { toast('No week has started yet. Tap a week below to preview it.'); return false; } st[k + 'sel'] = wkOpenSel(k); st.topics[c.topic] = true; }
    else if (a === 'only') {
      const cw = c.cur(); if (!cw) { toast('No week has started yet. Tap a week below to preview it.'); return false; }
      if (wkOnlyNow(k)) { st[k + 'sel'] = st[k + 'prev'] && Object.keys(st[k + 'prev']).length ? st[k + 'prev'] : wkOpenSel(k); st[k + 'prev'] = null; }
      else { st[k + 'prev'] = wkSel(k); st[k + 'sel'] = {}; st[k + 'sel'][cw] = true; st.topics[c.topic] = true; }
    } else if (a === 'course') { const o = wkSel(k), on = v.split('|')[1] === '1'; c.L.forEach(w => { if (w.t === v.split('|')[0]) { if (on) o[w.n] = true; else delete o[w.n]; } }); st[k + 'sel'] = o; if (on) st.topics[c.topic] = true; }
    st[c.only] = false; st[k + 'selAt'] = todayStr(); return true;
  }
  function wkSchedHTML(k, title) {
    const st = S.set, c0 = WKCFG[k], sem = curSem(), L = c0.L.filter(w => wkInSem(w, sem)), c = Object.assign({}, c0, { L: L }), t = todayStr(), cw = c.cur(), n = L.filter(w => wkOn(k, w.n)).length;
    const row = (w) => { const on = wkOn(k, w.n), started = w.from <= t, cnt = w.ids ? w.ids.length : DRUGS.filter(d => d.w === w.n).length, lab = (w.t ? 'Wk ' + w.wk + ' · ' : '') + w.d;
      return `<li class="${w.n === cw ? 'now' : started || on ? '' : 'lock'}${on ? '' : ' off'}${shown(w) ? '' : ' upc'}"${shown(w) ? '' : ' hidden'} data-find="${esc(('week ' + w.wk + ' wk ' + w.wk + ' ' + (w.t || '') + ' ' + w.d + ' ' + w.topic + (w.n === cw ? ' this week now' : '')).toLowerCase())}"><button type="button" data-act="wkpick" data-v="${k}:${w.n}" aria-pressed="${on}" aria-label="${esc(lab)} ${esc(w.topic)}: ${on ? 'on' : 'off'}"><i class="p3box">${on ? '✓' : ''}</i><b>${esc(lab)}</b><span>${esc(w.topic)}</span><small>${on ? cnt + ' drugs' + (w.n === cw ? ' · this week' : started ? '' : ' · upcoming') : 'off'}</small></button></li>`; };
    const started = c.L.filter(w => w.from <= t), up = c.L.filter(w => w.from > t), foldUp = up.length > 3 && !st[k + 'up'];
    const shown = (w) => w.from <= t || !foldUp || wkOn(k, w.n);
    let body = '';
    const courses = [];
    c.L.forEach(w => { if (w.t && courses.indexOf(w.t) < 0) courses.push(w.t); });
    if (courses.length) courses.forEach(cr => {
      const ws = c.L.filter(w => w.t === cr); // upcoming rows are rendered hidden (class upc) so the find box can reach them; the schedule is already limited to one semester
      const allOn = ws.every(w => wkOn(k, w.n));
      body += `<div class="crshd"><b>${esc(cr)}</b><span><button type="button" class="link" data-act="wkcourse" data-v="${k}:${esc(cr)}|1">All</button> &middot; <button type="button" class="link" data-act="wkcourse" data-v="${k}:${esc(cr)}|0">None</button></span></div><ol class="p3sched">${ws.map(row).join('')}</ol>`;
    });
    else body = `<ol class="p3sched">${c.L.map(row).join('')}</ol>`;
    const hidden = c.L.filter(w => !shown(w)).length;
    const more = up.length > 3 ? `<button type="button" class="link upmore" data-act="wkup" data-v="${k}">${st[k + 'up'] ? 'Hide' : 'Show'} upcoming weeks${hidden ? ' (' + hidden + ' more)' : ''}</button>` : '';
    return `<div class="grp"><div class="grphd"><button type="button" class="fold" data-act="wkfold" data-v="${k}" aria-expanded="${!st[k + 'fold']}"><i>${st[k + 'fold'] ? '▸' : '▾'}</i> ${title}</button><span class="grpr"><button type="button" class="chip sm" data-act="wkpick" data-v="${k}:only" aria-pressed="${wkOnlyNow(k)}">This week only</button>${c.auto ? `<button type="button" class="link" data-act="wkpick" data-v="${k}:sofar">So far</button> &middot; ` : ''}${k === 'p2' && sem === 'F26' ? `<button type="button" class="link" data-act="wkpick" data-v="${k}:first15" title="Weeks 1 to 15, the final exam drugs">Weeks 1-15</button> &middot; <button type="button" class="link" data-act="wkpick" data-v="${k}:final" aria-pressed="${finalOn()}" title="Only the ${FINAL_IDS.size} drugs on the PHAR 443 final exam list">${finalOn() ? '&#10003; ' : ''}Final drugs</button> &middot; ` : ''}<button type="button" class="link" data-act="wkpick" data-v="${k}:all">All</button> &middot; <button type="button" class="link" data-act="wkpick" data-v="${k}:none">None</button></span></div>${st[k + 'fold'] ? `<p class="note wkfoldnote">${n} of ${c.L.length} weeks on. Tap ${title} to show the schedule.</p>` : ''}<div class="wkbody"${st[k + 'fold'] ? ' hidden' : ''}>${body + more}<p class="note">${k === 'p3' ? weekNote3() : weekNote()}</p></div><div class="chips" aria-label="Weekly question types">${WK_TYPES.map(x => `<button type="button" class="chip" data-act="wktype" data-v="${x[0]}" aria-pressed="${!(st.wkTypes && st.wkTypes[x[0]] === false)}">${x[1]}</button>`).join('')}</div></div>`;
  }
  const wkTypeOff = (q) => !!(S.set.wkTypes && S.set.wkTypes[q.wt] === false);
  const focusOn = () => !!S.set.focus;
  const labOn = () => !!S.lab;
  const LEARN_SEC = 300, learning = () => (S.playSec || 0) < LEARN_SEC; // the first five minutes: slower line, no surprise events
  const timerOn = () => S.set.timer && !S.set.focus && !labOn() && !(cur && cur.q && cur.q.c === 'KIN');
  const calcOn = () => S.set.topics.CALC && S.set.mode !== 'missed' && S.set.mode !== 'review';
  const retry = [];
  function chooseQ(karen) {
    let qs = poolQs();
    if (karen) { const hard = qs.filter(q => q.d >= 2); if (hard.length) qs = hard; }
    if (qs.length > 1) qs = qs.filter(q => q.k !== lastKey);
    // smart mix: a missed question comes back within a few cards until it sticks
    if (S.set.mode === 'mixed' && !karen) {
      const due = retry.filter(r => r.due <= S.served), hit = due.length && qs.find(q => q.k === due[0].k);
      if (hit) { retry.splice(retry.indexOf(due[0]), 1); return hit; }
    }
    const items = qs.map(q => {
      let w = 1;
      if (S.set.mode === 'mixed') { const m = S.mastery[q.k], box = m ? m.box : -1; w = box < 0 ? 4 : [10, 5, 0.8, 0.15][box]; if (m && m.cw) w *= 1.6; }
      if (isTop(q)) w *= q.wk === wkNow(q) ? 3 : q.from > todayStr() ? 1.5 : 0.7;
      return [q, w];
    });
    if (calcOn()) items.push([null, S.set.mode === 'mixed' ? 5 : S.set.mode === 'new' ? 2 : 3]);
    if (!items.length) return null;
    let r = Math.random() * items.reduce((a, b) => a + b[1], 0), chosen = items[items.length - 1][0];
    for (const it of items) { r -= it[1]; if (r <= 0) { chosen = it[0]; break; } }
    if (chosen) return chosen;
    for (let i = 0; i < 20; i++) { const c = genCalc(); if (S.set.diffs.indexOf(c.d) >= 0 && (!karen || c.d >= 2 || i > 12)) return c; }
    return null;
  }
  const KAREN_SEC = 25;
  let devForce = null; // dev: 'karen' or 'sweaty' makes the next new patient that kind
  function karenRoll() {
    if (devForce === 'karen') { devForce = null; return true; }
    if (focusOn() || learning() || labOn()) return false;
    if (S.karenCd > 0) { S.karenCd--; return false; }
    if (S.served < 6 || upTotal() < 2) return false;
    if (Math.random() < 0.25) { S.karenCd = 8; save(); return true; }
    return false;
  }
  /* the hard-of-hearing visitor: a greeting nobody can hear, then a bonus question that pays out a free upgrade */
  function elderRoll() {
    if (focusOn() || learning() || labOn()) return false;
    if (S.elderCd > 0) { S.elderCd--; return false; }
    if (S.served < 8) return false;
    if (Math.random() < 0.16) { S.elderCd = 10; save(); return true; }
    return false;
  }
  const ELDER_F = ['Mrs. Gable', 'Gladys', 'Miss Penny', 'Mrs. Whitfield'], ELDER_M = ['Mr. Albright', 'Harold', 'Mr. Lindqvist', 'Grandpa Walt'];
  const ELDER_ASK = ["I'm here to pick up my prescription.", "Hello, dear. I'm here to pick up my prescription.", "Good morning. I've come to pick up my prescription."];
  const ELDER_GREET = [['Yes, how can I help?', 'Who is the prescription for?'], ['Sure, what name is it under?', 'Of course, how can I help you?'], ['Welcome in. How can I help?', 'Who is the prescription for?']];
  function learnOff() { S.playSec = Math.max(S.playSec || 0, LEARN_SEC); save(); }
  function elderPick() {
    if (!cur || !cur.elder || cur.elderStage !== 0) return;
    cur.elderStage = 1; World.elderConfuse(true); SFX.play('huh'); renderPanel();
    setTimeout(() => { if (cur && cur.elder && cur.elderStage === 1) { cur.elderStage = 2; cur.t0 = Date.now(); cur.flavor = pick(['Oh, never mind, dear. Maybe you can help me with this instead.', 'Hmm? Oh, forget it. Tell me something, will you?', 'Nevermind that. My grandson says you know all about medicine:']); World.elderConfuse(false); renderPanel(); } }, 2300);
  }
  function elderHTML() {
    const stage = cur.elderStage, hear = stage === 1;
    const opts = ELDER_GREET[cur.seed % ELDER_GREET.length].map((t, i) => `<button type="button" class="opt" style="grid-row:${i + 1};grid-column:1" data-elder="${i}" ${hear ? 'disabled' : ''}><kbd>${i + 1}</kbd><span>${esc(t)}</span></button>`).join('');
    return `<article class="rx elder"><div class="rx-head"><span class="rx-sym" aria-hidden="true">&#8478;</span><div class="rx-meta"><b>${esc(cur.name.toUpperCase())} \u00B7 prescription pick-up</b><span>Say hello</span></div></div>
      <div class="rx-body"><div class="patient ${hear ? 'hear' : ''}">${avatar(cur.seed, 'idle', false, false, true)}${hear ? '<span class="cmarks" aria-hidden="true"><i>?</i><i>?</i><i>?!</i></span>' : ''}<div class="bubble"><em>${hear ? '*cups a hand to her ear*' : esc(cur.name)}</em><p>${hear ? 'WHAT?? I can’t hear you!' : esc(cur.ask)}</p></div></div>
      <div class="opts" role="group" aria-label="Greeting choices">${opts}</div>
      <div class="tools"><span class="keyhint">${hear ? 'She leans in closer...' : 'Pick a greeting.'}</span></div></div></article>`;
  }
  function elderGift() {
    const open = UPS.filter(u => S.up[u.id] < u.max);
    if (!open.length) { const bonus = Math.round(120 * franchiseMult()); S.cash += bonus; S.earned += bonus; return '<p class="gift"><b>' + esc(cur.name) + ' is delighted.</b> Everything is already maxed, so she tips ' + money(bonus) + '.</p>'; }
    const u = pick(open); S.up[u.id]++;
    save(); renderStats(); renderStore(); renderUpgrades(); renderFranchise();
    return '<p class="gift"><b>' + esc(cur.name) + ' tells all her friends about you.</b> Free upgrade: ' + esc(u.name || u.short) + ' is now level ' + S.up[u.id] + '.</p>';
  }
  function sweatyRoll() {
    if (devForce === 'sweaty') { devForce = null; return true; }
    if (focusOn() || learning() || labOn()) return false;
    if (S.sweatyCd > 0) { S.sweatyCd--; return false; }
    if (S.served < 3) return false;
    if (Math.random() < 0.22) { S.sweatyCd = 5; save(); return true; }
    return false;
  }
  function endInterrupt() {
    if (!cur || !cur.interrupt || cur.interrupt.dismissed) return;
    cur.interrupt.dismissed = true; World.interrupt(false);
  }
  function resumeTimers() {
    if (cur && cur.pausedAt) { const d = Date.now() - cur.pausedAt; cur.t0 += d; if (cur.interrupt) cur.interrupt.t0 += d; cur.pausedAt = 0; }
  }
  function newCard() {
    qExpand();
    endInterrupt();
    if (World.ok && World.synOn && World.synOn()) World.setSyn(false);
    if (labOn()) return labCard();
    let info;
    if (World.ok) info = World.nextCustomer();
    else {
      info = { seed: Math.floor(Math.random() * 100000), karen: karenRoll(), sweaty: false };
      if (phone.pending && !focusOn()) { phone.pending = false; info.karen = true; info.caller = true; }
      if (!info.karen) info.sweaty = sweatyRoll();
    }
    if (forceSp) { info.recall = forceSp.recall || null; info.regular = forceSp.regular || null; if (forceSp.seed) info.seed = forceSp.seed; info.body = forceSp.body || info.body; forceSp = null; }
    if (!World.ok && !info.karen && !info.sweaty && !info.recall && !info.regular && !info.evt) { const x = specialRoll(); if (x) { info.seed = x.seed; info.body = x.body; if (x.kind === 'recall') info.recall = x.k; else info.regular = x.n; } }
    if (!World.ok && !info.karen && !info.sweaty && !info.recall && !info.regular) info.elder = elderRoll();
    if (!info.karen && !info.sweaty && !info.elder && !info.evt && (forceEvt || !World.ok)) info.evt = eventRoll();
    const calm = focusOn(), karen = !!info.karen && !calm, sweaty = !!info.sweaty && !karen && !calm, elder = !!info.elder && !karen && !sweaty && !calm, evt = !karen && !sweaty && !elder && !calm && info.evt ? info.evt : null, sp = (!karen && !sweaty && !elder && !evt && !calm) ? spResolve(info, false) : null, q = evt ? evQuestion(evt) : (sp && sp.q) || (forceHim && !karen && !sweaty && !elder && !calm && himPick()) || chooseQ(karen);
    view = 'q';
    const himDev = forceHim; forceHim = false;
    if (!q) { cur = { empty: true, seed: info.seed, karen: false }; renderPanel(); return; }
    const himWalk = q.c === 'HIM' && !evt && !karen && !sweaty && !elder && !calm && World.ok && !!World.himArrive && (!S.himDone || himDev);
    const opts = q.place ? [{ t: q.a, ok: true }, { t: 'At least one blank was empty or wrong', ok: false }] : q.draw ? [{ t: q.a, ok: true }, { t: 'Your line did not match the real curve closely enough', ok: false }] : q.ms ? shuffle(q.as.map(t => ({ t, ok: true })).concat(q.w.map(t => ({ t, ok: false })))) : (q.fixed ? (x => x.slice().sort((a, b) => (a.t === 'True' ? 0 : 1) - (b.t === 'True' ? 0 : 1))) : shuffle)([q.a, ...q.w].map((t, i) => ({ t, ok: i === 0 })));
    cur = { q, sel: {}, wasMissed: S.missed.indexOf(q.k) >= 0, opts, t0: Date.now(), done: false, hint: false, karen, sweaty, elder, elderStage: elder ? 0 : 2, ask: pick(ELDER_ASK), caller: !!info.caller && !calm, name: karen ? 'Karen' : sweaty ? 'Jittery Jim' : elder ? pick(info.seed % 2 === 0 ? ELDER_F : ELDER_M) : evt && EV_NAME[evt] ? pick(EV_NAME[evt]) : pick(NAMES), flavor: info.caller ? pick(CALLER_LINES) : evt ? pick(EV_FLAVOR[evt]) : karen ? pick(KAREN_LINES) : sweaty ? pick(JIM_LINES) : pick(FLAVOR[q.c] || FLAVOR.MY), seed: info.seed, num: S.served + 1, picked: -1, ok: false, resHTML: '', interrupt: null, evt: evt, insp: evt === 'inspector' ? { n: 1, of: 3, ok: 0, used: [q.k] } : null, review: reviewDue(S.mastery[q.k]), body: info.body || 'normal' };
    if (info.recall) delete spOut['r' + info.recall]; if (info.regular) delete spOut['g' + info.regular];
    if (sp) spApply(sp);
    if (q.c === 'HIM') { cur.name = 'Andy'; if (himWalk) World.himArrive(); }
    if (evt === 'inspector') SFX.play('siren'); else if (evt === 'driver') SFX.play('thud'); else if (S.served > 0) SFX.play('bell');
    if (sweatyOwed && calm) sweatyOwed = false;
    if (sweatyOwed) { sweatyOwed = false; cur.interrupt = { t0: Date.now(), dur: 7000, a: Math.floor(Math.random() * 3), dismissed: false, line: pick(JIM_BREAK) }; World.interrupt(true); }
    renderPanel();
  }

  /* ---- answering ---- */
  function karenTakes() {
    const owned = UPS.filter(u => S.up[u.id] > 0);
    if (!owned.length) return { none: true };
    if (Math.random() < Math.min(0.6, 0.1 * S.up.counsel)) return { saved: true };
    let r = Math.random() * owned.reduce((a, u) => a + S.up[u.id], 0), u = owned[0];
    for (const x of owned) { r -= S.up[x.id]; if (r <= 0) { u = x; break; } }
    const from = S.up[u.id]; S.up[u.id]--;
    World.karenLoss(u.id);
    return { lost: u, from, to: from - 1 };
  }
  const confNeeded = () => S.set.conf !== false && srOn() && cur && cur.q && !askedToday(cur.q.k) && cur && cur.q && !cur.q.gen && !cur.q.draw && !cur.q.place && !cur.q.meta && !cur.karen && !cur.sweaty && !cur.elder && !cur.lab && !cur.caller && !cur.evt && !cur.visit;
  function answer(idx, conf) {
    if (!cur || cur.empty || cur.done || view !== 'q') return;
    if (cur.elder && cur.elderStage < 2) { if (idx >= 0 && idx < 2 && cur.elderStage === 0) elderPick(); return; }
    const q = cur.q; let o = cur.opts[idx], msOk = null;
    if (q.meta && idx >= 0 && !cur.site && !cur.done) { toast('Tap the site on the structure first.'); return; }
    if (conf === undefined && confNeeded()) {
      const okPick = idx === -2 ? Object.keys(cur.sel).length > 0 : !!(o && !o.gone && !isBlocked(idx));
      if (okPick) { cur.pend = idx; cur.tPick = cur.tPick || Date.now(); renderPanel(); const f = document.querySelector('.confbtn[data-conf="sure"]'); if (f) f.focus({ preventScroll: true }); }
      return;
    }
    if (q.ms && idx === -2) {
      const chosen = cur.opts.map((x, i) => i).filter(i => cur.sel[i]);
      if (!chosen.length) return;
      msOk = cur.opts.every((x, i) => !!cur.sel[i] === x.ok);
      const w = cur.opts.findIndex((x, i) => cur.sel[i] && !x.ok);
      idx = w >= 0 ? w : chosen[0]; o = cur.opts[idx];
    } else if (idx >= 0 && (!o || o.gone || isBlocked(idx))) return;
    else if (q.ms && idx >= 0) return;
    endInterrupt();
    if (cur.secArmed && !cur.secUsed && idx >= 0 && S.pw.second > 0 && !(msOk !== null ? msOk : o.ok)) {
      cur.secUsed = true; cur.secArmed = false; cur.pend = undefined; cur.tPick = 0; S.pw.second--;
      if (q.ms) cur.sel = {}; else o.gone = true;
      SFX.play('bad'); toast('Second chance used. Try again.'); save(); renderPanel(); return;
    }
    const siteOk = !q.meta || (idx >= 0 && [].concat(q.meta.site).indexOf(cur.site) >= 0), ok = (msOk !== null ? msOk : idx >= 0 && o.ok) && siteOk, elapsed = ((cur.tPick || Date.now()) - cur.t0) / 1000, karen = cur.karen, sweaty = cur.sweaty;
    cur.done = true; cur.picked = idx; cur.ok = ok; S.served++;
    const unseen = !q.gen && !(S.mastery[q.k] && S.mastery[q.k].seen);
    let pay = 0; const chips = []; let head = '', extra = '';
    if (ok) {
      S.streak++; S.missRun = 0; S.best = Math.max(S.best, S.streak); S.correct++; holCorrect(); boardPushSoon();
      const base = 10 * [1, 1.6, 2.4][q.d - 1];
      const shelf = 1 + 0.25 * S.up.shelf;
      const speed = timerOn() ? 1 + 0.5 * Math.max(0, 1 - elapsed / (20 + gearBuff().time)) : 1;
      const bz = buffOn() ? 3 : 1, streakN = Math.min(S.streak * bz, (5 + 3 * S.up.counsel + gearBuff().streak) * bz), streak = 1 + 0.05 * streakN;
      const lucky = Math.random() < 0.06 * S.up.robot, fr = franchiseMult();
      pay = Math.max(1, Math.round(base * shelf * speed * streak * fr * buffPay() * (lucky ? 2 : 1) * (cur.hint ? 0.5 : 1) * (cur.secUsed ? 0.5 : 1) * (cur.binder ? 0.85 : 1) * (cur.recall ? 1.5 : 1) * (cur.regular ? 1.25 : 1) * (karen ? 2 : 1) * (sweaty ? 1.5 : 1) * (rush.on ? 1.5 : 1) * (cur.lab ? 1.5 : 1)));
      chips.push(`<span class="big">+${money(pay)}</span>`, `<span>base $${base.toFixed(0)}</span>`);
      if (blessOn()) chips.push('<span>Andy’s blessing x' + BLESS_MULT.toFixed(2) + '</span>');
      if (S.up.shelf) chips.push(`<span>shelves x${shelf.toFixed(2)}</span>`);
      if (timerOn()) chips.push(`<span>speed x${speed.toFixed(2)}</span>`);
      if (streakN > 0) chips.push(`<span>streak x${streak.toFixed(2)} (${S.streak} in a row)</span>`);
      if (S.franchises) chips.push(`<span>locations x${fr.toFixed(2)}</span>`);
      if (rush.on) chips.push('<span>rush hour x1.50</span>');
      if (cur.lab) chips.push('<span>compounding bench x1.50</span>');
      if (lucky) chips.push('<span>robot: double fill</span>');
      if (cur.hint) chips.push('<span>hint pill x0.5</span>');
      if (cur.secUsed) chips.push('<span>second chance x0.5</span>');
      if (cur.binder) chips.push('<span>binder x0.85</span>');
      if (cur.recall) chips.push('<span>recall bonus x1.50</span>');
      if (cur.regular) chips.push('<span>regular x1.25</span>');
      if (karen) chips.push('<span>Karen calmed x2</span>');
      if (sweaty) chips.push('<span>Jim relieved x1.5</span>');
      S.cash += pay; S.earned += pay; S.rep = Math.min(100, S.rep + (karen ? 5 : sweaty ? 3 : 2) + gearBuff().rep);
      if (q.gen) S.calcOK++;
      if (cur.lab) { S.labOK = (S.labOK || 0) + 1; }
      if (karen) S.karenWin++;
      if (sweaty) S.jimWin++;
      extra += streakGift(pay); SFX.play('ok'); SFX.play('coin');
      head = karen ? 'Karen is satisfied. Big tip!' : sweaty ? 'Jim mops his brow. Thank you!' : pick(['Order filled!', 'Correct!', 'Nice catch!', 'Spot on!']);
    } else {
      const kept = buffKeep(); if (!kept) S.streak = 0; S.missRun = (S.missRun || 0) + 1; S.missBest = Math.max(S.missBest || 0, S.missRun); S.wrong++; S.rep = Math.max(0, S.rep - (karen ? 10 : 6)); SFX.play('bad');
      chips.push(`<span>reputation -${karen ? 10 : 6}</span>`, kept ? '<span>tablet buff kept your streak</span>' : '<span>streak reset</span>');
      if (idx < 0) chips.push("<span>time ran out</span>");
      if (!q.gen) chips.push('<span>queued for review</span>');
      head = karen ? 'Karen demands a refund!' : sweaty ? 'Jim sweats even harder.' : (idx < 0 ? 'Out of time.' : 'Not quite.');
      if (sweaty) { S.jimLoss++; sweatyOwed = true; chips.push('<span>Jim will be back</span>'); extra = '<p class="karen-loss"><b>Jim is not leaving.</b> He will interrupt the next patient to ask about his prescription.</p>'; }
      if (karen) {
        S.karenLoss++;
        const r = karenTakes();
        if (r.lost) extra = `<p class="karen-loss"><b>Karen took a refund:</b> ${esc(r.lost.name)} dropped from level ${r.from} to ${r.to}.</p>`;
        else if (r.saved) extra = '<p class="karen-loss"><b>Your Counseling Room talked her down.</b> No upgrade lost this time.</p>';
        else extra = '<p class="karen-loss">Karen stormed out. You had nothing she could take.</p>';
      }
    }
    if (cur.evt) { if (cur.insp) { cur.insp.ok += ok ? 1 : 0; if (cur.insp.n >= cur.insp.of) extra += inspVerdict(); } else extra += evAfter(ok); }
    if (cur.elder) extra += ok ? elderGift() : '<p class="gift sad">She pats your hand anyway and shuffles off. No upgrade this time.</p>';
    if (!q.gen) {
      const m = srSeed(S.mastery[q.k] || { box: 0, seen: 0, ok: 0 });
      const mok = ok && !cur.secUsed;
      const wasDue = reviewDue(m);
      m.seen++;
      const wasNew = m.seen === 1;
      const cf = cur.secUsed ? 'sure' : conf;
      let inc = wasNew ? 2 : 1;
      if (cf === 'guess') { m.gr = (m.gr || 0) + 1; if (m.gr >= 2) m.gr = 0; else inc = wasNew ? 1 : 0; } else m.gr = 0;
      if (mok) { m.ok++; m.lapse = 0; m.box = Math.min(3, m.box + inc); } else slip(m);
      if (srOn()) srUpdate(m, mok, cf);
      if (mok && wasDue) chips.push('<span>memory check passed</span>');
      if (mok && m.box >= 2 && srOn()) chips.push('<span>next review in ' + fmtDays(m.d) + '</span>');
      if (srOn() && cf === 'certain' && !mok) chips.push('<span>you were certain, so this returns first</span>');
      else if (srOn() && cf === 'guess' && mok) chips.push('<span>lucky guess? it will be back soon</span>');
      if (S.set.mode === 'mixed') {
        const ri = retry.findIndex(r => r.k === q.k); if (ri >= 0) retry.splice(ri, 1);
        if (!mok) retry.push({ k: q.k, due: S.served + 3 });
        else if (m.box === 1) retry.push({ k: q.k, due: S.served + 6 });
      }
      S.mastery[q.k] = m;
      if (mok && q.c === 'HIM' && !S.himDone && himAllMastered()) himPending = true;
      const i = S.missed.indexOf(q.k);
      if (!mok && i < 0) S.missed.push(q.k);
      if (mok && m.box >= 2 && i >= 0) S.missed.splice(i, 1);
      lastKey = q.k;
    } else lastKey = null;
    if (!ok || cur.secUsed) recallAdd(q);
    recallDone(ok && !cur.secUsed); regularDone(ok && !cur.secUsed); checkRegulars();
    dailyTick({ ok: ok && !cur.secUsed, q: q, unseen: unseen, recall: !!cur.recall, regular: !!cur.regular });
    questTick({ ok: ok && !cur.secUsed, q: q, unseen: unseen, lab: !!cur.lab });
    shiftNote(q, ok, pay, ok || idx < 0 ? '' : q.ms ? cur.opts.filter((x, i) => cur.sel[i]).map(x => x.t).join(' · ') : o.t);
    save();
    checkAwards();
    if (cur.lab) { S.labN = (S.labN || 0) + 1; save(); } else if (cur.visit) { if (cur.hero) World.himReact(ok); else World.visitorReact(ok); } else World.react(ok, pay);
    if (q.meta) { const ms = MOLS[q.meta.mol]().sites, want = [].concat(q.meta.site)[0]; if (!siteOk) extra += '<p class="why"><b>Site:</b> ' + (cur.site && ms[cur.site] ? 'You tapped the ' + esc(ms[cur.site].t) + '. ' : '') + 'The change happens at the ' + esc(ms[want].t) + ' (shown in green).</p>'; }
    if (q.place && !ok) extra += '<p class="why"><b>Correct blanks:</b> ' + esc(placeSlots(q).map(s => s.a).join(' \u2192 ')) + '</p>';
    if (q.draw && cur.dscore) extra += '<p class="why"><b>Your drawing:</b> ' + esc(cur.dscore.reason) + '</p>';
    const correctText = q.ms ? cur.opts.filter(o2 => o2.ok).map(o2 => o2.t).join(' · ') : cur.opts.find(o2 => o2.ok).t;
    cur.resHTML = `<div class="result ${ok ? 'good' : 'fail'}" id="result"><h3>${esc(head)}</h3>
      ${ok ? '' : q.xp ? xpMissHTML(q) : q.ms ? msMiss() : `<p><b>Answer:</b> ${esc(correctText)}</p>`}${!ok && idx >= 0 && !q.ms && whyNot(o.t) ? '<p class="whynot"><b>Why not \u201C' + esc(o.t) + '\u201D?</b> ' + whyNot(o.t) + '</p>' : ''}${extra}
      <div class="pay">${chips.join('')}</div>${explHTML(q)}
      <div><button class="btn go" id="nextbtn" type="button">${cur.lab ? 'Next order' : 'Next patient'}</button> <!--FLAG--></div></div>`; cur.flagPick = q.ms ? cur.opts.filter((x, i) => cur.sel[i]).map(x => x.t).join(' | ') : (o ? o.t : '');
    renderPanel(); renderStats(); renderStore(); renderUpgrades(); renderMastery(); renderReview(); renderFranchise();
    if (ok) { const b = document.querySelector('.opt[data-i="' + idx + '"]'); if (b) pop(b, '+' + money(pay)); }
    const nb = $('#nextbtn'); if (nb) { nb.focus({ preventScroll: true }); nb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    if (himPending) { himPending = false; himFarewell(false); }
  }
  const FLAG_REPO = 'Jadenrburns/CornerRxGame';
  function flagURL(q, picked) {
    const clip = (t, n) => { t = String(t == null ? '' : t); return t.length > n ? t.slice(0, n - 1) + '\u2026' : t; };
    const ans = q.ms ? (q.as || []).join(' | ') : q.a;
    const title = 'Question feedback: ' + clip(q.q, 80);
    const body = ['**Question**', clip(q.q, 500), '', '**Marked correct**', clip(ans, 300), '', '**Player picked**', clip(picked || '(none)', 300), '',
      '**Category**: ' + (q.c || '') + (q.t ? ' / ' + q.t : '') + (q.wk ? ' (week ' + q.wk + ')' : ''), '**Game version**: ' + GAME_VERSION, '', '**What is wrong or unclear?**', '', ''].join('\n');
    return 'https://github.com/' + FLAG_REPO + '/issues/new?labels=' + encodeURIComponent('question-feedback') + '&title=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(body);
  }
  const FLAG_REASONS = [['wrong', 'The marked answer is wrong'], ['two', 'More than one answer is correct'], ['unclear', 'The wording is unclear'], ['typo', 'Typo or formatting'], ['outdated', 'Outdated or not in our lecture'], ['other', 'Something else']];
  function flagLink(q, picked) {
    const done = (S.flagged || []).indexOf(q.k) >= 0; cur.flagPicked = picked || '';
    if (!Net.on()) return '<a class="flaglink" data-flagk="' + esc(q.k || '') + '" href="' + esc(flagURL(q, picked)) + '" target="_blank" rel="noopener noreferrer">' + (done ? 'Flagged ✓ (open again)' : 'Flag this question') + '</a>';
    if (cur.flagSent) return '<span class="flagdone">Flagged ✓ Thanks, it goes straight to the question list.</span>';
    return `<button type="button" class="link flaglink" data-act="flag-open" aria-expanded="${!!cur.flagOpen}">${done ? 'Flagged before. Flag again' : 'Flag this question'}</button>` + (cur.flagOpen ? `<form class="flagform" data-act="flag-send"><b>What is wrong with it?</b>${FLAG_REASONS.map((r, i) => `<label><input type="radio" name="freason" value="${r[0]}"${i === 0 ? ' checked' : ''}> ${r[1]}</label>`).join('')}<textarea name="fnote" maxlength="600" rows="3" placeholder="What would you change? (optional)"></textarea><div class="btnrow"><button type="submit" class="btn go">Send flag</button><button type="button" class="btn" data-act="flag-open">Cancel</button></div><small class="note">No account needed. Your nickname goes with it if you set one on the Leaderboard.</small></form>` : '');
  }
  document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a.flaglink'); if (!a) return; const k = a.dataset.flagk; if (k) { S.flagged = S.flagged || []; if (S.flagged.indexOf(k) < 0) { S.flagged.push(k); save(); } a.textContent = 'Flagged ✓ (open again)'; } });
  document.addEventListener('submit', (e) => {
    const f = e.target.closest && e.target.closest('form.flagform'); if (!f) return; e.preventDefault();
    const q = cur && cur.q; if (!q) return; const reason = (f.querySelector('input[name=freason]:checked') || {}).value || 'other', note = (f.querySelector('textarea[name=fnote]').value || '').trim().slice(0, 600);
    const row = { qk: q.k || '', cat: q.c || '', topic: (q.t || '') + (q.wk ? ' (week ' + q.wk + ')' : ''), q: String(q.q || '').slice(0, 800), a: String(q.ms ? (q.as || []).join(' | ') : q.a || '').slice(0, 400), picked: String(cur.flagPicked || '').slice(0, 400), reason, note, pid: playerId(), nick: S.nick || '', v: GAME_VERSION };
    const btn = f.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'Sending…';
    Net.rpc('submit_flag', { p: row }).then(ok => { if (!ok) throw new Error('too many flags, try later'); S.flagged = S.flagged || []; if (S.flagged.indexOf(q.k) < 0) S.flagged.push(q.k); cur.flagSent = true; cur.flagOpen = false; save(); toast('Flag sent. Thank you.'); renderPanel(); })
      .catch(err => { btn.disabled = false; btn.textContent = 'Send flag'; toast('Could not send the flag (' + (err.message || 'offline') + '). Try again in a moment.'); });
  });
  const playerId = () => { if (!S.pid) { S.pid = Net.uuid(); save(); } return S.pid; };
  const playerTok = () => { if (!S.tok) { S.tok = Net.uuid() + Net.uuid(); save(); } return S.tok; };
  /* ---- leaderboard (opt in, nickname only) ---- */
  let boardRows = null, boardErr = '', boardT = null, pushT = null, boardBusy = false;
  function boardPush() {
    if (!Net.on() || !S.boardOn || !S.nick) return Promise.resolve();
    return Net.rpc('push_score', { p_pid: playerId(), p_tok: playerTok(), p_name: S.nick, p_earned: Math.round(S.earned || 0), p_v: GAME_VERSION }).catch(() => { /* quiet */ });
  }
  function boardPushSoon() { if (!Net.on() || !S.boardOn) return; clearTimeout(pushT); pushT = setTimeout(boardPush, 45000); }
  function boardLoad() {
    if (!Net.on() || boardBusy) return; boardBusy = true;
    Net.rpc('get_board', {}).then(rows => { boardRows = rows || []; boardErr = ''; }).catch(err => { boardErr = err.message || 'offline'; }).finally(() => { boardBusy = false; if (view === 'board') renderPanel(); });
  }
  function boardHTML() {
    const me = playerId();
    const nameBox = `<div class="grp"><b>Your nickname</b><div class="namerow"><input id="nickbox" class="field" type="text" maxlength="24" autocomplete="off" placeholder="e.g. RxRanger" value="${esc(S.nick || '')}" aria-label="Nickname"><button type="button" class="btn go" data-act="board-join">${S.boardOn ? 'Update' : 'Join the board'}</button>${S.boardOn ? '<button type="button" class="btn" data-act="board-leave">Leave</button>' : ''}</div><p class="note">${S.boardOn ? 'You are on the board as ' + esc(S.nick) + '. Only your nickname and your total money made are shared.' : 'Opt in with a nickname. No account, no email. You can leave any time.'}</p></div>`;
    if (!Net.on()) return `<div class="pane"><h3>Leaderboard</h3><p class="sub">Not connected yet.</p><p class="note">The online leaderboard switches on once the game has a database configured (see net.js). Until then your progress stays in this browser.</p><div class="btnrow"><button type="button" class="btn go" data-act="back">Back to counter</button></div></div>`;
    const rows = boardRows, sorted = rows ? rows.slice().sort((a, b) => b.earned - a.earned) : null;
    const tbl = !rows ? '<p class="note">Loading…</p>' : !rows.length ? '<p class="note">Nobody is on the board yet. Be the first.</p>' : `<div class="boardwrap"><table class="board"><thead><tr><th>#</th><th>Pharmacist</th><th class="num">Money made</th></tr></thead><tbody>${sorted.map((r, i) => `<tr${r.pid === me ? ' class="me"' : ''}><td>${i + 1}</td><td title="${esc(r.name)}">${esc(r.name)}</td><td class="num">${money(r.earned)}</td></tr>`).join('')}</tbody></table></div>`;
    return `<div class="pane boardpane"><h3>Leaderboard</h3><p class="sub">Ranked by total money made, all time. Spending it or retiring never lowers your total. Refreshes every 30 seconds.</p>${nameBox}${boardErr ? '<p class="note">Could not reach the board: ' + esc(boardErr) + '</p>' : ''}${tbl}<div class="btnrow"><button type="button" class="btn go" data-act="back">Back to counter</button><button type="button" class="btn" data-act="board-refresh">Refresh</button></div></div>`;
  }
  /* ---- flags page: live list for the question author (?flags=1 or the dev menu) ---- */
  let flagRows = null, flagErr = '', flagT = null, flagSeen = 0, flagShowDone = false, flagBusy = false;
  const adminKey = () => { try { return localStorage.getItem('rx.adminKey') || ''; } catch (e) { return ''; } };
  function flagsLoad(quiet) {
    if (!Net.on() || flagBusy) return; flagBusy = true;
    if (!adminKey()) { flagBusy = false; flagErr = 'Save your admin key below to load the flag list.'; if (view === 'flags') renderPanel(); return; }
    Net.rpc('admin_flags', { k: adminKey() }).then(rows => {
      rows = rows || []; const maxId = rows.reduce((m, r) => Math.max(m, r.id), 0);
      if (flagRows && maxId > flagSeen && quiet) { const n = rows.filter(r => r.id > flagSeen).length; toast(n + ' new flag' + (n === 1 ? '' : 's') + ' just came in.'); SFX.play('ok'); }
      flagRows = rows; flagErr = ''; if (!quiet || !flagSeen) flagSeen = maxId; flagNewMax = maxId;
    }).catch(err => { flagErr = err.message || 'offline'; }).finally(() => { flagBusy = false; if (view === 'flags') renderPanel(); });
  }
  let flagNewMax = 0;
  function flagsHTML() {
    if (!Net.on()) return `<div class="pane"><h3>Question flags</h3><p class="note">Not connected: fill in RX_NET in net.js first.</p><div class="btnrow"><button type="button" class="btn go" data-act="back">Back</button></div></div>`;
    const rows = (flagRows || []).filter(r => flagShowDone || !r.resolved), open = (flagRows || []).filter(r => !r.resolved).length;
    const when = (t) => { const d = new Date(t), m = Math.round((Date.now() - d) / 60000); return m < 1 ? 'just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' h ago' : d.toLocaleDateString(); };
    const reasonN = (r) => (FLAG_REASONS.find(x => x[0] === r) || ['', r])[1];
    const list = !flagRows ? '<p class="note">Loading…</p>' : !rows.length ? '<p class="note">' + (flagShowDone ? 'No flags yet.' : 'No open flags. Nice.') + '</p>' : rows.map(r => {
      const issue = flagURL({ q: r.q, a: r.a, c: r.cat, t: r.topic, k: r.qk }, r.picked);
      return `<article class="flagcard${r.resolved ? ' done' : ''}${r.id > flagSeen ? ' new' : ''}"><header><b>${esc(reasonN(r.reason))}</b><span>${esc(r.cat || '')}${r.topic ? ' · ' + esc(r.topic) : ''} · v${r.v || '?'} · ${when(r.created_at)}${r.nick ? ' · ' + esc(r.nick) : ''}</span></header><p class="fq">${esc(r.q || '')}</p><p><b>Marked:</b> ${esc(r.a || '')}${r.picked ? ' <b>Picked:</b> ' + esc(r.picked) : ''}</p>${r.note ? '<p class="fnote">“' + esc(r.note) + '”</p>' : ''}<div class="btnrow"><button type="button" class="btn${r.resolved ? '' : ' go'}" data-act="flag-resolve" data-v="${r.id}" data-done="${r.resolved ? '0' : '1'}">${r.resolved ? 'Reopen' : 'Resolve'}</button><a class="btn" href="${esc(issue)}" target="_blank" rel="noopener noreferrer">Open as GitHub issue</a></div></article>`;
    }).join('');
    return `<div class="pane flagspane"><h3>Question flags <small>${open} open</small></h3><p class="sub">Live: checks for new flags every 8 seconds while this page is open.</p>
      <div class="grp"><b>Admin key</b><div class="namerow"><input id="adminkey" class="field" type="password" autocomplete="off" placeholder="the key you put in the admin table" value="${esc(adminKey())}" aria-label="Admin key"><button type="button" class="btn" data-act="flag-key">Save key</button></div><p class="note">Needed only to resolve or reopen flags. Stored in this browser.</p></div>
      <div class="btnrow"><button type="button" class="chip" data-act="flag-showdone" aria-pressed="${flagShowDone}">Show resolved</button><button type="button" class="btn" data-act="flag-refresh">Refresh now</button></div>
      ${flagErr ? '<p class="note">Could not load flags: ' + esc(flagErr) + '</p>' : ''}<div class="flaglist">${list}</div>
      <div class="btnrow"><button type="button" class="btn go" data-act="back">Back to counter</button></div></div>`;
  }
  function viewTimers() {
    clearInterval(boardT); clearInterval(flagT); boardT = flagT = null;
    if (view === 'board' && Net.on()) { boardLoad(); boardT = setInterval(boardLoad, 30000); }
    if (view === 'flags' && Net.on()) { flagsLoad(false); flagT = setInterval(() => flagsLoad(true), 8000); }
  }
  function pop(btn, text) {
    const rx = $('.rx'); if (!rx) return;
    const a = btn.getBoundingClientRect(), b = rx.getBoundingClientRect();
    const el = document.createElement('div'); el.className = 'pop'; el.textContent = text;
    el.style.left = Math.max(10, Math.min(b.width - 90, a.left - b.left + a.width / 2 - 30)) + 'px';
    el.style.top = (a.top - b.top) + 'px';
    rx.appendChild(el); setTimeout(() => el.remove(), 1000);
  }
  function msToggle(i) {
    if (!cur || cur.empty || cur.done || view !== 'q' || !cur.q.ms) return;
    const o = cur.opts[i]; if (!o || o.gone || isBlocked(i)) return;
    if (cur.sel[i]) delete cur.sel[i]; else cur.sel[i] = true;
    cur.pend = undefined;
    renderPanel(); const b = document.querySelector('.opt[data-i="' + i + '"]'); if (b) b.focus({ preventScroll: true });
  }
  function msMiss() {
    const missed = cur.opts.filter((x, i) => x.ok && !cur.sel[i]).map(x => x.t), wrong = cur.opts.filter((x, i) => !x.ok && cur.sel[i]).map(x => x.t);
    return '<p><b>Correct choices:</b> ' + esc(cur.opts.filter(x => x.ok).map(x => x.t).join(' \u00B7 ')) + '</p>' + (wrong.length ? '<p class="whynot"><b>Not true for ' + esc(cur.q.rows ? cur.q.rows[0][1].split(' (')[0] : 'this drug') + ':</b> ' + esc(wrong.join(' \u00B7 ')) + '</p>' : '') + (missed.length ? '<p class="whynot"><b>You missed:</b> ' + esc(missed.join(' \u00B7 ')) + '</p>' : '');
  }
  function useHint() {
    if (!cur || cur.empty || cur.done || cur.hint || S.pw.hint < 1) return;
    cur.hint = true; S.pw.hint--;
    const wr = cur.opts.filter(o => !o.ok && !o.gone); shuffle(wr).slice(0, cur.q.ms ? Math.min(2, wr.length - 1) : Math.min(2, wr.length)).forEach(o => { o.gone = true; delete cur.sel[cur.opts.indexOf(o)]; });
    save(); renderPanel();
  }
  function useSecond() {
    if (!cur || cur.empty || cur.done || cur.secUsed || (!cur.secArmed && S.pw.second < 1)) return;
    cur.secArmed = !cur.secArmed; renderPanel();
  }
  function useBinder() {
    if (!cur || cur.empty || cur.done || cur.binder || S.pw.binder < 1) return;
    cur.binder = true; S.pw.binder--; save(); renderPanel();
  }
  /* where a question comes from, for the reference binder */
  function binderNote(q) {
    const cat = (CATS.find(c => c[0] === q.c) || [0, q.c || 'Question'])[1], parts = [cat];
    const w = q.wk ? wkOfN(q.wk) : null;
    if (w) parts.push((w.t ? w.t + ' wk ' + w.wk + ' \u00B7 ' : '') + w.d + ' \u00B7 ' + w.topic);
    else if (q.t) parts.push(q.t);
    if (q.gen) return 'Calculation: set up the units first, then solve.';
    return esc(parts.join(' \u00B7 ')) + (q.s ? '<br><b>Study source:</b> ' + esc(q.s) : '<br><small>No slide reference saved for this question yet.</small>');
  }

  /* ---- panel rendering ---- */
  function summary() {
    const st = S.set, on = CATS.filter(c => st.topics[c[0]] && (c[0] !== 'MY' || S.decks.length));
    const total = CATS.filter(c => c[0] !== 'MY' || S.decks.length).length;
    const t = on.length === total ? 'All topics' : on.length === 0 ? 'No topics' : on.length <= 2 ? on.map(c => c[1]).join(' + ') : on.length + ' topics';
    const lv = st.diffs.length === 3 ? 'Any level' : 'Level ' + st.diffs.slice().sort().join(',');
    return t + ' · ' + lv + ' · ' + MODES.find(m => m[0] === st.mode)[1];
  }
  function qbar() {
    if (view === 'phone') return '<div class="qbar"><span class="qcall">&#128222; On the phone</span></div>';
    if (World.ok) return (view === 'q' || view === 'mic') ? '' : '<div class="qbar slim"><button type="button" class="btn go" data-act="back">Back to counter</button></div>';
    const n = customCount();
    return `<div class="qbar"><button type="button" class="qset ${view === 'set' ? 'on' : ''}" data-act="settings" aria-label="Question settings: ${esc(summary())}">${ICON_GEAR}<span>${esc(summary())}</span></button>
      <button type="button" class="${view === 'studies' ? 'on' : ''}" data-act="studies">${ICON_BOOK}<span>My studies${n ? ' (' + n + ')' : ''}</span></button>
      <button type="button" class="${view === 'awards' ? 'on' : ''}" data-act="awards"><span>\uD83C\uDFC6 Awards ${S.awards.frames.length}/27</span></button>
      <button type="button" class="${view === 'ref' ? 'on' : ''}" data-act="ref"><span>\uD83D\uDCDA Drug reference</span></button>
      ${World.ok && view === 'q' ? '<button type="button" class="restock" data-act="shelve" title="Put brand and generic drugs away. Patients keep waiting."><span>\uD83D\uDCE6 Restock</span></button>' : ''}
      ${view !== 'q' ? '<button type="button" data-act="back">Back to counter</button>' : ''}</div>`;
  }
  function isBlocked(i) { const j = cur && cur.interrupt; return !!(j && !j.dismissed && !cur.done && (i === j.a || i === j.a + 1)); }
  function jimHTML() {
    const j = cur.interrupt; if (!j || j.dismissed || cur.done) return '';
    return `<div class="jim" style="grid-row:${j.a + 1} / span 2" role="alert">${avatar(7771, 'idle', false, true)}<div><p>${esc(j.line)}</p><div class="jbar"><i id="jimbar"></i></div></div><button type="button" class="mini" id="jimgo" data-act="jim-go" hidden>Not yet, Jim</button></div>`;
  }
  function cardHTML() {
    if (cur.empty && S.set.mode === 'review') { const nx = nextDueText(); return `<div class="empty-q"><h3>Nothing due for review</h3><p>${nx ? 'Your next review is due in ' + nx + '.' : 'Answer questions in Smart mix and they will start coming back here on a schedule.'}</p><div class="btnrow"><button class="btn go" type="button" data-act="mode-go" data-v="mixed">Back to Smart mix</button><button class="btn" type="button" data-act="settings">Open settings</button></div></div>`; }
    if (cur.empty) return `<div class="empty-q"><h3>No questions match your settings</h3><p>Loosen the topics, level or mode, or add your own studies.</p><div class="btnrow"><button class="btn go" type="button" data-act="settings">Open settings</button><button class="btn" type="button" data-act="studies">Add my studies</button></div></div>`;
    if (cur.elder && cur.elderStage < 2) return elderHTML();
    const q = cur.q, pad = String(cur.num).padStart(5, '0'), keys = ['1', '2', '3', '4', '5', '6'];
    const dots = [1, 2, 3].map(i => `<i class="${i <= q.d ? 'on' : ''}"></i>`).join('');
    const opts = cur.opts.map((o, i) => {
      let c = o.gone ? 'gone' : '';
      if (q.ms) {
        const on = !!cur.sel[i];
        if (cur.done) { if (o.ok && on) c = 'ok'; else if (o.ok) c = 'ok miss'; else if (on) c = 'bad'; } else if (on) c = 'sel';
        return `<button type="button" class="opt ms ${c}" style="grid-row:${i + 1};grid-column:1" data-i="${i}" aria-pressed="${on}" ${o.gone || cur.done || isBlocked(i) ? 'disabled' : ''}><kbd>${on ? (cur.done && !o.ok ? '\u2715' : '\u2713') : keys[i]}</kbd><span>${esc(o.t)}${cur.done && o.ok && !on ? ' <em class="mtag">missed</em>' : ''}</span></button>`;
      }
      if (cur.done) { if (o.ok) c = 'ok'; else if (i === cur.picked) c = 'bad'; } else if (cur.pend === i) c = 'sel';
      return `<button type="button" class="opt ${c}" style="grid-row:${i + 1};grid-column:1" data-i="${i}" ${o.gone || cur.done || isBlocked(i) ? 'disabled' : ''}><kbd>${keys[i]}</kbd><span>${esc(o.t)}</span></button>`;
    }).join('');
    const label = cur.lab ? (cur.lab === 'exam' ? 'PK EXAM PROBLEM \u00B7 show your work' : cur.lab === 'ph331' ? 'PHARMACEUTICS MATH \u00B7 show your work' : cur.lab === 'pk' ? 'KINETICS CONSULT \u00B7 show your work' : 'COMPOUNDING ORDER \u00B7 show your work') : cur.elder ? cur.name.toUpperCase() + ' \u00B7 free upgrade if right' : cur.evt ? (cur.evt === 'inspector' ? 'HEALTH INSPECTOR \u00B7 question ' + cur.insp.n + ' of ' + cur.insp.of + ' \u00B7 need 2' : EV_LABEL[cur.evt]) : cur.caller ? 'KAREN · "I tried to call" · ' + CATNAME[q.c] : cur.karen ? 'KAREN · wants the manager · ' + CATNAME[q.c] : cur.sweaty ? 'JITTERY JIM · sweating buckets · ' + CATNAME[q.c] : CATNAME[q.c] + (q.t ? ' · ' + q.t : '');
    const isK = cur.karen || cur.caller, kT = isK && timerOn(), showTimer = !isK && timerOn();
    return `<article class="rx ${cur.lab ? 'labq' : ''} ${cur.karen ? 'karen' : cur.sweaty ? 'sweaty' : ''} ${cur.recall ? 'recall' : cur.regular ? 'regular' : ''} ${cur.evt ? 'evt evt-' + cur.evt : ''}">
      ${spBanner()}
      <div class="rx-head"><span class="rx-sym" aria-hidden="true">&#8478;</span>
        <div class="rx-meta"><b>${esc(label)}</b><span>Rx #${pad} &middot; ${esc(cur.name)}</span></div>
        ${cur.wasMissed ? `<span class="missedtag" title="You missed this question before">Missed before</span>` : cur.review ? `<span class="missedtag rv" title="You mastered this a while ago. A quick memory check.">Memory check</span>` : ''}
        <span class="dots" title="Difficulty ${q.d} of 3" aria-label="Difficulty ${q.d} of 3">${dots}</span>
        ${showTimer ? '<div class="timer" aria-hidden="true"><i id="timerbar"></i></div>' : ''}</div>
      ${kT ? `<div class="ktimer" role="timer" aria-label="Time before Karen leaves"><div class="timer"><i id="timerbar"></i></div><b id="tcount">${KAREN_SEC}</b><small>sec</small></div>` : ''}
      <div class="rx-body">
        <div class="patient">${avatar(cur.seed, cur.done ? (cur.ok ? 'ok' : 'bad') : 'idle', cur.karen, cur.sweaty, cur.elder, cur.name === 'Andy')}<div class="bubble"><em>${esc(cur.flavor)}</em><p>${esc(q.q)}</p></div></div>
        ${molHTML()}${q.img ? `<figure class="xpfig qfig"><img src="${q.img}" alt="Figure from the exam"><figcaption>Figure from the exam.</figcaption></figure>` : ''}${q.xp ? xpHTML() : q.place ? `<div class="placebox">${placeHTML()}</div>${jimHTML()}` : q.draw ? `<div class="drawbox">${drawHTML()}</div>${jimHTML()}` : `<div class="opts" role="group" aria-label="Answer choices">${opts}${jimHTML()}</div>`}${q.ms && !cur.done && cur.pend === undefined ? `<div class="msbar"><span>Select all that apply (${Object.keys(cur.sel).length} picked)</span><button type="button" class="btn go" id="msgo" ${Object.keys(cur.sel).length ? '' : 'disabled'}>Submit answer</button></div>` : ''}${labToolsHTML()}
        ${cur.pend !== undefined && !cur.done ? confBar() : ''}
        ${cur.binder ? `<div class="binderbox" role="note"><b>\uD83D\uDCD8 Reference binder</b><span>${binderNote(q)}</span></div>` : ''}
        <div class="tools pwtools"><button type="button" class="btn" id="hintbtn" ${S.pw.hint < 1 || cur.hint || cur.done || q.draw || q.place || q.xp ? 'disabled' : ''}>\uD83D\uDC8A Hint pill (${S.pw.hint})</button>
          <button type="button" class="btn" id="secbtn" aria-pressed="${!!cur.secArmed}" ${(S.pw.second < 1 && !cur.secArmed) || cur.secUsed || cur.done || q.draw || q.place || q.xp || q.meta ? 'disabled' : ''}>\uD83D\uDD01 Second chance (${S.pw.second})${cur.secArmed ? ' ready' : ''}</button>
          <button type="button" class="btn" id="bindbtn" ${S.pw.binder < 1 || cur.binder || cur.done || q.draw || q.place || q.xp ? 'disabled' : ''}>\uD83D\uDCD8 Binder (${S.pw.binder})</button>
          ${S.pw.hint + S.pw.second + S.pw.binder < 1 && !cur.done ? '<button type="button" class="mini" data-act="pwshop">Get power-ups</button>' : ''}
          <span class="keyhint">${isK ? (kT ? 'Karen leaves in ' + KAREN_SEC + ' s. ' : '') + 'A wrong answer costs an upgrade.' : cur.lab ? 'Lab bench: no timer. Pays x1.5.' : timerOn() ? 'Speed bonus fades over 20 s' : focusOn() ? 'Focus mode: no timer' : 'Timer bonus is off'}</span></div>
      </div>${(cur.resHTML || '').replace('<!--FLAG-->', () => cur.q && cur.done ? flagLink(cur.q, cur.flagPick) : '')}</article>`;
  }
  /* ---- draw-the-hormone-line question (cycle.js) ---- */
  function molHTML() {
    const q = cur && cur.q; if (!q || !q.meta) return '';
    const st = { picked: cur.site, correct: q.meta.site, done: cur.done };
    const hit = cur.done && [].concat(q.meta.site).indexOf(cur.site) >= 0;
    const note = cur.done ? (hit ? '<b>Right site.</b>' : 'The green circle is where it happens.') : cur.site ? 'Site picked. Now choose the change below.' : 'Step 1: tap the site on the structure. Step 2: choose the change.';
    return '<div class="molbox">' + molSVG(q.meta.mol, st) + '<p class="molnote" aria-live="polite">' + note + '</p></div>';
  }
  function drawHTML() {
    const q = cur.q, pts = cur.dpts || [], n = pts.length;
    const msg = cur.done ? (cur.dscore ? esc(cur.dscore.reason) : '') : 'Press and drag across the graph from day 1 to day 28. Draw the line for <b>' + esc(CYC[q.draw].name) + '</b>.';
    return cycSVG(q.draw, pts, cur.done, cur.ok) + `<p class="drawnote" aria-live="polite">${msg}</p>` + (cur.done ? `<p class="drawkey"><i class="k1"></i> your line <i class="k2" style="--c:${CYC[q.draw].col}"></i> the real ${esc(CYC[q.draw].name)} curve</p>` : `<div class="btnrow"><button type="button" class="btn" id="drawclr" ${n ? '' : 'disabled'}>Clear</button><button type="button" class="btn go" id="drawgo" ${n >= 8 ? '' : 'disabled'}>Submit drawing</button></div>`);
  }

  /* ---- drag-and-place pathway question (bio4x.js): q.place = { parts:[ [text | {a:'answer'}, ...] per row ], extra:[decoy chips] } ---- */
  function placeSlots(q) { const out = []; ((q.place.dia && q.place.dia.nodes) || []).forEach((n, i) => { if (n.a) out.push({ id: 'd' + i, a: n.a }); }); q.place.rows.forEach((r, ri) => r.forEach((p, pi) => { if (typeof p !== 'string') out.push({ id: ri + '.' + pi, a: p.a }); })); return out; }
  function slotBtn(id, a) { const v = (cur.pl || {})[id]; const cls = 'pslot' + (v ? ' full' : '') + (cur.done ? (v === a ? ' right' : ' wrong') : ''); return '<button type="button" class="' + cls + '" data-sid="' + id + '" aria-label="blank">' + (v ? esc(v) : '<i>drop here</i>') + (cur.done && v !== a ? '<small>' + esc(a) + '</small>' : '') + '</button>'; }
  function diaHTML(dia) {
    if (!cur.diaT0) cur.diaT0 = Date.now(); const el = Date.now() - cur.diaT0, popC = el < 900 ? ' pop' : '', popS = el < 900 ? ';animation-delay:-' + el + 'ms' : '';
    const W = dia.W, H = dia.H, pc = (x, y) => 'left:' + (x / W * 100).toFixed(2) + '%;top:' + (y / H * 100).toFixed(2) + '%';
    const svg = '<svg class="diasvg" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true"><defs><marker id="dah" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 z" fill="context-stroke"/></marker></defs>' + (dia.boxes || []).map(b => '<rect class="diabox" x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="' + b.h + '" rx="2"/><text class="diabt" x="' + (b.x + 2) + '" y="' + (b.y + 3.6) + '">' + esc(b.t || '') + '</text>').join('') + (dia.arrows || []).map(a => '<path class="diaar ' + (a.c || '') + '" d="' + (a.d || ('M' + a.p[0][0] + ',' + a.p[0][1] + ' L' + a.p[1][0] + ',' + a.p[1][1])) + '"' + (a.nm ? '' : ' marker-end="url(#dah)"') + '/>').join('') + '</svg>';
    const nodes = dia.nodes.map((n, i) => '<div class="dn ' + (n.al || 'c') + ' ' + (n.c || '') + '" style="' + pc(n.x, n.y) + (n.w ? ';width:' + n.w + '%' : '') + '">' + (n.t ? '<span class="dnt">' + esc(n.t) + '</span>' : '') + (n.a ? slotBtn('d' + i, n.a) : '') + '</div>').join('');
    return '<div class="dia' + popC + '" style="aspect-ratio:' + W + ' / ' + H + ';--ar:' + (W / H).toFixed(3) + popS + '">' + svg + nodes + '</div>';
  }
  function placeChips(q) {
    if (!q._pc) { const set = []; placeSlots(q).forEach(s => { if (set.indexOf(s.a) < 0) set.push(s.a); }); (q.place.extra || []).forEach(x => { if (set.indexOf(x) < 0) set.push(x); }); q._pc = set; }
    if (!cur.plOrder) cur.plOrder = shuffle(q._pc.slice());
    return cur.plOrder;
  }
  function placeHTML() {
    const q = cur.q, pl = cur.pl || (cur.pl = {}), sel = cur.plSel;
    const chips = placeChips(q);
    const rows = q.place.rows.map((r, ri) => '<li class="prow">' + r.map((p, pi) => (typeof p === 'string' ? '<span class="ptxt">' + esc(p) + '</span>' : slotBtn(ri + '.' + pi, p.a))).join('') + '</li>').join('');
    const bank = cur.done ? '' : '<div class="pbank" role="group" aria-label="Word bank">' + chips.map(c => '<button type="button" class="pchip' + (sel === c ? ' on' : '') + '" data-chip="' + esc(c) + '">' + esc(c) + '</button>').join('') + '</div>';
    const n = Object.keys(pl).length, tot = placeSlots(q).length;
    const note = cur.done ? (cur.ok ? '<b>Every blank is right.</b>' : 'Red blanks were wrong or empty; the right answer is shown under each.') : 'Drag a tile onto a blank, or tap a tile and then tap a blank. Tap a filled blank to clear it. Tiles can be used more than once. ' + n + ' of ' + tot + ' filled.';
    return '<div class="pwide"><div class="pmain">' + (q.place.dia ? diaHTML(q.place.dia) : '') + (q.place.rows.length ? '<ol class="prows">' + rows + '</ol>' : '') + '</div><div class="paside">' + bank + '<p class="drawnote" aria-live="polite">' + note + '</p>' + (cur.done ? '' : '<div class="btnrow"><button type="button" class="btn" id="plclr" ' + (n ? '' : 'disabled') + '>Clear</button><button type="button" class="btn go" id="plgo" ' + (n === tot ? '' : 'disabled') + '>Check</button></div>') + '</div></div>';
  }
  function placeFill(id, chip) { if (!cur || !cur.q || !cur.q.place || cur.done) return; cur.pl = cur.pl || {}; if (chip) cur.pl[id] = chip; else delete cur.pl[id]; cur.plSel = null; renderPanel(); }
  function placeSubmit() {
    if (!cur || !cur.q || !cur.q.place || cur.done) return;
    const sl = placeSlots(cur.q); if (sl.some(s => !cur.pl[s.id])) { toast('Fill every blank first.'); return; }
    const all = sl.every(s => cur.pl[s.id] === s.a); cur.tPick = Date.now(); answer(all ? 0 : 1);
  }
  let plDrag = null, plSkip = false;
  document.addEventListener('pointerdown', (e) => {
    const c = e.target.closest && e.target.closest('.pchip'); if (!c || !cur || !cur.q || !cur.q.place || cur.done) return;
    plDrag = { chip: c.dataset.chip, x: e.clientX, y: e.clientY, ghost: null, id: e.pointerId };
  });
  document.addEventListener('pointermove', (e) => {
    if (!plDrag) return;
    if (!plDrag.ghost && Math.hypot(e.clientX - plDrag.x, e.clientY - plDrag.y) > 7) { const g = document.createElement('div'); g.className = 'pghost'; g.textContent = plDrag.chip; document.body.appendChild(g); plDrag.ghost = g; }
    if (plDrag.ghost) { e.preventDefault(); plDrag.ghost.style.left = e.clientX + 'px'; plDrag.ghost.style.top = e.clientY + 'px'; const el = document.elementFromPoint(e.clientX, e.clientY), sl = el && el.closest && el.closest('.pslot'); document.querySelectorAll('.pslot.hot').forEach(x => x.classList.remove('hot')); if (sl) sl.classList.add('hot'); }
  }, { passive: false });
  const plEnd = (e) => {
    if (!plDrag) return; const d = plDrag; plDrag = null;
    if (!d.ghost) return;
    d.ghost.remove(); document.querySelectorAll('.pslot.hot').forEach(x => x.classList.remove('hot')); plSkip = true; setTimeout(() => { plSkip = false; }, 60);
    if (e.type === 'pointercancel') return;
    const el = document.elementFromPoint(e.clientX, e.clientY), sl = el && el.closest && el.closest('.pslot');
    if (sl) placeFill(sl.dataset.sid, d.chip);
  };
  document.addEventListener('pointerup', plEnd); document.addEventListener('pointercancel', plEnd);
  document.addEventListener('click', (e) => {
    if (plSkip || !cur || !cur.q || !cur.q.place || cur.done) return;
    const c = e.target.closest && e.target.closest('.pchip'), sl = e.target.closest && e.target.closest('.pslot');
    if (c) { cur.plSel = cur.plSel === c.dataset.chip ? null : c.dataset.chip; renderPanel(); }
    else if (sl) { if (cur.plSel) placeFill(sl.dataset.sid, cur.plSel); else if ((cur.pl || {})[sl.dataset.sid]) placeFill(sl.dataset.sid, null); }
  });
  function drawPt(e) {
    const svg = $('#cycsvg'); if (!svg) return null;
    const r = svg.getBoundingClientRect(), vx = (e.clientX - r.left) / r.width * 360, vy = (e.clientY - r.top) / r.height * 222;
    const x = Math.max(CYC_X0, Math.min(CYC_X1, vx)), y = Math.max(CYC_Y0, Math.min(CYC_Y1, vy));
    return [1 + (x - CYC_X0) / (CYC_X1 - CYC_X0) * 27, (CYC_Y1 - y) / (CYC_Y1 - CYC_Y0)];
  }
  function drawSync() {
    const pl = $('#cycuser'); if (pl && cur && cur.dpts) pl.setAttribute('points', cur.dpts.map(p => cycX(p[0]).toFixed(1) + ',' + cycY(p[1]).toFixed(1)).join(' '));
    const go = $('#drawgo'), cl = $('#drawclr'); if (go) go.disabled = !(cur.dpts && cur.dpts.length >= 8); if (cl) cl.disabled = !(cur.dpts && cur.dpts.length);
  }
  document.addEventListener('pointerdown', (e) => {
    const s = e.target.closest && e.target.closest('#cycsvg'); if (!s || !cur || !cur.q || !cur.q.draw || cur.done) return;
    e.preventDefault(); cur.dstroke = true; cur.tPick = cur.tPick || 0; try { s.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ }
    const p = drawPt(e); if (p) { (cur.dpts = cur.dpts || []).push(p); drawSync(); }
  });
  document.addEventListener('pointermove', (e) => { if (!cur || !cur.dstroke || !cur.q || !cur.q.draw || cur.done) return; const p = drawPt(e); if (p) { cur.dpts.push(p); drawSync(); } });
  const drawEnd = () => { if (cur) cur.dstroke = false; };
  document.addEventListener('pointerup', drawEnd); document.addEventListener('pointercancel', drawEnd);
  function drawSubmit() {
    if (!cur || !cur.q || !cur.q.draw || cur.done) return;
    cur.dscore = cycScore(cur.q.draw, cur.dpts || []);
    if (cur.dscore.reason && !cur.dscore.ok && /^(Draw a line|Draw the line all|A flat)/.test(cur.dscore.reason)) { const n = $('.drawnote'); if (n) n.textContent = cur.dscore.reason; cur.dscore = null; return; }
    cur.tPick = Date.now(); answer(cur.dscore.ok ? 0 : 1);
  }
  function confBar() {
    return '<div class="confbar" role="group" aria-label="How sure are you?"><b>How sure are you?</b><div class="confbtns"><button type="button" class="btn confbtn" data-conf="guess"><kbd>1</kbd> Guess</button><button type="button" class="btn confbtn" data-conf="sure"><kbd>2</kbd> Pretty sure</button><button type="button" class="btn confbtn" data-conf="certain"><kbd>3</kbd> Certain</button></div><small>Pick your answer first, then rate it. The result shows after.</small></div>';
  }
  function explHTML(q) {
    if (!q.rows) return '<p class="why"><b>' + (q.lab ? 'Worked solution:' : 'Why:') + '</b> ' + esc(q.e) + '</p>' + (q.s ? '<p class="srcline"><b>Study source:</b> ' + esc(q.s) + '</p>' : '');
    return '<dl class="expl">' + q.rows.map(r => '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>').join('') + '</dl>';
  }
  function weekNote() {
    const n = curWeek(), w = WK[n];
    if (!w) { const f = WEEKS[0]; return 'Weekly drug questions unlock on ' + esc(f.from) + ' (Week 1). Turn on Study ahead to preview them now.'; }
    return 'Now: ' + esc(w.t) + ' week ' + w.wk + ' (' + esc(w.d) + '): ' + esc(w.topic) + '. Questions from earlier weeks stay in the mix; this week is asked most. Study ahead also unlocks future weeks.';
  }
  function missedByCat() {
    const m = {}, set = {}; S.missed.forEach(k => { set[k] = 1; });
    const add = (q) => { if (set[q.k]) m[q.c] = (m[q.c] || 0) + 1; };
    BANK.forEach(add); TOPQ.forEach(add); S.decks.forEach(d => d.items.forEach(add));
    return m;
  }
  function masteryByCat() {
    const m = {}, add = (q) => { const o = m[q.c] = m[q.c] || { n: 0, s: 0 }, x = S.mastery[q.k]; o.n++; if (x && x.seen) o.s += [0.2, 0.45, 0.8, 1][x.box] || 0; };
    const cw = curWeek() || (S.set.ahead ? WEEKS[0].n : 0), cw3 = curWeek3() || (S.set.ahead3 ? P3WEEKS[0].n : 0), cw1 = curWeek1() || (S.set.ahead1 ? P1WEEKS[0].n : 0); BANK.forEach(add); TOPQ.forEach(q => { if (q.wk === (q.c === 'TP1' ? cw1 : q.c === 'TP3' ? cw3 : cw)) add(q); }); S.decks.forEach(d => d.items.forEach(add));
    return m;
  }
  function hubTabs(active) {
    const n = customCount(), tab = (id, act, label) => `<button type="button" role="tab" aria-selected="${active === id}" data-act="${act}">${label}</button>`;
    return `<div class="hubtabs" role="tablist">${tab('set', 'tab-set', 'Topics')}${tab('opts', 'tab-opts', 'Settings')}${tab('studies', 'tab-studies', 'My studies' + (n ? ' (' + n + ')' : ''))}</div>`;
  }
  function weekNote3() {
    const n = curWeek3(), w = WK3[n];
    if (!w) { const f = P3WEEKS[0]; return 'P3 weekly drugs start on ' + esc(f.from) + ' (' + esc(f.topic) + '). Tap a week to preview it now.'; }
    return 'Now: ' + esc(w.d) + ' \u00B7 ' + esc(w.topic) + '. Tap a week to add or remove it, including upcoming weeks.';
  }
  const nbWrap = (title, inner) => `<div class="pane nbk ${nbClosing ? 'closing' : ''}"><div class="nbcover"><span class="nbtitle">${title}</span></div><div class="nbsheet">${inner}</div></div>`;
  const nbFoot = () => { const n = poolQs().length; return `<p class="count">${n} question${n === 1 ? '' : 's'} match${calcOn() ? ' + endless calculations' : ''}</p>
      <div class="btnrow"><button type="button" class="btn go nbback" data-act="back">Close notebook and return to counter</button><button type="button" class="btn" data-act="tour">Replay tour</button><button type="button" class="btn" data-act="reset-set">Reset settings</button></div>`; };
  /* "Only this course": every topic outside the course is off (and something inside is on) */
  const courseOnly = (c) => { const st = S.set, ins = courseCats(c); return ins.some(k => st.topics[k]) && CATS.every(x => ins.indexOf(x[0]) >= 0 || !st.topics[x[0]] || (x[0] === 'MY' && !S.decks.length)); };
  const weekOnly = (k) => { const cat = WKCFG[k].topic; return S.set.topics[cat] && CATS.every(x => x[0] === cat || !S.set.topics[x[0]] || (x[0] === 'MY' && !S.decks.length)) && wkOnlyNow(k); };
  const yearOnly = (y) => { const ins = yearCats(y); return ins.some(k => S.set.topics[k]) && CATS.every(x => ins.indexOf(x[0]) >= 0 || !S.set.topics[x[0]] || (x[0] === 'MY' && !S.decks.length)); };
  function setOnly(keep) { // keep: list of cats to leave on; remembers the rest so a second tap restores them
    const st = S.set; st.restore = {}; CATS.forEach(c => { st.restore[c[0]] = !!st.topics[c[0]]; st.topics[c[0]] = keep.indexOf(c[0]) >= 0 ? (c[0] === 'MY' ? !!S.decks.length : true) : false; });
  }
  function unsetOnly() { const st = S.set, rs = st.restore || {}; CATS.forEach(c => st.topics[c[0]] = rs[c[0]] !== undefined ? rs[c[0]] : true); delete st.restore; }
  function settingsHTML() {
    const st = S.set, mc = missedByCat(), ms = masteryByCat();
    const bar = (n, sn) => { if (!n) return ''; const pc = Math.round(100 * sn / n); return `<span class="mbar" role="img" aria-label="${pc}% mastered"><i style="width:${pc}%"></i><em>${pc}%</em></span>`; };
    const chipOf = k => { const m = ms[k] || { n: 0, s: 0 }; return `<button type="button" class="chip tp" data-act="topic" data-v="${k}" aria-pressed="${!!st.topics[k]}" data-find="${esc(((CHIP[k] || CATNAME[k]) + ' ' + secKw(k)).toLowerCase())}"><span class="cn">${CHIP[k] || CATNAME[k]}${k === 'TOP' && curWeek() ? ' <small class="mc wk">wk ' + curWeek() + '</small>' : ''}${mc[k] ? ` <small class="mc">${mc[k]} missed</small>` : ''}</span>${bar(m.n, m.s)}</button>`; };
    const total = CATS.filter(c => c[0] !== 'MY' || S.decks.length).length, onN = CATS.filter(c => st.topics[c[0]] && (c[0] !== 'MY' || S.decks.length)).length;
    const codeOf = (c) => c.sched === 'p2' ? [...new Set(WKCFG.p2.L.filter(w => wkInSem(w, sem)).map(w => w.t))].join(' / ') || c.code : c.code;
    const chipBlock = (c, cats) => {
      if (!c.groups) return `<div class="chips">${cats.map(chipOf).join('')}</div>`;
      const used = {}; let h = '';
      c.groups.forEach(g => { const ks = g[1].filter(k => cats.indexOf(k) >= 0); if (!ks.length) return; ks.forEach(k => { used[k] = 1; }); h += `<div class="chgrp"><b class="chgh">${esc(g[0])}</b><div class="chips">${ks.map(chipOf).join('')}</div></div>`; });
      const rest = cats.filter(k => !used[k]); if (rest.length) h += `<div class="chgrp"><div class="chips">${rest.map(chipOf).join('')}</div></div>`;
      return h;
    };
    const card = (c) => {
      const cats = courseCats(c); if (!cats.length) return c.soon ? `<div class="crs soon" data-crs="${c.id}"><div class="crsn"><b>${esc(c.name)}</b><small>${esc(c.tag)} · ${esc(semInfo(sem).name)}</small></div><p class="crsnote">${esc(c.note)} Add your own cards in My studies in the meantime.</p></div>` : '';
      const on = cats.filter(k => st.topics[k]).length, open = !(st.cclose || {})[c.id];
      let n = 0, sn = 0; cats.forEach(k => { const m = ms[k]; if (m) { n += m.n; sn += m.s; } });
      const status = on === 0 ? 'off' : on === cats.length ? (cats.length === 1 ? 'on' : 'all ' + cats.length + ' on') : on + ' of ' + cats.length + ' on';
      return `<details class="crs${on ? '' : ' off'}" data-crs="${c.id}"${open ? ' open' : ''}><summary><i class="caret" aria-hidden="true"></i><span class="crsn"><b>${esc(c.name)}</b><small>${codeOf(c) ? esc(codeOf(c)) + ' · ' : ''}${esc(c.tag)}</small></span><span class="crsst">${status}</span>${bar(n, sn)}</summary>
        <div class="crsb"><div class="crsr"><span class="note">${esc(c.note)}</span><span class="grpr"><button type="button" class="link" data-act="course-all" data-v="${c.id}">All</button> &middot; <button type="button" class="link" data-act="course-none" data-v="${c.id}">None</button> &middot; <button type="button" class="link${courseOnly(c) ? ' arm' : ''}" data-act="course-only" data-v="${c.id}">${courseOnly(c) ? 'Only this (tap to undo)' : 'Only this'}</button></span></div>
        ${c.nochip ? '' : chipBlock(c, cats)}${c.sched ? wkSchedHTML(c.sched, c.sched === 'p3' ? 'Weekly schedule' : 'Weekly schedule') : ''}</div></details>`;
    };
    const sem = curSem(), yr = curYear(), inY = COURSES.filter(c => c.year === yr && courseIn(c, sem) && (courseCats(c).length || c.soon)).concat(COURSES.filter(c => c.year === 'all' && courseIn(c, sem) && courseCats(c).length)), sched = inY.find(c => c.sched); // this year's courses first, shared ones (Core skills, My studies) after
    const quick = [`<button type="button" class="chip" data-act="year-only" data-v="${yr}" aria-pressed="${yearOnly(yr)}">Only ${yr} ${esc(semInfo(sem).short)} topics</button>`]
      .concat(sched ? [`<button type="button" class="chip" data-act="week-only" data-v="${sched.sched}" aria-pressed="${weekOnly(sched.sched)}">This week’s drugs only</button>`] : [])
      .concat(inY.filter(c => c.id !== 'my' && c.id !== 'core').map(c => `<button type="button" class="chip" data-act="course-only" data-v="${c.id}" aria-pressed="${courseOnly(c)}">Only ${esc(c.short || c.name)}</button>`)).join('');
    const semTog = '<div class="semtog" role="group" aria-label="Semester">' + SEMS.map(x => `<button type="button" class="semb" data-act="sem" data-v="${x.id}" aria-pressed="${sem === x.id}">${esc(x.name)}</button>`).join('') + '</div>';
    const yearTabs = '<div class="fcab" role="tablist" aria-label="Year">' + YEARS.map((f, i) => `<button type="button" role="tab" class="ftab ft${i + 1}" aria-selected="${yr === f}" data-act="year" data-v="${f}"><span>${f}</span></button>`).join('') + '</div>';
    const empty = inY.every(c => c.year === 'all') ? `<div class="crs off"><div class="crsb"><p class="note">Nothing is filed under ${yr} for ${esc(semInfo(sem).name)} yet. Core skills stay available in every semester and year.</p></div></div>` : '';
    const inner = `${hubTabs('set')}
      <div class="tsum"><b>${onN} of ${total} topics on</b><span class="grpr"><button type="button" class="link" data-act="topics-all">All on</button> &middot; <button type="button" class="link" data-act="topics-none">All off</button></span></div>
      ${semTog}${yearTabs}<div class="fbody fb-${yr}" role="tabpanel" aria-label="${yr} courses">
      <div class="grp"><b>Quick picks</b><div class="chips">${quick}</div><p class="note">One tap focuses on this year, one course, or this week’s drugs. Tap it again to bring the other topics back.</p></div>
      <label class="find"><span class="vh">Find a topic</span><input type="search" id="tfind" placeholder="Find a topic or week in ${yr}" value="${esc(findQ)}" autocomplete="off"></label>
      <div class="crsl">${inY.map(card).join('')}${empty}</div></div>
      <p class="note nomatch" hidden>Nothing matches that. Try a shorter word.</p>
      ${nbFoot()}`;
    return nbWrap('Topics', inner);
  }
  function optionsHTML() {
    const st = S.set;
    const diffs = [[1, 'Level 1 easy'], [2, 'Level 2 medium'], [3, 'Level 3 hard']].map(d => `<button type="button" class="chip" data-act="diff" data-v="${d[0]}" aria-pressed="${st.diffs.indexOf(d[0]) >= 0}">${d[1]}</button>`).join('');
    const modes = MODES.map(m => `<button type="button" class="chip" data-act="mode" data-v="${m[0]}" aria-pressed="${st.mode === m[0]}">${m[1]}${m[0] === 'review' && dueCount() ? ' (' + dueCount() + ' due)' : ''}</button>`).join('');
    const inner = `${hubTabs('opts')}<h3>How you study</h3><p class="sub">Changes apply to the next patient.</p><div class="optlist">
      <div class="grp"><b>Mode</b><div class="chips">${modes}</div><p class="note">${MODES.find(m => m[0] === st.mode)[2]}</p></div>
      <div class="grp"><b>Difficulty</b><div class="chips">${diffs}</div></div>
      <div class="grp"><b>Focus and timer</b><div class="chips"><button type="button" class="chip" data-act="focus" aria-pressed="${!!st.focus}">Focus mode ${st.focus ? 'on' : 'off'}</button><button type="button" class="chip" data-act="timer" aria-pressed="${st.timer}">Timer bonus ${st.timer ? 'on' : 'off'}</button></div><p class="note">Focus mode: Hides the 3D pharmacy and turns off the timer, patient events, phone calls, Karen and Jim, so it is only questions.</p><p class="note">Timer bonus: Turn it off to study without time pressure. Karen still has a limit.</p></div>
      <div class="grp"><b>Picture polish</b><div class="chips"><button type="button" class="chip" data-act="grade" aria-pressed="${st.grade !== false}">Color grade and soft shadows ${st.grade !== false ? 'on' : 'off'}</button></div><p class="note">A little extra color, a soft vignette and darker corners in the 3D pharmacy. Turn it off if it looks too strong on your screen.</p></div>
      <div class="grp"><b>Counter events</b><div class="chips"><button type="button" class="chip" data-act="evtalways" aria-pressed="${!!st.evtAlways}">Always keep restock and bottle check ready ${st.evtAlways ? 'on' : 'off'}</button></div><p class="note">When on, the restock box (needs Brand / generic) and the bottle check (needs Indications) stay on the counter ready to tap, as long as the Weekly drugs topic and that question type are on. They draw from your selected weekly drugs. Restock pays less if you do it again before about 10 more patients.</p></div>
      <div class="grp"><b>Confidence ratings</b><div class="chips"><button type="button" class="chip" data-act="conf" aria-pressed="${st.conf !== false}">Ask how sure I am ${st.conf !== false ? 'on' : 'off'}</button></div><p class="note">After you pick an answer, rate Guess, Pretty sure or Certain before the result shows. Works in Smart mix and Individual review only. Spaced review (SM-2) uses it: certain and right pushes a question far out, a guess comes back soon, certain but wrong returns first.</p></div>
      <div class="grp"><b>Compounding pharmacy</b><div class="chips"><button type="button" class="chip" data-act="labk" data-v="comp" aria-pressed="${labKindOn('comp')}">Compounding math</button><button type="button" class="chip" data-act="labk" data-v="pk" aria-pressed="${labKindOn('pk')}">Kinetics</button><button type="button" class="chip" data-act="labk" data-v="exam" aria-pressed="${labKindOn('exam')}">PK exam problems (PHAR 432)</button><button type="button" class="chip" data-act="labk" data-v="ph331" aria-pressed="${labKindOn('ph331')}">Pharmaceutics math (PHAR 331)</button></div><p class="note">Used when you tap Switch to compounding in the menu. You can also change this inside the lab, above the calculator. The level chips above apply there too. ${S.labN ? 'Solved at the bench: ' + S.labOK + ' of ' + S.labN + '.' : ''}</p></div>
      </div>${nbFoot()}`;
    return nbWrap('Settings', inner);
  }
  /* find box: filters topic chips and schedule rows in place, no re-render */
  let findQ = '';
  function applyFind() {
    const root = document.querySelector('.crsl'); if (!root) return;
    const q = findQ.trim().toLowerCase(); let any = false;
    root.querySelectorAll('.crs').forEach(d => {
      let hit = 0, tot = 0;
      d.querySelectorAll('.chip.tp, .p3sched li').forEach(el => { tot++; const t = (el.dataset.find || el.textContent).toLowerCase(); const ok = !q || t.indexOf(q) >= 0; el.hidden = !ok || (!q && el.classList.contains('upc')); if (ok) hit++; });
      const nameHit = q && (d.querySelector('.crsn').textContent.toLowerCase().indexOf(q) >= 0);
      if (nameHit) { d.querySelectorAll('.chip.tp, .p3sched li').forEach(el => { el.hidden = el.classList.contains('upc'); }); hit = tot; }
      d.querySelectorAll('.wkbody').forEach(wb => { const rows = [...wb.querySelectorAll('.p3sched li')]; const rowHit = rows.some(r => !r.hidden); const k = (wb.parentElement.querySelector('.fold') || {}).dataset ? wb.parentElement.querySelector('.fold').dataset.v : ''; const folded = !!S.set[k + 'fold']; wb.hidden = q ? !rowHit : folded; const fn = wb.parentElement.querySelector('.wkfoldnote'); if (fn) fn.hidden = q ? rowHit : false; wb.querySelectorAll('.upmore').forEach(u => { u.hidden = !!q; }); });
      d.querySelectorAll('.chgrp').forEach(g => { g.hidden = !!q && !g.querySelector('.chip.tp:not([hidden])'); });
      d.hidden = !!q && !hit; if (q && hit) { d.open = true; any = true; } if (!q) { d.open = !(S.set.cclose || {})[d.dataset.crs]; any = true; }
    });
    const nm = document.querySelector('.nomatch'); if (nm) nm.hidden = any;
  }
  document.addEventListener('input', (e) => { if (e.target && e.target.id === 'tfind') { findQ = e.target.value; applyFind(); } });
  document.addEventListener('toggle', (e) => { const d = e.target; if (d.dataset && d.dataset.shop) { shopOpen[d.dataset.shop] = d.open; return; } if (!d.classList || !d.classList.contains('crs') || findQ.trim()) return; S.set.cclose = S.set.cclose || {}; if (d.open) delete S.set.cclose[d.dataset.crs]; else S.set.cclose[d.dataset.crs] = true; save(); }, true);
  function lockNote(d) {
    const t = todayStr(), l = d.items.filter(q => q.from && q.from > t); if (!l.length) return '';
    const next = l.map(q => q.from).sort()[0];
    return '<small class="lock">' + l.length + ' locked until ' + esc(next) + '</small>';
  }
  function studiesHTML() {
    const decks = S.decks.map(d => `<div class="deckrow"><b>${esc(d.name)}</b><span>${d.items.length} question${d.items.length === 1 ? '' : 's'}</span>${lockNote(d)}
      <div class="acts"><button type="button" class="mini ${d.enabled ? 'on' : ''}" data-act="deck-toggle" data-id="${d.id}" aria-pressed="${d.enabled}">${d.enabled ? 'In use' : 'Off'}</button>
      <button type="button" class="mini" data-act="deck-copy" data-id="${d.id}">Copy as text</button>${quizletOK(d.url) ? `<a class="mini" href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">Open Quizlet</a>` : ''}
      <button type="button" class="mini danger ${armedDeck === d.id ? 'arm' : ''}" data-act="deck-del" data-id="${d.id}">${armedDeck === d.id ? 'Tap again to delete' : 'Delete'}</button></div></div>`).join('');
    return `<div class="pane nbk ${nbClosing ? 'closing' : ''}"><div class="nbcover"><span class="nbtitle">My studies</span></div><div class="nbsheet optlist">${hubTabs('studies')}<h3>My studies</h3><p class="sub">Add your own questions and they join the patients in line. Same format every time.</p>
      ${studyMsg ? `<div class="prev good" role="status">${esc(studyMsg)}</div>` : ''}
      ${decks ? `<div class="grp"><b>Your decks</b>${decks}</div>` : ''}
      <div class="grp"><b>Add questions</b>
        <input id="deckname" class="field" type="text" maxlength="60" placeholder="Deck name (for example Cardiology week 3)" value="${esc(draft.name)}" aria-label="Deck name">
        <div class="datewrap"><label for="deckdate">Unlocks on</label><input id="deckdate" type="date" value="${esc(draft.from || '')}"><small>Optional. Questions stay hidden until this date, so you can load next week's material now. You can also put S: 2026-11-02 under a question.</small></div>
        <textarea id="studytext" class="field" spellcheck="false" aria-label="Questions in the standard format" placeholder="Q: Question text&#10;A: Correct answer&#10;W: Wrong answer&#10;W: Wrong answer&#10;W: Wrong answer&#10;E: Why it is right&#10;&#10;or quick cards:  question | answer">${esc(draft.text)}</textarea>
        <div class="btnrow"><button type="button" class="btn" data-act="preview">Preview</button><button type="button" class="btn go" data-act="addstudy">Add to my deck</button></div>
        <div id="studyprev" aria-live="polite"></div>
      </div>
      <div class="grp"><b>Import from Quizlet</b>
        <p class="note">In Quizlet open your set, tap the three dots, choose Export, then Copy text. Paste it here and each card becomes a question. Wrong choices come from your other cards, so the set needs at least 4 cards.</p>
        <input id="qzname" class="field" type="text" maxlength="60" placeholder="Deck name (for example Pharmacology unit 2)" value="${esc(qz.name)}" aria-label="Quizlet deck name">
        <input id="qzurl" class="field" type="url" maxlength="200" placeholder="Link to your Quizlet set (optional)" value="${esc(qz.url)}" aria-label="Quizlet set link">
        <div class="chips"><button type="button" class="chip" data-act="qz-dir" data-v="td" aria-pressed="${qz.dir === 'td'}">Show term, pick definition</button><button type="button" class="chip" data-act="qz-dir" data-v="dt" aria-pressed="${qz.dir === 'dt'}">Show definition, pick term</button></div>
        <textarea id="qztext" class="field" spellcheck="false" aria-label="Quizlet export text" placeholder="term&#9;definition&#10;term&#9;definition">${esc(qz.text)}</textarea>
        <div class="btnrow"><button type="button" class="btn go" data-act="qz-add">Import Quizlet cards</button></div>
        <div id="qzprev" aria-live="polite"></div>
      </div>
      <div class="grp"><b>Shortcuts</b><div class="btnrow"><button type="button" class="mini" data-act="template">Insert example</button><button type="button" class="mini" data-act="ai-prompt">Copy prompt for an AI helper</button></div>
        <p class="note">The prompt tells Claude or any chatbot to turn your notes into this exact format. Paste its answer above.</p></div>
      <details class="how"><summary>Format guide</summary><pre class="help">${esc(STUDY_HELP)}</pre></details>
      <div class="btnrow"><button type="button" class="btn go nbback" data-act="back">Close notebook and return to counter</button></div></div></div>`;
  }
  /* ---- your pharmacist ---- */
  const ME_SKIN = ['#F2C9A5', '#E0A97E', '#C48A5E', '#8D5A3B', '#F6D7BD', '#6F4429'];
  const ME_HAIR = ['#2B1B12', '#6B3A1E', '#B5651D', '#D9B25A', '#A8A8A8', '#1E1E2E'];
  const ME_SCRUB = ['#0E9A8E', '#27489C', '#D9467A', '#8A63C9', '#3E8E41', '#F1A20E'];
  const ME_SKIN_N = ['Light', 'Tan', 'Medium', 'Deep', 'Fair', 'Rich'], ME_HAIR_N = ['Black', 'Brown', 'Auburn', 'Blonde', 'Gray', 'Midnight'], ME_SCRUB_N = ['Teal', 'Blue', 'Pink', 'Purple', 'Green', 'Amber'];
  const ME_SHIRT = [['#F7FBFB', 'White coat'], ['#DCEBFA', 'Sky blue coat'], ['#FBE3EC', 'Blush coat'], ['#E6F4D9', 'Mint coat'], ['#FFF1C9', 'Cream coat'], ['#D9D4F5', 'Lavender coat'], ['#2B3A55', 'Navy coat']];
  const ME_SHOES = [['#27384F', 'Navy shoes'], ['#F4F4F0', 'White sneakers'], ['#E04F3A', 'Red sneakers'], ['#2B2B33', 'Black shoes'], ['#F2C94C', 'Gold shoes'], ['#3FD07F', 'Green sneakers'], ['#8A63C9', 'Purple sneakers']];
  const ME_BODIES = [['slim', 'Slim'], ['normal', 'Average'], ['jacked', 'Jacked'], ['obese', 'Round']];
  const ME_GENDERS = [['f', 'Woman'], ['m', 'Man'], ['n', 'Nonbinary']];
  const ME_HAIRS = ['Short', 'Bob', 'Long', 'Bun', 'Curly', 'Spiky', 'Bald'];
  function meSpec() { const m = S.me; return { style: m.style || 'classic', body: m.body, gender: m.gender, hair: m.hair, skin: ME_SKIN[m.skin], hairCol: ME_HAIR[m.hairColor], scrub: ME_SCRUB[m.scrub], shirtCol: (ME_SHIRT[m.shirt | 0] || ME_SHIRT[0])[0], shoes: (ME_SHOES[m.shoes === undefined ? 3 : m.shoes] || ME_SHOES[3])[0], acc: S.acc || 0, accOn: accOnList(), cosm: cosmSpec() }; }
  function meSVG() {
    const m = S.me, skin = ME_SKIN[m.skin], hair = ME_HAIR[m.hairColor], scrub = ME_SCRUB[m.scrub];
    const w = ({ slim: 24, normal: 32, jacked: 46, obese: 50 }[m.body] || 32) * (m.gender === 'f' ? 0.92 : m.gender === 'm' ? 1.06 : 1);
    const body = `<path d="M${60 - w} 120C${60 - w} 98 ${60 - w * 0.6} 90 60 90S${60 + w} 98 ${60 + w} 120z" fill="#F7FBFB" stroke="#CFE0E0" stroke-width="1.5"/><path d="M52 91L60 120L68 91z" fill="${scrub}"/>`;
    const hs = [
      `<path d="M37 58c0-20 10-30 23-30s23 10 23 30c-4-9-12-13-23-13s-19 4-23 13z" fill="${hair}"/>`,
      `<path d="M35 62c0-24 10-34 25-34s25 10 25 34v14h-9V60c-4-7-10-10-16-10s-12 3-16 10v16h-9z" fill="${hair}"/>`,
      `<path d="M35 62c0-24 10-34 25-34s25 10 25 34v46h-10V60c-4-7-10-10-15-10s-11 3-15 10v48H35z" fill="${hair}"/>`,
      `<path d="M37 58c0-20 10-30 23-30s23 10 23 30c-4-9-12-13-23-13s-19 4-23 13z" fill="${hair}"/><circle cx="60" cy="24" r="9" fill="${hair}"/>`,
      `<g fill="${hair}"><circle cx="42" cy="42" r="12"/><circle cx="56" cy="32" r="13"/><circle cx="72" cy="33" r="13"/><circle cx="82" cy="46" r="11"/><circle cx="38" cy="54" r="9"/><circle cx="84" cy="58" r="8"/></g>`,
      `<path d="M37 56c0-16 9-24 23-24s23 8 23 24c-4-8-12-11-23-11s-19 3-23 11z" fill="${hair}"/><path d="M42 36l-3-14 11 9zM56 32l0-16 8 14zM72 33l6-14 3 15z" fill="${hair}"/>`,
      '',
      `<path d="M55 20h10v26H55z" fill="${hair}"/><path d="M52 30h16v14H52z" fill="${hair}"/>`,
      `<circle cx="60" cy="40" r="30" fill="${hair}"/>`,
      `<path d="M37 58c0-20 10-30 23-30s23 10 23 30c-4-9-12-13-23-13s-19 4-23 13z" fill="${hair}"/><path d="M62 46l14 30-8 4z" fill="${hair}"/>`,
      `<path d="M36 58c0-20 10-32 24-32s24 12 24 32c-4-9-12-14-24-14s-20 5-24 14z" fill="${hair}"/><path d="M42 30c8-12 28-12 38 0l-6 4c-8-6-18-6-26 0z" fill="${hair}"/>`,
      `<path d="M37 58c0-20 10-30 23-30s23 10 23 30c-4-9-12-13-23-13s-19 4-23 13z" fill="${hair}"/><circle cx="40" cy="34" r="9" fill="${hair}"/><circle cx="80" cy="34" r="9" fill="${hair}"/>`
    ];
    const f = m.gender === 'f';
    const face = `<circle cx="60" cy="62" r="22" fill="${skin}"/>${hs[m.hair] || ''}<circle cx="51" cy="62" r="2.4" fill="#2b1b12"/><circle cx="69" cy="62" r="2.4" fill="#2b1b12"/>${f ? '<path d="M46 57l5-2M74 57l-5-2" stroke="#2b1b12" stroke-width="1.6" stroke-linecap="round"/><path d="M54 73q6 4 12 0" stroke="#D9677A" stroke-width="3" fill="none" stroke-linecap="round"/>' : '<path d="M54 72q6 4 12 0" stroke="#3a1f12" stroke-width="2.2" fill="none" stroke-linecap="round"/>'}`;
    return `<svg viewBox="0 0 120 120" class="mepv-svg" role="img" aria-label="Preview of your pharmacist"><rect width="120" height="120" rx="22" style="fill:var(--surface2)"/>${body}${face}</svg>`;
  }
  let cZoomK = ''; const ZOOM_ROWS = ['hair', 'hairColor', 'face', 'eyes', 'hat']; // the preview zooms in on the head while one of these rows was the last one touched
  function mePreview() {
    const zm = ZOOM_ROWS.indexOf(cZoomK) >= 0, url = World.ok && World.pharmPortrait ? World.pharmPortrait(meSpec(), zm) : null;
    return url ? '<img class="mepv-img' + (zm ? ' zoom' : '') + '" alt="Preview of your pharmacist" src="' + url + '">' : meSVG();
  }
  /* ---- character screen: one slider row per part, top to bottom. Gear comes from GEAR (gear.js). ---- */
  const rdot = (r) => `<i class="rdot r-${r}" title="${RAR[r].n}" aria-label="${RAR[r].n}"></i>`;
  function gearOpts(slot) { // the choices in a gear slider: None, then everything you own in that slot
    return [{ v: '', n: 'None' }].concat(GEAR.filter(g => g.slot === slot && gearHave(g.id)).map(g => ({ v: g.id, n: g.name, r: g.r, b: buffText2(g.buff), g })));
  }
  function gearLocked(slot) { return GEAR.filter(g => g.slot === slot && !gearHave(g.id)); }
  function crows() {
    const m = S.me, on = S.cosmOn || {};
    const hairOpts = ME_HAIRS.map((n, i) => ({ v: i, n })).concat(GEAR.filter(g => g.slot === 'hair' && gearHave(g.id)).map(g => ({ v: g.hv, n: g.name, r: g.r, g })));
    const coatOpts = ME_SHIRT.map((x, i) => ({ v: i, n: x[1], c: x[0] })).concat(gearOpts('coat').slice(1));
    const cur = (slot) => gearHave(on[slot]) && gearById(on[slot]).slot === slot ? on[slot] : '';
    const rows = [
      { k: 'style', t: 'Look', cur: m.style || 'classic', o: [{ v: 'classic', n: 'Classic blocky' }, { v: 'poly', n: 'Polygon style' }] },
      { k: 'gender', t: 'Gender', cur: m.gender, o: ME_GENDERS.map(x => ({ v: x[0], n: x[1] })) },
      { k: 'skin', t: 'Skin tone', cur: m.skin, o: ME_SKIN.map((c, i) => ({ v: i, n: ME_SKIN_N[i], c })) },
      { k: 'hair', t: 'Hair style', cur: m.hair, o: hairOpts, lock: gearLocked('hair') },
      { k: 'hairColor', t: 'Hair color', cur: m.hairColor, o: ME_HAIR.map((c, i) => ({ v: i, n: ME_HAIR_N[i], c })) },
      { k: 'face', t: 'Facial hair', cur: cur('face'), o: gearOpts('face'), lock: gearLocked('face') },
      { k: 'eyes', t: 'Glasses', cur: cur('eyes'), o: gearOpts('eyes'), lock: gearLocked('eyes') },
      { k: 'hat', t: 'Hat', cur: cur('hat'), o: gearOpts('hat'), lock: gearLocked('hat') },
      { k: 'neck', t: 'Neck', cur: cur('neck'), o: gearOpts('neck'), lock: gearLocked('neck') },
      { k: 'coat', t: 'Coat', cur: cur('coat') || (m.shirt | 0), o: coatOpts, lock: gearLocked('coat') },
      { k: 'scrub', t: 'Pants', cur: m.scrub, o: ME_SCRUB.map((c, i) => ({ v: i, n: ME_SCRUB_N[i] + ' pants', c })) },
      { k: 'shoes', t: 'Shoes', cur: m.shoes === undefined ? 3 : m.shoes, o: ME_SHOES.map((x, i) => ({ v: i, n: x[1], c: x[0] })) },
      { k: 'hands', t: 'In hand', cur: cur('hands'), o: gearOpts('hands'), lock: gearLocked('hands') },
      { k: 'extra', t: 'Extras', cur: cur('extra'), o: gearOpts('extra'), lock: gearLocked('extra') },
      { k: 'cyber', t: 'Cyborg parts', cur: cur('cyber'), o: gearOpts('cyber'), lock: gearLocked('cyber') }
    ];
    return rows;
  }
  function crowHTML(r) {
    const n = r.o.length, i = Math.max(0, r.o.findIndex(x => x.v === r.cur)), c = r.o[i], dis = n < 2 ? ' disabled' : '';
    const lock = r.lock && r.lock.length ? `<details class="clock"><summary>${r.lock.length} more to unlock</summary><ul>${r.lock.map(g => `<li>${rdot(g.r)}<b>${esc(g.name)}</b><span>${esc(gearSrcText(g))}${g.buff && buffText2(g.buff) ? ' · ' + esc(buffText2(g.buff)) : ''}</span></li>`).join('')}</ul></details>` : '';
    return `<div class="crow" data-k="${r.k}"><span class="clab">${r.t}</span><div class="cslide"><button type="button" class="carr" data-act="cyc" data-k="${r.k}" data-d="-1" aria-label="Previous ${r.t.toLowerCase()}"${dis}>&#8249;</button><div class="cval" role="status" aria-live="polite">${c.c ? `<i class="csw" style="background:${c.c}"></i>` : c.r ? rdot(c.r) : ''}<span>${esc(c.n)}${c.b ? `<em class="cbuff">${esc(c.b)}</em>` : ''}</span><small>${i + 1}/${n}</small></div><button type="button" class="carr" data-act="cyc" data-k="${r.k}" data-d="1" aria-label="Next ${r.t.toLowerCase()}"${dis}>&#8250;</button></div>${lock}</div>`;
  }
  function setCrow(k, v) {
    S.cosmOn = S.cosmOn || {};
    if (k === 'coat') { if (typeof v === 'number') { S.me.shirt = v; delete S.cosmOn.coat; } else S.cosmOn.coat = v; return; }
    if (COSM_SLOTS.indexOf(k) >= 0) { if (v) S.cosmOn[k] = v; else delete S.cosmOn[k]; return; }
    S.me[k] = v;
  }
  /* ---- shop (a tab on the Character screen) ---- */
  let cTab = 'me'; const shopOpen = { walls: true };
  const buffText = b => [b.tech ? '+' + Math.round(b.tech * 100) + '% tech tips' : '', b.pay ? '+' + Math.round(b.pay * 100) + '% pay' : ''].filter(Boolean).join(', ');
  function uniSpec() { const u = uniOf(); return u ? { id: u[0], shirt: u[2], scrub: u[3], cosm: { hat: u[4] || '', eyes: u[0] === 'u5' ? 'goggles' : '' } } : null; }
  function applyShop() { musLabel(); MUS.sync(); if (!World.ok) return; World.setStore(S.store); World.setStaffLook(uniSpec()); World.setPharmacist(meSpec()); }
  const SHOP_CATS = [['walls', 'Wall paint'], ['floors', 'Floors'], ['uni', 'Tech uniforms'], ['deco', 'Decor'], ['tape', 'Radio tapes'], ['wear', 'Wardrobe'], ['pow', 'Power-ups']];
  /* v162: every shop price is multiplied by SHOP_X, so items take much longer to afford. Prices in shop.js and gear.js stay the base values. Free items stay free. */
  const SHOP_X = 5, shopPx = n => n ? Math.round(n * SHOP_X / 10) * 10 : 0;
  function shopRows(cat) { return shopRows0(cat).map(r => r.price && !r.free ? Object.assign({}, r, { price: r.stack ? r.price : shopPx(r.price) }) : r); }
  function shopRows0(cat) {
    const st = S.store;
    if (cat === 'walls') return SHOP_WALLS.map(w => ({ id: w[0], name: w[1], price: w[4], free: !w[4], on: st.walls === w[0], sw: [w[2], w[3]], note: '' }));
    if (cat === 'floors') return SHOP_FLOORS.map(f => ({ id: f[0], name: f[1], price: f[4], free: !f[4], on: st.floor === f[0], sw: [f[2], f[3]], note: '' }));
    if (cat === 'uni') return [{ id: '', name: 'Standard coats', price: 0, free: true, on: !st.uni, sw: ['#F4FAFA', '#27384F'], note: 'No bonus.' }].concat(SHOP_UNI.map(u => ({ id: u[0], name: u[1], price: u[6], on: st.uni === u[0], sw: [u[2], u[3]], note: buffText(u[5]) + '. ' + u[7] })));
    if (cat === 'deco') return SHOP_DECOR.map(d => ({ id: d[0], name: d[1], price: d[2], on: (st.deco || []).indexOf(d[0]) >= 0, emoji: d[4], note: d[3], toggle: true }));
    if (cat === 'tape') return SHOP_TAPES.filter(t => !t[4] || shopOwn(t[0])).map(t => ({ id: t[0], name: t[1], price: t[2], free: !t[2], on: (st.tape || 't1') === t[0], emoji: '📼', note: t[3] }));
    if (cat === 'pow') return Object.keys(PW).map(k => ({ id: k, name: PW[k].name, price: pwCost(k), emoji: PW[k].emoji, note: PW[k].note, stack: true, count: S.pw[k] || 0 }));
    return GEAR.filter(g => g.src === 'shop').map(g => ({ id: g.id, name: g.name, price: g.price, on: gearOn(g.id), emoji: g.e, r: g.r, note: SLOT_NAME[g.slot] + (buffText2(g.buff) ? ' · ' + buffText2(g.buff) : '') + (g.d ? '. ' + g.d : '') }));
  }
  function shopHTML() {
    const cash = S.cash, bf = buffText(uniBuff()), hasT = S.up.tech >= 1;
    const secs = SHOP_CATS.map(c => {
      const rows = shopRows(c[0]), ownN = rows.filter(r => r.stack ? r.count > 0 : r.free || shopOwn(r.id)).length;
      const cards = rows.map(r => {
        const own = r.stack ? false : r.free || shopOwn(r.id), sw = r.sw ? `<span class="spsw"><i style="background:${r.sw[0]}"></i><i style="background:${r.sw[1]}"></i></span>` : `<span class="spem" aria-hidden="true">${r.emoji || ''}</span>`;
        let btn;
        if (!own) btn = `<button type="button" class="btn go" data-act="shop-buy" data-k="${c[0]}" data-id="${r.id}"${cash < r.price || (r.stack && r.count >= PW_MAX) ? ' disabled' : ''}>${r.stack && r.count >= PW_MAX ? 'Full' : 'Buy ' + money(r.price)}</button>`;
        else if (r.toggle) btn = `<button type="button" class="btn" data-act="shop-use" data-k="${c[0]}" data-id="${r.id}" aria-pressed="${r.on}">${r.on ? 'Remove' : 'Place'}</button>`;
        else btn = r.on ? '<span class="spon">Equipped</span>' : `<button type="button" class="btn" data-act="shop-use" data-k="${c[0]}" data-id="${r.id}">Use</button>`;
        return `<div class="spcard${r.on ? ' on' : ''}">${sw}<div class="sptx"><b>${r.r ? rdot(r.r) : ''}${esc(r.name)}${r.stack ? ' <em class="pwn">x' + r.count + '</em>' : ''}</b>${r.note ? `<small>${esc(r.note)}</small>` : ''}</div>${btn}</div>`;
      }).join('');
      const note = c[0] === 'uni' ? `<p class="note">${hasT ? (bf ? 'Your techs are earning bonuses: ' + bf + '.' : 'Pick a uniform to give your techs a bonus.') : 'Hire a Pharmacy Technician first. Uniform bonuses work once you have at least one tech.'}</p>` : c[0] === 'wear' ? '<p class="note">Bought gear lands in the matching slider on the Character tab, with its bonus.</p>' : '';
      return `<details class="crs" data-shop="${c[0]}"${shopOpen[c[0]] ? ' open' : ''}><summary><i class="caret" aria-hidden="true"></i><span class="crsn"><b>${c[1]}</b><small>${c[0] === 'pow' ? rows.reduce((a, r) => a + r.count, 0) + ' in stock' : ownN + ' of ' + rows.length + ' owned'}</small></span></summary><div class="crsb">${note}<div class="spgrid">${cards}</div></div></details>`;
    }).join('');
    const rg = Object.assign({ off: false, c: '#F2A516', p: 'solid' }, S.store.rug || {}), RUGC = ['#F2A516', '#0E9A8E', '#D9374A', '#4C7BD9', '#3E8E41', '#8A63C9', '#F29BC1', '#7C8A93', '#27384F', '#E8D9A8'], RUGP = [['solid', 'Plain'], ['stripes', 'Stripes'], ['checks', 'Checks'], ['diamonds', 'Diamonds'], ['border', 'Border']];
    const rugSec = `<details class="crs" data-shop="rug"${shopOpen.rug ? ' open' : ''}><summary><i class="caret" aria-hidden="true"></i><span class="crsn"><b>Entry rug</b><small>${rg.off ? 'removed' : 'color and pattern'}</small></span></summary><div class="crsb"><div class="spcard${rg.off ? '' : ' on'}"><span class="spem" aria-hidden="true">🟫</span><div class="sptx"><b>Rug at the front door</b><small>Free. Pick a color and a pattern, or take it away.</small></div><button type="button" class="btn" data-act="rug-off" aria-pressed="${!rg.off}">${rg.off ? 'Put back' : 'Remove'}</button></div>${rg.off ? '' : `<div class="rugrow">${RUGP.map(q => `<button type="button" class="chip" data-act="rug-p" data-v="${q[0]}" aria-pressed="${rg.p === q[0]}">${q[1]}</button>`).join('')}</div><div class="rugrow">${RUGC.map(c => `<button type="button" class="rugsw${rg.c === c ? ' on' : ''}" data-act="rug-c" data-v="${c}" style="background:${c}" aria-label="Rug color ${c}"></button>`).join('')}</div>`}</div></details>`;
    const mvNote = `<p class="note">Tip: press and hold a decoration in the pharmacy, then drag it where you want it. <button type="button" class="btn" data-act="deco-reset">Put decorations back</button></p>`;
    const rotIds = SHOP_DECOR.filter(d => S.store.deco.indexOf(d[0]) >= 0 && (['bell', 'radio', 'cactus', 'lava', 'fish', 'cooler', 'vend', 'rug'].indexOf(d[0]) >= 0 || (typeof SHOP_PROP !== 'undefined' && SHOP_PROP[d[0]] && SHOP_PROP[d[0]].mode !== 'wall'))).map(d => [d[0], d[1]]); if (!rg.off) rotIds.push(['erug', 'Entry rug']);
    const rotSec = `<details class="crs" data-shop="rot"${shopOpen.rot ? ' open' : ''}><summary><i class="caret" aria-hidden="true"></i><span class="crsn"><b>Rotate decorations</b><small>turn floor and counter items</small></span></summary><div class="crsb">${rotIds.map(r => `<div class="rotrow"><span>${esc(r[1])}</span><button type="button" class="btn" data-act="deco-rot" data-v="${r[0]}" data-d="-1" aria-label="Turn ${esc(r[1])} left">⟲</button><button type="button" class="btn" data-act="deco-rot" data-v="${r[0]}" data-d="1" aria-label="Turn ${esc(r[1])} right">⟳</button></div>`).join('') || '<p class="note">Buy a decoration to turn it.</p>'}</div></details>`;
    return `<div class="spcash">Cash <b>${money(cash)}</b></div><div class="crsl">${secs}${rugSec}${rotSec}</div>${mvNote}`;
  }
  function shopBuy(kind, id) {
    if (kind === 'pow') {
      if (!PW[id]) return; const c = pwCost(id);
      if ((S.pw[id] || 0) >= PW_MAX) { toast('You are holding the most ' + PW[id].name + ' you can carry.'); return; }
      if (S.cash < c) { toast('Not enough cash for ' + PW[id].name + '.'); return; }
      S.cash -= c; pwAdd(id, 1); SFX.play('unlock'); save(); renderStats(); toast('Bought ' + PW[id].name + '. You have ' + S.pw[id] + '.'); return;
    }
    if (kind === 'tape' && !shopOwn('radio')) { toast('Buy the Tape radio in Decor first.'); return; }
    const rows = shopRows(kind), r = rows.find(x => x.id === id); if (!r || r.free || shopOwn(id)) return;
    if (S.cash < r.price) { toast('Not enough cash for ' + r.name + '.'); return; }
    S.cash -= r.price; S.store.own.push(id); SFX.play('unlock'); shopUse(kind, id, true); save(); renderStats(); toast('Bought ' + r.name + '.');
  }
  function shopUse(kind, id, quiet) {
    const st = S.store;
    if (kind === 'tape') { st.tape = id; S.music = true; save(); MUS.tape(); if (view === 'create') renderPanel(); return; }
    if (kind === 'walls') st.walls = id; else if (kind === 'floors') st.floor = id; else if (kind === 'uni') st.uni = id;
    else if (kind === 'deco') { const i = st.deco.indexOf(id); if (i >= 0 && !quiet) st.deco.splice(i, 1); else if (i < 0) st.deco.push(id); }
    else if (kind === 'wear' || kind === 'hair' || kind === 'cyber') { const g = gearById(id); if (g) { if (g.slot === 'hair') S.me.hair = g.hv; else { S.cosmOn = S.cosmOn || {}; S.cosmOn[g.slot] = id; } } }
    save(); applyShop(); if (view === 'create') renderPanel();
  }
  function outfitHTML() {
    const b = gearBuff(), t = buffText2(b), own = GEAR.filter(g => g.slot !== 'pet' && g.src !== 'start' && gearHave(g.id)).length, all = GEAR.filter(g => g.slot !== 'pet' && g.src !== 'start').length;
    return `<div class="tsum outfit"><b>Outfit bonus: ${t ? esc(t) : 'none yet'}</b><span>${own}/${all} gear found</span></div>`;
  }
  function petsHTML() {
    const have = (S.awards || {}).pets || [];
    const rows = GEAR.filter(g => g.slot === 'pet').map(g => {
      const on = have.indexOf(g.kind) >= 0, pd = PET_DEFS.find(p => p.id === g.id), prog = pd ? Math.min(pd.n, petProgress(pd)) : 0;
      const how = on ? 'Roaming the pharmacy. Tap it to say hi, or press and drag to carry it somewhere else.' : pd ? prog + '/' + pd.n + ' topics at ' + TIER[pd.tier - 1] + ' or better (see Awards)' : gearSrcText(g);
      return `<div class="awp${on ? ' on' : ''}"><span aria-hidden="true">${g.e}</span><div><b>${rdot(g.r)}${esc(g.name)}</b><small>${esc(g.d)}${buffText2(g.buff) ? ' Bonus: ' + esc(buffText2(g.buff)) + '.' : ''}</small><small>${esc(how)}</small>${pd && !on ? `<span class="awbar pbar"><i style="width:${Math.round(100 * prog / pd.n)}%"></i></span>` : ''}</div></div>`;
    }).join('');
    const fish = S.awards.pets.indexOf('fish') >= 0;
    return `<p class="note">Pets wander the floor. Press and hold one, then drag to carry it; let go to set it down. ${fish ? 'The goldfish tank stays put.' : ''}</p><div class="awpl">${rows}</div>`;
  }
  function createHTML() {
    const seg = (id, label) => `<button type="button" role="tab" aria-selected="${cTab === id}" data-act="ctab" data-v="${id}">${label}</button>`;
    const tabs = S.me.done ? `<div class="hubtabs" role="tablist" aria-label="Character screen">${seg('me', 'Wardrobe')}${seg('shop', 'Shop')}${seg('pets', 'Pets')}</div>` : '';
    if (S.me.done && cTab === 'shop') return `<div class="pane cpane"><h3>Pharmacy shop</h3>${tabs}<div class="mepv sticky">${mePreview()}</div>${shopHTML()}<div class="btnrow"><button type="button" class="btn go" data-act="me-done">Done</button></div></div>`;
    if (S.me.done && cTab === 'pets') return `<div class="pane cpane"><h3>Pets</h3>${tabs}${petsHTML()}<div class="btnrow"><button type="button" class="btn go" data-act="me-done">Done</button></div></div>`;
    const m = S.me, rows = crows().map(crowHTML).join('');
    return `<div class="pane cpane"><h3>Your character</h3>${tabs}
      <div class="mepv sticky">${mePreview()}</div>
      ${m.done ? outfitHTML() : ''}
      <div class="grp"><b>Name your pharmacy</b><input id="shopname" class="field" type="text" maxlength="24" autocomplete="off" placeholder="Corner Rx" value="${esc(S.shop || '')}" aria-label="Pharmacy name"><p class="note">It goes on the sign above your shelves.</p></div>
      <p class="note">Use the arrows on each row to flip through what you own. Gear comes from capsules in the lost pills vial (top bar), the Shop tab and rank promotions, and each piece carries a small bonus for your pharmacy.</p>
      <div class="crows">${rows}</div>
      <div class="btnrow"><button type="button" class="btn go" data-act="me-done">${m.done ? 'Done' : 'Start working'}</button></div></div>`;
  }

  /* ---- mastery awards: framed photos and pets ---- */
  const AW_CATS = ['BG', 'CL', 'MOA', 'AE', 'DDI', 'CN', 'AD', 'SIG', 'CALC'];
  const TIER = ['Bronze', 'Silver', 'Gold'], MEDAL = ['\uD83E\uDD49', '\uD83E\uDD48', '\uD83E\uDD47'];
  const PET_DEFS = [{ id: 'bunny', name: 'Bunny', emoji: '\uD83D\uDC30', n: 3, tier: 1 }, { id: 'cat', name: 'Cat', emoji: '\uD83D\uDC31', n: 4, tier: 2 }, { id: 'dog', name: 'Dog', emoji: '\uD83D\uDC36', n: 6, tier: 2 }];
  const catTotals = {}; BANK.forEach(q => { catTotals[q.c] = (catTotals[q.c] || 0) + 1; });
  function catMastery(c) {
    if (c === 'CALC') return { done: S.calcOK, total: 50, goals: [10, 25, 50] };
    const total = catTotals[c] || 0; let done = 0;
    BANK.forEach(q => { if (q.c === c) { const m = S.mastery[q.k]; if (m && m.box >= 2) done++; } });
    return { done, total, goals: [0.3, 0.6, 0.9].map(f => Math.max(1, Math.ceil(total * f))) };
  }
  const petProgress = (p) => AW_CATS.filter((c, ci) => S.awards.frames.indexOf(ci * 3 + p.tier - 1) >= 0).length;
  const CAL_NAMES = ['Bronze', 'Silver', 'Gold', 'Platinum'], CAL_ICON = ['\uD83E\uDD49', '\uD83E\uDD48', '\uD83E\uDD47', '\uD83D\uDC8E'];
  const weekQs = (n) => TOPQ.filter(q => q.wk === n && !wkTypeOff(q));
  const weekProg = (n) => { const qs = weekQs(n); return { done: qs.filter(q => (S.mastery[q.k] || {}).box >= 2).length, total: qs.length }; };
  const weeksOpen = () => WEEKS.filter(w => wk2Open(w) && weekQs(w.n).length);
  const weeksMastered = () => weeksOpen().filter(w => { const p = weekProg(w.n); return p.total > 0 && p.done >= p.total; }).length;
  /* floating unlock cards: a shining picture, then it travels to where it lives */
  const pend = { frames: new Set(), pets: new Set() };
  const worldAwards = () => ({ frames: S.awards.frames.filter(i => !pend.frames.has(i)), pets: S.awards.pets.filter(k => !pend.pets.has(k)) });
  const unlockQ = []; let unlockBusy = false;
  function showUnlock(u) { unlockQ.push(u); if (!unlockBusy) nextUnlock(); }
  function nextUnlock() {
    const u = unlockQ.shift(); if (!u) { unlockBusy = false; return; }
    unlockBusy = true; SFX.play('unlock');
    const el = document.createElement('div'); el.className = 'unlock'; el.setAttribute('role', 'status');
    el.innerHTML = '<div class="ubadge"><i class="urays"></i><div class="upic ' + (u.frame ? 'frame' : '') + '"><span>' + u.emoji + '</span><i class="usheen"></i></div></div><div class="ubody"><b>' + esc(u.title) + '</b><small>' + esc(u.sub || '') + '</small></div>';
    document.body.appendChild(el);
    let fin = false; const done = () => { if (fin) return; fin = true; el.remove(); try { if (u.land) u.land(); } catch (e) { if (window.console) console.error(e); } setTimeout(nextUnlock, 150); };
    const badge = el.querySelector('.ubadge'), body = el.querySelector('.ubody');
    if (!el.animate) { setTimeout(done, 5000); return; }
    badge.animate([{ transform: 'scale(.2) rotate(-12deg)', opacity: 0 }, { transform: 'scale(1.12) rotate(3deg)', opacity: 1, offset: .6 }, { transform: 'scale(1) rotate(0)', opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.2,.9,.3,1.2)', fill: 'forwards' });
    body.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: 200, fill: 'forwards' });
    setTimeout(() => {
      if (fin) return;
      const t = u.target && !document.body.classList.contains('focus') ? World.targetPos(u.target.kind, u.target.id) : null, r = badge.getBoundingClientRect();
      body.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' });
      if (!t) { const a = badge.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.6)' }], { duration: 450, fill: 'forwards' }); a.onfinish = done; return; }
      const dx = t.x - (r.left + r.width / 2), dy = t.y - (r.top + r.height / 2);
      const a = badge.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: 'translate(' + dx * 0.55 + 'px,' + (dy * 0.55 - 70) + 'px) scale(.6) rotate(180deg)', opacity: 1, offset: .55 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.12) rotate(360deg)', opacity: .9 }], { duration: 900, easing: 'cubic-bezier(.45,.05,.55,.95)', fill: 'forwards' });
      a.onfinish = done;
    }, 5200);
    setTimeout(done, 7600);
  }
  /* an achievement pop-up for every weekly quiz (Top 300 and P3) the first time all of its questions are mastered */
  function checkWeekQuiz(silent) {
    const isOpen = (w) => w.from <= todayStr() || (w.n > 200 ? p1On(w.n) : w.n > 100 ? p3On(w.n) : p2On(w.n));
    const mast = WEEKS.concat(P3WEEKS, P1WEEKS).filter(isOpen).filter(w => { const p = weekProg(w.n); return p.total > 0 && p.done >= p.total; });
    if (!S.awards.wkDone) { S.awards.wkDone = mast.map(w => w.n); save(); return; }
    const fresh = mast.filter(w => S.awards.wkDone.indexOf(w.n) < 0);
    if (!fresh.length) return;
    fresh.forEach(w => S.awards.wkDone.push(w.n)); save();
    if (silent) return;
    fresh.forEach(w => showUnlock({ emoji: '\uD83C\uDFC6', title: (w.n > 200 ? 'P1 Week ' : w.n > 100 ? 'P3 Week ' : 'Week ') + w.wk + ' quiz mastered', sub: w.topic + ' \u00B7 ' + w.d, target: { kind: 'cal' }, land: () => { if (view === 'awards') renderPanel(); } }));
  }
  function checkCal(silent) {
    checkWeekQuiz(silent);
    const n = weeksMastered(), have = S.awards.calW || 0;
    if (n <= have) return;
    S.awards.calW = n; save();
    const t = Math.min(4, n), land = () => World.setCalendar(t, true, n);
    if (silent) { World.setCalendar(t, false, n); return; }
    if (t <= Math.min(4, have)) { World.setCalendar(t, false, n); if (view === 'awards') renderPanel(); return; }
    showUnlock({ emoji: '\uD83D\uDCC5', title: 'Weekly drug calendar: ' + CAL_NAMES[t - 1], sub: n + (n === 1 ? ' week' : ' weeks') + ' fully mastered', target: { kind: 'cal' }, land: () => { land(); if (view === 'awards') renderPanel(); } });
  }
  /* pharmacist wardrobe: one accessory per promotion */
  const RANK_GEAR = GEAR.filter(g => g.src === 'rank').sort((a, b) => a.rank - b.rank), ACCS = RANK_GEAR.map(g => [g.name, g.e]);
  const rankEquip = (k) => { const g = RANK_GEAR[k - 1]; if (g) { S.cosmOn = S.cosmOn || {}; S.cosmOn[g.slot] = g.id; } };
  const rankIdx = () => { let i = 0; for (let k = 0; k < RANKS.length; k++) if (S.correct >= RANKS[k][0]) i = k; return i; };
  function syncRank(silent) {
    const target = Math.min(ACCS.length, rankIdx());
    let earned = S.accEarned || 0; if (target <= earned) { if ((S.acc || 0) < earned) { S.acc = earned; World.setPharmacist(meSpec()); } return; }
    if (silent && target - earned > 1) { earned = target - 1; S.accEarned = earned; S.acc = earned; for (let q = 1; q <= earned; q++) rankEquip(q); World.setPharmacist(meSpec()); }
    for (let k = earned + 1; k <= target; k++) {
      S.accEarned = k;
      if (silent && k < target) { S.acc = k; rankEquip(k); continue; }
      showUnlock({ emoji: ACCS[k - 1][1], title: ACCS[k - 1][0] + ' unlocked', sub: 'Promoted to ' + RANKS[k][1], target: { kind: 'pharm', id: k }, land: () => { S.acc = Math.max(S.acc || 0, k); rankEquip(k); save(); World.setPharmacist(meSpec()); if (view === 'awards' || view === 'create') renderPanel(); } });
    }
    save();
  }
  function checkAwards(silent) {
    checkCal(silent); syncRank(silent); fcCheck(silent); chipCheck(silent);
    const fresh = [], freshPets = [];
    AW_CATS.forEach((c, ci) => { const m = catMastery(c); m.goals.forEach((g, t) => { const idx = ci * 3 + t; if (m.done >= g && S.awards.frames.indexOf(idx) < 0) { S.awards.frames.push(idx); fresh.push({ idx, c, t }); } }); });
    PET_DEFS.forEach(p => { if (S.awards.pets.indexOf(p.id) < 0 && petProgress(p) >= p.n) { S.awards.pets.push(p.id); freshPets.push(p); } });
    if (!fresh.length && !freshPets.length) return;
    save();
    if (!silent) { fresh.forEach(f => pend.frames.add(f.idx)); freshPets.forEach(p => pend.pets.add(p.id)); }
    World.setAwards(worldAwards());
    if (!silent) {
      fresh.forEach(f => { const a = World.artMeta[f.idx] || {}; showUnlock({ emoji: a.e || '\uD83D\uDDBC\uFE0F', title: (a.n || 'New photo') + ' frame', sub: CATNAME[f.c] + ' \u00B7 ' + TIER[f.t], frame: true, target: { kind: 'frame', id: f.idx }, land: () => { pend.frames.delete(f.idx); World.setAwards(worldAwards()); World.unlockFrame(f.idx); if (view === 'awards') renderPanel(); } }); });
      freshPets.forEach(p => showUnlock({ emoji: p.emoji, title: 'New pet: ' + p.name, sub: 'It will roam the pharmacy', target: { kind: 'pet' }, land: () => { pend.pets.delete(p.id); World.setAwards(worldAwards()); World.unlockPet(p.id); if (view === 'awards') renderPanel(); } }));
    }
    if (view === 'awards') renderPanel();
  }
  function awardsHTML() {
    const rows = AW_CATS.map((c, ci) => {
      const m = catMastery(c), pct = Math.min(100, Math.round(m.done / m.total * 100));
      const tiers = m.goals.map((g, t) => {
        const have = S.awards.frames.indexOf(ci * 3 + t) >= 0, a = World.artMeta[ci * 3 + t] || { n: '', e: '' };
        return have ? `<span class="tier on" title="${esc(TIER[t])}">${MEDAL[t]} ${a.e} ${esc(a.n)}</span>` : `<span class="tier">\uD83D\uDD12 ${g} ${c === 'CALC' ? 'correct' : 'mastered'}</span>`;
      }).join('');
      return `<div class="aw"><div class="awh"><b>${esc(CATNAME[c])}</b><span>${Math.min(m.done, m.total)}/${m.total}${c === 'CALC' ? ' correct' : ' mastered'}</span></div><div class="awbar"><i style="width:${pct}%"></i></div><div class="awt">${tiers}</div></div>`;
    }).join('');
    const pets = PET_DEFS.map(p => {
      const have = S.awards.pets.indexOf(p.id) >= 0;
      return `<div class="awp ${have ? 'on' : ''}"><span aria-hidden="true">${p.emoji}</span><div><b>${p.name}</b><small>${have ? 'Roaming the pharmacy. Click it!' : petProgress(p) + '/' + p.n + ' topics at ' + TIER[p.tier - 1] + ' or better'}</small><span class="awbar pbar"><i style="width:${have ? 100 : Math.round(100 * Math.min(p.n, petProgress(p)) / p.n)}%"></i></span></div></div>`;
    }).join('');
    const wm = weeksMastered(), wo = weeksOpen(), nextW = wo.find(w => { const p = weekProg(w.n); return p.done < p.total; }), np = nextW ? weekProg(nextW.n) : null, ct = Math.min(4, S.awards.calW || 0);
    const calRow = `<div class="aw"><div class="awh"><b>\uD83D\uDCC5 Weekly drug calendar</b><span>${wm} week${wm === 1 ? '' : 's'} mastered</span></div><div class="awbar"><i style="width:${np ? Math.round(100 * np.done / Math.max(1, np.total)) : 100}%"></i></div><small class="awnote">${nextW ? 'Next: master all ' + np.total + ' questions of week ' + nextW.wk + ' (' + np.done + '/' + np.total + ')' : 'Every open week is mastered.'} Each mastered week raises the calendar one level.</small><div class="awt">${CAL_NAMES.map((c, i) => i < ct ? `<span class="tier on">${CAL_ICON[i]} ${c}${i === 3 && wm > 4 ? ' x' + (wm - 3) : ''}</span>` : `<span class="tier">\uD83D\uDD12 ${i + 1} week${i ? 's' : ''}</span>`).join('')}</div></div>`;
    const accN = S.acc || 0;
    const wardRow = `<div class="aw"><div class="awh"><b>\uD83E\uDDE5 Pharmacist wardrobe</b><span>${accN}/${ACCS.length}</span></div><div class="awbar"><i style="width:${Math.round(100 * accN / ACCS.length)}%"></i></div><div class="awt">${ACCS.map((a, i) => i < accN ? `<span class="tier on">${a[1]} ${a[0]}</span>` : `<span class="tier">\uD83D\uDD12 ${RANKS[i + 1][1]}</span>`).join('')}</div></div>`;
    return `<div class="pane"><h3>Awards</h3><p class="sub">A question counts as mastered after two correct answers in a row. One slip on a mastered question will not undo it, but two misses in a row will. The top tier of a topic needs 90% of its questions mastered. Each tier hangs a framed photo on the pharmacy wall. Mastering several topics brings in pets. Each rank promotion adds an accessory to your pharmacist.</p>${calRow}${wardRow}${achHTML()}${rows}<div class="grp"><b>Pets</b><div class="awps">${pets}${fcPetRow()}</div></div>${seasonHTML()}${capsHTML()}${shareHTML()}<div class="btnrow"><button type="button" class="btn" data-act="flash">Open flashcards</button></div>${saveBoxHTML()}<div class="btnrow"><button type="button" class="btn go" data-act="back">Back to counter</button></div></div>`;
  }


  /* ---- first-person events: bottle check, put-away drill, prior auth ---- */
  const BRANDS = [['Atorvastatin', 'Lipitor'], ['Rosuvastatin', 'Crestor'], ['Simvastatin', 'Zocor'], ['Amlodipine', 'Norvasc'], ['Losartan', 'Cozaar'], ['Valsartan', 'Diovan'], ['Carvedilol', 'Coreg'], ['Spironolactone', 'Aldactone'], ['Furosemide', 'Lasix'],
    ['Metformin', 'Glucophage'], ['Levothyroxine', 'Synthroid'], ['Sertraline', 'Zoloft'], ['Escitalopram', 'Lexapro'], ['Fluoxetine', 'Prozac'], ['Bupropion', 'Wellbutrin'], ['Aripiprazole', 'Abilify'], ['Quetiapine', 'Seroquel'],
    ['Alprazolam', 'Xanax'], ['Clonazepam', 'Klonopin'], ['Zolpidem', 'Ambien'], ['Omeprazole', 'Prilosec'], ['Esomeprazole', 'Nexium'], ['Pantoprazole', 'Protonix'], ['Montelukast', 'Singulair'], ['Cetirizine', 'Zyrtec'],
    ['Loratadine', 'Claritin'], ['Gabapentin', 'Neurontin'], ['Pregabalin', 'Lyrica'], ['Tramadol', 'Ultram'], ['Sildenafil', 'Viagra'], ['Tadalafil', 'Cialis'], ['Clopidogrel', 'Plavix'], ['Warfarin', 'Coumadin'],
    ['Apixaban', 'Eliquis'], ['Rivaroxaban', 'Xarelto'], ['Celecoxib', 'Celebrex'], ['Sumatriptan', 'Imitrex'], ['Ondansetron', 'Zofran'], ['Azithromycin', 'Zithromax'], ['Ciprofloxacin', 'Cipro'],
    ['Alendronate', 'Fosamax'], ['Tamsulosin', 'Flomax'], ['Levetiracetam', 'Keppra'], ['Lamotrigine', 'Lamictal'], ['Methylphenidate', 'Ritalin']];
  const fp = { on: false, kind: '', done: false, cool: Date.now() + 30000, nextBottle: Date.now() + (60 + Math.random() * 40) * 1000, nextPrior: Date.now() + (150 + Math.random() * 90) * 1000 };
  const fpEl = () => $('#fpq');
  function fpEnter(kind, pause) {
    fp.on = true; fp.kind = kind; fp.done = false;
    if (pause && cur && !cur.done && !cur.empty) cur.pausedAt = Date.now();
    view = 'fp'; $('#stage').classList.add('fpmode'); renderPanel();
    const el = fpEl(); el.hidden = false; updateInset();
  }
  function fpExit() {
    fp.on = false; fp.kind = ''; World.fpEnd();
    const el = fpEl(); el.hidden = true; el.className = 'fpq'; el.innerHTML = ''; el.removeAttribute('style');
    $('#stage').classList.remove('fpmode'); fp.cool = Date.now() + 25000;
    backToQ(); updateInset();
  }
  document.addEventListener('click', (e) => {
    const el = e.target.closest && e.target.closest('#fpq.tip'); if (!el || fp.kind !== 'shelve' || !fp.s || fp.s.ack) return;
    fp.s.ack = true; el.classList.add('fly'); setTimeout(() => { if (fp.on && fp.kind === 'shelve') renderFp(); }, 420);
  });
  function fpLeave() {
    if (!fp.on || fp.done) return;
    fp.done = true;
    if (fp.kind === 'bottle') { S.bottleBad = (S.bottleBad || 0) + 1; toast('You stepped away from the bottle check. That counts as a miss.'); }
    else if (fp.kind === 'shelve') { S.lastShelve = S.served; toast('Restock cancelled. The rest can wait.'); }
    else if (fp.kind === 'prior') toast('You hung up on the portal. Prior auth denied.');
    save(); fpExit();
  }
  // one slip on a mastered question does not undo it (it just comes back for a check tomorrow); a second miss in a row does
  function slip(m) { if (m.box >= 2 && !m.lapse) m.lapse = 1; else { m.box = 0; m.lapse = 0; } }
  function recordMastery(q, ok) {
    if (!q || !q.k) return;
    const m = srSeed(S.mastery[q.k] || { box: 0, seen: 0, ok: 0 });
    m.seen++; if (ok) { m.ok++; m.lapse = 0; m.box = Math.min(3, m.box + 1); } else slip(m);
    if (srOn()) srUpdate(m, ok, undefined);
    S.mastery[q.k] = m;
    const mi = S.missed.indexOf(q.k);
    if (!ok && mi < 0) S.missed.push(q.k);
    if (ok && m.box >= 2 && mi >= 0) S.missed.splice(mi, 1);
    save(); checkAwards();
  }
  const pips = (n, total, bad) => '<span class="pips" aria-hidden="true">' + Array.from({ length: total }, (_, i) => '<i class="' + (i < n ? 'on' : bad && i < bad ? 'bad' : '') + '"></i>').join('') + '</span>';
  function renderFp() {
    const el = fpEl(); if (!el || !fp.on) return;
    el.className = 'fpq' + (fp.kind === 'prior' ? ' portal' : '');
    if (fp.kind === 'bottle') {
      const b = fp.q;
      el.innerHTML = '<div class="fph"><span>Bottle check &middot; your view</span></div><p class="fpbig">' + esc(b.name) + '\'s prescription is for ' + esc(b.a.i) + '.</p><p>' +
        (fp.done ? (fp.picked === b.ok ? '<b>Right bottle.</b> +' + money(b.pay || 0) + '. ' : '<b>Wrong bottle!</b> This is going to be a problem... ') + esc(b.a.d) + ' is for ' + esc(b.a.i) + '. ' + esc(b.b.d) + ' is for ' + esc(b.b.i) + '.' : 'Click the correct bottle on the counter.') + '</p>';
    } else if (fp.kind === 'shelve') {
      const st = fp.s, g = st.pairs[st.targets[Math.min(st.step, 4)]][0];
      const head = '<div class="fph"><span>Put away &middot; ' + Math.min(st.step + (fp.done ? 0 : 1), 5) + ' of 5 ' + pips(st.step, 5) + '</span><span>Slip-ups allowed: 1 ' + pips(0, 2, st.miss) + '</span></div>';
      if (fp.done) { el.className = 'fpq'; el.innerHTML = head + '<p class="fpbig">' + (st.step >= 5 ? 'All shelved. Nice work!' : 'Too many mix-ups. The rest can wait.') + '</p>'; }
      else if (!st.ack) { el.className = 'fpq tip'; el.innerHTML = head + '<p class="fpbig">Click the brand-name spot for ' + esc(g) + '.</p><p>' + (window.innerWidth / window.innerHeight < 0.85 ? 'The bottle at the bottom shows the generic name. Every shelf spot shows a brand name.' : 'The bottle in front of you shows the generic name. The shelf spots show brand names.') + '</p><p class="fptap">Tap this tip to start</p>'; }
      else { el.className = 'fpq mini'; el.innerHTML = '<span class="mt">' + Math.min(st.step + 1, 5) + '/5</span> <span>Brand spot for <b>' + esc(g) + '</b></span> ' + pips(st.step, 5) + (st.miss ? ' <span class="mt bad">slip-up</span>' : ''); }
    } else if (fp.kind === 'prior') {
      el.innerHTML = paHTML();
      const pa = fp.pa; if (!pa.ptr) pa.ptr = { x: el.clientWidth * 0.84, y: el.clientHeight * 0.9 };
      const ptr = el.querySelector('.pptr'); if (ptr) { ptr.style.left = pa.ptr.x + 'px'; ptr.style.top = pa.ptr.y + 'px'; }
    }
  }
  /* indication bottles */
  const wkTopicOn = () => !!S.set.topics.TOP, wkTypeOn = (t) => !(S.set.wkTypes && S.set.wkTypes[t] === false);
  const evtReady = (k) => k === 'shelve' ? wkTopicOn() && wkTypeOn('bg') : k === 'bottle' ? wkTopicOn() && wkTypeOn('ind') : false;
  /* bottle check drawn from the weekly drug list (indication of one drug against a clearly different one); null when too few drugs are on */
  function weeklyBottle() {
    if (!evtReady('bottle')) return null;
    const wd = (t) => String(t).toLowerCase().match(/[a-z]{5,}/g) || [];
    const ok = DRUGS.filter(d => WK[d.w] && p2On(d.w) && (!finalOn() || FINAL_IDS.has(d.id)) && d.i && d.i.length && d.i[0].length <= 70 && d.g.length <= 26 && !/[;\/]/.test(d.g));
    if (ok.length < 8) return null;
    const mk = (d) => ({ d: d.g, i: d.i[0].replace(/\.$/, '').toLowerCase().replace(/^./, c => c), g: d.c, w: wd(d.i.join(' ')) });
    const a = mk(pick(ok));
    const pool = ok.map(mk).filter(x => x.g !== a.g && x.i !== a.i && !x.w.some(w => a.w.indexOf(w) >= 0));
    if (!pool.length) return null;
    return [a, pick(pool)];
  }
  function startBottles() {
    const wb = weeklyBottle();
    const a = wb ? wb[0] : pick(IND), pool = IND.filter(x => x.g !== a.g && a.ex.indexOf(x.g) < 0 && x.ex.indexOf(a.g) < 0), b = wb ? wb[1] : pick(pool);
    const opts = Math.random() < 0.5 ? [a, b] : [b, a];
    fp.q = { a: a, b: b, opts: opts, ok: opts.indexOf(a), name: pick(NAMES) }; fp.picked = -1;
    fpEnter('bottle', true); World.fpIndication(opts[0].d, opts[1].d); renderFp();
  }
  function bottleAnswer(i) {
    if (fp.kind !== 'bottle' || fp.done || !fp.q.opts[i]) return;
    const ok = i === fp.q.ok; fp.done = true; fp.picked = i;
    if (ok) { S.bottleOK = (S.bottleOK || 0) + 1; const pay = evtPay(5); S.cash += pay; S.earned += pay; S.rep = Math.min(100, S.rep + 1); fp.q.pay = pay; renderStats(); } else { S.bottleBad = (S.bottleBad || 0) + 1; World.fpMark('b' + i); }
    World.fpSelect('b' + i); save(); renderFp();
    setTimeout(() => { fpExit(); if (!ok) setTimeout(() => { if (World.ragdoll()) { S.kills = (S.kills || 0) + 1; save(); toast('Wrong bottle! A patient in the waiting area collapsed.'); } }, 500); }, ok ? 2200 : 2000);
  }
  function policeCome() {
    S.polLoss = (S.polLoss || 0) + 1;
    S.rep = Math.max(0, S.rep - 15);
    let msg = 'Police took the patient away. Reputation -15.';
    if (S.up.shelf > 0) { S.up.shelf--; World.karenLoss('shelf'); msg = 'Police took the patient away. Reputation -15 and Stocked Shelves down to level ' + S.up.shelf + '.'; }
    toast(msg); save(); renderAll();
  }
  /* brand vs generic put-away drill */
  /* restock draws from the weekly drug list: this week first, then earlier unlocked weeks */
  function shelfPairs() {
    const t = todayStr(), cw = curWeek(), seen = {};
    const ok = DRUGS.filter(d => WK[d.w] && p2On(d.w) && (!finalOn() || FINAL_IDS.has(d.id)) && brandPick(d) && brandPick(d).toLowerCase() !== d.g.toLowerCase() && d.g.length <= 26 && !/[;\/]/.test(d.g));
    const uniq = (l) => l.filter(d => { const k = brandPick(d).toLowerCase(); if (seen[k]) return false; seen[k] = 1; return true; });
    const now = shuffle(ok.filter(d => d.w === cw)), old = shuffle(ok.filter(d => d.w !== cw));
    const pick = uniq(now.concat(old)).slice(0, 6);
    if (pick.length < 6) return shuffle(BRANDS.slice()).slice(0, 6);
    return pick.map(d => [d.g, brandPick(d)]);
  }
  function applyFocus() {
    const on = focusOn(), fx = on && World.ok;
    document.body.classList.toggle('focus', fx);
    if (World.ok && World.setPaused) World.setPaused(fx);
    const lab = $('#focuslab'); if (lab) lab.textContent = on ? 'Focus mode: on' : 'Focus mode';
    const fb = $('#focusbtn'); if (fb) fb.setAttribute('aria-pressed', String(on));
    if (!on) return;
    if (fp.on) fpLeave();
    if (rush.on) { rush.on = false; World.setRush(false); rushBadge(); }
    if (phone.ringing) { phone.ringing = false; World.phoneRing(false); updatePhoneBtn(); }
  }
  function startShelve(auto) {
    if (fp.on || !World.ok) return;
    clearEvt('shelve');
    if (view !== 'q') { if (!auto) toast('Finish what you are doing first, then restock.'); return; }
    if (focusOn()) { if (!auto) toast('Turn off focus mode to restock the shelves.'); return; }
    const pairs = shelfPairs(), targets = shuffle([0, 1, 2, 3, 4, 5]).slice(0, 5);
    fp.s = { pairs: pairs, targets: targets, step: 0, miss: 0, auto: auto, filled: {}, at0: S.lastShelve || 0, always: !!S.set.evtAlways };
    fpEnter('shelve', auto); World.fpShelve(pairs.map(p => p[1])); World.fpHold(pairs[targets[0]][0]); renderFp();
  }
  function shelveClick(id) {
    const st = fp.s; if (fp.kind !== 'shelve' || fp.done || id.indexOf('bin') !== 0) return;
    const n = +id.slice(3); if (st.filled[n]) return;
    if (n === st.targets[st.step]) {
      st.filled[n] = 1; World.fpFill(n, st.pairs[n][0]); st.step++;
      if (st.step >= 5) {
        fp.done = true; S.lastShelve = S.served; S.shelveOK = (S.shelveOK || 0) + 1;
        const since = S.served - (st.at0 || 0), f = st.always ? Math.max(0.25, Math.min(1, since / 10)) : 1, pay = Math.round(evtPay(15) * f); S.cash += pay; S.earned += pay; S.rep = Math.min(100, S.rep + 2); save(); renderStats();
        renderFp(); setTimeout(() => { fpExit(); toast('Shelves stocked! +' + money(pay) + ', reputation +2' + (f < 1 ? ' (shelves were already fairly full)' : '')); }, 1400);
      } else { World.fpHold(st.pairs[st.targets[st.step]][0]); renderFp(); }
    } else {
      st.miss++; World.fpMark('held');
      if (st.miss > 1) { fp.done = true; S.lastShelve = S.served; S.shelveBad = (S.shelveBad || 0) + 1; save(); renderFp(); setTimeout(() => { fpExit(); toast('Too many shelving mix-ups. The rest can wait.'); }, 1600); }
      else renderFp();
    }
  }
  function fpClick(id) {
    if (!fp.on) return;
    if (fp.kind === 'bottle' && id[0] === 'b') bottleAnswer(+id.slice(1));
    else if (fp.kind === 'shelve') shelveClick(id);
  }
  /* prior authorization (fictional insurer, one impossible question) */
  const PA_CO = ['Umbrella Mutual Health', 'MedGuard Plus', 'CareSure Advantage', 'Benefitly Partners', 'Pinnacle Cover-ish'];
  const PA_DRUG = ['a once-weekly injectable', 'an extended-release inhaler', 'a brand-name migraine pen', 'a specialty biologic', 'a new oral anticoagulant'];
  const PA_ABSURD = [
    { q: 'What was the barometric pressure, to four decimals, when the prescriber signed the original script?', o: ['It was a Tuesday', '29.9213 inHg, probably', 'The form does not say', 'Blue'] },
    { q: "State the member's plan ID backwards, in Roman numerals, while hopping.", o: ['MMXIV', 'I lost count', 'Please fax us again', 'Hopping noises'] },
    { q: "Confirm the patient's grandmother's maiden name, her dog's maiden name, and the dog's middle name.", o: ['Biscuit', 'Not applicable to dogs', 'Form 27-B says no', 'All of the above, loudly'] },
    { q: 'How many pharmacists does it take to approve one fax, rounded to the nearest unicorn?', o: ['Two and a half', 'One, plus hope', 'Unicorns are out of network', 'Seven'] },
    { q: 'What is the sound of one hand faxing?', o: ['Beep boop screeeee', 'A polite refusal', 'Please hold', 'Form 27-C'] }
  ];
  const PA_DENY = [
    'We are SO sorry. Your answer was correct, but it was not the correct correct. Request DENIED. Your call is important to us.',
    'Thank you for your submission! After careful review by a committee that does not exist, this request is denied. We regret nothing, but we regret it warmly.',
    'Denied, with the deepest regret. A letter explaining why will arrive in 6 to 8 business years, written in a language we invented.',
    'You answered perfectly, which is exactly why we must deny you. We sincerely apologize for the inconvenience of our entire business model.',
    'We are truly sorry you feel disappointed by this denial. (This message was sent before you finished reading the question.)'
  ];
  function priorQs() {
    const t = todayStr(), live = [];
    S.decks.forEach(d => { if (d.enabled) d.items.forEach(q => { if (!q.from || q.from <= t) live.push(q); }); });
    TOPQ.forEach(q => { if (isTop(q) && S.set.topics[q.c] !== false && q.from <= t && !q.ms) live.push(q); });
    let pool = live;
    const dated = live.filter(q => q.from); if (dated.length) { const latest = dated.map(q => q.from).sort().pop(); pool = live.filter(q => q.from === latest); if (pool.length < 2) pool = dated; }
    if (pool.length < 2) pool = pool.concat(BANK.filter(q => !q.meta && !q.draw && !q.place));
    const picks = []; shuffle(pool.slice()).forEach(q => { if (picks.length < 2 && picks.every(p => p.k !== q.k)) picks.push(q); });
    return picks.map(q => ({ q: q, opts: shuffle([q.a, ...q.w].map((x, i) => ({ t: x, ok: i === 0 }))) }));
  }
  function startPrior() {
    const real = priorQs(), ab = pick(PA_ABSURD);
    fp.pa = { co: pick(PA_CO), drug: pick(PA_DRUG), steps: real.concat([{ absurd: true, qt: ab.q, opts: ab.o.map(t => ({ t: t, ok: false })) }]), i: 0, picked: -1, res: [] };
    fpEnter('prior', true); World.fpPrior(); renderFp();
  }
  // The on-screen mouse pointer glides to a button, presses it, and only then does the click take effect.
  function paGlide(btn, cb) {
    const pa = fp.pa, el = fpEl(); if (!pa || pa.busy || !btn) return;
    pa.busy = true;
    const p = el.querySelector('.pptr'), er = el.getBoundingClientRect(), br = btn.getBoundingClientRect();
    const k = (er.width / el.offsetWidth) || 1;
    const x = (br.left - er.left + Math.min(br.width * 0.6, br.width - 24 * k)) / k, y = (br.top - er.top + br.height * 0.55) / k;
    pa.ptr = { x: x, y: y };
    if (p) { p.style.left = x + 'px'; p.style.top = y + 'px'; }
    setTimeout(() => { if (p) p.classList.add('press'); btn.classList.add('pressed'); setTimeout(() => { pa.busy = false; cb(); }, 190); }, 800);
  }
  function paAnswer(i) {
    const pa = fp.pa; if (fp.kind !== 'prior' || !pa || pa.picked >= 0 || pa.busy) return;
    const st = pa.steps[pa.i]; if (!st.opts[i]) return;
    paGlide(fpEl().querySelector('[data-pa="' + i + '"]'), () => paCommit(i));
  }
  function paCommit(i) {
    const pa = fp.pa, st = pa.steps[pa.i];
    pa.picked = i;
    if (!st.absurd) {
      const ok = st.opts[i].ok; pa.res.push(ok); recordMastery(st.q, ok);
      if (ok) { const pay = evtPay(6); S.cash += pay; S.earned += pay; renderStats(); }
      renderMastery(); renderReview();
    } else { pa.denial = pick(PA_DENY); S.priorN = (S.priorN || 0) + 1; save(); }
    renderFp();
  }
  function paNext() {
    const pa = fp.pa; if (!pa || pa.picked < 0 || pa.busy) return;
    paGlide(fpEl().querySelector('[data-panext]'), () => {
      if (pa.i >= 2) { fpExit(); toast('Prior auth denied. Surprise: it was always going to be.'); return; }
      pa.i++; pa.picked = -1; renderFp();
    });
  }
  function paHTML() {
    const pa = fp.pa, st = pa.steps[pa.i], last = pa.i === 2;
    const opts = st.opts.map((o, i) => {
      let k = ''; if (pa.picked >= 0 && !st.absurd) { if (o.ok) k = 'ok'; else if (i === pa.picked) k = 'bad'; }
      return '<button type="button" class="pbtn ' + k + '" data-pa="' + i + '" ' + (pa.picked >= 0 ? 'disabled' : '') + '>' + (i + 1) + '. ' + esc(o.t) + '</button>';
    }).join('');
    let res = '';
    if (pa.picked >= 0) {
      if (!st.absurd) res = '<div class="pres">' + (st.opts[pa.picked].ok ? '<b>Correct.</b> ' : '<b>Not quite.</b> Answer: ' + esc(st.opts.find(o => o.ok).t) + '. ') + esc(st.q.e || '') + '</div>';
      else res = '<div class="pres deny"><b>REQUEST DENIED.</b> ' + esc(pa.denial) + (pa.res[0] && pa.res[1] ? '<br><br>Great work on questions 1 and 2 though!' : '') + '</div>';
      res += '<button type="button" class="pnext" data-panext="1">' + (last ? 'Close portal' : 'Next question') + '</button>';
    }
    return '<div class="pbar"><span>' + esc(pa.co) + ' &middot; Provider Portal</span><span>Prior Authorization</span></div><div class="pbody">' +
      '<div class="pwarn">Coverage for ' + esc(pa.drug) + ' will be <b>approved</b> if you answer 3 verification questions correctly. Question ' + (pa.i + 1) + ' of 3.</div>' +
      '<div class="pq">' + esc(st.absurd ? st.qt : st.q.q) + '</div><div class="popts">' + opts + '</div><div class="pfoot">' + res + '</div><p class="tiny">Your call is important to us. Estimated wait: yes.</p></div>' +
      '<svg class="pptr" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 2l16 9-7 2 4 8-3 1.5-4-8-5 5z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  }
  /* ---- rush hour: the old busy pace, with bonus pay ---- */
  let tickDt = 0.25;
  const rush = { on: false, left: 0, next: Date.now() + 600000 };
  function rushBadge() { const el = $('#rush3d'); if (!el) return; el.hidden = !rush.on; if (rush.on) el.textContent = 'RUSH HOUR \u00B7 +50% pay \u00B7 ' + Math.ceil(rush.left) + 's'; }
  function rushTick() {
    if (!World.ok || focusOn() || learning() || labOn()) return;
    if (rush.on) {
      if (!fp.on && view === 'q') rush.left -= tickDt;
      if (rush.left <= 0) { rush.on = false; rush.next = Date.now() + (480 + Math.random() * 240) * 1000; World.setRush(false); toast('Rush hour is over. The line thins out.'); }
      rushBadge(); return;
    }
    if (fp.on || view !== 'q' || S.served < 5 || !S.me.done || Date.now() < rush.next || phone.ringing) return;
    rush.on = true; rush.left = 45; World.setRush(true); toast('Rush hour! Patients are pouring in. Everything pays +50% for 45 seconds.'); rushBadge();
  }
  function eventTick() {
    if (focusOn() || learning() || labOn() || fp.on || !World.ok || Date.now() < fp.cool) return;
    if (view !== 'q' || !cur || cur.empty || cur.done || phone.ringing || phone.open || S.served < 6 || !S.me.done) return;
    const now = Date.now();
    if (S.served - (S.lastShelve || 0) >= 20 && offerEvt('shelve', 'A delivery box is on the counter. Tap it to restock when you are ready.')) return;
    if (now >= fp.nextBottle && offerEvt('bottle', 'A pill bottle is waiting on the counter. Tap it for a bottle check.')) { fp.nextBottle = now + (90 + Math.random() * 80) * 1000; return; }
    if (S.served >= 10 && now >= fp.nextPrior && offerEvt('prior', 'A prior authorization folder landed on the counter. Tap it when you have a minute.')) fp.nextPrior = now + (180 + Math.random() * 120) * 1000;
  }
  /* events no longer pull the player in: they appear as an object on the counter and wait to be tapped */
  const evtAt = {};
  function offerEvt(kind, msg) {
    if (!World.ok || !World.evtShow) return false;
    if (World.evtOn(kind)) return false;
    World.evtShow(kind, true); evtAt[kind] = Date.now(); SFX.play('bell'); toast(msg); return true;
  }
  function clearEvt(kind) { if (World.ok && World.evtShow) World.evtShow(kind, false); delete evtAt[kind]; }
  function onEvt(kind) {
    if (fp.on) return;
    if (view !== 'q') { toast('Finish what you are doing first, then tap it again.'); return; }
    if (focusOn() || learning() || labOn()) return;
    if (kind !== 'shelve' && !(S.set.evtAlways && evtReady(kind)) && !(World.ok && World.evtOn && World.evtOn(kind))) { toast(kind === 'bottle' ? 'No bottle to check right now. It bounces when one is ready.' : 'No prior auth waiting right now. It bounces when one arrives.'); return; }
    clearEvt(kind);
    if (kind === 'shelve') startShelve(false); else if (kind === 'bottle') { fp.cool = 0; startBottles(); } else if (kind === 'prior') startPrior();
  }
  function evtExpire() {
    ['bottle', 'prior'].forEach(k => { if (evtAt[k] && Date.now() - evtAt[k] > 150000 && !(k === 'bottle' && S.set.evtAlways && evtReady(k))) clearEvt(k); });
    /* counter events option: restock box and bottle stay ready (bouncing) while their weekly question type is on */
    if (World.ok && World.evtShow && !fp.on) ['shelve', 'bottle'].forEach(k => { const want = !!S.set.evtAlways && evtReady(k); if (want !== World.evtOn(k) && (want || evtAt[k] === undefined)) World.evtShow(k, want); });
  }

  /* ---- drug reference (Top 300 weekly list) ---- */
  let refQ = '';
  function drugHTML(d) {
    const row = (k, v) => v ? '<div class="rrow"><b>' + k + '</b><span>' + esc(v) + '</span></div>' : '';
    const doses = [d.lo && 'Low ' + d.lo, d.ty && 'Typical ' + d.ty, d.mx && 'Max ' + d.mx].filter(Boolean).join(' · ');
    return '<details class="rdrug"><summary><b>' + esc(d.g) + '</b>' + (d.b ? ' <span>' + esc(d.b) + '</span>' : '') + (d.c ? '<small>' + esc(d.c) + '</small>' : '') + '</summary><div class="rbody">' +
      row('Class', d.c) + row('Mechanism', d.m && !/^n\/a/i.test(d.m) ? d.m : '') + (d.i && d.i.length ? '<div class="rrow"><b>Indications</b><span>' + esc(d.i.join(' • ')) + '</span></div>' : '') + row('Counseling', d.cn) + row('Clinical pearl', d.p) + row('Doses', doses) +
      (d.sup ? '<div class="rrow"><b>Note</b><span>Not in the workbook you supplied; general reference text.</span></div>' : '') + '</div></details>';
  }
  function refListHTML() {
    const q = refQ.trim().toLowerCase(), t = todayStr(), cw = curWeek();
    let h = '';
    WEEKS.forEach(w => {
      const locked = !wk2Open(w);
      const list = DRUGS.filter(d => d.w === w.n && (!q || (d.g + ' ' + (d.b || '') + ' ' + (d.c || '')).toLowerCase().indexOf(q) >= 0));
      if (q && !list.length) return;
      if (locked) { if (!q) h += '<div class="rweek lockedw"><b>' + esc(w.t) + ' week ' + w.wk + ' · ' + esc(w.d) + '</b><small>Unlocks ' + esc(w.from) + '. Turn on Study ahead in settings to preview.</small></div>'; return; }
      h += '<details class="rweek" ' + (q || w.n === cw ? 'open' : '') + '><summary><b>' + esc(w.t) + ' week ' + w.wk + ' · ' + esc(w.d) + '</b>' + (w.n === cw ? ' <em>this week</em>' : '') + '<small>' + esc(w.topic) + '</small></summary>' + list.map(drugHTML).join('') + '</details>';
    });
    return h || '<p class="note">Nothing matches that search yet.</p>';
  }
  function refHTML() {
    return '<div class="pane"><h3>Drug reference</h3><p class="sub">Brand, class, mechanism, indications, counseling and pearls for each week of your Top 300 list. Weeks open on their start date.</p>' +
      '<input id="refq" class="field" type="search" placeholder="Search generic, brand or class" value="' + esc(refQ) + '" aria-label="Search the drug reference"><div id="reflist">' + refListHTML() + '</div>' +
      '<div class="btnrow"><button type="button" class="btn" data-act="back">Back to counter</button></div></div>';
  }

  /* ---- retirement ---- */
  const RETIRE_AT = 1e15;
  function retireHTML() {
    const mastered = Object.keys(S.mastery).filter(k => S.mastery[k].box >= 2).length, tot = S.correct + S.wrong;
    return '<div class="pane"><h3>Retirement</h3><p class="sub">You hold ' + money(S.cash) + '. Time to hang up the white coat.</p><div class="retsum">' +
      '<span>Patients served</span><b>' + S.served + '</b><span>Answers right</span><b>' + S.correct + (tot ? ' (' + Math.round(S.correct / tot * 100) + '%)' : '') + '</b><span>Questions mastered</span><b>' + mastered + '</b><span>Awards</span><b>' + S.awards.frames.length + '/27</b><span>Locations opened</span><b>' + (S.franchises + 1) + '</b><span>Career number</span><b>' + ((S.retired || 0) + 1) + '</b></div>' +
      '<p>Start a new career and every dollar you earn is worth +50% more, forever. Your mastery, decks, awards and pharmacist stay.</p>' +
      '<div class="btnrow"><button type="button" class="btn go" data-act="retire-new">Retire and start a new career</button><button type="button" class="btn" data-act="back">Not yet</button></div></div>';
  }

  /* ---- phone calls (rare) ---- */
  const PHONE_THEMES = [
    { id: 'safety', name: 'Safety line', cats: ['AE', 'AD'], callers: ['An ER nurse', 'A worried parent', 'A night-shift nurse', 'A poison-control follow-up'], lines: ['Quick safety question before I give this.', 'I need a second opinion on a safety issue.', 'Is this an emergency? Please help.'] },
    { id: 'counsel', name: 'Counseling line', cats: ['CN'], callers: ['A patient who just got home', 'A new caregiver', 'A patient at the bus stop', 'A first-time mom'], lines: ['I got home and forgot what you told me...', 'How exactly am I supposed to take this?', 'The label is confusing. Can you walk me through it?'] },
    { id: 'ddi', name: 'Interaction check', cats: ['DDI'], callers: ["Dr. Patel's office", 'A nurse practitioner', 'The hospital pharmacist', 'An urgent-care provider'], lines: ['Checking an interaction before we prescribe.', 'Can you screen these drugs for me?', 'Our system flagged a possible interaction.'] }
  ];
  const phone = { ringing: false, open: false, until: 0, nextAt: Date.now() + (60 + Math.random() * 50) * 1000, call: null, pending: false };
  const scheduleNext = (min, span) => { phone.nextAt = Date.now() + (min + Math.random() * span) * 1000; };
  function toast(msg) {
    const t = $('#toast3d'); if (!t) return;
    t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), Math.min(11000, 4800 + String(msg).length * 55));
  }
  function startRing() {
    SFX.play('ring'); phone.ringing = true; phone.until = Date.now() + 16000; World.phoneRing(true); updatePhoneBtn();
  }
  function updatePhoneBtn() {
    const b = $('#phonebtn'); if (!b) return;
    b.hidden = !phone.ringing;
    if (phone.ringing) b.textContent = '\uD83D\uDCDE Phone ringing! Answer (' + Math.max(0, Math.ceil((phone.until - Date.now()) / 1000)) + 's)';
  }
  function missCall() {
    phone.ringing = false; World.phoneRing(false); updatePhoneBtn(); S.phoneMiss++; save();
    if (World.ok) World.missedCall(); else phone.pending = true;
    toast('Missed call! An angry caller is on the way to the counter.');
    scheduleNext(110, 90);
  }
  function openPhone() {
    if (!phone.ringing || phone.open) return;
    phone.ringing = false; phone.open = true; World.phoneRing(false); updatePhoneBtn();
    if (view === 'q' && cur && !cur.done && !cur.empty && !cur.pausedAt) cur.pausedAt = Date.now();
    const th = pick(PHONE_THEMES);
    let pool = BANK.filter(q => th.cats.indexOf(q.c) >= 0); if (!pool.length) pool = BANK;
    const q = pick(pool);
    phone.call = { th, q, caller: pick(th.callers), line: pick(th.lines), opts: shuffle([q.a].concat(q.w).map((t, i) => ({ t, ok: i === 0 }))), done: false, ok: false, picked: -1, resHTML: '' };
    view = 'phone'; renderPanel(); $('#qpanel').scrollTop = 0;
  }
  function phoneAnswer(i) {
    const c = phone.call; if (!c || c.done || !c.opts[i]) return;
    const q = c.q, ok = c.opts[i].ok; c.done = true; c.picked = i; c.ok = ok;
    const chips = []; let head;
    if (ok) {
      const pay = Math.round(evtPay(4.5) * [1, 1.6, 2.4][q.d - 1]);
      S.cash += pay; S.earned += pay; S.rep = Math.min(100, S.rep + 4); S.phoneOK++;
      chips.push('<span class="big">+' + money(pay) + '</span>', '<span>reputation +4</span>', '<span>call handled</span>');
      head = 'Call handled. They thank you and hang up.';
    } else {
      S.rep = Math.max(0, S.rep - 5); S.phoneBad++;
      chips.push('<span>reputation -5</span>', '<span>queued for review</span>');
      head = 'Not quite. The caller sounds unsure and hangs up.';
    }
    const m = srSeed(S.mastery[q.k] || { box: 0, seen: 0, ok: 0 });
    m.seen++; if (ok) { m.ok++; m.lapse = 0; m.box = Math.min(3, m.box + 1); } else slip(m);
    if (srOn()) srUpdate(m, ok, undefined);
    S.mastery[q.k] = m;
    const mi = S.missed.indexOf(q.k);
    if (!ok && mi < 0) S.missed.push(q.k);
    if (ok && m.box >= 2 && mi >= 0) S.missed.splice(mi, 1);
    save(); checkAwards();
    const correctText = c.opts.find(o => o.ok).t;
    c.resHTML = '<div class="result ' + (ok ? 'good' : 'fail') + '" id="result"><h3>' + esc(head) + '</h3>' + (ok ? '' : '<p><b>Answer:</b> ' + esc(correctText) + '</p>') + '<div class="pay">' + chips.join('') + '</div><p>' + esc(q.e) + '</p><div><button class="btn go" id="hangbtn" type="button">Hang up</button></div></div>';
    renderPanel(); renderStats(); renderMastery(); renderReview();
    const hb = $('#hangbtn'); if (hb) { hb.focus({ preventScroll: true }); hb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  }
  function hangUp() {
    phone.open = false; phone.call = null; scheduleNext(100, 80); backToQ();
  }
  function phoneHTML() {
    const c = phone.call; if (!c) return '';
    const opts = c.opts.map((o, i) => {
      let k = ''; if (c.done) { if (o.ok) k = 'ok'; else if (i === c.picked) k = 'bad'; }
      return '<button type="button" class="opt ' + k + '" data-ph="' + i + '" ' + (c.done ? 'disabled' : '') + '><kbd>' + (i + 1) + '</kbd><span>' + esc(o.t) + '</span></button>';
    }).join('');
    return '<article class="rx phonecall"><div class="rx-head"><span class="rx-sym" aria-hidden="true">&#9742;</span><div class="rx-meta"><b>' + esc(c.th.name.toUpperCase()) + ' \u00B7 incoming call</b><span>' + esc(c.caller) + '</span></div></div>' +
      '<div class="rx-body"><div class="patient"><div class="avatar callav" aria-hidden="true">&#9742;&#65039;</div><div class="bubble"><em>' + esc(c.line) + '</em><p>' + esc(c.q.q) + '</p></div></div>' +
      '<div class="opts" role="group" aria-label="Answer choices">' + opts + '</div>' +
      '<div class="tools"><span class="keyhint">The patient at the counter is waiting. Their timer is paused during the call.</span></div></div>' + (c.resHTML || '') + '</article>';
  }
  function phoneTick() {
    if (focusOn() || learning() || labOn()) return;
    const now = Date.now();
    if (phone.ringing) { if (now >= phone.until) missCall(); else updatePhoneBtn(); }
    else if (!phone.open && !fp.on && now >= phone.nextAt && cur && !cur.empty && S.served >= 4) startRing();
  }
  let flipTab = false, lastRendered = '';
  function renderPanel() {
    micSync();
    const pn = $('#qpanel'); if (!pn) return;
    pn.classList.toggle('karen', !!(cur && cur.karen && !cur.done && view === 'q'));
    pn.classList.toggle('wide', !!(view === 'q' && cur && cur.q && cur.q.place));
    const body = view === 'create' ? createHTML() : view === 'awards' ? awardsHTML() : view === 'phone' ? phoneHTML() : view === 'fp' || view === 'him' ? '' : view === 'shift' ? shiftHTML() : view === 'daily' ? dailyHTML() : view === 'quests' ? questHTML() : view === 'mic' ? micHTML() : view === 'board' ? boardHTML() : view === 'flags' ? flagsHTML() : view === 'flash' ? fcHTML() : view === 'syn' ? synHTML() : view === 'ref' ? refHTML() : view === 'retire' ? retireHTML() : view === 'set' ? settingsHTML() : view === 'opts' ? optionsHTML() : view === 'studies' ? studiesHTML() : (cur ? cardHTML() : '');
    $('#counter').innerHTML = qbar() + body;
    const nb = document.querySelector('.nbk');
    if (nb) {
      if (flipTab) { nb.classList.add('still'); const sh = nb.querySelector('.nbsheet'); if (sh) sh.classList.add('flip'); }
      else if (lastRendered === view) nb.classList.add('still');
    }
    flipTab = false; lastRendered = view;
    if (view === 'set') applyFind();
    fitPanel();
    observeInset();
  }
  let insetObs = null;
  function observeInset() {
    if (!World.ok) return;
    if (!insetObs && window.ResizeObserver) { insetObs = new ResizeObserver(updateInset); insetObs.observe($('#qpanel')); insetObs.observe($('#stage')); }
    updateInset();
  }
  function updateInset() {
    if (!World.ok) return;
    const st = $('#stage').getBoundingClientRect(), p = $('#qpanel').getBoundingClientRect();
    if (!p.width || $('#stage').classList.contains('fpmode')) { World.setInset(0, 0); return; }
    if (p.width > st.width - 30) World.setInset(0, Math.max(0, st.bottom - p.top));
    else World.setInset(Math.max(0, st.right - p.left), 0);
  }
  /* On phones the question card must show every option without scrolling: shrink the card a notch at a time until it fits,
     and re-check whenever fonts load or the content changes size (late web fonts make text taller). */
  let fitBusy = false, fitRaf = 0;
  const fitOK = () => document.body.classList.contains('fx') && !$('#qpanel').classList.contains('min') && (view === 'q' || view === 'phone') && window.matchMedia('(max-width: 900px), (max-height: 520px)').matches;
  const overflows = (q) => q.scrollHeight > q.clientHeight + 1;
  function fitPanel(reset = true) {
    const q = $('#qpanel'), c = $('#counter');
    if (!q || !c || fitBusy) return;
    fitBusy = true;
    try {
      if (!fitOK()) { c.style.zoom = ''; return; }
      let z = reset ? 1 : (parseFloat(c.style.zoom) || 1);
      c.style.zoom = z === 1 ? '' : z;
      while (overflows(q) && z > 0.55) { z = Math.round((z - 0.04) * 100) / 100; c.style.zoom = z; }
      while (z < 1) { const t = Math.round((z + 0.04) * 100) / 100; c.style.zoom = t; if (overflows(q)) { c.style.zoom = z; break; } z = t; }
      if (z >= 1) c.style.zoom = '';
    } finally { fitBusy = false; }
  }
  const fitSoon = () => { cancelAnimationFrame(fitRaf); fitRaf = requestAnimationFrame(() => fitPanel(false)); };
  window.addEventListener('resize', fitSoon);
  window.addEventListener('orientationchange', () => setTimeout(fitSoon, 250));
  if (window.ResizeObserver) new ResizeObserver(fitSoon).observe($('#counter'));
  if (document.fonts) { if (document.fonts.ready) document.fonts.ready.then(fitSoon); if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', fitSoon); }
  function qExpand() { const p = $('#qpanel'); if (p) { p.classList.remove('min'); const b = $('#qgrab'); if (b) { b.setAttribute('aria-expanded', 'true'); b.firstElementChild.textContent = 'Hide card to see the pharmacy'; } } }
  function openView(v) {
    if (view === 'syn' && v !== 'syn') synExit();
    qExpand();
    if (view === 'q' && cur && !cur.done && !cur.empty) cur.pausedAt = Date.now();
    view = v; studyMsg = v === 'studies' ? studyMsg : ''; viewTimers(); renderPanel();
    $('#qpanel').scrollTop = 0;
  }
  let nbClosing = false;
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('#qgrab'); if (!b) return; const p = $('#qpanel'), min = p.classList.toggle('min'); b.setAttribute('aria-expanded', String(!min)); b.firstElementChild.textContent = min ? 'Show question card' : 'Hide card to see the pharmacy'; if (World.ok) updateInset(); fitPanel(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') document.body.classList.remove('drawer'); });
  function backToQ() {
    if ((view === 'studies' || view === 'set' || view === 'opts') && !nbClosing) {
      const pane = document.querySelector('.nbk');
      if (pane) { nbClosing = true; pane.classList.add('closing'); setTimeout(() => { backToQ(); nbClosing = false; }, 320); return; }
    }
    if ((view === 'studies' || view === 'set' || view === 'opts') && nbClosing && !document.querySelector('.nbk.closing')) return;
    view = 'q'; viewTimers();
    if (dirty) { dirty = false; newCard(); return; }
    resumeTimers();
    renderPanel();
  }

  /* ---- other panels ---- */
  const IC = {
    coin: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#F1A20E" stroke="#10292C" stroke-width="2"/><path d="M12 6v12M15 9.2c-.6-1-1.7-1.4-3-1.4-1.7 0-2.8.8-2.8 2 0 3 6 1.4 6 4.2 0 1.2-1.2 2-3 2-1.3 0-2.5-.5-3.1-1.6" fill="none" stroke="#10292C" stroke-width="1.8" stroke-linecap="round"/></svg>',
    rep: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.800-8 11-8 11z" fill="#E04F3A" stroke="#10292C" stroke-width="2" stroke-linejoin="round"/></svg>',
    streak: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z" fill="#F1A20E" stroke="#10292C" stroke-width="2" stroke-linejoin="round"/></svg>',
    tips: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2L5 14h6l-1 8 8-12h-6z" fill="#0E9A8E" stroke="#10292C" stroke-width="2" stroke-linejoin="round"/></svg>'
  };
  function renderStats() {
    $('#stats').innerHTML = `
      <div class="stat cash" title="Cash"><i class="ic">${IC.coin}</i><span class="lbl">Cash</span><b id="cashv">${money(S.cash)}</b></div>
      <div class="stat rep" title="Reputation ${Math.round(S.rep)} of 100" role="img" aria-label="Reputation ${Math.round(S.rep)} of 100"><span class="heart"><svg viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="repclip"><rect x="0" y="${(24 - 24 * Math.max(0, Math.min(100, S.rep)) / 100).toFixed(2)}" width="24" height="24"/></clipPath></defs><path d="M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.800-8 11-8 11z" fill="#FFFFFF"/><path d="M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.800-8 11-8 11z" fill="#E04F3A" clip-path="url(#repclip)"/><path d="M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.800-8 11-8 11z" fill="none" stroke="#10292C" stroke-width="1.6" stroke-linejoin="round"/></svg><b>${Math.round(S.rep)}</b></span></div>
      <div class="stat streak" id="streakstat" title="Answers in a row (best ${S.best})" role="img" aria-label="Streak ${S.streak}, best ${S.best}"><b style="${S.streak >= 100 ? 'font-size:13px' : S.streak >= 10 ? 'font-size:16px' : ''}">${S.streak}</b></div>`;
    streakFx(S.streak || 0); vialSync();
  }
  function sceneSVG() {
    const L = S.up, nb = Math.min(30, 6 + L.shelf * 2), cols = ['var(--teal)', 'var(--amber)', 'var(--coral)', 'var(--teal-ink)'];
    let g = '<rect x="0" y="0" width="360" height="180" rx="14" style="fill:var(--surface2)"/>';
    [50, 88, 126].forEach(y => { g += `<rect x="12" y="${y}" width="336" height="5" rx="2" style="fill:var(--line)"/>`; });
    for (let i = 0; i < nb; i++) {
      const row = i % 3, col = Math.floor(i / 3), y = [50, 88, 126][row], x = 22 + col * 31, c = cols[(i * 7 + row) % 4], h = 22 + ((i * 5) % 3) * 4;
      g += `<rect x="${x}" y="${y - h}" width="18" height="${h}" rx="4" style="fill:${c}"/><rect x="${x + 3}" y="${y - h - 6}" width="12" height="7" rx="2" style="fill:var(--ink)"/><rect x="${x + 3}" y="${y - h + 7}" width="12" height="8" rx="1" style="fill:var(--surface)"/>`;
    }
    g += `<rect x="8" y="148" width="344" height="26" rx="9" style="fill:var(--ink)"/><rect x="8" y="148" width="344" height="5" rx="2.5" style="fill:var(--amber)"/><text x="180" y="168" text-anchor="middle" style="fill:var(--surface);font:700 11px var(--f-mono);letter-spacing:.14em">CORNER Rx  #${S.franchises + 1}</text>`;
    return `<svg class="scene" viewBox="0 0 360 180" role="img" aria-label="Your pharmacy shelves">${g}</svg>`;
  }
  function renderStore() {
    if (World.ok) World.sync();
    const rk = rankInfo(), prog = rk.to ? Math.min(100, (S.correct - rk.from) / (rk.to - rk.from) * 100) : 100;
    $('#store').innerHTML = `<h2>Your pharmacy <small>${S.correct} correct &middot; ${S.wrong} missed</small></h2>
      <div class="store-name"><b>${esc(shopName())}</b><span>${tierName()} \u00B7 Location #${S.franchises + 1}</span></div>
      ${World.ok ? '' : sceneSVG()}
      <div class="rank"><div class="rank-row"><b>${rk.name}</b><span>${rk.to ? (rk.to - S.correct) + ' correct to promotion' : 'Top rank reached'}</span></div><div class="bar amber"><i style="width:${prog}%"></i></div></div>
      <p class="note" style="margin-top:12px">Karens calmed: ${S.karenWin} &middot; Refunds paid: ${S.karenLoss}<br>Jim helped: ${S.jimWin} &middot; Jim interruptions: ${S.jimLoss}<br>Calls answered: ${S.phoneOK} &middot; Wrong: ${S.phoneBad} &middot; Missed: ${S.phoneMiss}<br>Bottle checks: ${S.bottleOK || 0} right &middot; ${S.bottleBad || 0} wrong &middot; Police visits: ${S.polLoss || 0}</p>`;
  }
  function icon(id) {
    const g = {
      shelf: '<rect x="9" y="12" width="6" height="8" rx="1.5"/><rect x="17" y="9" width="6" height="11" rx="1.5"/><rect x="25" y="14" width="6" height="6" rx="1.5"/><rect x="7" y="22" width="26" height="3" rx="1.5"/>',
      tech: '<circle cx="20" cy="14" r="5.5"/><path d="M9 29c1-6 5-9 11-9s10 3 11 9z"/>',
      train: '<path d="M20 9l14 7-14 7-14-7z"/><path d="M12 21v6c0 2 4 4 8 4s8-2 8-4v-6l-8 4z"/><rect x="32" y="17" width="2" height="9"/>',
      counsel: '<path d="M8 10h24a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H18l-7 5v-5H8a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2z"/>',
      robot: '<rect x="9" y="14" width="22" height="17" rx="4"/><rect x="19" y="7" width="2.5" height="7"/><circle cx="20" cy="6" r="2.5"/><circle cx="15" cy="22" r="2.6" style="fill:var(--amber)"/><circle cx="25" cy="22" r="2.6" style="fill:var(--amber)"/>'
    }[id];
    return `<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="12" style="fill:var(--teal-soft)"/><g style="fill:var(--teal-ink)">${g}</g></svg>`;
  }
  function renderUpgrades() {
    $('#ups').innerHTML = `<h2>Upgrades <small>${money(S.cash)} on hand</small></h2><div class="ups">` + UPS.map(u => {
      const l = S.up[u.id], maxed = l >= u.max, cost = u.cost(l);
      return `<div class="up">${icon(u.id)}<div><h3>${u.name} <small>Lv ${l}/${u.max}</small></h3><p>${u.desc(l)}</p></div>
        <button type="button" class="buy" data-buy="${u.id}" data-cost="${cost}" ${maxed || S.cash < cost ? 'disabled' : ''}>${maxed ? 'MAX' : money(cost)}</button></div>`;
    }).join('') + '</div>';
  }
  function frCost() { return Math.round(2500 * Math.pow(1.6, S.franchises)); }
  function renderFranchise() {
    const cost = frCost(), can = S.cash >= cost, a = armed === 'fr';
    $('#franchise').innerHTML = `<h2>Open a new location <small>${S.franchises} open</small></h2>
      <p>Start a fresh location with a permanent +25% to all income. Cash and upgrades reset; your knowledge progress and decks stay. Replay the loop as often as you like.</p>
      <button type="button" class="btn go" id="frbtn" ${can ? '' : 'disabled'}>${a ? 'Tap again to confirm' : 'Open location #' + (S.franchises + 2) + ' for ' + money(cost)}</button>
      <div class="retire"><h3>Retirement</h3><p>${S.cash >= RETIRE_AT ? 'You made it. You can finally retire.' : 'Unlocks when you hold ' + money(RETIRE_AT) + '. You have ' + money(S.cash) + '.'}</p><button type="button" class="btn go" id="retirebtn" ${S.cash >= RETIRE_AT ? '' : 'disabled'}>Retire</button></div>`;
  }
  function masteryRow(label, n, total) { return `<div class="mrow"><b>${esc(label)}</b><span>${n}/${total}</span><div class="bar"><i style="width:${total ? n / total * 100 : 0}%"></i></div></div>`; }
  function renderMastery() {
    let h = '<h2>Mastery by topic <small>2 right in a row = mastered</small></h2>' + calibNote() + (dueCount() ? '<p class="note"><b>' + dueCount() + ' question' + (dueCount() === 1 ? ' is' : 's are') + ' due for review.</b> Pick Individual review in Settings whenever you want to run through them. They wait if you are busy with something else.</p>' : '');
    CATS.forEach(c => {
      if (c[0] === 'MY') return;
      if (c[0] === 'CALC') { h += `<div class="mrow"><b>${c[1]}</b><span>${S.calcOK} solved</span><div class="bar"><i style="width:${Math.min(100, S.calcOK / 20 * 100)}%"></i></div></div>`; return; }
      if (c[0] === 'TP1') { const un = TOPQ.filter(q => q.c === 'TP1' && !(q.from > todayStr())); h += masteryRow('Weekly drugs P1 (unlocked)', un.filter(q => (S.mastery[q.k] || {}).box >= 2).length, un.length); return; }
      if (c[0] === 'TP3') { const un = TOPQ.filter(q => q.c === 'TP3' && !(q.from > todayStr())); h += masteryRow('Weekly drugs P3 (unlocked)', un.filter(q => (S.mastery[q.k] || {}).box >= 2).length, un.length); return; }
      if (c[0] === 'TOP') { const un = TOPQ.filter(q => q.c === 'TOP' && !(q.from > todayStr())); h += masteryRow('Weekly drugs (unlocked)', un.filter(q => (S.mastery[q.k] || {}).box >= 2).length, un.length); return; }
      const qs = BANK.filter(q => q.c === c[0]);
      h += masteryRow(c[1], qs.filter(q => (S.mastery[q.k] || {}).box >= 2).length, qs.length);
    });
    S.decks.forEach(d => { h += masteryRow(d.name, d.items.filter(q => (S.mastery[q.k] || {}).box >= 2).length, d.items.length); });
    $('#mastery').innerHTML = h;
  }
  function renderReview() {
    const items = S.missed.slice(-5).reverse().map(k => BYKEY[k]).filter(Boolean);
    $('#review').innerHTML = `<h2>Review shelf <small>${S.missed.length} waiting</small></h2>` + (items.length
      ? `<div class="rev">${items.map(q => `<div><b>${esc(q.q)}</b><span>${esc(q.ms ? q.as.join(' · ') : q.a)}</span></div>`).join('')}</div>`
      : '<p class="empty">Nothing here yet. Questions you miss land on this shelf and come back more often until you answer them correctly twice in a row.</p>');
  }
  function renderAll() { renderStats(); renderStore(); renderUpgrades(); renderFranchise(); renderMastery(); renderReview(); renderReset(); }
  function renderReset() {
    $('#resetwrap').innerHTML = `<button type="button" class="link ${armed === 'reset' ? 'arm' : ''}" id="resetbtn">${armed === 'reset' ? 'Tap again to erase all progress and decks' : 'Reset progress'}</button>`;
  }

  /* ---- buying ---- */
  function buyUp(id) {
    const u = UPS.find(x => x.id === id), l = S.up[id], cost = u.cost(l);
    if (l >= u.max || S.cash < cost) return false;
    S.cash -= cost; S.up[id]++;
    save(); renderStats(); renderStore(); renderUpgrades(); renderFranchise();
    if (view === 'q' && cur && !cur.empty) renderPanel();
    return true;
  }
  function tagInfo(id) {
    const u = UPS.find(x => x.id === id), l = S.up[id], cost = u.cost(l), maxed = l >= u.max;
    return { name: u.short, lvl: l, max: u.max, maxed, can: !maxed && S.cash >= cost, costText: money(cost).slice(1) };
  }

  /* ---- study decks ---- */
  function findDeck(name) { const n = name.trim().toLowerCase(); return S.decks.find(d => d.name.toLowerCase() === n); }
  function syncBrand() { const h = document.querySelector('.brand h1'); if (h) h.textContent = shopName(); }
  function readShop() { const el = $('#shopname'); if (el) { S.shop = el.value.replace(/\s+/g, ' ').trim().slice(0, 24); save(); syncBrand(); } }
  function readDraft() {
    readQz();
    const t = $('#studytext'), n = $('#deckname');
    if (t) draft.text = t.value; if (n) draft.name = n.value; const dd = $('#deckdate'); if (dd) draft.from = dd.value;
  }
  function previewHTML(r) {
    let h = '';
    if (r.items.length) h += `<div>${r.items.length} question${r.items.length === 1 ? '' : 's'} ready for deck <b>${esc(draft.name.trim() || r.deckName)}</b>${r.items.some(i => i.auto) ? ' (some wrong answers were filled in from your other answers)' : ''}.</div><div>First: ${esc(r.items[0].q)}</div>`;
    if (r.errors.length) h += `<div><b>${r.errors.length} problem${r.errors.length === 1 ? '' : 's'}:</b><ul>${r.errors.slice(0, 6).map(e => `<li>${e.line ? 'Line ' + e.line + ': ' : ''}${esc(e.msg)}</li>`).join('')}</ul></div>`;
    if (r.warnings.length) h += `<div>Notes: ${esc(r.warnings.slice(0, 3).map(w => 'line ' + w.line + ' ' + w.msg).join(' '))}</div>`;
    return `<div class="prev ${r.errors.length ? 'err' : 'good'}">${h}</div>`;
  }
  const quizletOK = u => /^https:\/\/(www\.)?quizlet\.com\//i.test(String(u || ''));
  function readQz() { const g = id => { const e = $(id); return e ? e.value : null; }; const n = g('#qzname'), u = g('#qzurl'), t = g('#qztext'); if (n !== null) qz.name = n; if (u !== null) qz.url = u; if (t !== null) qz.text = t; }
  function addQuizlet() {
    readQz();
    const c = quizletToJson(qz.text, qz.dir), url = qz.url.trim();
    const bad = m => { $('#qzprev').innerHTML = `<div class="prev err">${esc(m)}</div>`; };
    if (url && !quizletOK(url)) return bad('The link should start with https://quizlet.com/. Clear it to import without a link.');
    if (c.count < 4) return bad(c.count ? 'Only ' + c.count + ' card(s) found. Quizlet sets need at least 4 cards so wrong choices can be filled in.' : 'No cards found. Paste the exported text with the term and definition on each line separated by a tab.');
    const r = parseStudy(c.json, 'Quizlet set');
    if (!r.items.length) return bad(r.errors.length ? r.errors[0].msg : 'Nothing could be imported.');
    addStudy(r, (qz.name.trim() || 'Quizlet set').slice(0, 60), url);
    qz.text = ''; qz.url = ''; qz.name = ''; renderPanel();
  }
  function addStudy(pre, preName, preUrl) {
    if (!pre) readDraft();
    const r = pre || parseStudy(draft.text, 'My notes');
    if (!r.items.length) { $('#studyprev').innerHTML = previewHTML(r); return; }
    const name = preName || (draft.name.trim() || r.deckName || 'My notes').slice(0, 60);
    let deck = findDeck(name);
    if (!deck) { deck = { id: 'd' + Date.now().toString(36), name, enabled: true, items: [] }; S.decks.push(deck); }
    if (preUrl) deck.url = preUrl;
    const have = {}; deck.items.forEach(q => { have[q.k] = q; });
    let added = 0;
    r.items.forEach(it => {
      const from = it.from || (pre ? '' : draft.from) || '';
      const q = { c: 'MY', d: it.d, q: it.q, a: it.a, w: it.w, e: it.e, t: it.t, from: from, k: hash(deck.id + '|' + it.q) };
      if (!have[q.k]) { deck.items.push(q); have[q.k] = q; added++; } else if (from) have[q.k].from = from;
    });
    S.set.topics.MY = true; deck.enabled = true; dirty = true;
    rebuildIndex(); save();
    studyMsg = `Added ${added} question${added === 1 ? '' : 's'} to "${name}"` + (r.items.length - added ? ` (${r.items.length - added} duplicates skipped)` : '') + (r.errors.length ? `, ${r.errors.length} skipped because of problems` : '') + '. They join your next patients.';
    if (!pre) draft.text = ''; renderPanel(); renderMastery(); renderReview();
    if (World.ok) World.sync();
  }
  /* ---- first-run tour (menus only; events stay a surprise) ---- */
  let tourEl = null, tourStep = 0, tourPaused = 0;
  const TOUR = [
    { t: 'Welcome to Corner Rx', p: 'You are the pharmacist at the counter. Each patient asks one question. Pick the right answer to earn cash and reputation, and read the explanation when you miss one. Take your time at first.' },
    { t: 'The menu', p: 'Tap the menu button in the top right.', l: [['Upgrades', 'spend your cash on the pharmacy'], ['Progress & awards', 'mastery, photos, pets and the weekly calendar'], ['Topics', 'pick courses, topics and weekly drugs; the Settings tab has mode and difficulty; add your own questions under My studies'], ['Focus mode', 'just the questions, no 3D world'], ['Drug reference', 'the weekly drug lists']] },
    { t: 'Look around', p: 'Drag to look around the pharmacy and pinch to zoom. Tap glowing spots to build upgrades. The corner button makes the game full screen, and the bar above the question card hides it so you can see the shop.' },
    { t: 'What mastered means', p: 'A question is mastered after two correct answers in a row. One miss on a mastered question is forgiven and it comes back for a check the next day, but a second miss in a row sends it back to zero. Each topic has Bronze, Silver and Gold tiers at 30%, 60% and 90% of its questions mastered, and every tier hangs a photo on the pharmacy wall. Mastered questions fade out of the mix, so you see mostly new and missed ones.' },
    { t: 'Your progress', p: 'Everything saves in this browser. To back up or move to another device, open Progress and copy your save code. Good luck out there.' }
  ];
  function drawTour() {
    const s = TOUR[tourStep], last = tourStep === TOUR.length - 1;
    tourEl.innerHTML = '<div class="tourcard" role="dialog" aria-modal="true" aria-label="Quick tour"><h3>' + esc(s.t) + '</h3><p>' + esc(s.p) + '</p>' +
      (s.l ? '<ul>' + s.l.map(x => '<li><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></li>').join('') + '</ul>' : '') +
      '<div class="tourdots">' + TOUR.map((x, i) => '<i class="' + (i === tourStep ? 'on' : '') + '"></i>').join('') + '</div>' +
      '<div class="tourbtns">' + (tourStep ? '<button type="button" class="btn" data-act="tour-back">Back</button>' : '') + '<button type="button" class="btn go" data-act="tour-next">' + (last ? 'Start serving' : 'Next') + '</button>' + (last ? '' : '<button type="button" class="skip" data-act="tour-skip">Skip tour</button>') + '</div></div>';
  }
  function showTour() { if (tourEl) return; tourStep = 0; tourPaused = Date.now(); tourEl = document.createElement('div'); tourEl.className = 'tour'; document.body.appendChild(tourEl); drawTour(); }
  function endTour() {
    if (tourEl) { tourEl.remove(); tourEl = null; }
    S.tutDone = true; save(); setTimeout(maybeJoinAsk, 1500);
    if (cur && !cur.done && !cur.empty && tourPaused) cur.t0 += Date.now() - tourPaused;
    tourPaused = 0;
  }
  /* one-time welcome prompt: pick a nickname to join the leaderboard (only when the online database is configured) */
  let joinEl = null;
  function maybeJoinAsk() {
    if (navigator.webdriver && !/[?&]ask=1/.test(location.search)) return; /* automated tests: stay quiet unless ?ask=1 */
    if (joinEl || !Net.on() || !S.me.done || !S.tutDone || S.boardOn || S.boardAsked || tourEl) return;
    joinEl = document.createElement('div'); joinEl.className = 'tour joinask'; joinEl.setAttribute('role', 'dialog'); joinEl.setAttribute('aria-label', 'Join the leaderboard');
    joinEl.innerHTML = `<div class="joincard"><h3>Join the leaderboard?</h3><p>Pick a nickname and see how you rank against other pharmacy students this week. No account, no email. Only your nickname and your numbers are shared, and you can leave any time from the Leaderboard page.</p><input id="joinnick" class="field" type="text" maxlength="24" autocomplete="off" placeholder="e.g. RxRanger" aria-label="Nickname"><div class="btnrow"><button type="button" class="btn go" data-act="join-go">Join</button><button type="button" class="btn" data-act="join-skip">Not now</button></div></div>`;
    document.body.appendChild(joinEl); const f = joinEl.querySelector('input'); if (f) f.focus();
  }
  function closeJoin() { if (joinEl) { joinEl.remove(); joinEl = null; } S.boardAsked = true; save(); }
  function maybeTour() { if (S.me.done && !S.tutDone && !tourEl) showTour(); }
  /* ---- save code: the whole save as one long code, to move progress between devices or keep a backup ---- */
/*@EXT@*/
/*@MIC@*/
  const GAME_VERSION = 216;
  const b64u = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64u = (t) => { const s = atob(t.replace(/-/g, '+').replace(/_/g, '/')), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };
  const chk = (t) => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
  const pipe = async (u8, Stream) => { const st = new Blob([u8]).stream().pipeThrough(new Stream('gzip')); return new Uint8Array(await new Response(st).arrayBuffer()); };
  async function makeCode() {
    const u8 = new TextEncoder().encode(JSON.stringify({ g: 'cornerRx', s: S }));
    let body, tag = 'RX1'; try { body = b64u(await pipe(u8, window.CompressionStream)); tag = 'RX2'; } catch (e) { body = b64u(u8); }
    return tag + '.' + body + '.' + chk(body);
  }
  async function readCode(code) {
    const m = String(code || '').replace(/\s+/g, '').match(/^(RX[12])\.([A-Za-z0-9_-]+)\.([a-z0-9]+)$/);
    if (!m || chk(m[2]) !== m[3]) throw new Error('bad');
    let u8 = unb64u(m[2]); if (m[1] === 'RX2') u8 = await pipe(u8, window.DecompressionStream);
    const o = JSON.parse(new TextDecoder().decode(u8)); if (!o || o.g !== 'cornerRx' || !o.s || typeof o.s !== 'object') throw new Error('bad');
    return o.s;
  }
  let armedLoad = false;
  function saveBoxHTML() {
    return '<section class="card savebox"><h2>Save code <small>version ' + GAME_VERSION + '</small></h2><p class="note">Your progress saves in this browser. To keep a backup or move to another device, copy your save code, then paste it into the game there and tap Load. Treat it like a password: anyone with it can load your save.</p>' +
      '<textarea class="field sctext" spellcheck="false" aria-label="Save code" placeholder="Your save code appears here. Paste a code here to load it."></textarea>' +
      '<div class="btnrow"><button type="button" class="btn go" data-act="sc-copy">Copy my save code</button><button type="button" class="btn" data-act="sc-load">Load code</button></div><p class="scmsg" role="status"></p></section>';
  }
  async function saveCodeAct(t, a) {
    const box = t.closest('.savebox'), ta = box.querySelector('.sctext'), msg = box.querySelector('.scmsg');
    const say = (m, bad) => { msg.textContent = m; msg.className = 'scmsg' + (bad ? ' bad' : ''); };
    if (a === 'sc-copy') {
      armedLoad = false;
      try { const c = await makeCode(); ta.value = c; ta.select(); let ok = false; try { await navigator.clipboard.writeText(c); ok = true; } catch (e) { /* manual copy */ } say(ok ? 'Copied. Paste it somewhere safe.' : 'Select the code above and copy it.'); } catch (e) { say('Could not make a code in this browser.', true); }
      return;
    }
    const raw = ta.value.trim(); if (!raw) { say('Paste a save code above first.', true); return; }
    let s; try { s = await readCode(raw); } catch (e) { say('That code is not valid. Copy the whole thing, including the RX at the start.', true); armedLoad = false; return; }
    if (!armedLoad) { armedLoad = true; say('Valid code. Loading replaces this device’s progress. Tap Load code again to confirm.'); setTimeout(() => { armedLoad = false; }, 8000); return; }
    armedLoad = false; clearTimeout(saveTimer);
    window.__rxLoading = true;
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(s)); say('Loaded. Restarting\u2026'); setTimeout(() => location.reload(), 300); } catch (e) { say('This browser would not store the save.', true); }
  }
  function copyText(txt) {
    const prev = $('#studyprev');
    const fallback = () => { if (!prev) return; prev.innerHTML = '<div class="prev"><div>Copy this text:</div><textarea class="field" id="copybox" readonly></textarea></div>'; const b = $('#copybox'); b.value = txt; b.focus(); b.select(); };
    try { navigator.clipboard.writeText(txt).then(() => { if (prev) prev.innerHTML = '<div class="prev good">Copied to your clipboard.</div>'; }, fallback); } catch (e) { fallback(); }
  }

  /* ---- events ---- */
  function act(t) {
    const a = t.dataset.act, v = t.dataset.v, st = S.set;
    if (document.body.classList.contains('menuopen') || a === 'awards') {
      const inMenu = !!(t.closest && t.closest('#menu')), same = { settings: 'set', studies: 'studies', create: 'create', awards: 'awards', ref: 'ref' }[a];
      if (a !== 'menu' && a !== 'sfx' && !/^sheet-/.test(a)) document.body.classList.remove('menuopen', 'drawer');
      if (inMenu && same && view === same) return;
    }
    switch (a) {
      case 'settings': openView(view === 'set' ? 'q' : 'set'); if (view === 'q') { resumeTimers(); renderPanel(); } return;
      case 'studies': openView(view === 'studies' ? 'q' : 'studies'); if (view === 'q') { resumeTimers(); renderPanel(); } return;
      case 'vial': openVial(); return;
      case 'cyc': { readShop(); const k = t.dataset.k; cZoomK = k; const d = +t.dataset.d, r = crows().find(x => x.k === k); if (!r || r.o.length < 2) return; const i = Math.max(0, r.o.findIndex(x => x.v === r.cur)), nx = r.o[(i + d + r.o.length) % r.o.length]; setCrow(k, nx.v); save(); World.setPharmacist(meSpec());
        const row = document.querySelector('.crow[data-k="' + k + '"]'), nr = crows().find(x => x.k === k); if (row && nr) { row.outerHTML = crowHTML(nr); const nb = document.querySelector('.crow[data-k="' + k + '"] [data-d="' + d + '"]'); if (nb) nb.focus(); } const pv = document.querySelector('.mepv'); if (pv) pv.innerHTML = mePreview(); return; }
      case 'create': cZoomK = ''; openView(view === 'create' ? 'q' : 'create'); if (view === 'q') { resumeTimers(); renderPanel(); } return;
      case 'awards': openView(view === 'awards' ? 'q' : 'awards'); if (view === 'q') { resumeTimers(); renderPanel(); } return;
      case 'me': { readShop(); const k = t.dataset.k, v = t.dataset.v; S.me[k] = (k === 'hair' || k === 'hairColor' || k === 'skin' || k === 'scrub') ? +v : v; save(); World.setPharmacist(meSpec()); renderPanel(); return; }
      case 'ctab': readShop(); cZoomK = ''; cTab = v === 'shop' || v === 'pets' ? v : 'me'; renderPanel(); return;
      case 'shop-buy': shopBuy(t.dataset.k, t.dataset.id); if (view === 'create') renderPanel(); return;
      case 'shop-use': shopUse(t.dataset.k, t.dataset.id); return;
      case 'rug-off': S.store.rug = Object.assign({ off: false, c: '#F2A516', p: 'solid' }, S.store.rug || {}); S.store.rug.off = !S.store.rug.off; save(); applyShop(); if (view === 'create') renderPanel(); return;
      case 'rug-p': case 'rug-c': S.store.rug = Object.assign({ off: false, c: '#F2A516', p: 'solid' }, S.store.rug || {}); S.store.rug[t.dataset.act === 'rug-p' ? 'p' : 'c'] = t.dataset.v; S.store.rug.off = false; save(); applyShop(); if (view === 'create') renderPanel(); return;
      case 'deco-rot': { const id = t.dataset.v, d = Number(t.dataset.d) || 1, st = Math.PI / 4; if (id === 'erug') { S.store.rug = Object.assign({ off: false, c: '#F2A516', p: 'solid' }, S.store.rug || {}); S.store.rug.rot = (((S.store.rug.rot || 0) + d * st) % (Math.PI * 2)); } else { S.store.rot = S.store.rot || {}; S.store.rot[id] = (((S.store.rot[id] || 0) + d * st) % (Math.PI * 2)); } save(); applyShop(); if (view === 'create') renderPanel(); return; }
      case 'deco-reset': S.store.pos = {}; S.store.rot = {}; if (S.store.rug) S.store.rug.rot = 0; save(); applyShop(); toast('Decorations are back in their spots.'); return;
      case 'pwshop': cTab = 'shop'; Object.keys(shopOpen).forEach(k => { shopOpen[k] = false; }); shopOpen.pow = true; openView('create'); return;
      case 'me-done': readShop(); S.me.done = true; save(); syncBrand(); backToQ(); maybeTour(); return;
      case 'back': if (view === 'syn') synExit(); if (view === 'shift') return shiftNext(false); readDraft(); const wasC = view === 'create' && !S.me.done; if (view === 'create') readShop(); if (wasC) { S.me.done = true; save(); } backToQ(); if (wasC) maybeTour(); return;
      case 'phone': return openPhone();
      case 'menu': document.body.classList.remove('drawer'); document.body.classList.toggle('menuopen'); return;
      case 'sheet-ups': case 'sheet-prog': {
        const ups = a === 'sheet-ups'; document.body.classList.remove('menuopen'); document.body.dataset.sheet = ups ? 'ups' : 'prog';
        $('#sheettitle').textContent = ups ? 'Upgrades' : 'Progress';
        renderStore(); renderUpgrades(); renderMastery(); renderReview(); renderFranchise(); document.body.classList.add('drawer'); const d = $('#drawer'); if (d) d.scrollTop = 0; return;
      }
      case 'drawer-close': document.body.classList.remove('drawer', 'menuopen'); return;
      case 'sc-copy': case 'sc-load': return saveCodeAct(t, a);
      case 'dev-elder': { const ok = World.ok && World.devElder(); toast(ok ? 'An elder patient is next in line. Use "Test: skip to next patient".' : 'No patient could be swapped right now.'); return; }
      case 'dev-next': if (view === 'q') newCard(); return;
      case 'dev-hol': { const k = devHolNext(); toast(k ? 'Holiday: ' + k : 'No holiday'); return; }
      case 'dev-karen': case 'dev-jimmy': { devForce = a === 'dev-karen' ? 'karen' : 'sweaty'; toast('The next new patient will be ' + (devForce === 'karen' ? 'a Karen.' : 'Jittery Jimmy.')); return; }
      case 'dev-wheel': { const n = World.devWheel ? World.devWheel() : 0; toast(n ? 'A patient in line now uses a wheelchair.' : 'Needs the Polygon look and someone in line.'); return; }
      case 'dev-recall': { const q = BANK.find(x => !x.ms && x.k !== lastKey); if (!q) return; S.recall = S.recall || []; if (!S.recall.some(r => r.k === q.k)) S.recall.push({ k: q.k, seed: 4321, body: 'obese', name: 'Rosa', due: 0, tries: 0, at: Date.now() - 2 * 864e5 }); forceSp = { recall: q.k, seed: 4321, body: 'obese' }; if (view === 'q') newCard(); return; }
      case 'dev-regular': { const w = WEEKS[0]; S.reg = S.reg || {}; if (!S.reg[w.n]) { S.reg[w.n] = { n: w.n, name: 'Big Mike', seed: 7000 + w.n * 137, body: 'jacked', visits: 0, ok: 0, at: Date.now() }; if (World.ok && World.setMastery) World.setMastery(masteryList()); } forceSp = { regular: w.n, seed: S.reg[w.n].seed, body: 'jacked' }; if (view === 'q') newCard(); return; }
      case 'dev-pill': { const ok = World.ok && World.devPill(); toast(ok ? 'A pill popped out. Tap it.' : 'Could not spawn one.'); return; }
      case 'dev-exportjson': { const r = World.exportManJson(); toast(r.ok ? 'Downloaded LabPatient.partmaker.json: ' + r.msg : 'Export failed: ' + r.msg); return; }
      case 'dev-exportman': { toast('Building the patient file...'); World.exportMan((ok, m) => toast(ok ? 'Downloaded corner-rx-lab-patient.glb (' + m + ')' : 'Export failed: ' + m)); return; }
      case 'dev-legcap': { S.vial = S.vial || []; S.vial.push({ k: 'c', c: '#F2A516', c2: '#F4F4F0', s: 'two', r: 'legendary' }); save(); vialSync(); toast('A legendary capsule is in the vial.'); return; }
      case 'dev-bottle': learnOff(); fp.cool = 0; return startBottles();
      case 'dev-shelve': learnOff(); return startShelve(false);
      case 'dev-prior': learnOff(); return startPrior();
      case 'dev-rush': learnOff(); rush.next = 0; if (!rush.on) { rush.on = true; rush.left = 45; World.setRush(true); toast('Rush hour!'); rushBadge(); } return;
      case 'dev-fast': learnOff(); toast('Slow start skipped. Events can happen now.'); return;
      case 'lab': return toggleLab();
      case 'syn': return synEnter();
      case 'syn-cat': SYN.cat = v; SYN.q = null; SYN.sel = null; synNewQ(); synSet(); renderPanel(); return;
      case 'syn-gaba': gabaStart(v); renderPanel(); return;
      case 'syn-labels': SYN.labels = !SYN.labels; synSet(); renderPanel(); return;
      case 'syn-act': return synAnswerAct(v);
      case 'syn-site': return synAnswerSite(v);
      case 'syn-submit': return synSubmit();
      case 'syn-dir': return synDir(v);
      case 'syn-dirsubmit': return synDirSubmit();
      case 'syn-next': synNewQ(); renderPanel(); return;
      case 'syn-info': SYN.sel = SYN.sel === v ? null : v; if (World.ok) World.synHighlight(SYN.sel ? [SYN.sel] : null); renderPanel(); return;
      case 'lab-ins': { const el = $('#labexpr'); if (!el) return; const p = el.selectionStart == null ? el.value.length : el.selectionStart; el.value = el.value.slice(0, p) + v + el.value.slice(el.selectionEnd == null ? p : el.selectionEnd); const np = p + v.length; el.focus(); try { el.setSelectionRange(np, np); } catch (x) {} LABCALC.expr = el.value; labTick(); return; }
      case 'xp-go': xpGo(); return;
      case 'xp-show': xpShow(); return;
      case 'xp-zoom': if (cur && cur.xs) { cur.xs.big = !cur.xs.big; renderPanel(); } return;
      case 'lab-ans': labTick(); if (LABCALC.val != null) { LABCALC.ans = LABCALC.val; toast('Stored. Type ans to reuse ' + fmtS(LABCALC.val) + '.'); } return;
      case 'eq-toggle': case 'eq-sheet': case 'eq-zoom': eqAct(a, v); return;
      case 'post-close': case 'post-dose': case 'post-replay': case 'post-pause': postAct(a, v); return;
      case 'lab-clr': { LABCALC.expr = ''; const el = $('#labexpr'); if (el) el.value = ''; labTick(); return; }
      case 'labk': { S.labK = S.labK || {}; const on = LAB_KINDS.filter(labKindOn).length; if (labKindOn(v) && on <= 1) { toast('Keep at least one kind on.'); return; } S.labK[v] = !labKindOn(v); save(); if (S.lab && cur && cur.lab && !labKindOn(cur.lab)) newCard(); else renderPanel(); return; }
      case 'sfx': S.sfx = S.sfx === false; save(); sfxLabel(); SFX.play('ok'); return;
      case 'music': S.music = S.music === false; save(); musLabel(); MUS.sync(); toast(S.music === false ? 'Radio off.' : 'Radio on.'); return;
      case 'flash': openView(view === 'flash' ? 'q' : 'flash'); if (view === 'q') { resumeTimers(); renderPanel(); } return;
      case 'share': return makeShare();
      case 'share-send': return shareSend();
      case 'shift-next': return shiftNext(false);
      case 'shift-retry': return shiftNext(true);
      case 'fc-cat': fcs.cat = t.dataset.v; fcs.card = null; fcNext(); renderPanel(); return;
      case 'fc-flip': if (!fcs.flip) { fcs.flip = true; SFX.play('flip'); renderPanel(); } return;
      case 'fc-got': return fcRate(true);
      case 'fc-no': return fcRate(false);
      case 'dev-sky': case 'dev-plant': { const ok = World.ok && World.devCapsule(a === 'dev-sky' ? 'sky' : 'plant'); toast(ok ? 'A capsule is out. Tap it.' : 'Could not spawn one.'); return; }
      case 'dev-insp': case 'dev-driver': { const k = { 'dev-insp': 'inspector', 'dev-driver': 'driver' }[a]; learnOff(); if (!(World.ok && World.devEvent && World.devEvent(k))) forceEvt = k; toast(!World.ok ? 'A visitor is next in line. Use "Test: skip to next patient".' : 'The visitor is walking in. Wait for them behind the counter, then click them.'); return; }
      case 'dev-him-walk': learnOff(); forceHim = true; if (cur && (cur.done || cur.empty) && view === 'q') newCard(); else toast('Andy is the next patient. Finish this one first (or use "skip to next patient").'); return;
      case 'dev-him-asc': { learnOff(); if (!World.ok || !World.himArrive) { toast('Needs the 3D pharmacy (turn off Focus mode).'); return; } if (!World.himAtCounter()) World.himArrive(); toast('Andy is walking in. Watch the counter.'); setTimeout(() => himFarewell(true), 4500); return; }
      case 'dev-him-angel': { learnOff(); toast(World.ok && World.devHimAngel() ? 'The angel is up in the clouds. Click him!' : 'Could not start the flyover.'); return; }
      case 'dev-him-smash': { learnOff(); toast(World.ok && World.devHimSmash() ? 'Andy is diving in...' : 'Could not start the smash.'); return; }
      case 'tour': return showTour();
      case 'shop-save': { const el = $('#shopname2'); const v = el ? el.value.replace(/\s+/g, ' ').trim().slice(0, 24) : ''; if (v) { S.shop = v; save(); syncBrand(); toast('Your pharmacy is now ' + v + '.'); renderPanel(); } return; }
      case 'tour-next': if (tourStep >= TOUR.length - 1) endTour(); else { tourStep++; drawTour(); } return;
      case 'tour-back': if (tourStep > 0) { tourStep--; drawTour(); } return;
      case 'tour-skip': return endTour();
      case 'fp-leave': return fpLeave();
      case 'fp-tip': return;
      case 'shelve': return startShelve(false);
      case 'mic': case 'mic-mode': case 'mic-set': case 'mic-sel': case 'mic-go': case 'mic-again': case 'mic-menu': case 'mic-pick': case 'mic-check': case 'mic-hint': case 'mic-reveal': return micAct(a, v);
      case 'quests': openView(view === 'quests' ? 'q' : 'quests'); if (view === 'q') { resumeTimers(); renderPanel(); } return;
      case 'quest-go': questAccept(v); return;
      case 'daily': openView(view === 'daily' ? 'q' : 'daily'); if (view === 'q') { resumeTimers(); renderPanel(); } return;
      case 'board': openView(view === 'board' ? 'q' : 'board'); if (view === 'q') { resumeTimers(); renderPanel(); } return;
      case 'flags': openView(view === 'flags' ? 'q' : 'flags'); if (view === 'q') { resumeTimers(); renderPanel(); } return;
      case 'flag-open': if (cur) { cur.flagOpen = !cur.flagOpen; renderPanel(); const ta = document.querySelector('.flagform textarea'); if (ta) ta.focus(); } return;
      case 'board-join': { const nb = $('#nickbox'), nick = nb ? nb.value.replace(/\s+/g, ' ').trim().slice(0, 24) : ''; if (!nick) { toast('Pick a nickname first.'); return; } S.nick = nick; S.boardOn = true; save(); boardPush().then(boardLoad); renderPanel(); toast('You are on the board as ' + nick + '.'); return; }
      case 'join-go': { const nb = $('#joinnick'), nick = nb ? nb.value.replace(/\s+/g, ' ').trim().slice(0, 24) : ''; if (!nick) { toast('Type a nickname first, or tap Not now.'); return; } S.nick = nick; S.boardOn = true; closeJoin(); boardPush(); toast('You are on the leaderboard as ' + nick + '.'); return; }
      case 'join-skip': closeJoin(); toast('No problem. You can join any time from the Leaderboard page.'); return;
      case 'board-leave': { S.boardOn = false; save(); Net.rpc('leave_board', { p_pid: playerId(), p_tok: playerTok() }).catch(() => {}).then(() => { boardLoad(); }); renderPanel(); toast('Removed from the board.'); return; }
      case 'board-refresh': boardLoad(); return;
      case 'flag-refresh': flagsLoad(false); return;
      case 'flag-showdone': flagShowDone = !flagShowDone; renderPanel(); return;
      case 'flag-key': { const k = ($('#adminkey') || {}).value || ''; try { localStorage.setItem('rx.adminKey', k); } catch (e) { /* ignore */ } toast(k ? 'Admin key saved in this browser.' : 'Admin key cleared.'); return; }
      case 'flag-resolve': { const id = +v, done = t.dataset.done === '1'; if (!adminKey()) { toast('Save the admin key first.'); return; } t.disabled = true; Net.rpc('resolve_flag', { fid: id, k: adminKey(), done }).then(ok => { if (ok) { const r = (flagRows || []).find(x => x.id === id); if (r) r.resolved = done; renderPanel(); } else { t.disabled = false; toast('That admin key was not accepted.'); } }).catch(err => { t.disabled = false; toast('Could not update: ' + (err.message || 'offline')); }); return; }
      case 'ref': openView(view === 'ref' ? 'q' : 'ref'); if (view === 'q') { resumeTimers(); renderPanel(); } return;
      case 'retire-new': {
        S.retired = (S.retired || 0) + 1; S.cash = 0; S.franchises = 0; S.rep = 50; S.streak = 0; S.up = defaults().up;
        save(); renderAll(); view = 'q'; newCard(); toast('Career #' + (S.retired + 1) + ' begins. Income +50% per retirement.'); return;
      }
      case 'jim-go': endInterrupt(); renderPanel(); return;
      case 'topic': st.topics[v] = !st.topics[v]; break;
      case 'topics-all': CATS.forEach(c => st.topics[c[0]] = true); break;
      case 'topics-none': CATS.forEach(c => st.topics[c[0]] = false); break;
      case 'diff': { const i = st.diffs.indexOf(+v); if (i >= 0) { if (st.diffs.length > 1) st.diffs.splice(i, 1); } else st.diffs.push(+v); break; }
      case 'mode': st.mode = v; break;
      case 'mode-go': st.mode = v; save(); newCard(); return;
      case 'timer': st.timer = !st.timer; break;
      case 'grade': st.grade = st.grade === false; document.body.classList.toggle('nograde', st.grade === false); break;
      case 'evtalways': st.evtAlways = !st.evtAlways; break;
      case 'conf': st.conf = st.conf === false; if (cur) cur.pend = undefined; break;
      case 'focus': st.focus = !st.focus; applyFocus(); toast(st.focus ? 'Focus mode on. No timer, events or 3D world.' : 'Focus mode off. The pharmacy is back.'); break;
      case 'tab-set': flipTab = true; openView('set'); return;
      case 'tab-studies': flipTab = true; openView('studies'); return;
      case 'tab-opts': flipTab = true; openView('opts'); return;
      case 'course-all': { const c = COURSES.find(x => x.id === v); if (c) courseCats(c).forEach(k => st.topics[k] = true); break; }
      case 'course-none': { const c = COURSES.find(x => x.id === v); if (c) courseCats(c).forEach(k => st.topics[k] = false); break; }
      case 'course-only': { const c = COURSES.find(x => x.id === v); if (!c) break; if (courseOnly(c)) { unsetOnly(); toast('The other topics are back on.'); } else { setOnly(courseCats(c)); toast('Only ' + c.name + ' topics are on.'); } break; }
      case 'week-only': { const k = WKCFG[v] ? v : 'p2', cat = WKCFG[k].topic; if (weekOnly(k)) { unsetOnly(); wkPick(k, '', 'only'); toast('The other topics and weeks are back on.'); } else { if (!WKCFG[k].cur()) { toast('No week has started yet.'); return; } setOnly([cat]); if (!wkOnlyNow(k)) wkPick(k, '', 'only'); toast('Only this week’s drugs are on.'); } break; }
      case 'year': st.year = YEARS.indexOf(v) >= 0 ? v : 'P2'; findQ = ''; break;
      case 'sem': st.sem = SEMS.some(x => x.id === v) ? v : curSem(); findQ = ''; break;
      case 'year-only': { if (yearOnly(v)) { unsetOnly(); toast('The other topics are back on.'); } else { if (!COURSES.some(c => c.year === v && courseIn(c, curSem()) && courseCats(c).length)) { toast(v + ' has no courses filed for ' + semInfo(curSem()).name + ' yet.'); return; } setOnly(yearCats(v)); toast('Only ' + v + ' ' + semInfo(curSem()).short + ' topics are on.'); } break; }
      case 'wkpick': { const [k, x] = v.split(':'); const a = x === 'all' || x === 'none' || x === 'only' || x === 'sofar' || x === 'first15' || x === 'final' ? x : 'toggle'; if (wkPick(k, a === 'toggle' ? x : '', a) === false) return; break; }
      case 'wkcourse': { const i = v.indexOf(':'); wkPick(v.slice(0, i), v.slice(i + 1), 'course'); break; }
      case 'wkfold': st[v + 'fold'] = !st[v + 'fold']; break;
      case 'wkup': st[v + 'up'] = !st[v + 'up']; break;
      case 'wktype': { st.wkTypes = st.wkTypes || {}; const on = WK_TYPES.filter(x => st.wkTypes[x[0]] !== false).length; if (st.wkTypes[v] !== false && on <= 1) { toast('Keep at least one kind of weekly question on.'); return; } st.wkTypes[v] = st.wkTypes[v] === false; break; }
      case 'reset-set': S.set = defaults().set; break;
      case 'preview': readDraft(); $('#studyprev').innerHTML = previewHTML(parseStudy(draft.text, 'My notes')); return;
      case 'addstudy': return addStudy();
      case 'qz-dir': readQz(); readDraft(); qz.dir = v === 'dt' ? 'dt' : 'td'; renderPanel(); return;
      case 'qz-add': return addQuizlet();
      case 'template': readDraft(); draft.text = STUDY_TEMPLATE; studyMsg = ''; renderPanel(); return;
      case 'ai-prompt': readDraft(); copyText(STUDY_AI_PROMPT); return;
      case 'deck-toggle': { const d = S.decks.find(x => x.id === t.dataset.id); if (d) { d.enabled = !d.enabled; dirty = true; save(); renderPanel(); } return; }
      case 'deck-copy': { const d = S.decks.find(x => x.id === t.dataset.id); if (d) copyText(deckToText(d)); return; }
      case 'deck-del': {
        const id = t.dataset.id;
        if (armedDeck !== id) { armedDeck = id; renderPanel(); setTimeout(() => { if (armedDeck === id) { armedDeck = null; if (view === 'studies') renderPanel(); } }, 4000); return; }
        armedDeck = null; S.decks = S.decks.filter(x => x.id !== id); rebuildIndex(); S.missed = S.missed.filter(k => BYKEY[k]); dirty = true; save(); renderPanel(); renderMastery(); renderReview(); return;
      }
    }
    dirty = true; save(); renderPanel();
  }
  function siteTap(id) { if (!cur || !cur.q || !cur.q.meta || cur.done || view !== 'q') return; cur.site = id; renderPanel(); }
  document.addEventListener('click', (e) => { const sg = e.target.closest && e.target.closest('.molsvg .site[data-site]'); if (sg) siteTap(sg.getAttribute('data-site')); });
  document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('.molsvg .site[data-site]')) { e.preventDefault(); siteTap(e.target.closest('.site').getAttribute('data-site')); } });
  document.addEventListener('click', (e) => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.elder !== undefined) return elderPick();
    if (t.dataset.act) return act(t);
    if (t.dataset.ph !== undefined) return phoneAnswer(+t.dataset.ph);
    if (t.dataset.pa !== undefined) return paAnswer(+t.dataset.pa);
    if (t.dataset.panext) return paNext();
    if (t.id === 'retirebtn') { if (S.cash >= RETIRE_AT) openView('retire'); return; }
    if (t.id === 'hangbtn') return hangUp();
    if (t.dataset.conf) { if (cur && cur.pend !== undefined && !cur.done) answer(cur.pend, t.dataset.conf); return; }
    if (t.id === 'msgo') return answer(-2);
    if (t.id === 'plgo') return placeSubmit();
    if (t.id === 'plclr') { if (cur && !cur.done) { cur.pl = {}; cur.plSel = null; renderPanel(); } return; }
    if (t.id === 'drawgo') return drawSubmit();
    if (t.id === 'drawclr') { if (cur && !cur.done) { cur.dpts = []; renderPanel(); } return; }
    if (t.classList.contains('opt')) return cur && cur.q && cur.q.ms ? msToggle(+t.dataset.i) : answer(+t.dataset.i);
    if (t.id === 'nextbtn') { if (cur && cur.insp && cur.insp.n < cur.insp.of) return inspContinue(); if (cur && cur.visit) return endVisit(); if (shiftDue()) return openShift(); return newCard(); }
    if (t.id === 'hintbtn') return useHint();
    if (t.id === 'secbtn') return useSecond();
    if (t.id === 'bindbtn') return useBinder();
    if (t.dataset.buy) { buyUp(t.dataset.buy); return; }
    if (t.id === 'frbtn') {
      if (S.cash < frCost()) return;
      if (armed !== 'fr') { armed = 'fr'; renderFranchise(); setTimeout(() => { if (armed === 'fr') { armed = null; renderFranchise(); } }, 4000); return; }
      armed = null; S.cash = 0; S.franchises++; S.rep = 50; S.streak = 0;
      S.up = defaults().up; save(); renderAll(); newCard(); return;
    }
    if (t.id === 'resetbtn') {
      if (armed !== 'reset') { armed = 'reset'; renderReset(); setTimeout(() => { if (armed === 'reset') { armed = null; renderReset(); } }, 4000); return; }
      armed = null; S = defaults(); rebuildIndex(); try { localStorage.removeItem(SAVE_KEY); } catch (err) { /* ignore */ }
      lastKey = null; draft.text = ''; draft.name = ''; renderAll(); newCard();
    }
  });
  document.addEventListener('input', (e) => { if (e.target.id === 'refq') { refQ = e.target.value; const l = $('#reflist'); if (l) l.innerHTML = refListHTML(); } });
  document.addEventListener('change', (e) => { if (e.target.id === 'deckdate') draft.from = e.target.value; });
  document.addEventListener('input', (e) => { if (e.target.id === 'studytext') draft.text = e.target.value; else if (e.target.id === 'deckname') draft.name = e.target.value; else if (e.target.id === 'deckdate') draft.from = e.target.value; });
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || !cur) return;
    if (e.target.closest && e.target.closest('input,textarea,select')) return;
    if (view === 'fp') { if (fp.kind === 'prior') { if (['1', '2', '3', '4'].indexOf(e.key) >= 0) paAnswer(+e.key - 1); else if (e.key === 'Enter') paNext(); } return; }
    if (e.key.toLowerCase() === 'p' && phone.ringing) { openPhone(); return; }
    if (view === 'phone') {
      if (['1', '2', '3', '4'].indexOf(e.key) >= 0) phoneAnswer(+e.key - 1);
      else if (e.key === 'Enter' && phone.call && phone.call.done && !e.target.closest('button')) hangUp();
      return;
    }
    if (view === 'q' && !cur.done && !cur.empty && cur.q && (cur.q.draw || cur.q.place || cur.q.xp)) return;
    if (view === 'q' && !cur.done && !cur.empty && cur.q && cur.q.ms && cur.pend !== undefined && ['1', '2', '3'].indexOf(e.key) >= 0) { answer(-2, ['guess', 'sure', 'certain'][+e.key - 1]); return; }
    if (view === 'q' && !cur.done && !cur.empty && cur.q && cur.q.ms) { if (['1', '2', '3', '4', '5', '6'].indexOf(e.key) >= 0) msToggle(+e.key - 1); else if (e.key === 'Enter' && Object.keys(cur.sel).length) { e.preventDefault(); answer(-2); } return; }
    if (view === 'q' && cur.pend !== undefined && !cur.done && !cur.empty && ['1', '2', '3'].indexOf(e.key) >= 0) { answer(cur.pend, ['guess', 'sure', 'certain'][+e.key - 1]); return; }
    if (['1', '2', '3', '4'].indexOf(e.key) >= 0) { if (view === 'q' && !cur.done && !cur.empty) answer(+e.key - 1); }
    else if (e.key === 'Enter' && view === 'q' && cur.done && !e.target.closest('button')) newCard();
  });

  /* ---- loops ---- */
  let tickAt = Date.now();
  setInterval(() => {
    // real elapsed time, not a fixed 0.25s: hidden tabs throttle timers, which used to make income and countdowns lag
    const nowT = Date.now(); tickDt = Math.max(0, Math.min(120, (nowT - tickAt) / 1000)); tickAt = nowT;
    if (S.up.tech > 0) { const g = passive() * tickDt; S.cash += g; S.earned += g; }
    const c = $('#cashv'); if (c) c.textContent = money(S.cash);
    document.querySelectorAll('[data-buy]').forEach(b => { const max = b.textContent === 'MAX'; b.disabled = max || S.cash < +b.dataset.cost; });
    const fb = $('#frbtn'); if (fb) fb.disabled = S.cash < frCost();
    const rb = $('#retirebtn'); if (rb) rb.disabled = S.cash < RETIRE_AT;
    if (!document.hidden && !tourEl) S.playSec = (S.playSec || 0) + Math.min(1, tickDt);
    achTick();
    World.setSlow(learning());
    World.refreshTags(); phoneTick(); rushTick(); eventTick(); evtExpire(); holSync();
    const uh = document.querySelector('#ups h2 small'); if (uh) uh.textContent = money(S.cash) + ' on hand';
  }, 250);
  setInterval(() => {
    if (!cur || cur.empty || cur.done || view !== 'q') return;
    const el = (Date.now() - cur.t0) / 1000, lim = cur.karen ? KAREN_SEC : 20;
    const bar = $('#timerbar'); if (bar) bar.style.transform = 'scaleX(' + Math.max(0, 1 - el / lim) + ')';
    if (cur.karen) { const tc = $('#tcount'); if (tc) { const left = Math.max(0, Math.ceil(KAREN_SEC - el)); if (tc.textContent !== String(left)) tc.textContent = left; const kt = tc.parentElement; if (kt) kt.classList.toggle('low', left <= 8); } }
    if (cur.karen && timerOn() && el >= KAREN_SEC) answer(-1);
    const j = cur.interrupt;
    if (j && !j.dismissed) {
      const e = Date.now() - j.t0, jb = $('#jimbar'); if (jb) jb.style.transform = 'scaleX(' + Math.max(0, 1 - e / j.dur) + ')';
      const go = $('#jimgo'); if (go && go.hidden && e > 2500) go.hidden = false;
      if (e >= j.dur) { endInterrupt(); renderPanel(); }
    }
  }, 100);
  setInterval(() => { if (window.__rxLoading) return; try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }, 5000);

  { const sc = $('#savecard'); if (sc) sc.innerHTML = saveBoxHTML(); }
  World.init({ host: $('#stage'), getS: () => S, onPetThrow: () => achGrant('throw'), onBg: (k, x, y) => bgFound(k, x, y), onPetMove: (k, pos) => { S.store.petOn = S.store.petOn || {}; if (pos) { S.store.petOn[k] = pos; achGrant('counterpet'); } else delete S.store.petOn[k]; save(); }, onRadio: () => MUS.tap(), onDecorMove: (id, p) => { S.store.pos = S.store.pos || {}; S.store.pos[id] = p.map(v => Math.round(v * 100) / 100); save(); achAt = 0; achTick(); }, specialRoll: specialRoll, tagInfo: tagInfo, onBuy: buyUp, onNotes: () => openView('studies'), onBin: () => { S.binClicks = (S.binClicks || 0) + 1; micR = null; openView('mic'); }, onPoster: (id) => postOpen(id), onMicSite: (id) => micSiteClick(id), onMicDish: (id) => micDishClick(id), onMicPaper: (id, row) => micPaperClick(id, row), notesInfo: customCount, karenRoll: karenRoll, sweatyRoll: sweatyRoll, elderRoll: elderRoll, eventRoll: eventRoll, onVisitor: visitClick, onVisitorArrive: visitArrive, capsuleOk: capsuleOk, onCapsule: onCapsule, onBrain: synEnter, onSynSite: onSynSite, onEvt: onEvt, pillOk: pillOk, onPill: onPill, pillBoost: () => gearBuff().pills, onPhone: openPhone, onPolice: policeCome, himOk: himOk, onHimSpawn: onHimSpawn, onHimAngel: himAngelOk, onHimLand: himLand, onHimBless: onHimBless, onFp: fpClick, sign: () => shopName() + '|' + tierName() + ' #' + (S.franchises + 1) });
  window.__rxDbg = () => ({ QUESTS: QUESTS, questTick: questTick, questAccept: questAccept, questOpen: questOpen, questOffer: questOffer, questHTML: questHTML, semOfDate: semOfDate, curSem: curSem, openShift: openShift, shiftSnap: shiftSnap, mus: MUS, micDbg: () => ({ get R() { return micR; }, get inLab() { return micIn; }, drop: micDrop, paper: micPaperClick, part: micStartPart, startSort: micStartSort, sel: id => { micSelG = id; renderPanel(); } }), sr: srUpdate, nc: newCard, sp: specialRoll, fp: fp, S: S, view: view, rush: rush, phoneR: phone.ringing, TOPQ: TOPQ, pool: poolQs, cur: cur, synQ: () => (typeof SYN !== 'undefined' ? SYN.q : null), synTap: id => onSynSite(id), offer: k => offerEvt(k, 'test'), onEvt: onEvt, holiday: () => holNow(), holN: () => holCount(), renderStats: renderStats, passive: passive, techRate: techRate, buyUp: buyUp, openVial: openVial, tabletTake: tabletTake, capsuleOpen: capsuleOpen, buffOn: buffOn, GEAR: GEAR, gearBuff: gearBuff, gearHave: gearHave, CATS: CATS, COURSES: COURSES, CHIP: CHIP, LAB_GENS: LAB_GENS, labKinds: labKinds, labKindOn: labKindOn, timerOn: timerOn, answer: answer, save: save, postOpen: postOpen, renderPanel: renderPanel, chipCheck: chipCheck, achGrant: achGrant, bgFound: bgFound, tabletTake: tabletTake, achTick: achTick, achHTML: achHTML, achReset: () => { achAt = 0; } });
  if (!World.ok) $('#stage').classList.add('flat');
  else { document.body.classList.add('fx'); try { World.setBin(!!S.binBug); } catch (e) { /* decor */ } World.setPharmacist(meSpec()); World.setStore(S.store); World.setStaffLook(uniSpec()); World.setAwards(S.awards); World.setCalendar(Math.min(4, S.awards.calW || 0), false, S.awards.calW || 0); }
  applyFocus(); syncBrand(); sfxLabel(); musLabel(); MUS.arm(); if (S.me.done && !S.shiftProg) shiftSnap();
  /* test tools: open the game with ?dev=1 on the end of the link to get extra menu buttons for trying events quickly */
  { const bb = document.querySelector('#menu [data-act="board"]'); if (bb) bb.hidden = !Net.on(); }
  if (/[?&]flags=1/.test(location.search)) setTimeout(() => openView('flags'), 400);
  if (/[?&]dev=1/.test(location.search)) {
    const menu = $('#menu'), close = menu && menu.querySelector('.menuclose');
    if (menu && close) {
      const hr = document.createElement('hr'); menu.insertBefore(hr, close);
      [['dev-karen', 'Test: Karen comes in next'], ['dev-jimmy', 'Test: Jittery Jimmy comes in next'], ['dev-wheel', 'Test: wheelchair patient'], ['dev-hol', 'Test: next holiday (all decorations)'], ['dev-pill', 'Test: pop a pill'], ['dev-exportman', 'Export lab patient (.glb)'], ['dev-exportjson', 'Export lab patient (Part Maker .json)'], ['dev-legcap', 'Test: legendary capsule in vial'], ['flags', 'Question flags (live)'], ['dev-elder', 'Test: elder patient next'], ['dev-next', 'Test: skip to next patient'], ['dev-recall', 'Test: recall patient'], ['dev-regular', 'Test: regular patient'], ['dev-bottle', 'Test: bottle check'], ['dev-shelve', 'Test: restock'], ['dev-prior', 'Test: prior auth'], ['dev-rush', 'Test: rush hour'], ['dev-sky', 'Test: sky capsule'], ['dev-him-walk', 'Test: Andy walks in next'], ['dev-him-asc', 'Test: Andy ascension'], ['dev-him-angel', 'Test: Andy angel flyover'], ['dev-him-smash', 'Test: Andy smash (skip click)'], ['dev-plant', 'Test: plant capsule'], ['dev-fast', 'Test: skip slow start']].forEach(b => {
        const el = document.createElement('button'); el.type = 'button'; el.dataset.act = b[0]; el.innerHTML = '<i aria-hidden="true">\u2699</i><span>' + b[1] + '</span>'; menu.insertBefore(el, close);
      });
    }
  }
  if (S.libRefund) { const r = S.libRefund; delete S.libRefund; toast('The Reference Library is retired. Refunded ' + money(r) + '. Hint pills and more power-ups are in the Shop.'); save(); }
  gearMigrate(); checkAwards(true); dailyBadge(); questBadge(); if (World.ok && World.setMastery) World.setMastery(masteryList()); checkRegulars();
  if (blessOn()) blessStart(false);
  if (S.lab && World.ok && World.setLab) World.setLab(true);
  syncLab();
  renderAll();
  newCard();
  if (!S.me.done) openView('create');
  maybeTour(); setTimeout(maybeJoinAsk, 4000);
  if (window.__rxHideLoad) window.__rxHideLoad();
})();
