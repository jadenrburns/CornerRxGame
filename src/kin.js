/* PHAR 432 Clinical Pharmacokinetics (Fall 2026): final review.
   Category KIN ("Kinetics"): the select-all-that-apply and true/false items from Exams 1, 2 and 3, using the
   instructor's keys. No timer on these cards (see timerOn in game.js).
   The math problems from the same exams are in the compounding lab (LAB_GENS.exam, bottom of this file).
   True/false cards keep True first, False second (fixed: true). */
const KS = (t, d, q, right, wrong, e, s) => BANK.push({ c: 'KIN', d, q: 'Select all that are true. ' + q, a: right[0], as: right, w: wrong, ms: true, e, t, s });
const KT = (t, d, q, truth, e, s) => BANK.push({ c: 'KIN', d, q: 'True or false: ' + q, a: truth ? 'True' : 'False', w: [truth ? 'False' : 'True'], fixed: true, e, t, s });
const K1 = (n) => 'PHAR 432 Exam 1 (2026), question ' + n, K2 = (n) => 'PHAR 432 Exam 2 (2026), question ' + n, K3 = (n) => 'PHAR 432 Exam 3 (2026), question ' + n;

/* ================= Exam 1: distribution, clearance, compartments ================= */
KS('Exam 1', 2, 'Cyclosporine follows first-order kinetics. Its volume of distribution is 250 L and its unbound fraction in plasma (fu) is 0.4.',
  ['The unbound fraction in tissues is less than in plasma (fu is greater than ft).', 'When the dose is doubled, the rate of elimination (dA/dt) at time 0 is doubled.'],
  ['After an IV dose of 10 mg, the initial plasma concentration is 0.04 g/mL.', 'The unbound concentration in tissues is always less than the unbound concentration in plasma.'],
  'A volume of 250 L means the drug is mostly in tissues, so ft is smaller than fu. 10 mg / 250 L = 0.04 mg/L, not 0.04 g/mL. At distribution equilibrium the unbound concentration is the same in tissue and plasma. For first-order elimination dA/dt = -k x A, so doubling the amount doubles the rate.', K1('1a'));
KS('Exam 1', 2, 'Maraviroc has a clearance of 0.01 L/min/kg, a volume of distribution of 2.6 L/kg and an unbound fraction in plasma of 0.24.',
  ['In an average subject the half-life is about 3 hours.', 'After a 4 mg/kg dose the AUC is about 0.4 mg*min/mL.'],
  ['At a plasma concentration of 1 mg/L the free concentration is 24 ng/mL.', 'If clearance rises to 0.05 L/min/kg because of a change in metabolism, the volume of distribution also rises to 5.6 L/kg.'],
  't1/2 = 0.693 x 2.6 / 0.01 = 180 min = 3 h. AUC = dose / CL = 4 / 0.01 = 400 mg*min/L = 0.4 mg*min/mL. Free concentration = 0.24 x 1 mg/L = 0.24 mg/L = 240 ng/mL. Clearance and volume are independent of each other, so a change in metabolism does not change V.', K1('1b'));
KS('Exam 1', 1, 'Clearance is a primary pharmacokinetic parameter. Which statements about clearance are true?',
  ['A large hepatic clearance indicates that the drug has a high hepatic extraction ratio.', 'Total clearance estimated from AUC is the sum of the individual organ clearances.'],
  ['A drug that is completely excreted unchanged in the urine has a high renal extraction ratio.', 'Clearance depends on the volume of distribution.'],
  'ER = CL / Q, so a large CL means a high ER. Total CL = CLH + CLR + other organs. Having fe = 1 only says the kidney is the only route; it does not say renal clearance is fast. CL and V are independent parameters.', K1('1c'));
KT('Exam 1', 2, 'Assuming no change in blood pH, alkalinizing the urine from pH 7.4 to 9.4 will facilitate the urinary excretion of a weak acid drug (pKa 6.4).', true,
  'At higher pH a weak acid is more ionized, and ionized drug is not reabsorbed, so more is excreted.', K1('2a'));
KT('Exam 1', 2, 'Drugs that are extensively bound to plasma protein (fu less than 0.1) have restricted volumes of distribution (V less than 20 L).', false,
  'V = Vp + Vt x fu/ft, so the tissue binding (ft) matters too. A drug with low fu can still have a large V if it is bound even more tightly in tissues.', K1('2b'));
KT('Exam 1', 2, 'For a drug that follows two-compartment kinetics, it is reasonable to represent elimination as occurring only from the central compartment.', true,
  'The central compartment holds the highly perfused organs (liver, kidney) that clear the drug.', K1('2c i'));
KT('Exam 1', 2, 'For a two-compartment drug, the absolute value of alpha is always greater than beta.', true,
  'Alpha is the fast distribution phase and beta the slower terminal phase, so alpha is always the larger rate constant.', K1('2c ii'));
KT('Exam 1', 1, 'For a drug that follows a one-compartment model, concentrations in plasma and tissues distribute instantaneously.', true,
  'The one-compartment model treats the body as one well-mixed unit, so distribution is assumed to be instant.', K1('2d'));
KT('Exam 1', 2, 'Glomerular filtration is an inefficient process of drug removal in the kidney.', true,
  'At best (fu = 1) filtration clearance is about 10% of the maximum renal clearance, which is renal blood flow. Secretion is the more efficient route.', K1('2e'));
KT('Exam 1', 1, 'When drug elimination follows first-order kinetics, the elimination rate is independent of the drug concentration.', false,
  'First order means the rate depends on concentration: dA/dt = -k x A and dC/dt = -k x C. The fraction eliminated per time is what stays constant.', K1('2f'));
KT('Exam 1', 3, 'A drug binds only to albumin and circulates at 10 nM. A 20% decrease in the albumin concentration will increase the free fraction (fu).', false,
  'Circulating albumin is in the high micromolar range, far above 10 nM of drug. A 20% drop still leaves plenty of albumin, so fu does not change.', K1('2g'));

/* ================= Exam 2: absorption, infusion, multiple dosing ================= */
KS('Exam 2', 3, 'Which statements about absorption and bioavailability of orally administered medications are correct?',
  ['For a drug absorbed mainly in the duodenum, slowed gastric emptying will slow the rate of absorption but may not change the extent.', 'Acid-suppressing drugs like omeprazole are more likely to reduce the solubility of weak bases than of weak acids.'],
  ['For a low ER drug, bioavailability is very sensitive to decreases in CLint.', 'A drug with high biliary excretion will have an Fabs below 1.'],
  'Slower gastric emptying delays arrival at the duodenum, which lowers the rate but not necessarily the extent. Weak bases are ionized (more soluble) at low pH, so raising the pH hurts them most. Bioavailability of a low ER drug is not sensitive to CLint (FH is near 1). Biliary excretion happens after absorption, so it does not lower Fabs.', K2('1a'));
