/* PHAR 331 Pharmaceutics: PK concepts deck (Canvas file "7 PK concepts", syllabus Lecture 13, Exam 2),
   Modified release deck (Canvas file "19", syllabus Lecture 26, Final) and the Final Exam calculations key.
   PHB6 pharmacokinetic concepts, PHD4 modified release dosage forms. Slide numbers are PDF page numbers. */
const PEQ = (cat, t, d, q, a, w, e, n) => Q(cat, d, q, a, w, e, t, n);
const PEPK = n => 'Pharmacokinetic Concepts lecture (PHAR 331, 2026), slide ' + n;
const PEMR = n => 'Modified Release Systems lecture (PHAR 331, 2026), slide ' + n;
const PEFX = n => 'PHAR 331 Final exam (2026) calculations, question ' + n;

/* ===== Pharmacokinetic concepts (PHB6) ===== */
PEQ('PHB6', 'ADME', 1, 'What does ADME stand for?', 'Absorption, distribution, metabolism and excretion', ['Administration, dissolution, metabolism and elimination', 'Absorption, dosing, monitoring and excretion', 'Adherence, distribution, metabolism and efficacy'], 'It describes how a living organism processes a chemical such as a drug.', PEPK(2));
PEQ('PHB6', 'ADME', 1, 'How do the four ADME processes happen after a drug is given?', 'They all happen at the same time', ['One after the other, absorption first and excretion last', 'Only absorption and excretion overlap', 'Distribution only starts after metabolism has finished'], 'Absorption, distribution, metabolism and excretion overlap after administration.', PEPK(3));
PEQ('PHB6', 'ADME', 1, 'What does pharmacokinetics describe?', 'What the body does to the drug', ['What the drug does to the body', 'How a drug is made in the factory', 'How a drug is priced'], 'Pharmacodynamics is what the drug does to the body.', PEPK(3));
PEQ('PHB6', 'ADME', 2, 'What does ADME give information about?', 'When and where a drug is found in the body over time', ['Only the color and shape of the dosage form under normal conditions', 'Only the cost of therapy', 'Only the receptor the drug binds to'], 'It gives the temporal (when) and spatial (where) distribution of a drug.', PEPK(3));
PEQ('PHB6', 'Plasma concentration', 2, 'Why is the blood concentration (Cp) used to study a drug?', 'The concentration at the site of action is unlikely to be measurable, but blood is easy to sample', ['The site of action always has the same concentration as urine in most cases for most drugs at the usual dose', 'Blood concentrations never change with time', 'Blood is the only place where a drug acts'], 'Cp as a function of time can be measured, and tissue levels can be estimated from it.', PEPK(4));
PEQ('PHB6', 'Plasma concentration', 2, 'What is a plasma drug concentration usually reported as?', 'The total concentration, bound plus unbound', ['Only the unbound concentration', 'Only the protein-bound concentration for most drugs', 'Only the concentration in tissue'], 'It can be measured from serum or plasma.', PEPK(5));
PEQ('PHB6', 'Plasma concentration', 3, 'When do plasma concentrations match tissue concentrations well?', 'Once distribution equilibrium is reached', ['Immediately after an IV bolus', 'Only during the absorption phase', 'Never, because the two are unrelated at the usual dose'], 'This takes longer for poorly perfused tissues than for highly perfused ones.', PEPK(5));
PEQ('PHB6', 'Compartments', 2, 'What is a one-compartment model?', 'The body is one homogeneous compartment into which the drug distributes rapidly and evenly', ['The body is split into plasma and fat only', 'The drug stays in the stomach and never enters blood in most patients under normal conditions', 'Each organ is a separate compartment'], 'It is the simplest model of the body.', PEPK(6));
PEQ('PHB6', 'Compartments', 2, 'What makes up the peripheral compartment of a two-compartment model?', 'Poorly perfused tissues', ['Plasma and highly perfused tissues', 'The gut lumen only', 'The kidney only'], 'The central compartment is plasma and highly perfused tissues.', PEPK(6));
PEQ('PHB6', 'Plasma curves', 2, 'What two rate processes set the plasma concentration of a drug?', 'The rate it appears in plasma and the rate it is eliminated from plasma', ['The rate of tablet production and the rate of packaging', 'The rate of dissolution only', 'The rate of binding to a receptor and the rate of drug approval under normal conditions'], 'Appearance is often considered the absorption rate.', PEPK(7));
PEQ('PHB6', 'Absorption', 1, 'What does the rate of absorption describe?', 'How quickly the drug enters the bloodstream', ['How much of the dose enters the bloodstream', 'How quickly the drug leaves the body', 'How much drug binds to protein'], 'The extent describes how much of the dose enters.', PEPK(9));
PEQ('PHB6', 'Absorption', 2, 'For which route is the extent of absorption always 100%?', 'IV', ['Oral', 'Rectal', 'Transdermal'], 'All of an IV dose is placed directly in the blood.', PEPK(9));
PEQ('PHB6', 'Absorption', 2, 'What is the rate of input for an IV bolus?', 'Instantaneous', ['Slow and first order', 'Zero order and saturable', 'Dependent on gastric emptying'], 'For an IV infusion the input rate has to be considered.', PEPK(9));
PEQ('PHB6', 'Absorption', 2, 'Which factor affects both the rate and extent of absorption?', 'Route of administration, dosage form and drug properties, disease states, and food or drug interactions', ['Only the color of the tablet', 'Only the age of the pharmacist', 'Nothing, absorption is fixed for each drug in most cases for most drugs at the usual dose'], 'Absorption needs to be considered for every route except IV.', PEPK(9));
PEQ('PHB6', 'Passive absorption', 2, 'What kind of kinetics does passive diffusion absorption follow?', 'First order, because the rate is proportional to the concentration of dissolved non-ionized drug', ['Zero order, because the rate never changes for most drugs at the usual dose in most patients', 'Michaelis-Menten kinetics only', 'No kinetics, because it is random'], 'Most drugs are absorbed by passive diffusion down a concentration gradient.', PEPK(10));
PEQ('PHB6', 'Active absorption', 3, 'What is the absorption rate when carrier-mediated transport is saturated (Ca much larger than Km)?', 'It equals Vmax and is zero order', ['It is proportional to Ca and first order', 'It falls to zero', 'It is always faster than passive diffusion'], 'The transporter cannot move more drug per unit time.', PEPK(11));
PEQ('PHB6', 'Active absorption', 3, 'What is the absorption rate of a carrier-mediated drug when Ca is much smaller than Km?', 'It is first order', ['It is zero order', 'It is equal to Vmax', 'It cannot be predicted'], 'Rate is about (Vmax/Km) x Ca.', PEPK(11));
PEQ('PHB6', 'Cmax and tmax', 1, 'What is tmax?', 'The time it takes to reach Cmax', ['The maximum plasma concentration', 'The time for half the drug to be eliminated', 'The time to reach steady state'], 'Cmax is the peak concentration after an oral dose.', PEPK(12));
PEQ('PHB6', 'Cmax and tmax', 3, 'What is true at Cmax after an oral dose?', 'The absorption rate equals the elimination rate', ['Absorption has not started yet', 'Elimination has stopped', 'All of the dose has been eliminated at the usual dose'], 'Before Cmax, absorption is faster than elimination.', PEPK(12));
PEQ('PHB6', 'Bioavailability', 1, 'What is bioavailability (F)?', 'The fraction of the dose that reaches the systemic circulation intact', ['The fraction of the dose that is swallowed', 'The fraction of the dose that is excreted in urine in most patients under normal conditions', 'The time a drug stays in the body'], 'It is between 0 and 1.', PEPK(13));
PEQ('PHB6', 'Bioavailability', 2, 'What is the bioavailability after an IV dose?', '100%', ['50%', 'Between 0 and 1 depending on the formulation', 'It cannot be measured'], 'The whole dose reaches the systemic circulation.', PEPK(13));
PEQ('PHB6', 'Bioavailability', 2, 'What can lower bioavailability after extravascular dosing?', 'Incomplete absorption from the gut, first pass effects and the formulation', ['The route being IV', 'A high plasma protein level only', 'A low dose only'], 'Extravascular dosing gives 100% or less.', PEPK(13));
PEQ('PHB6', 'Distribution', 2, 'What does the rate of distribution mainly depend on?', 'The drug physicochemical properties, not its formulation', ['The tablet coating', 'The route of administration only', 'The brand name'], 'It can be estimated from Vd or Cp.', PEPK(15));
PEQ('PHB6', 'Distribution', 2, 'Which equation gives the volume of distribution?', 'Vd = X / Cp', ['Vd = Cp x X', 'Vd = CL / ke', 'Vd = F x CL'], 'X is the dose and Cp is the initial plasma concentration (total).', PEPK(15));
PEQ('PHB6', 'Clearance', 1, 'What does clearance (CL) describe?', 'The volume of plasma from which drug is removed per unit time', ['The amount of drug in the body', 'The time to reach steady state', 'The fraction of the dose absorbed'], 'Its units are volume per time, such as mL/min.', PEPK(17));
PEQ('PHB6', 'Clearance', 2, 'How is total clearance made up?', 'Excretion clearance plus metabolism clearance plus other routes', ['Only renal clearance', 'Only hepatic clearance', 'The average of renal and hepatic clearance'], 'CLtotal = CLexcretion + CLmetabolism + CLother.', PEPK(17));
PEQ('PHB6', 'Clearance', 3, 'Which equation gives hepatic clearance?', 'CLH = Q x ER', ['CLH = Vd x ke', 'CLH = F x D', 'CLH = Cp / X'], 'ER is the extraction ratio, (Ca - Cv) / Ca.', PEPK(17));
PEQ('PHB6', 'Elimination', 2, 'What is the elimination rate?', 'Clearance multiplied by the plasma concentration', ['Vd divided by the dose', 'The area under the curve', 'The half-life divided by two'], 'Rate of elimination = CL x Cp.', PEPK(18));
PEQ('PHB6', 'Elimination', 2, 'What does ke = 0.05 per hour mean?', 'The plasma concentration falls by 5% of its value each hour', ['The drug is fully eliminated in 5 hours', 'The half-life is 0.05 hours', 'The dose is 5% of the maximum'], 'ke is the fractional decrease in concentration per unit time.', PEPK(18));
PEQ('PHB6', 'Elimination', 2, 'Which two things decide how fast a drug is removed from plasma?', 'How well the body clears it (CL) and how much is in the plasma for the organ to clear (Vd)', ['The tablet color and the dose weight only', 'The route of administration and the brand', 'Only the patient age'], 'Elimination depends on CL and Vd, and ke = CL / Vd.', PEPK(18));
PEQ('PHB6', 'Half-life', 2, 'When is t1/2 reached?', 'When Ct has fallen to half of C0', ['When Ct is zero', 'When the drug reaches Cmax', 'When the dose is doubled'], 'Ct = C0 x e^(-ke x t).', PEPK(19));
PEQ('PHB6', 'AUC', 1, 'What does the area under the curve (AUC) measure?', 'The total body exposure to the drug', ['The peak concentration', 'The time to peak', 'The volume of distribution'], 'It is mass x time / volume.', PEPK(21));
PEQ('PHB6', 'AUC', 2, 'Which equation gives AUC?', 'AUC = F x D / CL', ['AUC = CL / (F x D)', 'AUC = Vd x ke', 'AUC = D x CL'], 'AUC depends on the amount reaching the circulation and on the clearance.', PEPK(21));
PEQ('PHB6', 'AUC', 2, 'What happens to AUC if clearance is doubled at the same dose and F?', 'It is cut in half', ['It doubles', 'It stays the same', 'It goes up four times'], 'AUC is inversely proportional to CL.', PEPK(21));
PEQ('PHB6', 'AUC', 3, 'How is absolute bioavailability found from AUC?', 'AUC of the oral dose divided by AUC of the IV dose, corrected for dose', ['AUC of the IV dose divided by AUC of the oral dose in most patients under normal conditions', 'Cmax of the oral dose divided by tmax', 'Vd divided by CL'], 'F = (AUC oral / AUC IV) x (Dose IV / Dose oral).', PEPK(22));
PEQ('PHB6', 'AUC', 2, 'What is relative bioavailability used for?', 'Comparing a test product with a standard, such as a generic against a brand', ['Comparing a drug with its own IV dose under normal conditions in most cases for most drugs', 'Finding the half-life', 'Finding the volume of distribution'], 'Absolute bioavailability compares with the same dose given IV.', PEPK(22));
PEQ('PHB6', 'PK-PD', 2, 'What is the minimum effective concentration (MEC)?', 'The minimum drug concentration needed for a pharmacological response', ['The concentration that causes toxicity in most cases for most drugs at the usual dose', 'The peak concentration', 'The concentration at steady state'], 'The therapeutic window lies between the MEC and the MTC.', PEPK(24));
PEQ('PHB6', 'PK-PD', 2, 'What is the therapeutic window?', 'The concentration range between the MEC and the minimum toxic concentration', ['The range between Cmax and tmax for most drugs at the usual dose in most patients', 'The time between two doses', 'The range between F and Vd'], 'A wider window relates to a safer drug.', PEPK(24));
PEQ('PHB6', 'PK-PD', 2, 'What is the duration of action?', 'The time the drug concentration stays above the MEC', ['The time from dosing until the MEC is reached at the usual dose', 'The time to reach Cmax', 'The time the drug is in the stomach'], 'The onset time is from dosing until the MEC is reached.', PEPK(24));
PEQ('PHB6', 'PK-PD', 2, 'What is the onset time?', 'The time from administration until the MEC is reached', ['The time the concentration stays above the MEC in most patients', 'The time to the toxic concentration', 'The time to full elimination'], 'The duration is the time above the MEC.', PEPK(24));
PEQ('PHB6', 'Multiple dosing', 2, 'What is the goal of a multiple dosing regimen?', 'To give drug at the same rate it is eliminated and keep the concentration therapeutic', ['To give the largest dose possible each time under normal conditions in most cases for most drugs', 'To reach the toxic range quickly', 'To give a new drug for each dose'], 'This keeps a constant plasma concentration over a long time.', PEPK(25));
PEQ('PHB6', 'Multiple dosing', 2, 'When is steady state reached in multiple dosing?', 'When Cmax and Cmin are the same after each dose', ['After the first dose only', 'When the drug is fully eliminated in most cases for most drugs', 'When the dose is stopped'], 'The plateau means input equals elimination over each interval.', PEPK(25));

