/* PHAR 331 Pharmaceutics (P1, Spring). One chip per syllabus lecture 1 to 7 (PHA1..PHA7).
   Slide numbers are page numbers of the instructor PDFs and slide numbers of the Drug Targets deck (2026).
   Lectures 6 and 7 had no slides attached, so they cite the past exam question or the syllabus reading.
   The math problems are in the compounding lab as kind 'ph331' (bottom of this file). */
const PHQ = (cat, t, d, q, a, w, e, s) => Q(cat, d, q, a, w, e, t, s);
const PHDT = (n) => 'Drug Targets lecture, slide ' + n;
const PHSL = (n) => 'Intro to pH lecture, slide ' + n;
const PHISO = (n) => 'Isotonicity and colligative properties lecture, slide ' + n;
const PHPX = (n) => 'PHAR 331 past exam, question ' + n;
const PHP1X = (n) => 'PHAR 331 Exam 1 (2026), question ' + n;

/* ================= Lecture 1: Introduction to pharmaceutics; drug targets ================= */
PHQ('PHA1', 'Introduction', 1, 'What does pharmaceutics study and design?', 'Drug formulations for the best delivery, stability, pharmacokinetics and patient acceptance', ['Only the chemical synthesis of new drug molecules and the testing of how they act on receptors in tissues', 'Only the effects of drugs on receptors in tissues', 'The laws that control how drugs are sold'], 'The course focuses on the drug itself: its physical characteristics and properties.', PHDT(1));
PHQ('PHA1', 'Drug targets', 1, 'Which list gives the four types of drug target named in the lecture?', 'Receptor proteins, ion channel proteins, enzymes and transporters', ['Receptors, enzymes, nucleic acids and lipids', 'Receptors, ion channels, hormones, vitamins and the nucleic acids that carry them', 'Enzymes, transporters, antibodies and cofactors'], 'The four targets are receptors, ion channels, enzymes and transporters.', PHDT(5));
PHQ('PHA1', 'Drug targets', 1, 'Cetirizine (Zyrtec) blocks the H1 histamine site. What type of target is this?', 'A receptor protein', ['An ion channel protein', 'An enzyme', 'A transporter'], 'H1 blockers act on a receptor protein.', PHDT(5));
PHQ('PHA1', 'Drug targets', 1, 'Procaine (Novocain) blocks sodium entry into nerve cells. What type of target does it act on?', 'An ion channel protein', ['A receptor protein', 'An enzyme', 'A transporter'], 'Sodium blockers act on ion channels.', PHDT(5));
PHQ('PHA1', 'Drug targets', 1, 'Celecoxib (Celebrex) inhibits cyclooxygenase II. What type of target is this?', 'An enzyme', ['A receptor protein', 'An ion channel protein', 'A transporter'], 'COX-II is an enzyme.', PHDT(5));
PHQ('PHA1', 'Drug targets', 1, 'Fluoxetine (Prozac) blocks the serotonin reuptake protein. The lecture lists it under which type of target?', 'Transporters', ['Receptor proteins', 'Ion channel proteins', 'Enzymes'], 'Fluoxetine is the lecture example for transporters.', PHDT(5));
PHQ('PHA1', 'Drug targets', 1, 'What is the name for the way a drug must fit its target site?', 'Complementarity', ['Bioisosterism', 'Racemization', 'Partitioning'], 'The drug must fit the target the way a key fits a lock.', PHDT(5));
PHQ('PHA1', 'Drug targets', 2, 'Which set lists the problems drugs meet on the way to their target?', 'Membranes that block passage, chemical barriers such as pH or volume, and biochemical barriers such as enzymes', ['Only first-pass metabolism in the liver', 'Only poor storage stability on the shelf', 'Cost, packaging and patient preference, which affect sales but not the path to the target site'], 'Drugs meet membrane, chemical and biochemical barriers.', PHDT(5));
PHQ('PHA1', 'Drug targets', 2, 'A drug binds a different site on a receptor and makes the receptor respond more strongly to its natural ligand. What is it called?', 'A positive allosteric modulator (PAM)', ['A negative allosteric modulator (NAM)', 'A partial agonist at the same site', 'An imaging agent'], 'PAMs raise and NAMs lower the response. They can bind a different site.', PHDT(7));
PHQ('PHA1', 'Drug targets', 2, 'Which is listed in the lecture as an alternate substrate for an enzyme target?', 'A pro-drug', ['A positive allosteric modulator', 'A partial agonist', 'A racemic mixture'], 'Pro-drugs and imaging agents are alternate substrates.', PHDT(8));
PHQ('PHA1', 'Pharmacophore', 1, 'What is the pharmacophore?', 'The simplest structure that will bind to the drug target', ['The part of a drug that is removed by metabolism', 'The salt form that makes a drug more soluble', 'The inactive filler of a tablet that carries the drug and holds it together'], 'It is the set of features needed for molecular recognition by the target.', PHDT(12));
PHQ('PHA1', 'Pharmacophore', 2, 'As a drug moves close to its protein target, which order of attractions is described?', 'Long-range ionic attraction first, then hydrogen bonds, then van der Waals forces', ['Van der Waals forces first, then ionic attraction, then covalent bonds', 'Covalent bonds first, then hydrogen bonds', 'Hydrogen bonds first, then permanent covalent attachment'], 'Binding is typically not covalent. Ionic attraction starts it and the shorter-range forces follow.', PHDT(13));
PHQ('PHA1', 'Pharmacophore', 2, 'Why are hydrophobic forces important for binding?', 'The ligand has to leave the water to bind the receptor residues', ['They make the drug form covalent bonds', 'They keep the drug dissolved in the blood', 'They give the drug a positive charge so it is attracted to the receptor from far away'], 'Release from water is part of physicochemical complementarity.', PHDT(13));
PHQ('PHA1', 'Pharmacophore', 1, 'What does steric complementarity mean?', 'The right group in the right place: the ligand has a 3D size and shape that fits the active site', ['The drug and target carry the same charge', 'The drug is as lipid soluble as the membrane', 'The drug has the same number of electrons as the target protein and the same net charge'], 'Shape and position of groups matter.', PHDT(14));
PHQ('PHA1', 'Pharmacophore', 2, 'A drug has 3 chiral centers. What is the maximum number of stereoisomers?', '8', ['6', '9', '3'], 'The maximum is 2 to the power n, so 2 x 2 x 2 = 8.', PHDT(14));
PHQ('PHA1', 'Pharmacophore', 2, 'Which effect did the S-isomer of thalidomide cause when given to pregnant women?', 'Birth defects (teratogenesis)', ['Sedation without other effects', 'Relief of morning sickness without risk', 'No effect because it is inactive'], 'The R-isomer was the sedative, the S-isomer was the teratogen.', PHDT(16));
PHQ('PHA1', 'Pharmacophore', 1, 'What does a racemic mixture contain?', 'Roughly equal amounts of the R and S enantiomers', ['Only the R enantiomer', 'Only the S enantiomer, because the R form is always discarded during synthesis', 'Two different drugs with unrelated structures'], 'Thalidomide was made as a racemic mixture.', PHDT(16));
PHQ('PHA1', 'Bioisosterism', 1, 'What are bioisosteres?', 'Atoms or groups that can replace one another and still meet the requirements of the pharmacophore', ['Mirror-image forms of the same drug', 'Two drugs that bind the same enzyme at different sites', 'Metabolites that are always less active than the parent drug and are excreted at once'], 'They share features such as electrons, outer shell or size and shape.', PHDT(17));
PHQ('PHA1', 'Bioisosterism', 2, 'Which groups are given as bioisosteres because they have the same total number of electrons?', 'O, NH and CH2', ['H, F and OH', 'Cl, Na and K', 'COOH, NH2 and CH3'], 'The slide lists O, NH and CH2.', PHDT(17));
PHQ('PHA1', 'Bioisosterism', 2, 'Fluorine, chlorine and bromine can replace each other in a pharmacophore. What similarity makes them bioisosteres?', 'The same number of electrons in the outer shell', ['The same total number of electrons', 'The same atomic mass', 'The same atomic radius and the same mass number as one another'], 'Halogens share the outer shell count.', PHDT(18));
PHQ('PHA1', 'SAR', 1, 'What does a structure-activity relationship (SAR) describe?', 'How the molecular structure of a ligand relates to its functional properties', ['How fast a drug dissolves in the stomach and how much of the dose reaches the blood', 'How much of a dose reaches the blood', 'How a drug is stored on the shelf'], 'SAR guides adding groups to change binding, action, metabolism and transport.', PHDT(23));
PHQ('PHA1', 'SAR', 2, 'During drug development, SAR work adjusts which three groups of properties?', 'Pharmaceutical, pharmacokinetic and pharmacodynamic properties', ['Chemical, legal and economic properties', 'Physical, mental and social properties', 'Marketing, packaging and storage properties that decide how a product is sold'], 'Examples: solubility and stability, absorption and distribution, and target interaction.', PHDT(24));
PHQ('PHA1', 'SAR', 1, 'Why might a chemist add OH groups to a drug?', 'To increase hydrogen bonding with the target', ['To make the drug resist all metabolism', 'To block it from reaching the target', 'To make it more lipophilic'], 'OH groups increase H-bonding, a pharmacodynamic change.', PHDT(24));
PHQ('PHA1', 'Physicochemical properties', 1, 'To reach the site of action, a drug needs which two solubility traits?', 'Water solubility to circulate and lipid solubility to cross membranes', ['Lipid solubility only, so that it dissolves in the membrane and never has to circulate in blood', 'Water solubility only, so it never meets a membrane', 'Insolubility in both, so it stays in the tablet'], 'The lipophilic-hydrophilic balance is important.', PHDT(22));
PHQ('PHA1', 'Physicochemical properties', 2, 'Why does ionization matter for a drug?', 'It influences both solubility and how well the drug binds its target', ['It changes the molecular weight of the drug', 'It decides the color of the dosage form and the speed of the label printing line', 'It only matters for drugs that are not absorbed'], 'The gain or loss of a charge changes solubility and binding.', PHDT(21));