KS('Exam 2', 2, 'Which statements about the pharmacokinetics of a single oral dose are correct?',
  ['An extended-release product with ka less than k and the same F gives the same AUC as the immediate-release product at the same dose.', 'The rate of absorption into the body depends on the amount of drug at the absorption site.'],
  ['Doubling the dose will double Cmax and tmax.', 'Cmax is reached when the amount of drug in the body equals the amount at the absorption site.'],
  'AUC = F x D / CL, so it depends on F, dose and CL, not on ka. Rate in = ka x Aa, the amount at the site. Doubling the dose doubles Cmax but tmax does not change. Cmax happens when the rate of absorption equals the rate of elimination.', K2('1b'));
KS('Exam 2', 2, 'Which statements about constant-rate infusion are correct?',
  ['The rate of drug going into the body is assumed to be a zero-order process.'],
  ['The time to reach steady state decreases when the infusion rate increases.', 'If the half-life is 5 hours, the concentration after 10 hours of infusion is Css/4.', 'If the volume of distribution increases, Css decreases.'],
  'The time to steady state depends only on the half-life. After 2 half-lives the concentration is 75% of Css (1 - 0.25), not 25%. Css = R0 / CL, so volume does not change it.', K2('1c'));
KS('Exam 2', 2, 'Which statements about multiple-dose regimens are correct?',
  ['The greater the fraction of drug lost in one interval, the smaller the accumulation.', 'Changing from 400 mg every 6 hours to 800 mg every 12 hours does not change the average steady-state concentration.', 'At steady state, the amount of drug eliminated during one dosing interval equals the dose.'],
  ['An increase in ka will increase the average steady-state concentration.'],
  'Accumulation = 1 / fraction lost. Cavg = F x D / (CL x tau), and D/tau is the same for both regimens. At steady state, in equals out over one interval. Cavg does not depend on ka.', K2('1d'));
KT('Exam 2', 2, 'Giving a drug as a constant-rate infusion (100 mg/hr) reaches steady state sooner than giving it as a multiple-dose regimen (400 mg every 4 hours).', false,
  'Time to steady state depends only on the half-life, not on how the drug is given.', K2('2a'));
KT('Exam 2', 3, 'A drug is given every 12 hours. After the 8th dose, two concentrations are measured in the same interval: 35 mg/L at 85 hours and 20 mg/L at 95 hours. Based on these, steady state has been reached.', true,
  'k = ln(35/20) / 10 h = 0.056 per hour, so t1/2 = 12.4 h. Steady state takes 4 to 6 half-lives, about 50 to 74 h. The 85 and 95 h samples are past that.', K2('2b'));
KT('Exam 2', 3, 'After a single oral dose, if the terminal slope is different from the slope after an IV dose, the terminal phase reflects absorption (ka) rather than elimination (k).', true,
  'That is flip-flop kinetics: when ka is smaller than k, the slowest process (absorption) sets the terminal slope.', K2('2c'));
KT('Exam 2', 1, 'After a single oral dose, increasing ka will increase Cmax and increase tmax.', false,
  'A faster ka raises Cmax but makes tmax earlier (shorter).', K2('2d'));
KT('Exam 2', 2, 'For an IV bolus regimen, the AUC over one dosing interval at steady state equals the AUC from zero to infinity after a single dose.', true,
  'Both equal D / CL (for first-order drugs).', K2('2e'));
KT('Exam 2', 3, 'After a single 500 mg IV bolus the concentrations are 100, 50, 25, 12.5, 6.25 and 3.125 mg/L at 0, 2, 4, 6, 8 and 10 hours. A patient on 500 mg IV every 4 hours will have a concentration of 25 mg/L 6 hours after starting.', false,
  'Use superposition. At 6 hours dose 1 contributes 12.5 mg/L and dose 2 (given at 4 h, 2 hours earlier) contributes 50 mg/L. The total is 62.5 mg/L.', K2('2f'));
KT('Exam 2', 3, 'A loading dose is given at the same time as a continuous infusion starts. It is too high and gives a concentration of 3 x Css. The concentration will fall back to Css after 4 to 6 half-lives of the infusion.', true,
  'The extra drug is eliminated first order, so the excess decays away in 4 to 6 half-lives and the infusion keeps the concentration at Css.', K2('2g'));
KT('Exam 2', 2, 'Compared with a strict every-12-hour schedule, taking a drug twice daily at 7 AM and 5 PM gives higher maximum concentrations and lower minimum concentrations.', true,
  'The 10 hour gap and 14 hour gap are uneven. The long overnight gap lets the level fall lower, and the short gap stacks doses, so peaks are higher and troughs lower.', K2('2h'));

/* ================= Exam 3: transporters, nonlinearity, metabolites, biologics ================= */
KS('Exam 3', 2, 'Which statements about drug transporters in renal clearance are true?',
  ['For renally eliminated drugs, most undergo net secretion.', 'Renal secretion often involves an uptake transporter on the basolateral side and an efflux transporter on the apical side.', 'Transporters do not contribute to filtration clearance.'],
  ['Renal reabsorption does not depend on transporters.'],
  'Secretion pairs a basolateral uptake transporter (such as OCT2) with an apical efflux transporter (such as MATE). Filtration is passive. Reabsorption can use transporters too.', K3('1a'));
KS('Exam 3', 3, 'A single 150 mg oral dose of a drug gives an AUC of 9 mg*hr/L. Which statements are true after a 300 mg dose?',
  ['If no process is saturated (linear kinetics), the AUC will be 18 mg*hr/L.', 'Saturation of drug dissolution would give an AUC of less than 18 mg*hr/L.'],
  ['For a low ER drug cleared mainly by hepatic metabolism, saturating the metabolizing enzymes would give an AUC of less than 18 mg*hr/L.', 'Saturation of plasma protein binding for a high ER drug would give an AUC equal to 18 mg*hr/L.'],
  'Linear: AUC doubles with dose. Saturated dissolution means less is absorbed, so AUC is below 18. Saturated metabolism lowers clearance, so AUC is above 18. For an oral high ER drug, a higher unbound fraction lowers FH, so AUC is not simply 18.', K3('1b'));
KS('Exam 3', 3, 'A drug is given as multiple doses and has an active metabolite that is formation-rate limited (k is less than k(m)). No loading dose is given. Which statement is true?',
  ['The time to reach the maximal effect depends on the half-life of the parent drug.'],
  ['When the regimen is stopped, the metabolite declines with its own elimination half-life.', 'The metabolite reaches steady state much sooner than the parent drug.', 'The time to maximal effect depends only on the half-life of the metabolite.'],
  'For a formation-rate limited metabolite, the parent rate constant sets how fast things change, and the metabolite declines at the parent k. The metabolite cannot reach steady state before the parent drug, and its time course follows the half-life of the parent drug.', K3('1c'));
KS('Exam 3', 2, 'Which statements about antibody-based therapeutics are true?',
  ['Clearance of antibodies depends on target-mediated disposition.', 'Volumes of distribution of antibody drugs are more restricted than those of small molecules.', 'Pegylation of antibody drugs can prolong their half-life.'],
  ['Disease progression will not affect the pharmacokinetics of antibody drugs.'],
  'Binding to the target can itself clear the antibody, large size limits distribution, and pegylation reduces clearance. Disease changes target amount, so PK can change as the disease progresses.', K3('1d'));