/* ===== Modified release (PHD4) ===== */
PEQ('PHD4', 'Why modified release', 1, 'Why can a modified-release product help a patient who misses doses of an immediate-release drug every 4 hours?', 'It gives steadier drug levels with fewer doses a day', ['It makes the drug act faster than the immediate-release form', 'It removes the need for any dosing', 'It guarantees the drug is fully absorbed'], 'OxyContin is dosed twice a day and gives more stable pain control.', PEMR(8));
PEQ('PHD4', 'Definition', 1, 'What does a modified-release dosage form change?', 'The rate and/or time of drug release compared with an immediate-release product', ['Only the color of the product', 'Only the price of the product', 'The active ingredient into a different drug under normal conditions in most cases'], 'It uses formulation and/or product design.', PEMR(9));
PEQ('PHD4', 'Definition', 2, 'Which routes can use modified-release systems?', 'Oral, ocular, transdermal, vaginal and implantable', ['Only oral', 'Only injected in most cases for most drugs at the usual dose', 'Only inhaled'], 'They are not limited to tablets.', PEMR(9));
PEQ('PHD4', 'History', 2, 'What was the first generation modified-release product from Smith Kline and French in 1952?', 'Dexedrine (dextroamphetamine) for 12-hour delivery', ['OxyContin for twice-daily delivery for most drugs at the usual dose', 'Toprol XL for once-daily delivery', 'K-Tab for potassium replacement'], 'It was designed for 12 hours of delivery.', PEMR(10));
PEQ('PHD4', 'Extended release', 1, 'How is an extended-release (ER) dosage form designed to release drug?', 'Over an extended period, in a controlled manner, at a pre-determined rate', ['All at once right after swallowing at the usual dose in most patients under normal conditions', 'Only in the stomach', 'At random times'], 'The aim is to maintain therapeutic blood levels.', PEMR(13));
PEQ('PHD4', 'Extended release', 2, 'What do ER forms do to the peak and trough concentrations?', 'Lower the peaks and cut the fluctuation between peak and trough', ['Raise the peaks and widen the fluctuation in most patients under normal conditions', 'Remove the trough completely', 'Move the peak to before dosing'], 'This keeps levels inside the therapeutic window.', PEMR(13));
PEQ('PHD4', 'Extended release', 2, 'Which benefit do ER forms give for the toxicity side of the therapeutic window?', 'Lower Cmax, so fewer toxic concentrations', ['A higher Cmax, so a faster effect under normal conditions', 'A higher dose each time', 'A shorter duration of action'], 'The response is also kept for an extended period.', PEMR(13));
PEQ('PHD4', 'ER pros and cons', 2, 'Why is Toprol XL once daily useful for a hypertensive patient who often forgets doses?', 'One daily dose is easier to remember than three immediate-release doses', ['It works faster than the immediate-release tablet in most cases for most drugs', 'It can be crushed to adjust the dose', 'It has no side effects'], 'It improves adherence.', PEMR(14));
PEQ('PHD4', 'ER pros and cons', 2, 'What is the danger if a patient crushes an extended-release opioid tablet such as OxyContin?', 'The whole dose can be released at once, which can be toxic', ['The tablet becomes weaker and does nothing', 'The tablet turns into an immediate-release form with a lower dose', 'The drug is destroyed by the stomach'], 'This is called dose dumping.', PEMR(14));
PEQ('PHD4', 'ER candidates', 2, 'Which drug is a good candidate for an ER form?', 'One with a reasonable aqueous solubility, uniform GI absorption and a wide therapeutic index', ['One with very rapid absorption and excretion for most drugs at the usual dose in most patients', 'One needed for a single acute dose', 'One with a narrow therapeutic index'], 'It should also be given in relatively small doses.', PEMR(15));
PEQ('PHD4', 'ER candidates', 2, 'Which condition suits an ER product?', 'A chronic condition', ['An acute condition needing fast relief', 'A one-time emergency', 'Any condition, with no limits'], 'ER forms are used for chronic rather than acute conditions.', PEMR(15));
PEQ('PHD4', 'ER candidates', 3, 'Why are drugs given in large doses poor candidates for ER forms?', 'The dose would be too big to fit in one dosage unit', ['Large doses always cause toxicity at the usual dose in most patients', 'Large doses dissolve too fast', 'Large doses are never absorbed'], 'ER drugs should be given in relatively small doses.', PEMR(15));
PEQ('PHD4', 'ER mechanisms', 1, 'Which are the main mechanisms used for ER drug dosage forms?', 'Dissolution controlled, diffusion controlled and other mechanisms', ['Only dissolution controlled in most patients under normal conditions', 'Only osmotic', 'Only enteric coating'], 'They can combine IR and ER in the same dosage form.', PEMR(18));
PEQ('PHD4', 'ER mechanisms', 2, 'What is the rate-controlling step in dissolution-controlled release?', 'Dissolution of the polymeric membrane or matrix', ['Diffusion of dissolved drug through a membrane', 'Pumping of drug through a hole', 'Exchange of ions on a resin'], 'The two types are membrane dissolution and matrix dissolution.', PEMR(19));
PEQ('PHD4', 'ER mechanisms', 2, 'What is the rate-controlling step in diffusion-controlled release?', 'Diffusion of dissolved drug through a polymeric membrane or matrix', ['Dissolution of the polymer coat', 'Osmotic pressure', 'Gastric emptying'], 'The two types are reservoir systems and monolithic devices.', PEMR(20));
PEQ('PHD4', 'ER mechanisms', 2, 'What are the two types of diffusion-controlled systems?', 'Reservoir systems and monolithic devices', ['Membrane and matrix dissolution', 'Resin and osmotic systems', 'Enteric and delayed systems'], 'In a reservoir the drug core is surrounded by a membrane.', PEMR(20));
PEQ('PHD4', 'ER mechanisms', 3, 'In a monolithic diffusion device, how do pores form in the matrix?', 'By dissolution and diffusion of the drug out of the matrix', ['By heat from the stomach', 'By bacteria in the colon', 'By crushing the tablet'], 'The drug is dispersed in a polymer matrix.', PEMR(20));
PEQ('PHD4', 'Complex formation', 2, 'How does complex formation give extended release?', 'The drug forms a complex that is only slowly soluble in body fluids', ['The drug forms a gas that escapes slowly', 'The drug is destroyed and remade', 'The drug is bound to a tablet coat that never dissolves'], 'The slow dissolution of the complex slows the release.', PEMR(21));
PEQ('PHD4', 'Ion-exchange resins', 2, 'What is an ion-exchange resin system?', 'A drug bound to an acid or base resin, which releases drug in exchange for cations or anions', ['A drug dissolved in a waxy matrix with no resin', 'A drug in a tablet pumped out through a laser hole', 'A drug in a gelatin shell'], 'The complex can be made into particles or beads and coated.', PEMR(21));
PEQ('PHD4', 'Ion-exchange resins', 3, 'What do ion-exchange resin release rates depend on?', 'The pH and the resin used', ['Only the tablet weight', 'Only the temperature of the room', 'Only the color of the beads'], 'The resins are copolymers of polystyrene.', PEMR(21));
PEQ('PHD4', 'Osmotic systems', 2, 'How does an osmotic ER tablet release drug?', 'Water enters through a semipermeable membrane and pressure pumps the drug out of a hole', ['The tablet dissolves in the stomach acid', 'The drug diffuses out of a wax matrix', 'A resin swaps ions with the gut fluid'], 'Membranes include polyvinyl chloride and ethyl cellulose.', PEMR(22));
PEQ('PHD4', 'Osmotic systems', 3, 'What drives drug release from an osmotic system?', 'Osmotic pressure', ['Gastric pH', 'Intestinal enzymes', 'Tablet crushing'], 'The pressure rises as water enters.', PEMR(22));
PEQ('PHD4', 'Delayed release', 1, 'How is a delayed-release (DR) dosage form designed to release drug?', 'At a time other than promptly after administration', ['Slowly over 12 to 24 hours at a constant rate', 'All at once in the mouth', 'Only after the patient takes a second tablet'], 'The delay can be time-based or based on conditions such as GI pH or enzymes.', PEMR(24));
PEQ('PHD4', 'Delayed release', 2, 'Why use a delayed-release form?', 'For drugs destroyed by stomach acid, to reduce gastric distress, or when absorption is better in the intestine', ['To make a drug act faster in the stomach', 'To raise the Cmax', 'To avoid any absorption'], 'Enteric coatings protect the drug in the stomach.', PEMR(24));
PEQ('PHD4', 'Delayed release', 2, 'Where does an enteric-coated product usually release the drug?', 'In the small intestine', ['In the mouth', 'In the stomach in most patients', 'In the rectum'], 'It passes through the stomach unaltered.', PEMR(24));
PEQ('PHD4', 'Counseling', 2, 'What should a patient know about the timing of a modified-release product?', 'The therapeutic effect may be delayed', ['It works faster than an immediate-release product', 'It can be taken any time because it is absorbed instantly', 'It does not need to be taken on a schedule'], 'Counsel on appropriate timing.', PEMR(26));
PEQ('PHD4', 'Counseling', 3, 'Why may two modified-release mechanisms behave differently in the body?', 'Their bioavailability can differ', ['They always have the same bioavailability', 'They use different active drugs', 'One of them is not absorbed'], 'Bioavailability differs between modified-release mechanisms.', PEMR(26));
PEQ('PHD4', 'Calculations', 1, 'A patient is ordered Xanax 2 mg by mouth daily and the pharmacy supplies 1 mg tablets. How many tablets per dose?', '2 tablets', ['1 tablet', '3 tablets', '4 tablets'], '2 mg / 1 mg per tablet = 2 tablets.', PEMR(2));
PEQ('PHD4', 'Calculations', 1, 'A patient is ordered 37.5 mg of dothiepin and 75 mg tablets are available. How many tablets are given?', 'Half a tablet', ['One tablet', 'Two tablets', 'A quarter of a tablet'], '37.5 / 75 = 0.5.', PEMR(3));
PEQ('PHD4', 'Calculations', 2, 'K-TAB has 750 mg KCl per tablet (MW 74.5, 1 mEq per mmol). How many mEq are in one tablet?', 'About 10 mEq', ['About 100 mEq', 'About 1 mEq', 'About 750 mEq'], '750 mg / 74.5 mg per mEq = 10.07 mEq. Three tablets a day give about 30 mEq.', PEMR(30));