/* ================= Lecture 2: Drug properties; ionization (acids, bases, equilibria) ================= */
PHQ('PHA2', 'pH basics', 1, 'What is the definition of pH?', 'The negative log of the hydrogen ion concentration', ['The log of the hydroxide ion concentration', 'The ratio of acid to base in a drug', 'The number of protons in a molecule'], 'pH = -log[H+].', PHSL(18));
PHQ('PHA2', 'pH basics', 1, 'Compared with a solution of pH 4, the [H+] of a pH 8 solution is...', '10,000 times lower', ['10,000 times higher', '4 times lower', '2 times higher'], 'Each pH unit is a factor of 10, and 4 units is 10^4.', PHSL(32));
PHQ('PHA2', 'pH basics', 1, 'Which statement about acids and bases is correct?', 'Strong acids and bases dissociate completely, weak ones only partly', ['Strong acids dissociate only partly in water', 'Weak acids dissociate completely at any pH', 'Bases donate protons and acids accept them'], 'An acid donates a proton and a base accepts one.', PHSL(19));
PHQ('PHA2', 'pH basics', 1, 'What is the conjugate base of an acid HA?', 'A-, what is left after HA donates a proton', ['H3O+, the ion that water forms', 'HA2, the form with an extra proton', 'OH-, the ion that water forms along with H+'], 'HA + H2O gives A- (conjugate base) and H3O+.', PHSL(19));
PHQ('PHA2', 'Water', 1, 'Why is water called amphoteric?', 'It can produce both H+ and OH-', ['It dissolves both acids and bases equally', 'It is neither an acid nor a base', 'It always has a pH of 7 at any temperature'], 'Water ionizes slightly: H2O gives H+ and OH-.', PHSL(22));
PHQ('PHA2', 'Water', 1, 'What is the value of Kw, the product [H+][OH-]?', '1 x 10^-14', ['1 x 10^-7 mol/L (the concentration of each ion in pure water)', '1 x 10^7', '14'], 'In pure water each ion is 10^-7 M.', PHSL(23));
PHQ('PHA2', 'Water', 1, 'Pure water is neutral because...', '[H+] equals [OH-], each 10^-7 M, so the pH is 7', ['[H+] is zero', '[OH-] is zero', 'The pH is 14'], 'Neutral means equal H+ and OH-.', PHSL(23));
PHQ('PHA2', 'Water', 1, 'Which relationship is always true at 25 C?', 'pH + pOH = 14', ['pH x pOH = 14', 'pH - pOH = 14', 'pH + pOH = 7'], 'It follows from taking the negative log of Kw.', PHSL(24));
PHQ('PHA2', 'Water', 2, 'Why is the pH of a 10^-8 M HCl solution about 6.95 and not 8?', 'The H+ from water (10^-7 M) is larger than the H+ from the acid and must be added', ['HCl is a weak acid at low concentration, so it only partly ionizes in water', 'Water removes the acid H+', 'A pH of 8 is correct for any acid below 10^-7 M'], 'Total H+ is about 1.1 x 10^-7 M. An acid cannot make a solution basic.', PHSL(30));
PHQ('PHA2', 'Drug ionization', 2, 'Which is typically true of the unionized form of a drug?', 'It is lipophilic, crosses membranes and promotes absorption', ['It is hydrophilic and promotes excretion in urine', 'It binds strongly to membranes and proteins so it cannot be absorbed into the blood', 'It spreads widely in blood but cannot cross a membrane'], 'The unionized form crosses membranes and tends to inhibit excretion.', PHSL(20));
PHQ('PHA2', 'Drug ionization', 2, 'Which is typically true of the ionized form of a drug?', 'It is hydrophilic, spreads in the blood and promotes excretion in urine', ['It is lipophilic and easily absorbed across membranes', 'It always has higher oral bioavailability', 'It cannot dissolve in water because it carries a charge and is too polar'], 'Ionized drugs are water soluble and are excreted.', PHSL(20));
PHQ('PHA2', 'Drug ionization', 2, 'Why does pH matter for a protein drug target?', 'It changes the charge on amino acid side groups, which affects folding and ligand binding', ['It changes the sequence of the protein', 'It removes the drug from the target by heat', 'It only matters for enzymes in the stomach'], 'Charge on R groups affects structure and function.', PHSL(21));
PHQ('PHA2', 'Weak acids', 1, 'What does a larger Ka tell you about an acid?', 'It dissociates more, so it is a stronger acid', ['It dissociates less, so it is a stronger acid', 'It dissociates more, so it is a weaker acid', 'It has a higher pKa'], 'Ka for HCl is about 10^6 and for acetic acid about 10^-5.', PHSL(45));
PHQ('PHA2', 'Weak acids', 1, 'What does a higher pKa mean for a weak acid?', 'It is a weaker acid', ['It is a stronger acid', 'It is fully ionized at all pH values', 'It has a larger Ka'], 'pKa = -log Ka, so a higher pKa means a smaller Ka.', PHP1X(4));
PHQ('PHA2', 'Weak acids', 2, 'Which equation gives the pH of a weak acid in water?', 'pH = 1/2 pKa - 1/2 log C', ['pH = pKa + log C', 'pH = 2 x pKa - log C', 'pH = 1/2 pKa + 1/2 log C'], 'It comes from [H+] = square root of (Ka x [HA]).', PHSL(46));
PHQ('PHA2', 'Weak acids', 2, 'What assumption allows [H+] = square root of (Ka x [HA])?', 'Only a small share ionizes, so total [HA] barely changes', ['The acid is completely ionized', 'The concentration is below 10^-7 M, so water is the main source of H+', 'The acid is a salt of a strong base'], 'The small ionization is ignored.', PHSL(48));
PHQ('PHA2', 'Salts', 2, 'Methadone HCl is a salt of a weak base and a strong acid. Dissolved in water, the solution is...', 'Acidic, because the protonated base gives up H+', ['Basic, because chloride takes up H+', 'Neutral, because it is a salt', 'Basic, because the base is weak'], 'The same weak acid equation is used with the pKa of the protonated base.', PHSL(51));
PHQ('PHA2', 'Salts', 2, 'Sodium naproxen is a salt of a weak acid and a strong base. In water the solution is...', 'Basic, because the naproxen anion takes H+ from water', ['Acidic, because naproxen is an acid', 'Neutral, because sodium is a spectator ion and the anion does not react with water', 'Acidic, because the salt is ionized'], 'You work with pOH and pKb = 14 - pKa.', PHSL(52));
PHQ('PHA2', 'Salts', 2, 'A solution has equal moles of sodium salicylate and HCl. What does the HCl do?', 'It turns all the salicylate into salicylic acid, so you treat it as a weak acid', ['It makes a 1:1 buffer', 'It leaves the solution neutral', 'It turns the solution strongly basic'], 'The pH is that of a pure weak acid at that concentration.', PHSL(49));
PHQ('PHA2', 'Salts', 1, 'Which drug is a salt of a weak acid and a strong base?', 'Sodium salicylate', ['Atropine sulfate', 'Codeine hydrochloride', 'Acetylsalicylic acid'], 'Atropine sulfate and codeine HCl are salts of weak bases. Aspirin is the free acid.', PHP1X(31));
PHQ('PHA2', 'Weak acids', 2, 'A weak acid is considered mostly unionized when the pH is at least how far from its pKa, and in which direction?', 'At least 2 units below its pKa', ['At least 2 units above its pKa', 'Exactly at its pKa', 'At least 2 units above its pKb'], 'Two units below the pKa leaves about 99% unionized.', PHP1X(4));