KS('Exam 3', 3, 'The half-life of a drug is seen to decrease as the dose is increased. Saturation of which process could explain this?',
  ['Reabsorption transporters in the kidney.', 'Tissue protein binding.'],
  ['P-gp on the luminal surface of the intestinal cells.', 'Biliary efflux transporters in the liver.'],
  'Saturating reabsorption raises CL (V same), so t1/2 falls. Saturating tissue binding lowers V (CL same), so t1/2 falls. Saturating intestinal P-gp raises F only (CL and V same, t1/2 same). Saturating biliary efflux lowers CL, so t1/2 rises.', K3('7'));
KT('Exam 3', 2, 'Small molecules with protein-like parts (for example valganciclovir) have better bioavailability because of uptake transporters in the intestine.', true,
  'Valganciclovir looks like a peptide, so intestinal peptide uptake transporters carry it in.', K3('2a'));
KT('Exam 3', 1, 'Efflux transporters at the blood-brain barrier limit drug accumulation in the brain (for example loperamide).', true,
  'P-gp pumps loperamide back out of the brain endothelium, which is why it does not cause central opioid effects at normal doses.', K3('2b'));
KT('Exam 3', 3, 'A drug is a substrate of both intestinal P-gp and CYP3A4. A selective P-gp inhibitor can raise oral bioavailability only by reducing efflux. It cannot change the fraction metabolized by intestinal CYP3A4 unless it also directly inhibits the enzyme.', false,
  'Efflux returns drug to the gut lumen so it gets repeated chances to be metabolized. Blocking P-gp cuts those repeat cycles, so it also reduces CYP3A4 metabolism indirectly.', K3('2c'));
KT('Exam 3', 2, 'For a drug with capacity-limited elimination (Michaelis-Menten), the maximum rate of elimination is Vmax, which occurs at the concentration Km.', false,
  'Vmax is the maximum rate, reached when the enzyme is saturated. At the concentration Km the rate is only half of Vmax.', K3('2d'));
KT('Exam 3', 2, 'For a drug with Michaelis-Menten elimination, clearance increases as the concentration increases.', false,
  'CL = Vmax / (Km + C), so clearance falls as the concentration rises and the enzyme saturates.', K3('2e'));
KT('Exam 3', 1, 'Carbamazepine auto-induces its own metabolism, so its apparent half-life decreases over the first several weeks of multiple dosing.', true,
  'Induction raises CL, and t1/2 = 0.693 x V / CL, so the half-life falls.', K3('2f'));
KT('Exam 3', 2, 'For drugs whose active metabolite has equal potency, the efficacy can be attributed equally to the parent and the metabolite.', false,
  'It depends on the circulating levels of the parent and the metabolite. Whichever is present at higher unbound concentration contributes more.', K3('2g'));
KT('Exam 3', 3, 'An increase in the ratio AUC(m)/AUC(p) can be explained by an increase in the dose of the parent drug.', false,
  'The ratio equals CLf / CL(m), the formation clearance over the metabolite clearance. The dose cancels out.', K3('2h'));
KT('Exam 3', 2, 'After multiple dosing, elimination-rate limited metabolites reach steady state later than the parent compound.', true,
  'Their own elimination is slower than formation, so the metabolite half-life is longer than the parent and takes longer to reach steady state.', K3('2i'));
KT('Exam 3', 1, 'Biologics are most commonly dosed by oral administration.', false,
  'Proteins are digested in the gut. Biologics are given IV, SC or IM.', K3('2j'));
KT('Exam 3', 2, 'Nonlinearities in clearance are common for antibody drugs, even at low concentrations.', true,
  'Target-mediated clearance saturates, and it matters most at low concentrations.', K3('2k'));
KT('Exam 3', 2, 'Because biologics are not appreciably excreted in the urine, the kidney does not play a role in their elimination.', false,
  'The kidney filters, degrades and reabsorbs biologics, so it still plays a part even though little intact drug appears in urine.', K3('2l'));
KT('Exam 3', 3, 'Use the metabolic scheme of metamizole shown below. MAA is an elimination-rate limited metabolite.', true,
  'MAA leaves at 0.5 per hour, which is slower than the 2.1 per hour at which it forms, so MAA declines at its own rate (0.5 per hour).', K3('5c'));
KT('Exam 3', 3, 'Use the metabolic scheme of metamizole shown below. N-desmethyl-MAA is a formation-rate limited metabolite that declines at 0.5 per hour.', true,
  'It forms at 0.5 per hour (the MAA rate) and leaves at 0.7 per hour. Formation is the slow step, so the terminal slope follows MAA at 0.5 per hour.', K3('5d'));
KT('Exam 3', 3, 'A patient on theophylline 450 mg daily has a steady-state concentration of 24 mg/L and Vmax of 600 mg/day. If the dose were raised to 700 mg daily, a steady state would still be reached.', false,
  'A dose above Vmax cannot be eliminated. The drug keeps accumulating (about 100 mg per day in this case) and no steady state is reached.', K3('9b'));

/* ================= Compounding lab: exam math problems =================
   Each card is one part of a math problem from Exams 1, 2 or 3, with the data in the stem and the key's value
   as the answer. They sit in the lab under the third kind, 'exam' (Settings > Compounding pharmacy > Exam math). */
