/* 문제 영어판: data-problems.js 의 한국어 문제문을 영어로 바꾼다 (한국어는 .ko 로 남겨 '한국어 해설 보기'에서 보임) */
(function () {
  const EN = {
"p13-29": {
"stem": "<p>Write the rate expressions for the following reaction in terms of the <b>disappearance of the reactants</b> and the <b>appearance of the products</b>. (Rate = change divided by the stoichiometric coefficient)</p>",
"parts.2.prompt": "$\\ce{CH4(g) + 1/2 Br2(g) -> CH3Br(g) + HBr(g)}$ <span class=\"muted\">(note that the coefficient of Br<sub>2</sub> is ½)</span>"
},
"p13-02": {
"stem": "<p>Consider the reaction $\\ce{4NO2(g) + O2(g) -> 2N2O5(g)}$. Suppose that, at a particular moment, O<sub>2</sub> is reacting at the rate of 0.024 M/s.</p>",
"parts.0.prompt": "At what rate is N<sub>2</sub>O<sub>5</sub> being formed?",
"parts.1.prompt": "At what rate is NO<sub>2</sub> reacting?"
},
"p13-03": {
"stem": "<p>The initial rate data for the reaction $\\ce{F2(g) + 2ClO2(g) -> 2FClO2(g)}$ are given below.</p><div class=\"tbl-wrap\"><table class=\"tbl\"><thead><tr><th>Exp</th><th>[F<sub>2</sub>] (M)</th><th>[ClO<sub>2</sub>] (M)</th><th>Initial rate (M/s)</th></tr></thead><tbody><tr><td>1</td><td>0.10</td><td>0.010</td><td>$1.2\\times10^{-3}$</td></tr><tr><td>2</td><td>0.10</td><td>0.040</td><td>$4.8\\times10^{-3}$</td></tr><tr><td>3</td><td>0.20</td><td>0.010</td><td>$2.4\\times10^{-3}$</td></tr></tbody></table></div>",
"parts.0.prompt": "Determine the rate law.",
"parts.1.prompt": "Calculate the rate constant k."
},
"p13-04": {
"stem": "<p>Initial rate data for the reaction $\\ce{2NO(g) + 2H2(g) -> N2(g) + 2H2O(g)}$ at 1280 °C:</p><div class=\"tbl-wrap\"><table class=\"tbl\"><thead><tr><th>Exp</th><th>[NO] (M)</th><th>[H<sub>2</sub>] (M)</th><th>Initial rate (M/s)</th></tr></thead><tbody><tr><td>1</td><td>$5.0\\times10^{-3}$</td><td>$2.0\\times10^{-3}$</td><td>$1.3\\times10^{-5}$</td></tr><tr><td>2</td><td>$1.0\\times10^{-2}$</td><td>$2.0\\times10^{-3}$</td><td>$5.0\\times10^{-5}$</td></tr><tr><td>3</td><td>$1.0\\times10^{-2}$</td><td>$4.0\\times10^{-3}$</td><td>$1.0\\times10^{-4}$</td></tr></tbody></table></div>",
"parts.0.prompt": "Determine the rate law.",
"parts.1.prompt": "Calculate the rate constant k.",
"parts.2.prompt": "Calculate the rate of the reaction when $[\\ce{NO}]=1.20\\times10^{-2}$ M and $[\\ce{H2}]=6.0\\times10^{-3}$ M."
},
"p13-05": {
"stem": "<p>The rate law for the reaction $\\ce{NH4+(aq) + NO2-(aq) -> N2(g) + 2H2O(l)}$ is given by rate $=k[\\ce{NH4+}][\\ce{NO2-}]$. At 25 °C, the rate constant is $k=3.0\\times10^{-4}\\ \\mathrm{M^{-1}s^{-1}}$. Calculate the rate of the reaction at this temperature if $[\\ce{NH4+}]=0.26$ M and $[\\ce{NO2-}]=0.080$ M.</p>"
},
"p13-06": {
"stem": "<p>Consider the reaction $\\ce{X + Y -> Z}$. From the following data, obtained at 360 K: (rate = initial rate of disappearance of X)</p><div class=\"tbl-wrap\"><table class=\"tbl\"><thead><tr><th>Exp</th><th>Rate (M/s)</th><th>[X] (M)</th><th>[Y] (M)</th></tr></thead><tbody><tr><td>1</td><td>0.053</td><td>0.10</td><td>0.50</td></tr><tr><td>2</td><td>0.127</td><td>0.20</td><td>0.30</td></tr><tr><td>3</td><td>1.02</td><td>0.40</td><td>0.60</td></tr><tr><td>4</td><td>0.254</td><td>0.20</td><td>0.60</td></tr><tr><td>5</td><td>0.509</td><td>0.40</td><td>0.30</td></tr></tbody></table></div>",
"parts.0.prompt": "Determine the rate law.",
"parts.1.prompt": "Determine the initial rate of disappearance of X when [X] = 0.30 M and [Y] = 0.40 M."
},
"p13-07": {
"stem": "<p>For the reaction $\\ce{A + B -> C + D}$ with rate $=k[\\mathrm A][\\mathrm B]^2$, which of the following could be the units of the rate constant $k$?</p>"
},
"p13-08": {
"stem": "<p>Which rate law is consistent with the following initial rate data for the reaction $\\ce{A + B -> C}$?</p><div class=\"tbl-wrap\"><table class=\"tbl\"><thead><tr><th>Exp</th><th>[A] (M)</th><th>[B] (M)</th><th>Rate of formation of C (M/s)</th></tr></thead><tbody><tr><td>1</td><td>0.20</td><td>0.10</td><td>$3\\times10^{-2}$</td></tr><tr><td>2</td><td>0.20</td><td>0.20</td><td>$6\\times10^{-2}$</td></tr><tr><td>3</td><td>0.40</td><td>0.20</td><td>$6\\times10^{-2}$</td></tr></tbody></table></div>"
},
"p13-14": {
"stem": "<p>The rate constant of a reaction is $3.46\\times10^{-2}\\ \\mathrm{s^{-1}}$ at 298 K. What is the rate constant at 350 K if the activation energy for the reaction is 50.2 kJ/mol?</p>"
},
"p13-28": {
"stem": "<p>The rate constants for the decomposition of acetaldehyde, $\\ce{CH3CHO(g) -> CH4(g) + CO(g)}$, were measured at five different temperatures. Plot $\\ln k$ versus $1/T$, and determine the activation energy (in kJ/mol) for the reaction. (The reaction is $\\tfrac32$ order in CH<sub>3</sub>CHO, so $k$ has units of $1/M^{1/2}\\!\\cdot\\!\\mathrm s$.)</p><div class=\"tbl-wrap\"><table class=\"tbl\"><thead><tr><th>T (K)</th><th>700</th><th>730</th><th>760</th><th>790</th><th>810</th></tr></thead><tbody><tr><td>k (1/M<sup>½</sup>·s)</td><td>0.011</td><td>0.035</td><td>0.105</td><td>0.343</td><td>0.789</td></tr></tbody></table></div><p class=\"muted\" style=\"font-size:.85rem\">※ The slide (p.31) has no data table, so the values from the textbook example are used. If your teacher's material gives different values, follow those.</p>",
"parts.0.prompt": "Slope of the $\\ln k$ vs. $1/T$ line",
"parts.0.hint": "slope = −Eₐ/R (negative)",
"parts.1.prompt": "Activation energy $E_a$",
"parts.1.hint": "Eₐ = −slope × R (R = 8.314 J/mol·K), convert J → kJ"
},
"p13-15": {
"stem": "<p>The rate constants for the reaction $\\ce{2N2O5(g) -> 2N2O4(g) + O2(g)}$ at various temperatures are given below. Determine the activation energy from a plot of $\\ln k$ versus $1/T$.</p><div class=\"tbl-wrap\"><table class=\"tbl\"><thead><tr><th>T (K)</th><th>298</th><th>308</th><th>318</th><th>328</th><th>338</th></tr></thead><tbody><tr><td>k (s<sup>−1</sup>)</td><td>$1.74\\times10^{-5}$</td><td>$6.61\\times10^{-5}$</td><td>$2.51\\times10^{-4}$</td><td>$7.59\\times10^{-4}$</td><td>$2.40\\times10^{-3}$</td></tr></tbody></table></div>",
"parts.0.prompt": "Activation energy $E_a$",
"parts.0.hint": "Using just the two end points is fine: ln(k₃₃₈/k₂₉₈) = (Ea/R)(1/298 − 1/338)"
},
"p13-16": {
"stem": "<p>The gas-phase decomposition of $\\ce{N2O}$ is believed to occur via two elementary steps:</p>\n        <p>Step 1: $\\ce{N2O -> N2 + O}$ &nbsp; Step 2: $\\ce{N2O + O -> N2 + O2}$ &nbsp; Experimental rate law: rate $=k[\\ce{N2O}]$</p>",
"parts.0.prompt": "Write the equation for the overall reaction.",
"parts.1.prompt": "Which species is an intermediate?",
"parts.2.prompt": "What can you say about the relative rates of steps 1 and 2?",
"parts.2.options.0": "Step 1 is the slow rate-determining step; step 2 is much faster",
"parts.2.options.1": "Step 2 is the slow rate-determining step; step 1 is much faster",
"parts.2.options.2": "Both steps have the same rate",
"parts.2.options.3": "Cannot be determined"
},
"p13-17": {
"stem": "<p>The experimental rate law for the reaction $\\ce{2H2(g) + 2NO(g) -> N2(g) + 2H2O(g)}$ is rate $=k[\\ce{H2}][\\ce{NO}]^2$. Which of the following mechanisms can be <b>ruled out</b> on the basis of this rate law?</p><div class=\"tbl-wrap\"><table class=\"tbl\"><thead><tr><th>Mechanism</th><th>Steps</th></tr></thead><tbody><tr><td>I</td><td>$\\ce{H2 + NO -> H2O + N}$ (slow); $\\ce{N + NO -> N2 + O}$ (fast); $\\ce{O + H2 -> H2O}$ (fast)</td></tr><tr><td>II</td><td>$\\ce{H2 + 2NO -> N2O + H2O}$ (slow); $\\ce{N2O + H2 -> N2 + H2O}$ (fast)</td></tr><tr><td>III</td><td>$\\ce{2NO <=> N2O2}$ (fast equilibrium); $\\ce{N2O2 + H2 -> N2O + H2O}$ (slow); $\\ce{N2O + H2 -> N2 + H2O}$ (fast)</td></tr></tbody></table></div>",
"parts.0.options.0": "Mechanism I only",
"parts.0.options.1": "Mechanism II only",
"parts.0.options.2": "Mechanism III only",
"parts.0.options.3": "Mechanisms I and II"
},
"p13-18": {
"stem": "<p>For the reaction $\\ce{2NO(g) + Br2(g) -> 2NOBr(g)}$, the initial rate of formation of NOBr was measured.</p><div class=\"tbl-wrap\"><table class=\"tbl\"><thead><tr><th>Exp</th><th>[NO] (mol/L)</th><th>[Br<sub>2</sub>] (mol/L)</th><th>Initial rate of NOBr formation (M/s)</th></tr></thead><tbody><tr><td>1</td><td>0.02</td><td>0.02</td><td>$9.6\\times10^{-2}$</td></tr><tr><td>2</td><td>0.04</td><td>0.02</td><td>$3.8\\times10^{-1}$</td></tr><tr><td>3</td><td>0.02</td><td>0.04</td><td>$1.9\\times10^{-1}$</td></tr></tbody></table></div>",
"parts.0.prompt": "Determine the rate law.",
"parts.1.prompt": "Calculate the rate constant k (use Exp 1).",
"parts.2.prompt": "In Exp 2, calculate [NO] remaining when half of the original Br<sub>2</sub> has been consumed.",
"parts.3.prompt": "Which mechanism is consistent with the rate law in (a)?",
"parts.3.options.2": "Both are consistent",
"parts.3.options.3": "Neither is consistent"
},
"p13-21": {
"stem": "<p>For a zero-order reaction, $k=0.025\\ \\mathrm{M\\,s^{-1}}$ and $[\\mathrm A]_0=0.50$ M.</p>",
"parts.0.prompt": "Calculate the half-life.",
"parts.1.prompt": "Calculate the time required for A to be completely consumed."
},
"p13-24": {
"stem": "<p>A reaction is <b>zero order</b> in reactant A.</p>",
"parts.0.prompt": "Which of the following statements is correct?",
"parts.0.options.0": "Doubling [A] doubles the reaction rate",
"parts.0.options.1": "A plot of $[\\mathrm A]$ vs. $t$ is a straight line with slope $-k$",
"parts.0.options.2": "The reaction rate decreases over time",
"parts.0.options.3": "The half-life increases as the reaction proceeds",
"parts.1.prompt": "If $k=0.040\\ \\mathrm{M\\,s^{-1}}$ and $[\\mathrm A]_0=0.60$ M, calculate $[\\mathrm A]$ after 9.0 s."
},
"p13-25": {
"stem": "<p>In $k=Ae^{-E_a/RT}$, one factor is changed while all other conditions are held constant.</p>",
"parts.0.prompt": "If the activation energy $E_a$ is increased, what happens to the rate constant $k$?",
"parts.0.options.0": "Increases",
"parts.0.options.1": "Decreases",
"parts.0.options.2": "Does not change",
"parts.1.prompt": "If the temperature $T$ is raised, what happens to the rate constant $k$?",
"parts.1.options.0": "Increases",
"parts.1.options.1": "Decreases",
"parts.1.options.2": "Does not change",
"parts.2.prompt": "At the same temperature, which has the larger $k$: reaction X with $E_a$ = 50 kJ/mol or reaction Y with $E_a$ = 80 kJ/mol? (Assume the same $A$ value.)",
"parts.2.options.2": "They are equal"
},
"p13-26": {
"stem": "<p>The rate constant of a reaction is $2.0\\times10^{-3}$ at 300 K and $1.0\\times10^{-2}$ at 320 K (units omitted). Calculate the activation energy in kJ/mol.</p>"
},
"p13-27": {
"stem": "<p>A zero-order reaction has an activation energy of 50.0 kJ/mol. At 300 K with $[\\mathrm A]_0=0.80$ M, the half-life is 40.0 s.</p>",
"parts.0.prompt": "Rate constant at 300 K",
"parts.1.prompt": "Rate constant at 320 K",
"parts.2.prompt": "Half-life at 320 K with the same initial concentration"
},
"p13-23": {
"stem": "<p>At constant temperature, if the concentration of a reactant is doubled, what happens to the rate constant $k$?</p>",
"parts.0.options.0": "It doubles",
"parts.0.options.1": "It is halved",
"parts.0.options.2": "It does not change",
"parts.0.options.3": "It depends on the reaction order"
},
"p14-01": {
"stem": "<p>Write the equilibrium constant expression $K_c$ for $\\ce{2NO(g) + O2(g) <=> 2NO2(g)}$.</p>"
},
"p14-02": {
"stem": "<p>For $\\ce{2NO(g) + O2(g) <=> 2NO2(g)}$ at 230 °C, the equilibrium concentrations are [NO] = 0.0542 M, [O<sub>2</sub>] = 0.127 M, and [NO<sub>2</sub>] = 15.5 M. Calculate $K_c$.</p>"
},
"p14-03": {
"stem": "<p>For $\\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$ at 250 °C, $K_P=1.05$. At equilibrium, $P_{\\ce{PCl5}}=0.875$ atm and $P_{\\ce{PCl3}}=0.463$ atm. What is $P_{\\ce{Cl2}}$?</p>"
},
"p14-04": {
"stem": "<p>For $\\ce{CO(g) + 2H2(g) <=> CH3OH(g)}$, $K_c=10.5$ (220 °C). What is $K_P$ at the same temperature?</p>"
},
"p14-05": {
"stem": "<p>At 25 °C, $K_c=4.17\\times10^{-34}$ for $\\ce{2HCl(g) <=> H2(g) + Cl2(g)}$. What is $K_c$ for $\\ce{H2(g) + Cl2(g) <=> 2HCl(g)}$ at the same temperature?</p>"
},
"p14-07": {
"stem": "<p>Consider $\\ce{Br2(g) <=> 2Br(g)}$ at 1600 °C. When 1.05 mol of Br<sub>2</sub> is placed in a 0.980 L flask, 1.20 % of the Br<sub>2</sub> dissociates. Calculate $K_c$.</p>"
},
"p14-08": {
"stem": "<p>For $\\ce{A <=> B + C}$, $K_c=4.8\\times10^{-2}$ (80 °C), and the forward rate constant is $k_f=3.2\\times10^{2}\\ \\mathrm{s^{-1}}$. Calculate the reverse rate constant $k_r$.</p>"
},
"p14-09": {
"stem": "<p>At 430 °C, $K_c=54.3$ for $\\ce{H2(g) + I2(g) <=> 2HI(g)}$. A 1.00 L container is charged with 0.243 mol H<sub>2</sub>, 0.146 mol I<sub>2</sub>, and 1.98 mol HI.</p>",
"parts.0.prompt": "What is $Q_c$?",
"parts.1.prompt": "In which direction will the net reaction proceed?",
"parts.1.options.0": "To the right (forward) — toward products",
"parts.1.options.1": "To the left (reverse) — toward reactants",
"parts.1.options.2": "Already at equilibrium"
},
"p14-10": {
"stem": "<p>At 375 °C, $K_c=1.2$ for $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$. A 3.50 L container holds 0.249 mol N<sub>2</sub>, $3.21\\times10^{-2}$ mol H<sub>2</sub>, and $6.42\\times10^{-4}$ mol NH<sub>3</sub>.</p>",
"parts.0.prompt": "What is $Q_c$?",
"parts.0.hint": "First divide each mol amount by 3.50 L to get concentrations!",
"parts.1.prompt": "In which direction will the net reaction proceed?",
"parts.1.options.0": "To the right (forward) — toward products",
"parts.1.options.1": "To the left (reverse) — toward reactants",
"parts.1.options.2": "Already at equilibrium"
},
"p14-11": {
"stem": "<p>At 35 °C, $K_c=6.5\\times10^{4}$ for $\\ce{2NO(g) + Cl2(g) <=> 2NOCl(g)}$. In a 2.0 L flask, $2.0\\times10^{-2}$ mol NO, $8.3\\times10^{-3}$ mol Cl<sub>2</sub>, and 6.8 mol NOCl are mixed. In which direction will the net reaction proceed to reach equilibrium?</p>",
"parts.0.options.0": "To the right (forward) — toward products",
"parts.0.options.1": "To the left (reverse) — toward reactants",
"parts.0.options.2": "Already at equilibrium"
},
"p14-12": {
"stem": "<p>At 200 °C, $K_c=24.0$ for cis-stilbene ⇌ trans-stilbene. Initially only cis-stilbene is present, at 0.850 mol/L. What is [trans-stilbene] at equilibrium?</p>",
"parts.0.hint": "Don't plug the initial concentrations straight into the K expression → use an ICE table"
},
"p14-13": {
"stem": "<p>For $\\ce{H2(g) + I2(g) <=> 2HI(g)}$ at 430 °C, $K_c=54.3$. Only 0.500 mol H<sub>2</sub> and 0.500 mol I<sub>2</sub> are placed in a 1.00 L container. Calculate the equilibrium concentrations.</p>"
},
"p14-14": {
"stem": "<p>For $\\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$, $K_P=5.60\\times10^{4}$ (350 °C). The initial partial pressures are $P_{\\ce{SO2}}=0.350$ atm and $P_{\\ce{O2}}=0.762$ atm (total 1.112 atm).</p>",
"parts.0.prompt": "At equilibrium, is the total pressure greater or less than 1.112 atm?",
"parts.0.options.0": "Less",
"parts.0.options.1": "Greater",
"parts.0.options.2": "The same",
"parts.1.prompt": "Total pressure at equilibrium",
"parts.1.hint": "Because K is very large, you may assume that SO₂ reacts almost completely."
},
"p14-15": {
"stem": "<p>Consider the equilibrium $\\ce{SO2(g) + Cl2(g) <=> SO2Cl2(g)}$ at constant temperature. In which direction does the equilibrium shift in response to each of the following stresses?</p>",
"parts.0.prompt": "Cl<sub>2</sub> is added",
"parts.0.options.0": "To the right (forward) — toward products",
"parts.0.options.1": "To the left (reverse) — toward reactants",
"parts.0.options.2": "No shift",
"parts.1.prompt": "Some SO<sub>2</sub>Cl<sub>2</sub> is removed",
"parts.1.options.0": "To the right (forward) — toward products",
"parts.1.options.1": "To the left (reverse) — toward reactants",
"parts.1.options.2": "No shift",
"parts.2.prompt": "Some SO<sub>2</sub> is removed",
"parts.2.options.0": "To the right (forward) — toward products",
"parts.2.options.1": "To the left (reverse) — toward reactants",
"parts.2.options.2": "No shift"
},
"p14-16": {
"stem": "<p>$\\ce{PCl3(g) + Cl2(g) <=> PCl5(g)}$, $\\Delta H=-92.5$ kJ/mol. Which of the following would produce <b>more</b> product (PCl<sub>5</sub>)?</p>",
"parts.0.options.0": "Decreasing the concentration of PCl<sub>3</sub>",
"parts.0.options.1": "Increasing the pressure",
"parts.0.options.2": "Increasing the temperature",
"parts.0.options.3": "None of the above"
},
"p14-17": {
"stem": "<p>At 25 °C, $K_c=4.63\\times10^{-3}$ for $\\ce{N2O4(g) <=> 2NO2(g)}$.</p>",
"parts.0.prompt": "$K_c$ for $\\ce{2NO2(g) <=> N2O4(g)}$",
"parts.1.prompt": "$K_c$ for $\\ce{1/2N2O4(g) <=> NO2(g)}$"
},
"p14-18": {
"stem": "<p>$\\ce{N2O4(g) <=> 2NO2(g)}$, $\\Delta H^\\circ=+58.0$ kJ/mol (colorless ⇌ brown). The system is <b>heated</b>.</p>",
"parts.0.prompt": "In which direction does the equilibrium shift?",
"parts.0.options.0": "To the right (forward) — toward products",
"parts.0.options.1": "To the left (reverse) — toward reactants",
"parts.0.options.2": "No shift",
"parts.1.prompt": "What happens to the value of $K_c$?",
"parts.1.options.0": "Increases",
"parts.1.options.1": "Decreases",
"parts.1.options.2": "Does not change"
},
"p14-19": {
"stem": "<p>For an exothermic reaction, which of the following <b>changes the value of the equilibrium constant K</b>?</p>",
"parts.0.options.0": "Increasing the concentration of a reactant",
"parts.0.options.1": "Decreasing the volume of the container",
"parts.0.options.2": "Increasing the temperature",
"parts.0.options.3": "Removing some of the product"
},
"p14-20": {
"stem": "<p>For $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$, $K_c=0.50$ (400 °C = 673 K). What is $K_P$ at the same temperature?</p>"
},
"p14-21": {
"stem": "<p>The system $\\ce{FeSCN^2+(aq) <=> Fe^3+(aq) + SCN-(aq)}$ (red ⇌ pale yellow + colorless) is at equilibrium. In which direction does the equilibrium shift when a small amount of each of the following is dissolved (ignore any volume change)?</p>",
"parts.0.options.0": "To the right (forward) — toward products",
"parts.0.options.1": "To the left (reverse) — toward reactants",
"parts.0.options.2": "No shift",
"parts.1.options.0": "To the right (forward) — toward products",
"parts.1.options.1": "To the left (reverse) — toward reactants",
"parts.1.options.2": "No shift",
"parts.2.prompt": "H<sub>2</sub>C<sub>2</sub>O<sub>4</sub> ($\\ce{C2O4^2-}$ binds to Fe<sup>3+</sup>)",
"parts.2.options.0": "To the right (forward) — toward products",
"parts.2.options.1": "To the left (reverse) — toward reactants",
"parts.2.options.2": "No shift",
"parts.3.prompt": "A substance that releases $\\ce{CO3^2-}$, which forms a precipitate with Fe<sup>3+</sup>",
"parts.3.options.0": "To the right (forward) — toward products",
"parts.3.options.1": "To the left (reverse) — toward reactants",
"parts.3.options.2": "No shift",
"parts.4.options.0": "To the right (forward) — toward products",
"parts.4.options.1": "To the left (reverse) — toward reactants",
"parts.4.options.2": "No shift"
},
"p14-22": {
"stem": "<p>At constant temperature, a piston is pushed down so that the volume of an equilibrium mixture is suddenly reduced to <b>half</b>.</p>",
"parts.0.prompt": "$\\ce{N2O4(g) <=> 2NO2(g)}$: immediately after compression, $Q_c$ is how many times $K_c$?",
"parts.0.hint": "Every concentration doubles. The numerator is squared!",
"parts.0.unit": "times",
"parts.1.prompt": "In which direction does the reaction in (a) shift?",
"parts.1.options.0": "To the right (forward) — toward products",
"parts.1.options.1": "To the left (reverse) — toward reactants",
"parts.1.options.2": "No shift",
"parts.2.prompt": "$\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$: immediately after compression, $Q_c$ is how many times $K_c$?",
"parts.2.unit": "times",
"parts.3.prompt": "In which direction does $\\ce{H2(g) + I2(g) <=> 2HI(g)}$ shift?",
"parts.3.options.0": "To the right (forward) — toward products",
"parts.3.options.1": "To the left (reverse) — toward reactants",
"parts.3.options.2": "No shift"
},
"p14-23": {
"stem": "<p>A solution of $\\ce{Co(H2O)6^2+(aq)}$ (pink) $+\\,4\\ce{Cl-(aq) <=> CoCl4^2-(aq)}$ (blue) $+\\,6\\ce{H2O(l)}$ turns <b>blue</b> when heated on a hot plate and <b>pink</b> when placed in ice water.</p>",
"parts.0.prompt": "The forward reaction (pink → blue) is",
"parts.0.options.0": "Endothermic ($\\Delta H&gt;0$)",
"parts.0.options.1": "Exothermic ($\\Delta H&lt;0$)",
"parts.0.options.2": "Cannot be determined",
"parts.1.prompt": "When the temperature is increased, $K_c$",
"parts.1.options.0": "Increases",
"parts.1.options.1": "Decreases",
"parts.1.options.2": "Does not change",
"parts.2.prompt": "When more $\\ce{Cl-}$ is added at the same temperature, $K_c$",
"parts.2.options.0": "Increases",
"parts.2.options.1": "Decreases",
"parts.2.options.2": "Does not change"
},
"p15-01": {
"stem": "<p>Answer the following for $\\ce{H2PO4-}$.</p>",
"parts.0.prompt": "What is its conjugate base?",
"parts.1.prompt": "What is its conjugate acid?"
},
"p15-02": {
"stem": "<p>A household ammonia cleaning solution has $[\\mathrm{OH^-}]=0.0025$ M (25 °C). Calculate $[\\mathrm H^+]$.</p>"
},
"p15-03": {
"stem": "<p>The $[\\mathrm H^+]$ of a bottle of wine was $3.2\\times10^{-4}$ M right after it was opened and $1.0\\times10^{-3}$ M after it stood for a month. Calculate the pH on these two occasions.</p>",
"parts.0.prompt": "Right after opening",
"parts.1.prompt": "After one month"
},
"p15-04": {
"stem": "<p>Calculate the pH of each of the following solutions (25 °C).</p>"
},
"p15-05": {
"stem": "<p>You have 5.50 mL of a 0.360 M KOH solution.</p>",
"parts.0.prompt": "Moles of KOH",
"parts.1.prompt": "pOH of the solution"
},
"p15-06": {
"stem": "<p>Calculate the pH of a 0.036 M nitrous acid ($\\ce{HNO2}$) solution. ($K_a=4.5\\times10^{-4}$)</p>",
"parts.0.prompt": "Can the approximation $x=\\sqrt{K_aC_0}$ be used?",
"parts.0.options.0": "Yes (less than 5 %)",
"parts.0.options.1": "No (about 11 % > 5 %)"
},
"p15-07": {
"stem": "<p>For HF, $K_a=7.1\\times10^{-4}$ (25 °C).</p>",
"parts.0.prompt": "pH of 0.50 M HF",
"parts.1.prompt": "pH of 0.050 M HF",
"parts.2.prompt": "Which case requires solving a quadratic equation?",
"parts.2.options.2": "Both",
"parts.2.options.3": "Neither"
},
"p15-08": {
"stem": "<p>The pH of a 0.10 M formic acid (HCOOH) solution is 2.39. What is $K_a$?</p>"
},
"p15-09": {
"stem": "<p>What is the pH of a 0.40 M ammonia solution? ($K_b=1.8\\times10^{-5}$)</p>"
},
"p15-10": {
"stem": "<p>A 0.0560 g sample of acetic acid (CH<sub>3</sub>COOH, 60.05 g/mol) is dissolved in enough water to make 50.0 mL of solution. $K_a=1.8\\times10^{-5}$.</p>",
"parts.0.prompt": "Initial concentration of acetic acid",
"parts.1.prompt": "Equilibrium $[\\mathrm H^+]$ (=[CH<sub>3</sub>COO<sup>−</sup>])",
"parts.2.prompt": "Equilibrium [CH<sub>3</sub>COOH]"
},
"p15-11": {
"stem": "<p>The pH of a 0.30 M solution of a weak base is 10.66. What is the $K_b$ of the base?</p>"
},
"p15-12": {
"stem": "<p>Compare the pH of 0.040 M HCl and 0.040 M $\\ce{H2SO4}$. (The first ionization of $\\ce{H2SO4}$ is complete; $K_a=1.3\\times10^{-2}$ for $\\ce{HSO4-}$)</p>",
"parts.0.prompt": "pH of HCl",
"parts.1.prompt": "pH of $\\ce{H2SO4}$",
"parts.2.prompt": "Which solution is more acidic?",
"parts.2.options.2": "Same"
},
"p15-13": {
"stem": "<p>Calculate the equilibrium concentrations in a 0.20 M $\\ce{KHSO4}$ solution. (K<sup>+</sup> is a spectator ion; $K_a=1.3\\times10^{-2}$ for $\\ce{HSO4-}$)</p>"
},
"p15-14": {
"stem": "<p>Calculate the equilibrium concentrations in a 0.10 M oxalic acid ($\\ce{H2C2O4}$) solution. ($K_{a_1}=6.5\\times10^{-2}$, $K_{a_2}=6.1\\times10^{-5}$)</p>"
},
"p15-15": {
"stem": "<p>Calculate the concentrations of $\\ce{H2C2O4}$, $\\ce{HC2O4-}$, $\\ce{C2O4^2-}$, and $\\mathrm H^+$ in a 0.20 M oxalic acid solution.</p>"
},
"p15-16": {
"stem": "<p>A 1 M solution of a very weak monoprotic acid has a pH of 5. What is the $K_a$ of the acid?</p>"
},
"p15-17": {
"stem": "<p>$K_a=1\\times10^{-2}$ for $\\ce{HSO4-}$. What is $K_b$ for $\\ce{SO4^2-}$?</p>"
},
"p15-18": {
"stem": "<p>Aniline, $\\ce{C6H5NH2}$, is a weak base with $K_b=3.8\\times10^{-10}$.</p>",
"parts.0.prompt": "Write the equation for the reaction of aniline with water.",
"parts.1.prompt": "Equilibrium $[\\mathrm{OH^-}]$ in a 0.25 M solution",
"parts.2.prompt": "pH of this solution"
},
"p15-19": {
"stem": "<p>Given HCOOH ($K_a=1.7\\times10^{-4}$) and HCN ($K_a=4.9\\times10^{-10}$), which conjugate base, $\\ce{HCOO-}$ or $\\ce{CN-}$, is the stronger base?</p>",
"parts.0.options.2": "Same"
},
"p15-20": {
"stem": "<p>In the reaction $\\ce{BF3 + NH3 -> F3B-NH3}$, which species is the <b>Lewis acid</b>?</p>",
"parts.0.options.3": "Both"
},
"p15-21": {
"stem": "<p>Which of the following is a <b>weak acid</b>?</p>"
},
"p15-22": {
"stem": "<p>Given $K_a=7.1\\times10^{-4}$ for HF, what is $K_b$ for $\\ce{F-}$?</p>"
},
"p15-23": {
"stem": "<p>What is the pH of a 0.010 M $\\ce{Ba(OH)2}$ solution? (25 °C)</p>"
}
};
  const byId = new Map(PROBLEMS.map(p => [p.id, p]));
  for (const [id, f] of Object.entries(EN)) {
    const p = byId.get(id); if (!p) continue;
    for (const [k, v] of Object.entries(f)) {
      const path = k.split("."), last = path.pop();
      let o = p; for (const s of path) o = o[s];
      const ko = o[last];
      if (k === "stem") o[last] = v + `<div class="ko">${ko}</div>`;
      else if (last === "prompt") o[last] = v + `<span class="ko"> · ${ko}</span>`;
      else o[last] = v;
    }
  }
})();