/* ================= Lecture 3: Acid-base properties and buffers; Henderson-Hasselbalch ================= */
PHQ('PHA3', 'Henderson-Hasselbalch', 1, 'Which is the Henderson-Hasselbalch equation for a weak acid?', 'pH = pKa + log ([A-] / [HA])', ['pH = pKa + log ([HA] / [A-])', 'pH = pKa x [A-] / [HA]', 'pH = 1/2 pKa - 1/2 log C'], 'It links pH, pKa and the ratio of conjugate base to acid.', PHSL(67));
PHQ('PHA3', 'Henderson-Hasselbalch', 1, 'What is the [A-]:[HA] ratio when pH equals pKa?', '1:1, so the drug is 50% ionized', ['10 parts ionized to 1 part unionized, so the drug is 91% ionized', '1:10', '0:1'], 'log 1 = 0, so pH = pKa.', PHSL(69));
PHQ('PHA3', 'Ionization rules', 1, 'A weak acid is in a solution with pH below its pKa. Which form predominates?', 'HA, the uncharged form', ['A-, the charged form', 'Equal HA and A-', 'Neither, it is all water'], 'Below the pKa the protonated form wins.', PHSL(70));
PHQ('PHA3', 'Ionization rules', 1, 'A weak base is in a solution with pH below its pKa. Which form predominates?', 'BH+, the charged form', ['B, the uncharged form', 'Equal B and BH+', 'Neither'], 'A base is protonated and charged at low pH.', PHSL(70));
PHQ('PHA3', 'Ionization rules', 1, 'For a weak base, the pH is above the pKa. The ionized species is...', 'Less than 50%', ['More than 50%', 'Exactly 50%', 'Always 100%'], 'Above its pKa a base is mostly unionized.', PHSL(71));
PHQ('PHA3', 'Ionization rules', 1, 'For a weak acid, the pKa is more than the pH. The non-ionized species is...', 'More than 50%', ['Less than 50%', 'Exactly 50%', 'Always 0%'], 'Below the pKa an acid is mostly unionized.', PHSL(72));
PHQ('PHA3', 'Ionization rules', 2, 'Ibuprofen has a pKa of 4.4. Stomach pH is 1.5 and plasma pH is 7.4. Which statement is correct?', 'It is mostly non-ionized in the stomach and mostly ionized in plasma', ['It is mostly ionized in the stomach and mostly non-ionized in plasma', 'It is mostly ionized in both', 'It is mostly non-ionized in both'], 'Stomach pH is below the pKa and plasma pH is above it.', PHP1X(5));
PHQ('PHA3', 'Polyprotic and amphoteric drugs', 2, 'At pH 7.4, which phosphate species predominates? (pKa values 2.2, 6.8 and 12.4)', 'HPO4 2-', ['H3PO4', 'H2PO4-', 'PO4 3-'], 'pH 7.4 is above 6.8 and far below 12.4.', PHSL(120));
PHQ('PHA3', 'Polyprotic and amphoteric drugs', 2, 'At pH 12.4, how is phosphoric acid distributed? (pKa3 = 12.4)', 'About 50:50 between HPO4 2- and PO4 3-', ['About 50:50 between H2PO4- and HPO4 2-', '100% HPO4 2-', '100% PO4 3-'], 'The pH equals pKa3, so the two species are equal.', PHPX(18));
PHQ('PHA3', 'Polyprotic and amphoteric drugs', 1, 'What is a zwitterion?', 'A molecule carrying both a positive and a negative charge, with net charge of zero', ['A molecule with two positive charges and no negative ones', 'A molecule with a single ionizable group', 'A molecule that has no charge at any pH'], 'It forms when an acidic and a basic group are both ionized.', PHSL(108));
PHQ('PHA3', 'Polyprotic and amphoteric drugs', 2, 'What is the isoelectric point (pI)?', 'The pH where the net charge of the molecule is zero', ['The pH where the molecule is 100% ionized', 'The pH of pure water, which is 7 for every molecule', 'The pH where the molecule precipitates'], 'For an ampholyte with two pKa values, pI is their average.', PHSL(109));
PHQ('PHA3', 'Polyprotic and amphoteric drugs', 2, 'How do you find the pI of a drug with one acidic and one basic group?', 'Average the two pKa values', ['Subtract the smaller pKa from the larger', 'Multiply the two pKa values', 'Use the pKa of the acid group only'], 'pI = (pKa1 + pKa2) / 2.', PHSL(110));
PHQ('PHA3', 'Buffers', 1, 'Which are common buffers in pharmaceutical preparations?', 'Acetate, phosphate and citrate', ['Chloride, sulfate and nitrate', 'Glucose, sucrose and lactose', 'Sodium, potassium and calcium'], 'These are the common pharmaceutical buffer systems.', PHSL(112));
PHQ('PHA3', 'Buffers', 2, 'Why is penicillin G powder reconstituted in a citrate buffer instead of plain water?', 'In plain water the beta lactam ring hydrolyzes and the drug becomes inactive', ['The buffer makes it a salt of a strong acid, which then stays dissolved forever', 'The buffer keeps it from dissolving', 'The beta lactam ring is not needed for activity'], 'Near-neutral buffer keeps it stable for about a day.', PHSL(114));
PHQ('PHA3', 'Buffers', 2, 'Which is a reason to buffer a drug product?', 'To prevent drug degradation or tissue irritation caused by a change in pH', ['To make every drug fully ionized so that it dissolves in every solvent', 'To raise the osmotic pressure of the product so it matches blood plasma', 'To make the drug more lipophilic so that it can cross the membrane faster'], 'Irritation comes from H+ or OH- overwhelming the local buffer system.', PHSL(113));
PHQ('PHA3', 'Buffers', 2, 'What pH range is required for an ophthalmic (eye) product?', '6.5 to 8.5', ['1.0 to 3.0', '3.0 to 5.0', '9.0 to 12.0'], 'Nasal and small-vein products need 5.0 to 8.0.', PHSL(115));
PHQ('PHA3', 'Buffer capacity', 2, 'What is buffer capacity?', 'The equivalents of strong base needed to change the pH of 1 L by one unit', ['The pH at which the buffer freezes, measured against a standard solution', 'The ratio of acid to its salt', 'The volume of buffer that has to be added to the drug for each dose'], 'beta = change in base / change in pH. The larger it is, the smaller the pH shift.', PHSL(116));
PHQ('PHA3', 'Buffer capacity', 2, 'Buffer capacity is greatest when...', 'pH equals pKa, so [HA] equals [A-]', ['pH is far above the pKa', 'pH is far below the pKa', 'Only the acid form is present'], 'Lactic acid (pKa 3.8) buffers best near pH 3.8.', PHSL(118));
PHQ('PHA3', 'Buffer capacity', 1, 'What happens to buffer capacity if you double the total buffer concentration at the same pH?', 'It doubles', ['It halves', 'It stays the same', 'It falls to zero'], 'More buffer components mean more capacity.', PHSL(118));

/* ================= Lecture 4: Properties of solutions, colligative properties ================= */
PHQ('PHA4', 'Colligative properties', 1, 'Colligative properties of a solution depend on...', 'The number of solute particles, not their identity', ['The molecular weight of the solute and its ability to dissolve in water', 'The chemical nature of the solute', 'The level of acid or base ionization'], 'Particles count, whether molecules or ions.', PHISO(3));
PHQ('PHA4', 'Colligative properties', 1, 'Which list gives the four colligative properties?', 'Osmotic pressure, vapor pressure lowering, freezing point depression and boiling point elevation', ['Osmotic pressure, density, viscosity, refractive index and pH, measured as the solute is added', 'Boiling point, color, solubility and pKa', 'Vapor pressure, refractive index, pH and density'], 'These are the properties used to judge tonicity.', PHISO(3));
PHQ('PHA4', 'Colligative properties', 2, 'A nonvolatile solute is added to water. What happens?', 'Osmotic pressure and boiling point rise, while vapor pressure and freezing point fall', ['Osmotic pressure and vapor pressure both rise and the freezing point and the boiling point both fall', 'Boiling point and freezing point both rise', 'Freezing point rises and boiling point falls'], 'More particles lower the escaping tendency of the solvent.', PHP1X(15));
PHQ('PHA4', 'Colligative properties', 2, 'A NaCl solution and a CaCl2 solution have the same freezing point depression. Which concentration unit is the same in both?', 'Osmoles per liter', ['Moles per liter', 'Equivalents per liter', 'Percent w/v'], 'Equal freezing point means equal particle concentration. NaCl gives 2 particles per formula unit and CaCl2 gives 3.', PHPX(15));
PHQ('PHA4', 'Colligative properties', 2, 'Colligative properties are described as changes in what, caused by a nonvolatile solute?', 'Properties of the solvent', ['Properties of the solute alone', 'Properties of the container', 'Properties of the vapor phase only'], 'They apply to nonvolatile solutes in volatile solvents.', PHISO(50));
PHQ('PHA4', 'Colligative properties', 2, 'Two solutions have the same value of one colligative property. What else is true?', 'They have the same tonicity and the same value of the other colligative properties', ['They have the same molecular weight', 'They have the same pH and the same molecular weight in each solution', 'They contain the same solute'], 'The properties are different views of one phenomenon.', PHISO(49));
PHQ('PHA4', 'Raoult\'s law', 2, 'What does Raoult\'s law say?', 'The vapor pressure of a component is its mole fraction times the vapor pressure of the pure component', ['Vapor pressure rises with mole fraction of a nonvolatile solute', 'Vapor pressure is independent of composition as long as the temperature does not change', 'The mole fractions of the components must differ by 1'], 'Mole fractions of solute and solvent add to 1.', PHISO(57));
PHQ('PHA4', 'Concentration units', 1, 'What is molarity?', 'Moles of solute per liter of solution', ['Moles of solute per 1000 g of solvent', 'Grams of solute per 100 mL', 'Equivalents of solute per mole'], 'Molality is moles per 1000 g of solvent.', PHISO(13));
PHQ('PHA4', 'Concentration units', 1, 'What is molality?', 'Moles of solute per 1000 g of solvent', ['Moles of solute per liter of solution', 'Grams of solute per 100 mL', 'Osmoles of solute per liter'], 'Molality (m) is used in freezing point and boiling point formulas.', PHISO(16));
PHQ('PHA4', 'Concentration units', 2, 'Normality (N) is the number of what per liter?', 'Equivalents', ['Moles', 'Osmoles', 'Grams'], 'Equivalents depend on the valence of the electrolyte.', PHISO(28));
PHQ('PHA4', 'Concentration units', 2, 'How do you convert mmol/L to mEq/L?', 'Multiply by the valence (total positive or negative charge)', ['Divide by the valence of the electrolyte', 'Multiply by the van\'t Hoff factor', 'Multiply by the molecular weight'], 'mol/L x Eq/mol = Eq/L.', PHISO(31));
PHQ('PHA4', 'Concentration units', 1, 'What does a ratio strength of 1:50 (w/v) mean?', '1 g of solute in 50 mL of solution', ['1 mL of solute in 50 g', '50 g of solute in 1 mL', '1 g of solute in 50 g of solvent'], 'Ratio strength is a w/v ratio for solutions.', PHISO(5));
PHQ('PHA4', 'Van\'t Hoff factor', 1, 'What does the van\'t Hoff factor (i) tell you?', 'How many particles a solute produces in solution', ['The molecular weight of the solute and its ability to dissolve in water', 'The pH of the solution', 'The solubility of the solute'], 'Glucose has i = 1 and NaCl has i of about 2.', PHISO(91));
PHQ('PHA4', 'Van\'t Hoff factor', 2, 'What are the ideal van\'t Hoff factors for KNO3, K3PO4, Al2(SO4)3 and glucose?', '2, 4, 5 and 1', ['1, 2, 4 and 1', '2, 1, 4 and 1', '4, 3, 2 and 0'], 'Count the ions: K+ and NO3-, 3 K+ and PO4 3-, 2 Al 3+ and 3 SO4 2-, and glucose does not dissociate.', PHP1X(23));
PHQ('PHA4', 'Van\'t Hoff factor', 2, 'Near isotonic concentrations, the real i for a 2-ion electrolyte such as NaCl is about...', '1.8', ['2.0', '1.0', '0.9'], 'Ion pairing keeps the solution from being fully dissociated.', PHISO(96));
PHQ('PHA4', 'Van\'t Hoff factor', 2, 'Why is the real i lower than the ideal value at higher concentration?', 'Attractive forces form ion pairs that act as one particle', ['Salts break down into smaller molecules that carry no charge at all', 'Water becomes more acidic', 'The solvent evaporates'], 'This is why 1.8, 2.6 and 3.4 replace 2, 3 and 4.', PHISO(92));
PHQ('PHA4', 'Osmotic pressure', 1, 'What is osmotic pressure?', 'The pressure needed to stop solvent flowing from low to high solute concentration', ['The pressure of the vapor above a solution', 'The pressure a gas exerts on a membrane when it is dissolved in the solvent', 'The pressure that makes solute cross a membrane'], 'Solvent flows toward the more concentrated side.', PHISO(85));
PHQ('PHA4', 'Osmotic pressure', 1, 'In osmosis, solvent flows...', 'From low solute concentration to high solute concentration', ['From high solute concentration to low solute concentration across the membrane', 'Only from the inside of a cell outward, whatever the solute concentrations are', 'Only when the membrane lets solute pass'], 'The membrane lets solvent through.', PHISO(85));
PHQ('PHA4', 'Osmotic pressure', 2, 'Which equation gives osmolarity?', 'Osmolarity = i x M', ['Osmolarity = i x m', 'Osmolarity = M / i', 'Osmolarity = m / i'], 'Osmolality is i x m, the same idea per kg of solvent.', PHISO(99));
PHQ('PHA4', 'Freezing point', 1, 'Which colligative property is easiest to measure?', 'Freezing point depression', ['Vapor pressure lowering', 'Boiling point elevation', 'Osmotic pressure'], 'Blood and tears freeze at -0.52 C.', PHISO(121));