function exCard(src, d, q, correct, cands, unit, steps) {
  const o = mkL('exam', d, q, correct, cands, unit, steps);
  o.s = 'PHAR 432 ' + src; o.exam = src;
  return o;
}
/* answers that are a range or a short phrase: the right text plus three wrong texts */
function exText(src, d, q, a, w, steps) { return { c: 'CALC', lab: 'exam', d, q, a, w, e: steps, gen: true, s: 'PHAR 432 ' + src, exam: src }; }
const exR = (lo, hi, u) => fmtS(lo) + ' to ' + fmtS(hi) + (u ? ' ' + u : '');
const E1_BI = 'A moderately polar drug is eliminated entirely by renal excretion (fu = 0.37). After a 50 mg IV bolus in a healthy 70 kg person, the concentration follows C = 2.71 e^(-1.9 t) + 0.34 e^(-0.057 t) (mg/L, t in hours). ';
const E1_MEP = 'A 50 year old woman gets a 100 mg IV bolus of meperidine, which is extensively metabolized with only 7% renally excreted. Concentrations (ug/L): 416.9 at 0.5 h, 312.3 at 2 h, 257.6 at 3 h, 144.6 at 6 h and 45.5 at 12 h. ';
const E2_VAN = 'Patient KV (90 kg) gets a continuous infusion of vancomycin at 20 mg/kg/day. Two concentrations, at 60 and 72 hours, are both 24 mg/L. Vd is 0.7 L/kg. ';
const E2_HX = 'Hepatorenal-X is eliminated by renal excretion and hepatic metabolism. In a healthy 70 kg volunteer: 100 mg IV gave AUC 3.0 mg*h/L and 30 mg excreted unchanged in urine; 100 mg orally gave AUC 1.2 mg*h/L. Hepatic blood flow is 1.5 L/min and all non-renal elimination is hepatic. ';
const E2_RX = 'Rhythmol-X (oral antiarrhythmic, range 3 to 5.5 mg/L) is given to a 65 kg patient: V = 1 L/kg, t1/2 = 30 h, F = 0.75, fast absorption. ';
const E3_MT = 'KG received 500 mg of metamizole IV (AUC 7.9 mg*h/L). Urine over 5 half-lives held, in mg corrected for molar weight: metamizole 70, MAA 176, N-desmethyl-MAA 79, OH-MAA 82, acetyl-MAA 93. MAA, N-desmethyl-MAA, OH-MAA and acetyl-MAA all come from the parent through MAA. ';
const E3_TH = 'MR (70 kg) takes oral theophylline (F = 1). On 500 mg/day his steady-state concentration is 40 mg/L; on 450 mg/day it is 24 mg/L. ';
const EXPARTS = [
  /* ---------- Exam 1 ---------- */
  () => exCard('Exam 1 (2026), question 3a', 2, E1_BI + 'What is the central volume of distribution Vc in L? (Vc = D / (A + B))', 50 / (2.71 + 0.34), [50 / 2.71, 50 / 0.34, 50 / (2.71 * 0.34), 50 / (2.71 / 1.9 + 0.34 / 0.057)], 'L', 'At time zero C = A + B = 2.71 + 0.34 = 3.05 mg/L, so Vc = 50 mg / 3.05 mg/L = 16.4 L.'),
  () => exCard('Exam 1 (2026), question 3a', 2, E1_BI + 'What is the AUC in mg*h/L? (AUC = A/alpha + B/beta)', 2.71 / 1.9 + 0.34 / 0.057, [2.71 / 0.057 + 0.34 / 1.9, 2.71 * 1.9 + 0.34 * 0.057, 2.71 + 0.34, 2.71 / 1.9], 'mg*h/L', 'AUC = 2.71/1.9 + 0.34/0.057 = 1.43 + 5.96 = 7.39 mg*h/L.'),
  () => exCard('Exam 1 (2026), question 3a', 3, E1_BI + 'What is the volume of distribution in the terminal phase, V(beta), in L? (V(beta) = D / (AUC x beta); AUC = 7.39 mg*h/L)', 50 / (7.39 * 0.057), [50 / 3.05, 50 / (7.39 * 1.9), 50 / 7.39, 50 * 0.057 / 7.39], 'L', 'V(beta) = 50 mg / (7.39 mg*h/L x 0.057 per h) = 119 L. It is bigger than Vc because it includes drug that has moved into tissue.'),
  () => exCard('Exam 1 (2026), question 3a', 2, E1_BI + 'What is the clearance in L/h? (CL = D / AUC; AUC = 7.39 mg*h/L)', 50 / 7.39, [50 * 7.39, 7.39 / 50, 0.057 * 16.4, 50 / 3.05], 'L/h', 'CL = 50 mg / 7.39 mg*h/L = 6.77 L/h (113 mL/min).'),
  () => exText('Exam 1 (2026), question 3b', 2, E1_BI + 'Distribution is fast. After how many hours has distribution equilibrium been reached? Use 4 to 6 half-lives of the fast phase (alpha = 1.9 per hour).', exR(1.45, 2.19, 'h'), [exR(48.6, 72.9, 'h'), exR(0.365, 0.547, 'h'), exR(2.1, 3.2, 'h')], 't1/2(alpha) = 0.693 / 1.9 = 0.365 h. Four to six half-lives = 1.45 to 2.19 h.'),
  () => exText('Exam 1 (2026), question 3c', 2, E1_BI + 'After how many hours will the drug be completely eliminated? Use 4 to 6 half-lives of the terminal phase (beta = 0.057 per hour).', exR(48.6, 72.9, 'h'), [exR(1.45, 2.19, 'h'), exR(24.4, 36.6, 'h'), exR(12.2, 18.3, 'h')], 't1/2(beta) = 0.693 / 0.057 = 12.2 h. Four to six half-lives = 48.6 to 72.9 h.'),
  () => exCard('Exam 1 (2026), question 3d', 3, E1_BI + 'GFR is 120 mL/min. What is the clearance by glomerular filtration in mL/min? (Compare it with the total clearance of 113 mL/min, which equals CLR here.)', 0.37 * 120, [120, 0.37 * 120 * 0.37, 120 / 0.37, 113 - 0.37 * 120], 'mL/min', 'CL(filtration) = fu x GFR = 0.37 x 120 = 44.4 mL/min. The measured renal clearance (113 mL/min) is much bigger, so there is net secretion.'),
  () => exCard('Exam 1 (2026), question 6', 2, 'Propranolol in a healthy 70 kg subject: CL 66 L/hr, fe 0.02, fu 0.1, V 300 L. What is the hepatic clearance in L/min? (CLH = (1 - fe) x CL)', 0.98 * 66 / 60, [0.02 * 66 / 60, 0.98 * 66, 0.1 * 66 / 60, 0.98 * 66 / 60 * 2], 'L/min', 'CLH = 0.98 x 66 L/h = 64.7 L/h = 1.08 L/min. Hepatic blood flow is 1.5 L/min, so ER = 0.72: a higher ER drug.'),
  () => exCard('Exam 1 (2026), question 6', 2, 'Tacrolimus in a healthy 70 kg subject: CL 4.2 L/hr, fe 0.01, fu 0.01, V 275 L. What is the hepatic clearance in L/min? (CLH = (1 - fe) x CL)', 0.99 * 4.2 / 60, [0.01 * 4.2 / 60, 0.99 * 4.2, 0.99 * 4.2 / 6, 0.01 * 0.99 * 4.2], 'L/min', 'CLH = 0.99 x 4.2 L/h = 4.16 L/h = 0.0693 L/min. That is far below hepatic blood flow (1.5 L/min), so it is a low ER drug.'),
  () => exCard('Exam 1 (2026), question 6d', 3, 'Propranolol: V = 300 L, fu = 0.1. Assume plasma volume Vp = 3 L and tissue volume Vt = 39 L. What is the unbound fraction in tissue (ft)? (V = Vp + Vt x fu/ft)', 39 * 0.1 / (300 - 3), [0.1 * 300 / 39, 297 / (39 * 0.1), 0.1 * 3 / 297, 39 * 0.1 / 3], '', 'Solve V = Vp + Vt x fu/ft for ft: ft = Vt x fu / (V - Vp) = 39 x 0.1 / 297 = 0.0131.'),
  () => exCard('Exam 1 (2026), question 6d', 3, 'Tacrolimus: V = 275 L, fu = 0.01. Assume plasma volume Vp = 3 L and tissue volume Vt = 39 L. What is the unbound fraction in tissue (ft)? (V = Vp + Vt x fu/ft)', 39 * 0.01 / (275 - 3), [0.01 * 275 / 39, 272 / (39 * 0.01), 0.01 * 3 / 272, 39 * 0.01 / 3], '', 'ft = Vt x fu / (V - Vp) = 39 x 0.01 / 272 = 0.00143. Tacrolimus is bound far more tightly in tissue than propranolol (0.0131), which is why the two drugs end up with similar volumes despite very different fu.'),
  () => exCard('Exam 1 (2026), question 7b', 2, E1_MEP + 'Use the 2 hour and 3 hour concentrations to find the half-life in hours.', 0.693 / Math.log(312.3 / 257.6), [Math.log(312.3 / 257.6), 1 / Math.log(312.3 / 257.6), 0.693 * 3, 0.693 / Math.log(416.9 / 45.5)], 'h', 'k = ln(312.3/257.6) / (3 - 2) = 0.193 per h. t1/2 = 0.693 / 0.193 = 3.6 h.'),
  () => exCard('Exam 1 (2026), question 7c', 3, E1_MEP + 'The elimination rate constant is 0.193 per h. Back-extrapolate to find C0, then give the volume of distribution in L.', 100 / (312.3 / Math.exp(-0.193 * 2) / 1000), [100 / 0.3123, 100 / 0.4169, 100 / 0.2576, 100 * 0.459], 'L', 'C0 = 312.3 / e^(-0.193 x 2) = 459 ug/L = 0.459 mg/L. V = 100 mg / 0.459 mg/L = 218 L.'),
  () => exCard('Exam 1 (2026), question 7d', 2, E1_MEP + 'With k = 0.193 per h and V = 218 L, what is the total clearance in L/h?', 218 * 0.193, [218 * 0.693, 218 * 0.193 * 0.93, 218 * 0.193 / 60, 218 / 0.193 / 60], 'L/h', 'CL = V x k = 218 x 0.193 = 42.1 L/h (0.7 L/min).'),
  () => exCard('Exam 1 (2026), question 7d', 2, E1_MEP + 'Total clearance is 0.7 L/min. What is the hepatic clearance in L/min? (CLH = fm x CL)', 0.93 * 0.7, [0.07 * 0.7, 0.7, 0.7 / 0.93, 0.7 * 1.07], 'L/min', 'The drug is 7% excreted unchanged, so fm = 1 - 0.07 = 0.93. CLH = 0.93 x 0.7 = 0.651 L/min.'),
  () => exCard('Exam 1 (2026), question 7d', 2, E1_MEP + 'Total clearance is 0.7 L/min. What is the renal clearance in L/min? (CLR = fe x CL)', 0.07 * 0.7, [0.93 * 0.7, 0.7 / 0.07, 0.07 * 0.7 * 10, 0.07 / 0.7], 'L/min', 'CLR = fe x CL = 0.07 x 0.7 = 0.049 L/min.'),
  () => exText('Exam 1 (2026), question 7e', 2, E1_MEP + 'For how long should you take plasma samples to capture the whole concentration-time profile? Use 4 to 6 half-lives (t1/2 = 3.6 h).', exR(14.4, 21.6, 'h'), [exR(3.6, 7.2, 'h'), exR(18, 36, 'h'), exR(7.2, 10.8, 'h')], 'Four to six half-lives = 4 x 3.6 to 6 x 3.6 = 14.4 to 21.6 h.'),
  () => exCard('Exam 1 (2026), question 7f', 2, E1_MEP + 'What is the total systemic exposure (AUC) in mg*h/L? (AUC = D / CL, CL = 0.7 L/min)', 100 / (0.7 * 60), [100 / 0.7, 100 / 42.1 * 60, 0.7 * 60 / 100, 100 * 0.7], 'mg*h/L', 'AUC = 100 mg / 0.7 L/min = 143 mg*min/L. Divide by 60 to get 2.38 mg*h/L.'),

  /* ---------- Exam 2 ---------- */
  () => exCard('Exam 2 (2026), question 3', 2, E2_VAN + 'The infusion rate is 75 mg/h (20 mg/kg/day x 90 kg / 24 h) and Css is 24 mg/L. What is the clearance in L/h?', 75 / 24, [24 / 75, 75 * 24, 75 / 24 / 63, 1800 / 24], 'L/h', 'At steady state R0 = CL x Css, so CL = 75 / 24 = 3.125 L/h.'),
  () => exCard('Exam 2 (2026), question 3b', 3, E2_VAN + 'Clearance is 3.125 L/h and V = 63 L (0.7 x 90). What is the concentration 24 hours after the start of the infusion in mg/L? (C = Css x (1 - e^(-kt)))', 24 * (1 - Math.exp(-3.125 / 63 * 24)), [24 * Math.exp(-3.125 / 63 * 24), 24 * (1 - Math.exp(-3.125 * 24)), 24 * 0.5, 75 / 3.125 * 24 / 63], 'mg/L', 'k = CL / V = 3.125 / 63 = 0.0496 per h. C = 24 x (1 - e^(-0.0496 x 24)) = 24 x 0.70 = 16.7 mg/L (the key shows 16.6, a rounding difference). That is above 10 mg/L, so it was in range.'),
  () => exCard('Exam 2 (2026), question 3c', 2, E2_VAN + 'The target concentration is 18 mg/L and clearance is 3.125 L/h. To what infusion rate in mg/h should you decrease? (R0 = Css x CL)', 18 * 3.125, [18 / 3.125, 18 * 3.125 * 24, 18 * 63, 75 * 18 / 24 * 24 / 18], 'mg/h', 'R0 = Css x CL = 18 mg/L x 3.125 L/h = 56.25 mg/h.'),
  () => exText('Exam 2 (2026), question 3d', 2, E2_VAN + 'After the rate is lowered to reach 18 mg/L, how long until the new steady state? (k = 0.0496 per h; use 4 to 6 half-lives)', exR(56, 84, 'h'), [exR(14, 21, 'h'), exR(28, 42, 'h'), exR(112, 168, 'h')], 't1/2 = 0.693 / 0.0496 = 14 h. Four to six half-lives = 56 to 84 h.'),
  () => exCard('Exam 2 (2026), question 5a', 1, E2_HX + 'What is the absolute bioavailability of the oral tablet?', 1.2 / 3.0, [3.0 / 1.2, 1.2 / 100, 1 - 1.2 / 3.0, 30 / 100], '', 'F = AUC(PO) / AUC(IV) at the same dose = 1.2 / 3.0 = 0.4.'),
  () => exCard('Exam 2 (2026), question 5b', 3, E2_HX + 'What is the hepatic bioavailability FH? (CL = D/AUC; fe = Ae/D; CLH = fm x CL; FH = 1 - CLH/Q)', 1 - 0.7 * (100 / 3.0) / 60 / 1.5, [0.7 * (100 / 3.0) / 60 / 1.5, 1 - (100 / 3.0) / 60 / 1.5, 1 - 0.3 * (100 / 3.0) / 60 / 1.5, 0.4 / 0.54], '', 'fe = 30/100 = 0.3, so fm = 0.7. CL = 100 / 3.0 = 33.3 L/h. CLH = 0.7 x 33.3 = 23.3 L/h = 0.389 L/min. FH = 1 - 0.389 / 1.5 = 0.74.'),
  () => exCard('Exam 2 (2026), question 5c', 2, E2_HX + 'F is 0.4 and FH is 0.74. Assume FG = 1. What is Fabs? (F = Fabs x FG x FH)', 0.4 / 0.74, [0.4 * 0.74, 0.4, 0.74 / 0.4, 1 - 0.4 / 0.74], '', 'Fabs = F / (FG x FH) = 0.4 / (1 x 0.74) = 0.54.'),
  () => exCard('Exam 2 (2026), question 6a', 2, 'Fluconazole 400 mg IV every 24 h. From the graph: the first-dose peak is about 6 mg/L and the steady-state peak is about 18 mg/L. What is the accumulation index?', 18 / 6, [18 / 12, 6 / 18, 18 - 6, 18 * 6], '', 'Accumulation = steady-state peak / first-dose peak = 18 / 6 = 3.'),
  () => exCard('Exam 2 (2026), question 6a', 2, 'Fluconazole 400 mg IV every 24 h. From the graph: at steady state the peak is about 18 mg/L and the trough is about 12 mg/L. What is the fluctuation ratio?', 18 / 12, [18 / 6, 12 / 18, 18 - 12, 18 * 12], '', 'Fluctuation = Cmax / Cmin at steady state = 18 / 12 = 1.5.'),
  () => exCard('Exam 2 (2026), question 6b', 2, 'Fluconazole 400 mg IV every 24 h. The accumulation index is 3. What is an appropriate loading dose in mg?', 3 * 400, [400 / 3, 400 * 1.5, 400 * 2, 400 * 18], 'mg', 'Loading dose = accumulation x maintenance dose = 3 x 400 = 1200 mg, which puts the first peak where the steady-state peak would be.'),
  () => exCard('Exam 2 (2026), question 8a', 3, E2_RX + 'The elimination rate constant is 0.0231 per h. What dosing interval tau in hours keeps Cmax at 5.5 and Cmin at 3 mg/L? (tau = ln(Cmax/Cmin) / k)', Math.log(5.5 / 3) / 0.0231, [Math.log(5.5 / 3) * 0.0231, 5.5 / 3 / 0.0231, 0.693 / 0.0231, Math.log(5.5 - 3) / 0.0231], 'h', 'tau = ln(5.5/3) / 0.0231 = 0.606 / 0.0231 = 26.2 h. The answer is rounded down to 24 h (once a day).'),
  () => exCard('Exam 2 (2026), question 8a', 3, E2_RX + 'You choose tau = 24 h (k = 0.0231 per h). What dose in mg keeps Cmax at 5.5 mg/L? (D = Cmax x V x (1 - e^(-k tau)) / F; round to the nearest tablet combination afterwards)', 5.5 * 65 * (1 - Math.exp(-0.0231 * 24)) / 0.75, [5.5 * 65 / 0.75, 5.5 * 65 * (1 - Math.exp(-0.0231 * 24)), 5.5 * 65 * Math.exp(-0.0231 * 24) / 0.75, 3 * 65 * (1 - Math.exp(-0.0231 * 24)) / 0.75], 'mg', 'D = 5.5 x 65 x (1 - e^(-0.0231 x 24)) / 0.75 = 5.5 x 65 x 0.425 / 0.75 = 203 mg. Round to 200 mg (two 100 mg tablets) every 24 h.'),
  () => exCard('Exam 2 (2026), question 8b', 3, E2_RX + 'The regimen is 200 mg every 24 h (k = 0.0231 per h). What is the steady-state Cmax in mg/L? (Cmax = F x D / (V x (1 - e^(-k tau))))', 0.75 * 200 / (65 * (1 - Math.exp(-0.0231 * 24))), [0.75 * 200 / 65, 200 / (65 * (1 - Math.exp(-0.0231 * 24))), 0.75 * 200 * (1 - Math.exp(-0.0231 * 24)) / 65, 0.75 * 200 / (65 * Math.exp(-0.0231 * 24))], 'mg/L', 'Cmax = 0.75 x 200 / (65 x 0.425) = 150 / 27.6 = 5.4 mg/L, just under the 5.5 limit.'),
  () => exCard('Exam 2 (2026), question 8b', 3, E2_RX + 'The steady-state Cmax with 200 mg every 24 h is 5.4 mg/L (k = 0.0231 per h). What is the steady-state Cmin in mg/L?', 5.4 * Math.exp(-0.0231 * 24), [5.4 * (1 - Math.exp(-0.0231 * 24)), 5.4 / 2, 5.4 * Math.exp(-0.0231 * 30), 5.4 - 0.0231 * 24], 'mg/L', 'Cmin = Cmax x e^(-k tau) = 5.4 x e^(-0.554) = 5.4 x 0.575 = 3.1 mg/L. Both are inside 3 to 5.5.'),
  () => exText('Exam 2 (2026), question 8c', 2, E2_RX + 'How long to reach steady state without a loading dose? (4 to 6 half-lives)', exR(120, 180, 'h'), [exR(30, 60, 'h'), exR(24, 36, 'h'), exR(60, 90, 'h')], 'Four to six half-lives of 30 h = 120 to 180 h (5 to 7.5 days). That is long, and the drug is an antiarrhythmic, so a loading dose is reasonable.'),
  () => exCard('Exam 2 (2026), question 8c', 3, E2_RX + 'The accumulation ratio for 200 mg every 24 h is 1 / (1 - e^(-0.0231 x 24)). What loading dose in mg is given (LD = D x accumulation ratio)?', 200 / (1 - Math.exp(-0.0231 * 24)), [200 * Math.exp(-0.0231 * 24), 200 * (1 - Math.exp(-0.0231 * 24)), 200 * 2, 200 * 3], 'mg', 'Accumulation = 1 / 0.425 = 2.34, which is greater than 2, so a loading dose is worth it. LD = 200 x 2.34 = about 470 mg (the key writes 463). With 100 and 150 mg tablets the key rounds this to a 450 mg loading dose.'),

  /* ---------- Exam 3 ---------- */
  () => exCard('Exam 3 (2026), question 5a', 3, E3_MT + 'What fraction of the parent drug is converted to MAA and everything made from it (fm(MAA))? Add MAA, N-desmethyl-MAA, acetyl-MAA and OH-MAA, then divide by the dose.', (176 + 79 + 93 + 82) / 500, [176 / 500, (176 + 70) / 500, (176 + 79 + 93 + 82 + 70) / 500, 70 / 500], '', 'Everything downstream of MAA counts: (176 + 79 + 93 + 82) / 500 = 430 / 500 = 0.86. The remaining 70 mg is unchanged parent.'),
  () => exCard('Exam 3 (2026), question 5a', 2, E3_MT + 'What is the clearance of metamizole in L/min? (CL = D / AUC)', 500 / 7.9 / 60, [500 / 7.9, 7.9 / 500, 500 * 7.9 / 60, 500 / 7.9 / 24], 'L/min', 'CL = 500 mg / 7.9 mg*h/L = 63.3 L/h = 1.05 L/min.'),
  () => exCard('Exam 3 (2026), question 5a', 3, E3_MT + 'The metamizole clearance is 1.05 L/min and fm(MAA) is 0.86. What is the formation clearance of MAA in L/min? (CLf = fm x CL)', 0.86 * 1.05, [1.05 / 0.86, 0.14 * 1.05, 0.86 * 63.3, 0.86 / 1.05], 'L/min', 'CLf = 0.86 x 1.05 = 0.903 L/min.'),
  () => exCard('Exam 3 (2026), question 5b', 3, E3_MT + 'When MAA is dosed IV on its own its clearance is 0.14 L/min, and the formation clearance of MAA from metamizole is 0.903 L/min. What is the relative exposure AUC(m)/AUC(p)? (AUC(m)/AUC(p) = CLf / CL(m))', 0.903 / 0.14, [0.14 / 0.903, 0.903 * 0.14, 0.903 + 0.14, 0.86 / 0.14], '', 'AUC(m)/AUC(p) = CLf / CL(m) = 0.903 / 0.14 = 6.45. The active metabolite has about six times the exposure of the prodrug.'),
  () => exCard('Exam 3 (2026), question 9a', 3, E3_TH + 'Use the Ludden method to find Km in mg/L. (Km = (DR2 - DR1) / (DR1/C1 - DR2/C2))', (450 - 500) / (500 / 40 - 450 / 24), [(500 - 450) / (500 / 40 + 450 / 24), 500 * 450 / (500 + 450), (500 / 40 - 450 / 24), 24 - 40 / 2], 'mg/L', 'DR1/C1 = 500/40 = 12.5 and DR2/C2 = 450/24 = 18.75. Km = (450 - 500) / (12.5 - 18.75) = -50 / -6.25 = 8 mg/L.'),
  () => exCard('Exam 3 (2026), question 9a', 3, E3_TH + 'Km is 8 mg/L. What is Vmax in mg/day? (Vmax = DR2 x (Km + C2) / C2)', 450 * (8 + 24) / 24, [450 * 24 / (8 + 24), 450 + 8 * 24, 500 * 8 / 40, 450 * 8 / 24], 'mg/day', 'Vmax = 450 x (8 + 24) / 24 = 450 x 32 / 24 = 600 mg/day. Checking with the other pair: 500 x 48 / 40 = 600.'),
  () => exCard('Exam 3 (2026), question 9a', 3, E3_TH + 'Km = 8 mg/L and Vmax = 600 mg/day. What daily dose gives an average steady-state concentration of 12.5 mg/L (midpoint of 10 to 15)? (DR = Vmax x C / (Km + C)) Then you round to the nearest 50 mg.', 600 * 12.5 / (8 + 12.5), [600 * 12.5 / 8, 600 * 8 / (8 + 12.5), 600 * 12.5 / (600 - 12.5), 12.5 * 8], 'mg/day', 'DR = 600 x 12.5 / (8 + 12.5) = 7500 / 20.5 = 366 mg/day. Rounding to the nearest 50 mg (half-tablet steps) gives 350 mg/day.'),
  () => exCard('Exam 3 (2026), question 9a', 3, E3_TH + 'Km = 8 mg/L and Vmax = 600 mg/day. Check the regimen: what is the steady-state concentration on 350 mg/day? (Css = DR x Km / (Vmax - DR))', 350 * 8 / (600 - 350), [350 * 8 / 600, 350 / (600 - 350), 8 * (600 - 350) / 350, 350 * 8 / (600 + 350)], 'mg/L', 'Css = 350 x 8 / (600 - 350) = 2800 / 250 = 11.2 mg/L, inside the 10 to 15 mg/L range.')
];