/* ===== Final exam math in the compounding lab ===== */
{
  LAB_GENS.ph331.push(
    function pxOsmFromMeq() {
      const s = PHPICK(['potassium acetate', 'sodium acetate', 'potassium chloride', 'sodium chloride']), c = PHPICK([1, 2, 4]), o = c * 1000 * 2;
      return PHD(2, `A ${s} injection contains ${c} mEq/mL. What is its osmolarity in mOsm/L? (Both ions are monovalent and the salt dissociates fully.)`, o, [c * 1000, c * 4000, c * 2], 'mOsm/L',
        `${c} mEq/mL = ${c * 1000} mEq/L. A monovalent salt gives ${c * 1000} mmol/L, and 2 particles each: ${c * 1000} x 2 = ${o} mOsm/L.`, PEFX(9));
    },
    function pxFirstPass3() {
      const dose = PHPICK([200, 400, 100]), fa = PHPICK([0.65, 0.8, 0.5]), gw = PHPICK([0.25, 0.2, 0.3]), hep = PHPICK([0.7, 0.6, 0.5]);
      const r = dose * fa * (1 - gw) * (1 - hep);
      return PHD(3, `An oral dose of ${dose} mg has ${fa * 100}% dissolved and absorbed. ${gw * 100}% of that is lost to gut wall metabolism, then ${hep * 100}% of what reaches the liver is lost to hepatic metabolism. How many mg reach the systemic circulation?`, r, [dose * fa * (1 - gw), dose * fa * gw * hep, dose * (1 - hep)], 'mg',
        `${dose} x ${fa} = ${fmtS(dose * fa)} mg. x (1 - ${gw}) = ${fmtS(dose * fa * (1 - gw))} mg. x (1 - ${hep}) = ${fmtS(r)} mg.`, PEFX(17));
    },
    function pxAlligWater() {
      const s = PHPICK([65, 60, 70]), t = PHPICK([45, 40, 30]), m = PHPICK([1200, 900, 600]), w = m * (s - t) / t;
      return PHD(3, `A capsule content weighing ${m} g is ${s}% w/w. How many grams of water must be added to make it ${t}% w/w? (Use alligation with water at 0%.)`, w, [m * t / (s - t), m * (s - t) / s, m - m * t / s], 'g',
        `Alligation: ${t} parts of the ${s}% product to ${s - t} parts water. ${m} g x ${s - t} / ${t} = ${fmtS(w)} g.`, PEFX(24));
    },
    function pxDaysSupply() {
      const mg = PHPICK([500, 250, 400]), n = PHPICK([4, 3, 2]), days = PHPICK([10, 7, 14]), per = PHPICK([5, 5, 5]), conc = mg, x = mg * n * days / conc * per;
      return PHD(2, `A patient takes ${mg} mg ${n} times a day for ${days} days. The suspension is ${conc} mg/${per} mL. How many mL must be dispensed?`, x, [x / days, x * 2, mg * n * days], 'mL',
        `${mg} x ${n} x ${days} = ${mg * n * days} mg. ${mg * n * days} mg x ${per} mL / ${conc} mg = ${fmtS(x)} mL.`, PEFX(25));
    },
    function pxUnitsPerKg() {
      const lb = PHPICK([160, 176, 132]), u = PHPICK([50, 60, 80]), conc = PHPICK([2000, 3000, 4000, 10000]), kg = lb / 2.2, tot = kg * u, v = tot / conc;
      return PHD(3, `A ${lb} lb patient needs ${u} units/kg of heparin. How many mL are drawn from a vial labeled ${conc} units/mL?`, v, [lb * u / conc, tot * conc, kg / conc], 'mL',
        `${lb} / 2.2 = ${fmtS(kg)} kg. ${fmtS(kg)} x ${u} = ${fmtS(tot)} units. ${fmtS(tot)} / ${conc} = ${fmtS(v)} mL.`, PEFX(28));
    },
    function pxBatchMass() {
      const a = PHPICK([7.5, 5, 10]), vol = PHPICK([0.6, 0.5, 0.4]), n = PHPICK([5000, 2000, 1000]), g = a * 2 * vol * n / 1000;
      return PHD(3, `A product has ${a} mg of active per 0.5 mL. How many grams of active are needed for ${n} doses of ${vol} mL?`, g, [a * vol * n / 1000, g * 1000, a * 2 * n / 1000], 'g',
        `${a} mg per 0.5 mL = ${a * 2} mg/mL. ${n} x ${vol} = ${n * vol} mL. ${a * 2} x ${n * vol} = ${fmtS(g * 1000)} mg = ${fmtS(g)} g.`, PEFX(29));
    },
    function pxCourseVolume() {
      const per = PHPICK([2.5, 2, 1.5]), doses = PHPICK([5, 4, 6]), pc = PHPICK([1.25, 1, 2.5]), pv = 0.5, tot = per * doses, v = tot / pc * pv;
      return PHD(2, `A treatment course is ${doses} injections of ${per} IU each. The product is ${pc} IU per ${pv} mL. How many mL are needed for the whole course?`, v, [tot / pc, per / pc * pv, tot * pc * pv], 'mL',
        `${per} x ${doses} = ${fmtS(tot)} IU. ${fmtS(tot)} IU x ${pv} mL / ${pc} IU = ${fmtS(v)} mL.`, PEFX(30));
    },
    function pxDropDose() {
      const pct = PHPICK([0.5, 1, 0.25]), dpm = PHPICK([20, 15, 25]), mgml = pct * 10, x = mgml / dpm;
      return PHD(2, `An ophthalmic solution is ${pct}% w/v and the dropper gives ${dpm} drops/mL. How many mg of drug are in one drop?`, x, [mgml, x * 10, pct / dpm], 'mg',
        `${pct}% w/v = ${mgml} mg/mL. ${mgml} mg / ${dpm} drops = ${fmtS(x)} mg per drop.`, PEFX(31));
    },
    function pxTriturate() {
      const d = PHPICK([12.5, 10, 5]), cap = PHPICK([50, 40, 25]), c = PHPICK([0.5, 0.25, 1]), tot = d / (c / 100), dil = tot - cap;
      return PHD(3, `You need a powder with ${c} mg drug per 100 mg. You will use one capsule that holds ${d} mg drug in ${cap} mg of content. How many mg of diluent must be added to the capsule content?`, dil, [tot, d / c * 10, tot + cap], 'mg',
        `Total powder = ${d} / (${c} / 100) = ${fmtS(tot)} mg. Subtract the ${cap} mg of capsule content: ${fmtS(tot)} - ${cap} = ${fmtS(dil)} mg.`, PEFX(32));
    },
    function pxPetDose() {
      const lb = PHPICK([11, 22, 33, 44]), dose = PHPICK([0.5, 0.25, 1]), kg = lb / 2.2, x = kg * dose;
      return PHD(1, `A dog weighing ${lb} lb needs ${dose} mg/kg per dose. How many mg per dose? (1 kg = 2.2 lb)`, x, [lb * dose, lb / dose, kg / dose], 'mg',
        `${lb} / 2.2 = ${fmtS(kg)} kg. ${fmtS(kg)} x ${dose} = ${fmtS(x)} mg.`, PEFX(35));
    },
    function pxSuppBatch() {
      const n = PHPICK([30, 24, 20]), loose = PHPICK([1200, 600, 900]), t1 = PHPICK([6000, 4500]), t2 = PHPICK([2700, 3000]), base = PHPICK([56000, 40000, 48000]), tot = loose + t1 + t2 + base, each = tot / n;
      return PHD(3, `A batch of ${n} suppositories uses ${loose} mg of loose active drug, two crushed tablets weighing ${t1} mg and ${t2} mg in total (the whole tablet mass is added), and ${base} mg of base. What is the average mass of one suppository in mg?`, each, [tot / (n + 1), (tot - base) / n, base / n], 'mg',
        `Total = ${loose} + ${t1} + ${t2} + ${base} = ${tot} mg. ${tot} / ${n} = ${fmtS(each)} mg each.`, PEFX(39));
    },
    function pxCostDiff() {
      const ir = PHPICK([7.52, 6.4]), er = PHPICK([15.52, 13.9]), pd = 3, days = 30, c1 = ir / 100 * pd * days, c2 = er / 100 * days;
      return PHD(2, `Verapamil 80 mg IR tablets are taken ${pd} times a day and cost $${ir}/100 tablets. Verapamil 240 mg ER capsules are taken once daily and cost $${er}/100 capsules. What is the cost difference (IR minus ER) over ${days} days in dollars?`, c1 - c2, [c2, c1 + c2, (c1 - c2) * 3], '$',
        `IR: ${pd * days} tablets x $${ir}/100 = $${fmtS(c1)}. ER: ${days} capsules x $${er}/100 = $${fmtS(c2)}. Difference = $${fmtS(c1 - c2)}.`, PEMR(31));
    },
    function pxKTab() {
      const mg = PHPICK([750, 600, 500]), n = PHPICK([3, 2, 4]), mw = 74.5, meq = mg / mw * n;
      return PHD(2, `A slow-release potassium chloride tablet holds ${mg} mg of KCl (MW 74.5). How many mEq of KCl are given by ${n} tablets a day?`, meq, [mg * n / 1000, mg / mw, meq * 2], 'mEq',
        `${mg} / 74.5 = ${fmtS(mg / mw)} mEq per tablet. x ${n} = ${fmtS(meq)} mEq.`, PEMR(30));
    },
    function pxPKAuc() {
      const f = PHPICK([0.8, 0.5, 0.65]), d = PHPICK([200, 100, 400]), cl = PHPICK([10, 5, 20]), a = f * d / cl;
      return PHD(2, `A ${d} mg oral dose has bioavailability ${f}. Total clearance is ${cl} L/h. What is the AUC in mg*h/L?`, a, [d / cl, f * cl / d, d * cl * f], 'mg*h/L',
        `AUC = F x D / CL = ${f} x ${d} / ${cl} = ${fmtS(a)} mg*h/L.`, PEPK(21));
    },
    function pxRelativeF() {
      const a1 = PHPICK([40, 60, 30]), a2 = PHPICK([50, 80, 45]), r = a1 / a2 * 100;
      return PHD(2, `A generic tablet gives an AUC of ${a1} mg*h/L and the brand tablet gives ${a2} mg*h/L at the same dose. What is the relative bioavailability of the generic in %?`, r, [a2 / a1 * 100, a1 * a2 / 100, r / 100], '%',
        `Fr = AUC test / AUC reference x 100 = ${a1} / ${a2} x 100 = ${fmtS(r)}%.`, PEPK(22));
    },
    function pxElimRate() {
      const cl = PHPICK([5, 8, 12]), cp = PHPICK([2, 4, 6]), r = cl * cp;
      return PHD(1, `A drug has a clearance of ${cl} L/h and a plasma concentration of ${cp} mg/L. What is its rate of elimination in mg/h?`, r, [cl / cp, cp / cl, r * 1000], 'mg/h',
        `Rate of elimination = CL x Cp = ${cl} x ${cp} = ${r} mg/h.`, PEPK(18));
    }
  );
}