/* ================= Lecture 5: Properties of solutions, isotonicity ================= */
PHQ('PHA5', 'Isotonic solutions', 1, 'What is an isotonic solution?', 'One with the same osmotic pressure as body fluids, so it causes no swelling or shrinking of tissue', ['One with the same pH as blood and the same ionic strength as the plasma', 'One with a lower osmotic pressure than blood', 'One that contains no electrolytes'], 'Isotonic injections, eye drops and nasal products cause less discomfort.', PHISO(1));
PHQ('PHA5', 'Isotonic solutions', 1, 'Compared with blood, a 2% NaCl solution is...', 'Hypertonic', ['Hypotonic', 'Isotonic', 'Iso-osmotic with tears'], '0.9% NaCl is isotonic and 0.2% is hypotonic.', PHISO(114));
PHQ('PHA5', 'Isotonic solutions', 1, 'Compared with blood, a 0.2% NaCl solution is...', 'Hypotonic', ['Hypertonic', 'Isotonic', 'Isotonic with tears'], 'It has fewer particles than blood.', PHISO(114));
PHQ('PHA5', 'Isotonic solutions', 2, 'What is the difference between iso-osmotic and isotonic?', 'Iso-osmotic means equal particle concentration. Isotonic describes the physiological effect on membranes', ['They mean exactly the same in every case, since both describe equal particle counts only', 'Iso-osmotic describes pH and isotonic describes pressure', 'Isotonic describes particle count and iso-osmotic the cell effect'], 'Red cell membranes let some solutes pass, so the two can differ.', PHISO(112));
PHQ('PHA5', 'Isotonic solutions', 2, 'Why is a 2% boric acid solution iso-osmotic with blood but not isotonic with blood?', 'Red cell membranes let boric acid pass, so it acts as little solute and the cell can swell', ['Boric acid is a strong electrolyte that dissociates fully in the red cell', 'Boric acid cannot dissolve in water', 'The solution is strongly acidic'], 'It is isotonic with tears.', PHISO(113));
PHQ('PHA5', 'Isotonic solutions', 1, 'What is the freezing point of any isotonic solution?', '-0.52 C', ['0 C', '-1.86 C', '+0.52 C'], 'It is the freezing point of blood and tears.', PHISO(121));
PHQ('PHA5', 'Isotonic solutions', 2, 'Why can boric acid be treated as a non-electrolyte in isotonicity work?', 'It is a weak acid that is less than 1% ionized', ['It is a strong acid', 'It is fully dissociated', 'It is not soluble in water, so the electrolyte count is below one percent'], 'So i = 1.', PHISO(122));
PHQ('PHA5', 'Isotonic solutions', 2, 'Why is i = 1.8 used for NaCl near isotonicity?', 'Strong electrolytes are only about 80% dissociated at these concentrations', ['NaCl dissociates into 1.8 g of ions for each gram that is added to the water', 'NaCl is 1.8 times heavier than water', 'It is a weak electrolyte'], 'Use 1.8, 2.6 and 3.4 for 2, 3 and 4 particles.', PHISO(124));
PHQ('PHA5', 'Sodium chloride equivalents', 1, 'What is the E value of a drug?', 'The grams of NaCl with the same tonic effect as 1 g of the drug', ['The grams of drug that make 1 L isotonic', 'The osmolarity of the drug in water divided by the osmolarity of saline', 'The pH of the drug in water'], 'E x grams of drug = grams of NaCl equivalent.', PHISO(126));
PHQ('PHA5', 'Sodium chloride equivalents', 1, 'A drug has E = 0.25. What does that mean?', '1 g of the drug has the tonic effect of 0.25 g of NaCl', ['1 g of NaCl has the tonic effect of 0.25 g of the drug, so the drug is four times weaker', '0.25 g of drug makes 1 L isotonic', 'The drug is 25% ionized'], 'Higher E means more tonic effect per gram.', PHISO(126));
PHQ('PHA5', 'Sodium chloride equivalents', 2, 'Which substance has an osmotic effect nearest to sodium chloride?', 'Sodium bicarbonate (E = 0.65)', ['Potassium iodide (E = 0.34)', 'Sodium lactate (E = 0.52)', 'Antazoline phosphate (E = 0.16)'], 'NaCl has E = 1, so the E nearest to 1 matches best.', PHPX(23));
PHQ('PHA5', 'Sodium chloride equivalents', 3, 'Which equation estimates the E value of a substance?', 'E = (58.5 x i of the substance) / (1.8 x MW of the substance)', ['E = (1.8 x MW of the substance) / (58.5 x i)', 'E = 58.5 x MW / i', 'E = i x MW / 1.8'], '58.5 and 1.8 are the NaCl molecular weight and i.', PHISO(126));
PHQ('PHA5', 'Sodium chloride equivalents', 2, 'To make a drug solution isotonic with E values, what do you subtract from the NaCl needed for the full volume?', 'The NaCl equivalent of the drug (E x grams of drug)', ['The grams of drug itself, since the drug adds nothing to the tonicity', 'The E value alone, with no weight of drug used', 'The osmotic pressure of water'], 'The rest is added as NaCl.', PHISO(130));
PHQ('PHA5', 'Isotonic solutions', 1, 'For which kinds of products is isotonicity especially important?', 'Parenteral, ophthalmic and nasal solutions', ['Oral tablets and capsules, which are always taken with water', 'Topical ointments only', 'Rectal suppositories only'], 'Colligative properties are the basis for calculating tonicity.', PHISO(4));
PHQ('PHA5', 'Isotonic solutions', 1, 'How is the concentration of parenteral solutions often expressed?', 'In mEq, mmol or mOsm per liter', ['In ratio strength only, such as 1:1000', 'In grams per ounce', 'In percent v/v only, as for alcohol'], 'Percent and ratio strength are common for other solutions.', PHISO(5));