/* ---- the exam math as whole problems: one card per exam problem, typed numeric answers, parts unlock one at a time ----
   EXPARTS above holds each part with its data and worked answer; here they are grouped by exam problem. */
const EXSTEM = {
  'Exam 1 (2026), question 3': E1_BI, 'Exam 1 (2026), question 7': E1_MEP,
  'Exam 2 (2026), question 3': E2_VAN, 'Exam 2 (2026), question 5': E2_HX, 'Exam 2 (2026), question 8': E2_RX,
  'Exam 3 (2026), question 5': E3_MT, 'Exam 3 (2026), question 9': E3_TH,
  'Exam 1 (2026), question 6': 'Propranolol and tacrolimus in healthy 70 kg subjects. Hepatic blood flow is 1.5 L/min.',
  'Exam 2 (2026), question 6': 'Fluconazole 400 mg IV every 24 h (fe = 0.8). The graph shows its concentration versus time.'
};
function exParse(a) {
  const m = /^(-?\d*\.?\d+(?:e-?\d+)?)(?: to (-?\d*\.?\d+(?:e-?\d+)?))?\s*(.*)$/.exec(String(a));
  return m ? { v: m[2] !== undefined ? [Number(m[1]), Number(m[2])] : [Number(m[1])], u: m[3] || '' } : null;
}
function exLabel(ask) {
  const sents = ask.replace(/\([^)]*\)/g, '').split(/(?<=[.?])\s+/).filter(Boolean);
  const q = sents.find(x => /\?$/.test(x)) || sents[0] || ask;
  return q.length > 78 ? q.slice(0, 75) + '...' : q;
}
/* The real exam questions never print the equation, so strip formula hints from the ask text (data in brackets, like k = 0.0231 per h, stays). */
const EXFIX = [
  ['Distribution is fast. After how many hours has distribution equilibrium been reached? Use 4 to 6 half-lives of the fast phase (alpha = 1.9 per hour).', 'Distribution is fast (alpha = 1.9 per hour). After how many hours has distribution equilibrium been reached?'],
  ['After how many hours will the drug be completely eliminated? Use 4 to 6 half-lives of the terminal phase (beta = 0.057 per hour).', 'The terminal rate constant is beta = 0.057 per hour. After how many hours will the drug be completely eliminated?'],
  ['For how long should you take plasma samples to capture the whole concentration-time profile? Use 4 to 6 half-lives (t1/2 = 3.6 h).', 'The half-life is 3.6 h. For how long should you take plasma samples to capture the whole concentration-time profile?'],
  ['(V(beta) = D / (AUC x beta); AUC = 7.39 mg*h/L)', '(AUC = 7.39 mg*h/L)'],
  ['(CL = D / AUC; AUC = 7.39 mg*h/L)', '(AUC = 7.39 mg*h/L)'],
  ['(AUC = D / CL, CL = 0.7 L/min)', '(CL = 0.7 L/min)'],
  ['(k = 0.0496 per h; use 4 to 6 half-lives)', '(k = 0.0496 per h)'],
  ['The accumulation ratio for 200 mg every 24 h is 1 / (1 - e^(-0.0231 x 24)). What loading dose in mg is given (LD = D x accumulation ratio)?', 'The regimen is 200 mg every 24 h (k = 0.0231 per h). What loading dose in mg is appropriate?'],
  [' (Compare it with the total clearance of 113 mL/min, which equals CLR here.)', ''],
  [' (4 to 6 half-lives)', '']
];
const EXFIX2 = [
 [
  "What is the volume of distribution in the terminal phase, V(beta), in L? (AUC = 7.39 mg*h/L)",
  "What is the volume of distribution in the terminal phase, V(beta), in L? Use the AUC from part 2."
 ],
 [
  "What is the clearance in L/h? (AUC = 7.39 mg*h/L)",
  "What is the clearance in L/h? Use the AUC from part 2."
 ],
 [
  "Distribution is fast (alpha = 1.9 per hour). After how many hours",
  "Distribution is fast. After how many hours"
 ],
 [
  "The terminal rate constant is beta = 0.057 per hour. After how many hours",
  "After how many hours"
 ],
 [
  "The elimination rate constant is 0.193 per h. Back-extrapolate to find C0, then give the volume of distribution in L.",
  "What is the volume of distribution in L?"
 ],
 [
  "With k = 0.193 per h and V = 218 L, what is the total clearance in L/h?",
  "What is the total clearance in L/h?"
 ],
 [
  "Total clearance is 0.7 L/min. What is the hepatic",
  "What is the hepatic"
 ],
 [
  "Total clearance is 0.7 L/min. What is the renal",
  "What is the renal"
 ],
 [
  "The half-life is 3.6 h. For how long",
  "For how long"
 ],
 [
  "What is the total systemic exposure (AUC) in mg*h/L? (CL = 0.7 L/min)",
  "What is the total systemic exposure (AUC) in mg*h/L?"
 ],
 [
  "The infusion rate is 75 mg/h (20 mg/kg/day x 90 kg / 24 h) and Css is 24 mg/L. What is the clearance in L/h?",
  "What is the clearance of vancomycin in L/h?"
 ],
 [
  "Clearance is 3.125 L/h and V = 63 L (0.7 x 90). What is the concentration 24 hours after the start of the infusion in mg/L?",
  "What was the concentration 24 hours after the start of the infusion in mg/L?"
 ],
 [
  "The target concentration is 18 mg/L and clearance is 3.125 L/h. To what",
  "The target concentration is 18 mg/L. To what"
 ],
 [
  "After the rate is lowered to reach 18 mg/L, how long until the new steady state? (k = 0.0496 per h)",
  "After the rate is lowered, how long will it take to reach 18 mg/L?"
 ],
 [
  "F is 0.4 and FH is 0.74. Assume FG = 1.",
  "Assume FG = 1."
 ],
 [
  "Fluconazole 400 mg IV every 24 h. From the graph: the first-dose peak is about 6 mg/L and the steady-state peak is about 18 mg/L. What is the accumulation index?",
  "From the graph, what is the accumulation index?"
 ],
 [
  "Fluconazole 400 mg IV every 24 h. From the graph: at steady state the peak is about 18 mg/L and the trough is about 12 mg/L. What is the fluctuation ratio?",
  "From the graph, what is the fluctuation ratio?"
 ],
 [
  "Fluconazole 400 mg IV every 24 h. The accumulation index is 3. What is an appropriate loading dose in mg?",
  "Based on the graph, what would be an appropriate loading dose in mg?"
 ],
 [
  "The elimination rate constant is 0.0231 per h. What dosing interval",
  "What dosing interval"
 ],
 [
  "You choose tau = 24 h (k = 0.0231 per h). What dose",
  "You choose tau = 24 h. What dose"
 ],
 [
  "The regimen is 200 mg every 24 h (k = 0.0231 per h). What is the steady-state Cmax",
  "The regimen is 200 mg every 24 h. What is the steady-state Cmax"
 ],
 [
  "The steady-state Cmax with 200 mg every 24 h is 5.4 mg/L (k = 0.0231 per h). What is the steady-state Cmin in mg/L?",
  "What is the steady-state Cmin in mg/L on 200 mg every 24 h?"
 ],
 [
  "The regimen is 200 mg every 24 h (k = 0.0231 per h). What loading dose in mg is appropriate?",
  "What loading dose in mg is appropriate for 200 mg every 24 h?"
 ],
 [
  " Add MAA, N-desmethyl-MAA, acetyl-MAA and OH-MAA, then divide by the dose.",
  ""
 ],
 [
  "The metamizole clearance is 1.05 L/min and fm(MAA) is 0.86. What is",
  "What is"
 ],
 [
  "its clearance is 0.14 L/min, and the formation clearance of MAA from metamizole is 0.903 L/min. What is",
  "its clearance is 0.14 L/min. What is"
 ],
 [
  "Use the Ludden method to find Km in mg/L.",
  "What is Km in mg/L?"
 ],
 [
  "Km is 8 mg/L. What is Vmax",
  "What is Vmax"
 ],
 [
  "Km = 8 mg/L and Vmax = 600 mg/day. What daily dose gives an average steady-state concentration of 12.5 mg/L (midpoint of 10 to 15)? Then you round to the nearest 50 mg.",
  "What daily dose gives an average steady-state concentration of 12.5 mg/L (the middle of the 10 to 15 mg/L target range)? Round to the nearest 50 mg."
 ],
 [
  "Km = 8 mg/L and Vmax = 600 mg/day. Check the regimen: what is the steady-state concentration on 350 mg/day?",
  "What is the steady-state concentration on 350 mg/day?"
 ]
];
function exClean(ask) {
  EXFIX.forEach(f => { ask = ask.split(f[0]).join(f[1]); });
  let out = '', i = 0;
  while (i < ask.length) {
    if (ask[i] !== '(') { out += ask[i++]; continue; }
    let d = 0, j = i;
    for (; j < ask.length; j++) { if (ask[j] === '(') d++; else if (ask[j] === ')' && --d === 0) break; }
    const body = ask.slice(i + 1, j);
    if (/=/.test(body) && /( \/ | x | - |\+|e\^|ln|Math)/.test(body)) { out = out.replace(/\s+$/, ''); i = j + 1; if (ask[i] === ' ' && /[.?]/.test(out.slice(-1)) === false) {} continue; }
    out += ask.slice(i, j + 1); i = j + 1;
  }
  out = out.replace(/\s+([.?,])/g, '$1').replace(/\s{2,}/g, ' ').trim();
  EXFIX2.forEach(f => { out = out.split(f[0]).join(f[1]); });
  return out;
}
const EXPROBS = (() => {
  const order = [], by = {};
  EXPARTS.forEach(f => {
    const o = f(), key = o.exam.replace(/^(.*question \d+)[a-z]?$/, '$1');
    if (!by[key]) { by[key] = { key, stem: EXSTEM[key] || '', parts: [], d: 1 }; order.push(key); }
    const stem = by[key].stem; let ask = (o.q.indexOf(stem) === 0 ? o.q.slice(stem.length) : o.q).replace(' Round to 3 significant figures.', '').trim();
    ask = exClean(ask);
    const pr = exParse(o.a); if (!pr) throw new Error('exam part answer not numeric: ' + o.a);
    by[key].parts.push({ ask, label: exLabel(ask), a: pr.v, u: pr.u, e: o.e, d: o.d });
    by[key].d = Math.max(by[key].d, o.d);
  });
  return order.map(k => by[k]);
})();
LAB_GENS.exam = EXPROBS.map(p => () => ({
  c: 'CALC', lab: 'exam', d: p.d, q: p.stem, a: 'Every part solved on your own', w: ['You looked at an answer on at least one part'],
  e: p.parts.map((x, i) => 'Part ' + (i + 1) + ': ' + x.e).join(' '), gen: true, s: 'PHAR 432 ' + p.key, exam: p.key,
  xp: { parts: p.parts, img: (typeof EXGRAPHS !== 'undefined' && EXGRAPHS[p.key]) || '' }
}));

/* true/false cards that point at a figure printed on the exam */
BANK.forEach(q => { if (q.c === 'KIN' && q.q.indexOf('metabolic scheme of metamizole') >= 0) q.img = EXGRAPHS['Exam 3 (2026), question 5']; });