/* ================= Lecture 6: Solubility; lipophilicity; partition coefficient (no slides attached) ================= */
const PHRD4 = 'Pandit chapter 4 (syllabus reading for Lecture 6)';
PHQ('PHA6', 'Solubility', 1, 'As is most often the case, the salt of a drug is most soluble in which solvent?', 'Water', ['Ethanol', 'Octanol', 'Hexane'], 'Salts are ionized and dissolve best in water.', PHPX(20));
PHQ('PHA6', 'Solubility', 1, 'Which form of a drug generally dissolves more slowly?', 'The crystalline form', ['The amorphous form', 'The salt form', 'The ionized form'], 'The ordered crystal lattice takes more energy to break apart.', PHPX(31));
PHQ('PHA6', 'Solubility', 1, 'Why are many drugs made as salts?', 'To raise water solubility and speed dissolution', ['To lower the molecular weight', 'To make the drug resistant to all metabolism', 'To make the drug more lipophilic so that it can cross the membrane faster'], 'Salts of weak acids or bases dissolve better than the free form.', PHRD4);
PHQ('PHA6', 'Solubility', 2, 'What is the intrinsic solubility (S0) of a weak acid or base?', 'The solubility of its unionized form', ['The solubility of its fully ionized form', 'The solubility at pH 7.4 only', 'The solubility in octanol'], 'Total solubility adds the ionized form on top of S0.', PHRD4);
PHQ('PHA6', 'Solubility', 2, 'A drug is a weak acid. As the pH of the solution rises above its pKa, what happens to its total solubility?', 'It increases, because more of the drug is ionized', ['It decreases, because more is ionized', 'It stays the same at all pH values', 'It drops to zero'], 'St = S0 (1 + 10^(pH - pKa)).', PHRD4);
PHQ('PHA6', 'Solubility', 2, 'A drug is a weak base. As the pH falls below its pKa, what happens to its total solubility?', 'It increases, because more of the drug is ionized', ['It decreases, because more is ionized', 'It stays the same at all pH values', 'It becomes insoluble'], 'St = S0 (1 + 10^(pKa - pH)).', PHRD4);
PHQ('PHA6', 'Solubility', 2, 'Which equation gives the total (maximum) solubility of a weak base at a given pH?', 'St = S0 (1 + 10^(pKa - pH))', ['St = S0 (1 + 10^(pH - pKa))', 'St = S0 / (1 + 10^(pKa - pH))', 'St = S0 + pKa - pH'], 'For a weak acid the exponent is pH minus pKa.', PHP1X(12));
PHQ('PHA6', 'Solubility', 2, 'Which statement about salts of weak acids and strong bases is correct?', 'They raise the pH of water when dissolved', ['They lower the pH of water', 'They leave the pH exactly at 7', 'They are always poorly soluble'], 'Sodium salicylate gives a slightly basic solution.', PHP1X(32));
PHQ('PHA6', 'Solubility', 2, 'Which statement about salts of strong acids and weak bases is correct?', 'They lower the pH of water when dissolved', ['They raise the pH of water', 'They leave the pH exactly at 7', 'They are fully nonionized'], 'Codeine HCl gives a slightly acidic solution.', PHP1X(32));
PHQ('PHA6', 'Partition coefficient', 1, 'How is the partition coefficient P usually defined?', 'Concentration in the nonaqueous (octanol) phase divided by that in the aqueous phase', ['Concentration in the aqueous phase divided by that in octanol', 'Ionized form divided by unionized form', 'Dose divided by volume of distribution'], 'A high P means the solute prefers the lipid phase.', PHP1X(16));
PHQ('PHA6', 'Partition coefficient', 1, 'Which statement about log P is correct?', 'The higher the log P, the more lipid soluble the drug', ['The higher the log P, the more water soluble the drug', 'Log P is the same at every pH for every drug', 'Log P above 0 means the drug is ionized'], 'Log P of 0 means equal amounts in both phases.', PHP1X(16));
PHQ('PHA6', 'Partition coefficient', 1, 'A compound has a log P below 0. Added to a solution with cells, it will most likely...', 'Stay mostly in the water', ['Collect in the lipid bilayer of the cells', 'Move easily from outside to inside the cells', 'Convert to its ionized form'], 'Negative log P means the aqueous phase is preferred.', PHPX(33));
PHQ('PHA6', 'Partition coefficient', 1, 'A propyl chain is added to a drug. What happens to its log P?', 'It most likely increases', ['It most likely decreases', 'It does not change', 'It becomes negative'], 'Added carbons make the drug more lipophilic.', PHPX(26));
PHQ('PHA6', 'Partition coefficient', 2, 'What can a partition coefficient help you predict?', 'Whether the drug can cross membranes by passive diffusion', ['How fast the drug is metabolized', 'The dose of the drug', 'The pKa of the drug'], 'Lipophilic drugs cross lipid membranes more easily.', PHRD4);
PHQ('PHA6', 'Partition coefficient', 2, 'A weak base (pKa 9.1) is in a mix of octanol and water at pH 4.0. Where will most of it be?', 'In the water, as the charged form', ['In the octanol, as the charged form', 'In the octanol, as the uncharged form', 'Equally in both phases'], 'Below its pKa a base is ionized and prefers water.', PHP1X(16));
PHQ('PHA6', 'Partition coefficient', 3, 'Amoxicillin is a weak base with pKa 7.4. It is at equilibrium between octanol and a pH 7 buffer. The buffer pH is raised to 8. The amount in octanol will...', 'Increase', ['Decrease', 'Stay the same', 'Drop to zero'], 'Higher pH means more of the base is unionized and it moves into octanol.', PHPX(6));
PHQ('PHA6', 'Partition coefficient', 3, 'The cancer drug 5-fluorouracil is a weak acid with log P of about -0.6. As pH rises, its apparent partition coefficient...', 'Falls', ['Rises', 'Does not change', 'Doubles at each pH unit'], 'More ionization at higher pH lowers the apparent P.', PHP1X(30));
PHQ('PHA6', 'Partition coefficient', 2, 'A weak acid has a pKa of 4.7. At which pH is its apparent partition coefficient highest?', 'pH 2', ['pH 4.7', 'pH 7.4', 'pH 10'], 'At low pH the acid is mostly unionized and nearly at its full P.', PHRD4);
PHQ('PHA6', 'Partition coefficient', 3, 'Which statement about ionized solutes is correct?', 'They do not readily enter the nonaqueous phase', ['They enter octanol more easily than unionized solutes', 'They always have a higher P than the unionized form', 'They are not affected by pH'], 'The unionized form partitions into lipid.', PHP1X(16));

/* ================= Lecture 7: Biological transport; membranes (no slides attached) ================= */
const PHRD5 = 'Pandit chapter 5 (syllabus reading for Lecture 7)';
PHQ('PHA7', 'Transport processes', 1, 'Which process do more than 90% of drugs use to enter cells?', 'Passive transcellular diffusion', ['Facilitated diffusion', 'Active transport', 'Endocytosis'], 'Most drugs are small, lipophilic enough and unionized enough to cross the membrane directly.', PHP1X(1));
PHQ('PHA7', 'Transport processes', 2, 'Which statement about carrier-mediated transport is true?', 'The substrate must interact with a binding site', ['Energy is always needed', 'Energy is never needed', 'It is not saturable'], 'Facilitated diffusion uses a carrier without energy and active transport uses energy.', PHPX(2));
PHQ('PHA7', 'Transport processes', 1, 'Which carrier-mediated process moves a drug against its gradient?', 'Active transport', ['Facilitated diffusion', 'Passive diffusion', 'Paracellular transport'], 'It uses ATP or an ion gradient.', PHRD5);
PHQ('PHA7', 'Transport processes', 2, 'How does facilitated diffusion differ from active transport?', 'It uses a carrier but needs no energy and only runs down the gradient', ['It needs ATP and runs against the gradient, the same as active transport', 'It needs no carrier', 'It moves only ions'], 'Both are carrier mediated and can be saturated.', PHRD5);
PHQ('PHA7', 'Transport processes', 2, 'A nanoparticle-coupled toxin must enter a cancer cell. Which transport process is most likely used?', 'Endocytosis', ['Paracellular transport', 'Passive diffusion', 'Carrier-mediated transport'], 'Large particles are engulfed in vesicles.', PHPX(5));
PHQ('PHA7', 'Transport processes', 1, 'What is paracellular transport?', 'Movement of a drug between cells, through the gaps', ['Movement through the center of a cell', 'Transport by a carrier protein', 'Movement inside vesicles'], 'It is limited by the tight junctions between cells.', PHRD5);
PHQ('PHA7', 'Transport processes', 2, 'How does the rate of passive diffusion change as the concentration gradient rises?', 'It rises in proportion and does not saturate', ['It plateaus at a maximum rate', 'It falls', 'It stays constant'], 'Carrier-mediated transport is the saturable process.', PHRD5);
PHQ('PHA7', 'Transport processes', 2, 'Which transport process can be slowed by a competing substrate?', 'Carrier-mediated transport', ['Passive diffusion', 'Paracellular diffusion', 'Osmosis'], 'A carrier has a limited number of binding sites.', PHRD5);
PHQ('PHA7', 'Fick\'s law', 2, 'The rate at which a drug crosses a membrane is inversely proportional to which factor?', 'The thickness of the membrane', ['The surface area of the membrane that is open to the drug', 'The concentration gradient', 'The diffusion coefficient'], 'Fick\'s law: rate rises with area, gradient and diffusion coefficient, and falls with thickness.', PHPX(14));
PHQ('PHA7', 'Fick\'s law', 2, 'Which change speeds up passive diffusion across a membrane?', 'A larger surface area', ['A thicker membrane', 'A smaller concentration gradient', 'A lower diffusion coefficient'], 'Rate = D x A x (gradient) / thickness.', PHPX(14));
PHQ('PHA7', 'Ion trapping', 2, 'Which donor-side condition gives the fastest movement of a weak acid across a membrane?', 'pH below the pKa', ['pH above the pKa', 'pH equal to the pKa', 'pH far above the pKa'], 'Below the pKa most of the acid is unionized and can cross.', PHPX(25));
PHQ('PHA7', 'Ion trapping', 3, 'A weak acid is outside a cell and the outside pH equals its pKa. Which inside condition traps the drug?', 'pH above the pKa', ['pH below the pKa', 'pH equal to the pKa', 'pH of exactly 7.0'], 'Inside, the acid becomes mostly ionized and cannot cross back.', PHP1X(29));
PHQ('PHA7', 'Ion trapping', 3, 'A weak base crosses from a pH 7.4 side to a more acidic pH 6.0 side. Where does the base collect, and in what form?', 'On the acidic side, as BH+', ['On the acidic side, as B', 'On the neutral side, as BH+', 'On the neutral side, as B'], 'Only the unionized form crosses. On the acidic side it is protonated and trapped.', PHPX(11));
PHQ('PHA7', 'Ion trapping', 2, 'At equilibrium across a membrane, which species has the same concentration on both sides?', 'The unionized (neutral) form', ['The ionized form', 'The total drug', 'The form that is trapped'], 'Only the neutral form crosses, so its concentration equalizes.', PHRD5);
PHQ('PHA7', 'Ion trapping', 2, 'Which compartment tends to trap weak acids?', 'The more basic compartment', ['The more acidic compartment', 'The compartment at pH equal to the pKa', 'Any compartment with a lower volume'], 'Weak bases are trapped in the more acidic compartment.', PHRD5);

/* ================= Compounding lab: Pharmaceutics math (kind 'ph331') ================= */
const PHF = {
  pHstrongAcid: C => -Math.log10(C),
  pHstrongBase: C => 14 + Math.log10(C),
  pHweakAcid: (pKa, C) => 0.5 * pKa - 0.5 * Math.log10(C),
  pHsaltOfWeakAcid: (pKa, C) => 14 - (0.5 * (14 - pKa) - 0.5 * Math.log10(C)),
  hh: (pKa, A, HA) => pKa + Math.log10(A / HA),
  pctIon: (pKa, pH) => 100 / (1 + Math.pow(10, pKa - pH)),
  papp: (P, pKa, pH, acid) => P / (1 + Math.pow(10, acid ? pH - pKa : pKa - pH)),
  stBase: (S0, pKa, pH) => S0 * (1 + Math.pow(10, pKa - pH)),
  stAcid: (S0, pKa, pH) => S0 * (1 + Math.pow(10, pH - pKa)),
  mOsmFromPct: (pct, MW, i) => pct * 10 / MW * i * 1000,
  trapRecvBH: (c0, pKa, pHd, pHr) => { const rd = Math.pow(10, pKa - pHd), rr = Math.pow(10, pKa - pHr); return c0 * rr / (rd + 1 + rr + 1); },
  naclNeededG: (V, pct, E) => 0.009 * V - pct / 100 * V * E,
  bpRise: (g, MW, kg, i, kb) => i * kb * (g / MW) / kg
};
const PHD = (d, q, c, cands, unit, steps, s) => { const o = mkL('ph331', d, q, c, cands, unit, steps); o.s = s; return o; };
const PHPICK = a => a[Math.floor(Math.random() * a.length)];
const PHSALTS = [['NaCl', 58.5, 2], ['KCl', 74.5, 2], ['MgCl2', 95.2, 3], ['CaCl2', 111, 3], ['Na2SO4', 142, 3], ['AlCl3', 133, 4], ['dextrose', 180, 1]];
const PHACIDS = [['lactic acid', 3.86], ['ascorbic acid', 4.17], ['acetic acid', 4.76], ['ibuprofen', 4.4], ['naproxen', 5.0]];
const PHBASES = [['methadone', 8.4], ['codeine', 8.2], ['lidocaine', 7.9], ['promethazine', 9.1], ['amoxicillin', 7.4]];
LAB_GENS.ph331 = [
  function strongPH() {
    const base = Math.random() < 0.5, C = PHPICK([0.015, 0.002, 0.04, 0.0008, 0.025, 0.006]), nm = base ? 'NaOH' : 'HCl';
    const pH = base ? PHF.pHstrongBase(C) : PHF.pHstrongAcid(C), p0 = -Math.log10(C);
    return PHD(1, `What is the pH of a ${C} M solution of ${nm}?`, pH, base ? [p0, 14 + p0, 7 + p0] : [14 - p0, p0 / 2, 7 - p0], '',
      base ? `NaOH is a strong base: pOH = -log ${C} = ${fmtS(p0)}. pH = 14 - ${fmtS(p0)} = ${fmtS(pH)}.` : `HCl is a strong acid: pH = -log ${C} = ${fmtS(pH)}.`, PHSL(26) + ' and Exam 1 (2026), question 3');
  },
  function waterContribution() {
    const base = Math.random() < 0.5, a = PHPICK([0.5, 2, 3, 0.2, 4]), c = a * 1e-7, tot = c + 1e-7, v = -Math.log10(tot), naive = -Math.log10(c);
    const pH = base ? 14 - v : v;
    return PHD(2, `What is the pH of a ${a} x 10^-7 M solution of ${base ? 'NaOH' : 'HCl'}? Remember the ions from water.`, pH, [base ? 14 - naive : naive, base ? v : 14 - v, 7], '',
      `The ${base ? 'OH-' : 'H+'} from the ${base ? 'base' : 'acid'} is ${a} x 10^-7 M and water adds 1 x 10^-7 M, so the total is ${fmtS(tot * 1e7)} x 10^-7 M. ${base ? 'pOH' : 'pH'} = ${fmtS(v)}${base ? ', so pH = 14 - ' + fmtS(v) + ' = ' + fmtS(pH) : ''}.`, PHSL(42) + ', practice set 1 and Exam 1 (2026) problems');
  },
  function hFromPH() {
    const pH = PHPICK([7.2, 4.5, 5.3, 6.8, 7.15, 3.4]), H = Math.pow(10, -pH);
    return PHD(1, `A solution has a pH of ${pH}. What is [H+] in M?`, H, [H * 10, H / 10, 1e-14 / H, H * 3.16], 'M', `[H+] = 10^-${pH} = ${fmtS(H)} M.`, PHSL(38) + ' and practice set 1');
  },
  function weakAcidPH() {
    const a = PHPICK(PHACIDS), C = PHPICK([0.1, 0.05, 0.01, 0.284, 0.0026, 0.2]), pH = PHF.pHweakAcid(a[1], C);
    return PHD(2, `What is the pH of a ${C} M solution of ${a[0]} (pKa ${a[1]})?`, pH, [a[1] - Math.log10(C) * 0.5 * 2, -Math.log10(C), 0.5 * a[1] + 0.5 * Math.log10(C)], '',
      `pH = 1/2 pKa - 1/2 log C = ${fmtS(a[1] / 2)} - 1/2 (${fmtS(Math.log10(C))}) = ${fmtS(pH)}.`, PHSL(46) + ' and Exam 1 (2026), questions 14 and 18');
  },
  function weakBaseSaltPH() {
    const b = PHPICK(PHBASES), C = PHPICK([0.04, 0.05, 0.01, 0.1, 0.02]), pH = PHF.pHweakAcid(b[1], C);
    return PHD(2, `${b[0][0].toUpperCase() + b[0].slice(1)} is a weak base (pKa ${b[1]}) sold as the chloride salt. What is the pH of a ${C} M solution of the salt?`, pH, [14 - pH, b[1] - Math.log10(C) * 0.5, 0.5 * (14 - b[1]) - 0.5 * Math.log10(C)], '',
      `The salt is the weak acid BH+, so pH = 1/2 pKa - 1/2 log C = ${fmtS(b[1] / 2)} - 1/2 (${fmtS(Math.log10(C))}) = ${fmtS(pH)}.`, PHSL(51) + ' and practice set 2');
  },
  function weakAcidSaltPH() {
    const a = PHPICK(PHACIDS), C = PHPICK([0.2, 0.1, 0.01, 0.05]), pH = PHF.pHsaltOfWeakAcid(a[1], C), pOH = 14 - pH;
    return PHD(3, `What is the pH of a ${C} M solution of sodium ${a[0] === 'ibuprofen' ? 'ibuprofen' : a[0].replace(' acid', 'ate')} (the salt of a weak acid, pKa ${a[1]})?`, pH, [PHF.pHweakAcid(a[1], C), pOH, 7 + (14 - a[1]) / 2], '',
      `The anion is a weak base. pKb = 14 - ${a[1]} = ${fmtS(14 - a[1])}. pOH = 1/2 pKb - 1/2 log C = ${fmtS(pOH)}. pH = 14 - ${fmtS(pOH)} = ${fmtS(pH)}.`, PHSL(52) + ' and practice set 2');
  },
  function saltPlusHCl() {
    const pKa = PHPICK([3.5, 5.0, 4.2]), C = PHPICK([0.01, 0.05, 0.2, 0.1]), pH = PHF.pHweakAcid(pKa, C);
    return PHD(2, `A solution has ${C} M sodium salt of a weak acid (pKa ${pKa}) and ${C} M HCl. What is its pH?`, pH, [pKa, -Math.log10(C), PHF.pHsaltOfWeakAcid(pKa, C)], '',
      `The HCl turns all the anion into the weak acid at ${C} M, so pH = 1/2 pKa - 1/2 log C = ${fmtS(pH)}.`, PHSL(50) + ' and practice set 2');
  },
  function bufferHH() {
    const pKa = PHPICK([4.76, 4.4, 3.86, 7.21]), HA = PHPICK([0.025, 0.039, 0.05, 0.1]), A = PHPICK([0.035, 0.011, 0.2, 0.06]);
    const pH = PHF.hh(pKa, A, HA);
    return PHD(1, `A buffer holds ${HA} mol of a weak acid (pKa ${pKa}) and ${A} mol of its sodium salt in 1 L. What is the pH?`, pH, [pKa - Math.log10(A / HA), pKa + A / HA, pKa], '',
      `pH = pKa + log [A-]/[HA] = ${pKa} + log (${A}/${HA}) = ${fmtS(pH)}.`, PHSL(67) + ' and Exam 1 (2026), question 20');
  },
  function saltPlusHClBuffer() {
    const salt = PHPICK([[246, 3], [164, 2], [328, 4]]), mM = PHPICK([20, 15, 10]), vol = PHPICK([100, 150, 200]);
    const hcl = mM * vol / 1000, left = salt[1] - hcl;
    if (left <= 0) return LAB_GENS.ph331[0]();
    const pH = PHF.hh(4.75, left, hcl);
    return PHD(3, `Sodium acetate (MW 82, pKa of acetic acid 4.75), ${salt[0]} mg, is dissolved in ${vol} mL of ${mM} mM HCl. What is the pH?`, pH, [PHF.hh(4.75, salt[1], hcl), PHF.hh(4.75, hcl, left), 4.75 + Math.log10(left / vol)], '',
      `Acetate = ${salt[0]}/82 = ${fmtS(salt[1])} mmol. HCl = ${mM} mM x ${vol} mL = ${fmtS(hcl)} mmol. HCl makes ${fmtS(hcl)} mmol acetic acid and leaves ${fmtS(left)} mmol acetate. pH = 4.75 + log (${fmtS(left)}/${fmtS(hcl)}) = ${fmtS(pH)}.`, PHSL(124) + ' and Exam 1 (2026), question 27');
  },
  function bufferDrop() {
    const c = PHPICK([0.2, 0.1, 0.5]), h = c * PHPICK([0.2, 0.1, 0.3]), drop = Math.log10((c + h) / (c - h));
    return PHD(3, `A buffer holds ${c} M sodium acetate and ${c} M acetic acid (pKa 4.76). You add ${fmtS(h)} mol of HCl to 1 L. By how many pH units does the pH fall?`, drop, [Math.log10((c + h) / c), Math.log10(c / (c - h)) * 2, h / c], 'pH units',
      `After HCl: acetate = ${fmtS(c - h)} M, acetic acid = ${fmtS(c + h)} M. pH = 4.76 + log (${fmtS(c - h)}/${fmtS(c + h)}). The change is log (${fmtS(c + h)}/${fmtS(c - h)}) = ${fmtS(drop)}.`, PHSL(127) + ' and Exam 1 (2026), question 26');
  },
  function pctIonized() {
    const kind = PHPICK(['acidIon', 'baseUn', 'baseIon', 'acidUn']), nm = PHPICK(['ampicillin', 'cephalexin', 'ibuprofen', 'warfarin']), bn = PHPICK(['codeine', 'methadone', 'promethazine', 'lidocaine']);
    const pKa = kind.startsWith('acid') ? PHPICK([2.5, 3.6, 4.4, 4.8]) : PHPICK([8.2, 8.4, 9.1, 7.9]), pH = PHPICK([2.0, 2.8, 7.4, 6.0, 5.0]);
    const f = PHF.pctIon(pKa, pH), inv = 100 - f, nmx = kind.startsWith('acid') ? nm : bn;
    if (kind === 'acidIon') return PHD(2, `${nm[0].toUpperCase() + nm.slice(1)} is a weak acid with pKa ${pKa}. What percent is ionized at pH ${pH}?`, f, [inv, 100 / (1 + Math.pow(10, pH - pKa)) * 0.5, f * 10], '%', `% ionized = 100 / (1 + 10^(pKa - pH)) = 100 / (1 + 10^${fmtS(pKa - pH)}) = ${fmtS(f)}%.`, PHSL(76) + ' and Exam 1 (2026), question 24');
    if (kind === 'baseUn') return PHD(2, `${bn[0].toUpperCase() + bn.slice(1)} is a weak base with pKa ${pKa}. What percent is unionized at pH ${pH}?`, f, [inv, f * 10, 100 / (1 + Math.pow(10, pH - pKa))], '%', `% unionized = 100 / (1 + 10^(pKa - pH)) = 100 / (1 + 10^${fmtS(pKa - pH)}) = ${fmtS(f)}%.`, PHSL(77) + ' and Exam 1 (2026), question 19');
    if (kind === 'baseIon') return PHD(2, `${bn[0].toUpperCase() + bn.slice(1)} is a weak base with pKa ${pKa}. What percent is ionized at pH ${pH}?`, inv, [f, inv / 10, 50], '%', `Unionized = 100 / (1 + 10^(pKa - pH)) = ${fmtS(f)}%. Ionized = 100 - ${fmtS(f)} = ${fmtS(inv)}%.`, PHSL(92));
    const un = 100 - f;
    return PHD(2, `${nm[0].toUpperCase() + nm.slice(1)} is a weak acid with pKa ${pKa}. What percent is unionized at pH ${pH}?`, un, [f, un / 10, 50], '%', `Ionized = 100 / (1 + 10^(pKa - pH)) = ${fmtS(f)}%. Unionized = ${fmtS(un)}%.`, PHSL(88));
  },
  function apparentP() {
    const acid = Math.random() < 0.5, P = PHPICK([135, 50, 220, 80, 400]), pKa = acid ? PHPICK([4.7, 3.5, 4.4]) : PHPICK([8.4, 9.0, 7.9]), pH = acid ? PHPICK([7.2, 6.4, 7.4]) : PHPICK([7.4, 6.5, 5.5]);
    const pa = PHF.papp(P, pKa, pH, acid);
    return PHD(3, `A weak ${acid ? 'acid' : 'base'} has pKa ${pKa} and a true octanol/water partition coefficient of ${P}. What is the apparent partition coefficient at pH ${pH}?`, pa, [PHF.papp(P, pKa, pH, !acid), P / Math.pow(10, Math.abs(pH - pKa)), P * (1 + Math.pow(10, acid ? pH - pKa : pKa - pH))], '',
      `Papp = P / (1 + 10^(${acid ? 'pH - pKa' : 'pKa - pH'})) = ${P} / (1 + 10^${fmtS(acid ? pH - pKa : pKa - pH)}) = ${fmtS(pa)}.`, 'Exam 1 (2026), question 2');
  },
  function maxSolubility() {
    const base = Math.random() < 0.6, pKa = base ? PHPICK([8.2, 7.9, 8.4]) : PHPICK([4.4, 3.5, 4.8]), pH = base ? PHPICK([7.0, 9.0, 6.5, 7.4]) : PHPICK([6.0, 7.4, 5.5]);
    const S0 = PHPICK([0.0302, 0.02, 0.01, 0.005]), MW = PHPICK([299, 270.8, 206, 151]), St = base ? PHF.stBase(S0, pKa, pH) : PHF.stAcid(S0, pKa, pH);
    const mg = St * MW;
    return PHD(3, `A weak ${base ? 'base' : 'acid'} (pKa ${pKa}, MW ${MW}) has an intrinsic solubility of ${S0} M. What is the maximum amount that can dissolve in a pH ${pH} buffer, in mg/mL?`, mg, [S0 * MW, (base ? PHF.stAcid(S0, pKa, pH) : PHF.stBase(S0, pKa, pH)) * MW, St], 'mg/mL',
      `St = S0 (1 + 10^(${base ? 'pKa - pH' : 'pH - pKa'})) = ${S0} x (1 + 10^${fmtS(base ? pKa - pH : pH - pKa)}) = ${fmtS(St)} M. Times MW ${MW} = ${fmtS(mg)} g/L = ${fmtS(mg)} mg/mL.`, 'Exam 1 (2026), questions 12 and 22; past exam question 9');
  },
  function osmFromPct() {
    const s = PHPICK(PHSALTS), pct = PHPICK([0.5, 1, 2, 5, 0.9]), v = PHF.mOsmFromPct(pct, s[1], s[2]);
    return PHD(2, `What is the osmolarity of a ${pct}% (w/v) solution of ${s[0]} (MW ${s[1]}, ideal i = ${s[2]}) in mOsm/L?`, v, [v / s[2], v * s[2], v / 1000], 'mOsm/L',
      `${pct} g/100 mL = ${fmtS(pct * 10)} g/L. M = ${fmtS(pct * 10)}/${s[1]} = ${fmtS(pct * 10 / s[1])} M. Osmolarity = i x M = ${s[2]} x ${fmtS(pct * 10 / s[1])} = ${fmtS(v / 1000)} Osm/L = ${fmtS(v)} mOsm/L.`, PHISO(103) + ' and Exam 1 (2026), question 24');
  },
  function mixOsm() {
    const a = PHPICK([2.5, 5, 10]), b = PHPICK([0.225, 0.45, 0.9, 0.33]), d = a * 10 / 180 * 1000, n = b * 10 / 58.5 * 2 * 1000, t = d + n;
    return PHD(3, `What is the osmolarity of a solution with ${a}% dextrose (MW 180) and ${b}% sodium chloride (MW 58.5, i = 2) in mOsm/L?`, t, [d, n, d + n / 2], 'mOsm/L',
      `Dextrose = ${fmtS(a * 10)}/180 x 1 = ${fmtS(d)} mOsm/L. NaCl = 2 x ${fmtS(b * 10)}/58.5 = ${fmtS(n)} mOsm/L. Total = ${fmtS(t)} mOsm/L.`, 'Exam 1 (2026), question 33');
  },
  function gramsForOsm() {
    const s = PHPICK([['KCl', 74.5, 2], ['NaCl', 58.5, 2], ['CaCl2', 111, 3]]), V = PHPICK([200, 500, 100, 250]), target = PHPICK([250, 300, 150, 100]), g = target / 1000 / s[2] * s[1] * V / 1000;
    return PHD(3, `How many grams of ${s[0]} (MW ${s[1]}, ideal i = ${s[2]}) are needed to make ${V} mL of a ${target} mOsm/L solution?`, g, [g * s[2], g / s[2], g * 5], 'g',
      `M = osmolarity / i = ${target} / ${s[2]} = ${fmtS(target / s[2])} mM. Grams per liter = ${fmtS(target / s[2])} mmol x ${s[1]} = ${fmtS(target / s[2] * s[1] / 1000)} g. For ${V} mL = ${fmtS(g)} g.`, 'Exam 1 (2026), question 6');
  },
  function meqFromRatio() {
    const s = PHPICK([['Na2SO4', 142, 2], ['CaCl2', 111, 2], ['LiCl', 42.4, 1], ['MgCl2', 95.2, 2], ['KBr', 119, 1]]), r = PHPICK([200, 100, 500, 250]), meq = 1000 / r / s[1] * s[2] * 1000;
    return PHD(2, `What is the concentration in mEq/L of a 1:${r} (w/v) solution of ${s[0]} (MW ${s[1]}, valence ${s[2]})?`, meq, [meq / s[2], meq * s[2], meq / 1000], 'mEq/L',
      `1:${r} is 1 g in ${r} mL = ${fmtS(1000 / r)} g/L. M = ${fmtS(1000 / r)}/${s[1]} = ${fmtS(1000 / r / s[1])} M. mEq/L = ${fmtS(1000 / r / s[1])} x ${s[2]} x 1000 = ${fmtS(meq)}.`, PHISO(139) + ' and Exam 1 (2026) key practice');
  },
  function meqPerDay() {
    const mg = PHPICK([320, 400, 200]), per = PHPICK([2, 1, 3]), times = PHPICK([4, 3, 2]), meq = mg * per * times / 78 * 3;
    return PHD(2, `An aluminum hydroxide suspension has ${mg} mg of Al(OH)3 (MW 78, valence 3) per teaspoon. A patient takes ${per} teaspoon${per > 1 ? 's' : ''} ${times} times a day. How many mEq of aluminum is that per day?`, meq, [meq / 3, mg * per * times / 78, meq * 3], 'mEq/day',
      `Daily mg = ${mg} x ${per} x ${times} = ${mg * per * times} mg. mmol = ${mg * per * times}/78 = ${fmtS(mg * per * times / 78)}. mEq = mmol x 3 = ${fmtS(meq)}.`, 'Exam 1 (2026), question 7');
  },
  function naclByE() {
    const V = PHPICK([50, 20, 30, 100]), pct = PHPICK([2, 0.5, 1, 0.75]), E = PHPICK([0.22, 0.23, 0.1, 0.17]), g = PHF.naclNeededG(V, pct, E);
    if (g <= 0) return LAB_GENS.ph331[0]();
    return PHD(3, `How many grams of NaCl must be added to ${V} mL of a ${pct}% drug solution (E = ${E}) to make it isotonic?`, g, [0.009 * V, pct / 100 * V * E, 0.009 * V + pct / 100 * V * E], 'g',
      `NaCl for ${V} mL isotonic = 0.9% x ${V} = ${fmtS(0.009 * V)} g. The drug supplies ${fmtS(pct / 100 * V)} g x ${E} = ${fmtS(pct / 100 * V * E)} g NaCl equivalent. Add ${fmtS(0.009 * V)} - ${fmtS(pct / 100 * V * E)} = ${fmtS(g)} g.`, PHISO(130) + ' and Exam 1 (2026), questions 10 and 25');
  },
  function eFromFormula() {
    const MW = PHPICK([271, 206, 332, 151, 180]), n = PHPICK([[1.8, '2 ions'], [2.6, '3 ions'], [3.4, '4 ions']]), E = 58.5 * n[0] / (1.8 * MW);
    return PHD(3, `Estimate the sodium chloride equivalent (E) of a drug with MW ${MW} that gives ${n[1]} in solution (use i = ${n[0]}).`, E, [1.8 * MW / (58.5 * n[0]), E * n[0], 58.5 / MW], '',
      `E = (58.5 x i) / (1.8 x MW) = (58.5 x ${n[0]}) / (1.8 x ${MW}) = ${fmtS(E)}.`, PHISO(126));
  },
  function boilingRise() {
    const g = PHPICK([4.25, 10, 20, 5]), kg = PHPICK([15.2, 50, 100, 25]) / 1000, MW = 342.3, d = PHF.bpRise(g, MW, kg, 1, 0.512);
    return PHD(2, `${g} g of sucrose (MW 342.3) is dissolved in ${fmtS(kg * 1000)} g of water (Kb = 0.512 C per molal). By how many degrees C does the boiling point rise?`, d, [d * 2, g / MW * 0.512, d / kg / 1000], 'C',
      `m = (${g}/342.3) / ${fmtS(kg)} kg = ${fmtS(g / MW / kg)} molal. Rise = i x Kb x m = 1 x 0.512 x ${fmtS(g / MW / kg)} = ${fmtS(d)} C.`, PHISO(73) + ' and Exam 1 (2026), question 8');
  },
  function freezeDrop() {
    const s = PHPICK([['NaCl', 2], ['CaCl2', 3], ['glucose', 1], ['Na2SO4', 3]]), m = PHPICK([1, 0.5, 0.2, 0.1]), d = s[1] * 1.86 * m;
    return PHD(1, `By how many degrees C does a ${m} molal ${s[0]} solution lower the freezing point of water? (Kf = 1.86 C per molal, assume full dissociation, i = ${s[1]})`, d, [1.86 * m, d * 2, d / 2], 'C',
      `Depression = i x Kf x m = ${s[1]} x 1.86 x ${m} = ${fmtS(d)} C.`, PHISO(82) + ' and Exam 1 (2026), question 9');
  },
  function osmPressure() {
    const g = PHPICK([27, 10, 5, 20]), v = PHPICK([250, 500, 1000]), T = PHPICK([25, 37]), M = g / 342.3 / (v / 1000), p = M * 0.082 * (T + 273);
    return PHD(2, `${g} g of sucrose (MW 342.3) is dissolved to make ${v} mL of solution at ${T} C. What is the osmotic pressure in atm? (R = 0.082 L atm per K per mol)`, p, [p / (T + 273) * 273 / 273 * 0.5, g / 342.3 * 0.082 * (T + 273), p * 4], 'atm',
      `M = (${g}/342.3) / ${v / 1000} L = ${fmtS(M)} M. P = i M R T = 1 x ${fmtS(M)} x 0.082 x ${T + 273} = ${fmtS(p)} atm.`, PHISO(88) + ' and Exam 1 (2026), question 21');
  },
  function ionTrapping() {
    const pKa = PHPICK([8, 9, 8.4]), pHd = PHPICK([7, 7.4, 8]), pHr = pHd - PHPICK([1, 2]), c0 = PHPICK([0.35, 0.2, 0.5]), v = PHF.trapRecvBH(c0, pKa, pHd, pHr);
    return PHD(3, `A weak base (pKa ${pKa}) starts at ${c0} M on a donor side at pH ${pHd}. The receiver side (equal volume, pH ${pHr}) starts empty. Only the unionized base crosses. At equilibrium, what is [BH+] on the receiver side?`, v, [c0 * 10 / 11, v / 10, c0 / 2], 'M',
      `Ratio BH+:B is 10^(pKa - pH). Donor ${fmtS(Math.pow(10, pKa - pHd))}:1 and receiver ${fmtS(Math.pow(10, pKa - pHr))}:1. Unionized B is equal on both sides. Parts in total = ${fmtS(Math.pow(10, pKa - pHd) + 1 + Math.pow(10, pKa - pHr) + 1)}. BH+ receiver = ${c0} x ${fmtS(Math.pow(10, pKa - pHr))}/${fmtS(Math.pow(10, pKa - pHd) + 1 + Math.pow(10, pKa - pHr) + 1)} = ${fmtS(v)} M.`, 'Exam 1 (2026), question 28');
  },
  function isoelectric() {
    const a = PHPICK([2.5, 2.2, 3.1]), b = PHPICK([7.2, 9.0, 8.5, 9.6]), pI = (a + b) / 2;
    return PHD(1, `A drug has an acidic group with pKa ${a} and a basic group with pKa ${b}. What is its isoelectric point (pI)?`, pI, [b - a, a * b / (a + b), (a + b)], '',
      `pI = (pKa1 + pKa2) / 2 = (${a} + ${b}) / 2 = ${fmtS(pI)}.`, PHSL(110) + ' and practice set 4');
  },
  function bufferCap() {
    const dB = PHPICK([0.03, 0.02, 0.05, 0.01]), dpH = PHPICK([0.27, 0.15, 0.4, 0.1]), b = dB / dpH;
    return PHD(2, `Adding ${dB} mol of NaOH to 1 L of buffer raises the pH by ${dpH}. What is the buffer capacity?`, b, [dpH / dB, dB * dpH, dB / (dpH * 2)], 'mol per L per pH unit',
      `Buffer capacity = change in base / change in pH = ${dB} / ${dpH} = ${fmtS(b)}.`, PHSL(117));
  },
  function phosphateRatio() {
    const pH = PHPICK([8, 7.4, 6.0, 7.0]), r = Math.pow(10, pH - 6.8);
    return PHD(2, `Phosphoric acid has pKa2 = 6.8. What is the ratio [HPO4 2-] / [H2PO4-] at pH ${pH}?`, r, [1 / r, pH / 6.8, r * 10], '',
      `pH = pKa2 + log ([HPO4 2-]/[H2PO4-]), so the ratio = 10^(${pH} - 6.8) = ${fmtS(r)}.`, PHSL(102));
  },
  function vaporDrop() {
    const w = PHPICK([20, 50, 100, 10]), xs = (w / 180) / (1000 / 18 + w / 180), dp = 23.77 * xs;
    return PHD(3, `At 25 C, pure water has a vapor pressure of 23.77 mm Hg. What is the vapor pressure lowering when ${w} g of dextrose (MW 180) is dissolved in 1000 g of water? (MW water = 18)`, dp, [23.77 * (w / 180) / (1000 / 18), 23.77 - dp, xs], 'mm Hg',
      `Moles dextrose = ${fmtS(w / 180)}. Moles water = 55.6. Mole fraction of solute = ${fmtS(xs)}. Lowering = X x 23.77 = ${fmtS(dp)} mm Hg.`, PHISO(64));
  }
];
