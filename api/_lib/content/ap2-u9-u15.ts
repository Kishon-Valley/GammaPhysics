import type { PassMcq } from './index.js';

// Pass questions: AP Physics 2, Units 9-15. Drafts until a person has worked
// each one. Constants as on the AP equation sheet: R = 8.31 J/(mol·K),
// k = 9.0 × 10⁹ N·m²/C², e = 1.6 × 10⁻¹⁹ C, ε₀ = 8.85 × 10⁻¹² C²/(N·m²),
// m_p = 1.67 × 10⁻²⁷ kg, m_e = 9.11 × 10⁻³¹ kg, h = 6.63 × 10⁻³⁴ J·s, hc = 1240 eV·nm.

const m = String.raw;
type Link = { title: string; url: string };
const q = (id: string, stem: string, choices: string[], answer: number, explanation: string, seeAlso?: Link): PassMcq => ({
  id,
  stem,
  choices,
  answer,
  explanation,
  seeAlso,
  reviewed: false,
});

const unit = (n: number, slug: string, title: string): Link => ({ title: `Unit ${n} guide: ${title}`, url: `/ap-physics-2/${slug}` });
const heat: Link = { title: 'Notes: temperature and heat', url: '/thermodynamics/thermal-physics/temperature-and-heat' };
const idealGas: Link = { title: 'Notes: the ideal gas and kinetic theory', url: '/thermodynamics/thermal-physics/ideal-gas-and-kinetic-theory' };
const firstLaw: Link = { title: 'Notes: the first law and PV diagrams', url: '/thermodynamics/laws/first-law-and-pv-diagrams' };
const secondLaw: Link = { title: 'Notes: the second law and heat engines', url: '/thermodynamics/laws/second-law-and-heat-engines' };
const spectra: Link = { title: 'Notes: energy levels and spectra', url: '/modern-physics/atoms/energy-levels-and-spectra' };
const decay: Link = { title: 'Notes: radioactive decay and half-life', url: '/modern-physics/nuclear/radioactive-decay-and-half-life' };
const massEnergy: Link = { title: 'Notes: mass-energy and binding energy', url: '/modern-physics/nuclear/mass-energy-and-binding-energy' };
const u10 = unit(10, 'unit-10-electric-force-field-and-potential', 'Electric Force, Field, and Potential');
const u11 = unit(11, 'unit-11-electric-circuits', 'Electric Circuits');
const u12 = unit(12, 'unit-12-magnetism-and-electromagnetism', 'Magnetism and Electromagnetism');
const u13 = unit(13, 'unit-13-geometric-optics', 'Geometric Optics');
const u14 = unit(14, 'unit-14-waves-sound-and-physical-optics', 'Waves, Sound, and Physical Optics');
const u15 = unit(15, 'unit-15-modern-physics', 'Modern Physics');

export const AP2_U9_U15: Record<string, PassMcq[]> = {
  'unit-9-thermodynamics': [
    q(
      'pass-ap2-u9-001',
      'An ideal gas is slowly compressed to half its volume while its temperature is held constant. What happens to its pressure?',
      ['It doubles.', 'It halves.', 'It becomes four times as large.', 'It does not change.'],
      0,
      m`With $n$ and $T$ fixed, the ideal gas law gives $PV = \text{constant}$. Halving $V$ doubles $P$. (Molecules hit the walls twice as often, because the same number are packed into half the space.)`,
      idealGas,
    ),
    q(
      'pass-ap2-u9-002',
      m`How much heat is needed to warm $0.50\ \text{kg}$ of water from $20^\circ\text{C}$ to $80^\circ\text{C}$? The specific heat of water is $4186\ \text{J/(kg}\cdot \text{°C)}$.`,
      [m`$2.1 \times 10^3\ \text{J}$`, m`$3.1 \times 10^4\ \text{J}$`, m`$1.3 \times 10^5\ \text{J}$`, m`$2.5 \times 10^5\ \text{J}$`],
      2,
      m`$$
Q = mc\,\Delta T = (0.50)(4186)(60) \approx 1.3 \times 10^5\ \text{J}
$$

A temperature *change* is the same in Celsius degrees and kelvins.`,
      heat,
    ),
    q(
      'pass-ap2-u9-003',
      m`A gas is taken around a rectangular cycle on a PV diagram, clockwise, between pressures of $1.0 \times 10^5\ \text{Pa}$ and $3.0 \times 10^5\ \text{Pa}$ and volumes of $0.010\ \text{m}^3$ and $0.030\ \text{m}^3$. How much net work does the gas do on its surroundings in each cycle?`,
      [m`$2.0 \times 10^3\ \text{J}$`, m`$4.0 \times 10^3\ \text{J}$`, m`$6.0 \times 10^3\ \text{J}$`, m`$9.0 \times 10^3\ \text{J}$`],
      1,
      m`The net work in a cycle is the area enclosed on the PV diagram:

$$
W = \Delta P\,\Delta V = (2.0 \times 10^5)(0.020) = 4.0 \times 10^3\ \text{J}
$$

A clockwise cycle means the gas does positive net work on its surroundings, like an engine. $6.0 \times 10^3\ \text{J}$ is the work done by the gas during the high-pressure expansion alone.`,
      firstLaw,
    ),
    q(
      'pass-ap2-u9-004',
      'A gas in an insulated cylinder is quickly compressed, so no heat enters or leaves (an adiabatic process). What happens to its temperature?',
      [
        'It stays the same, because no heat flows.',
        'It decreases, because the gas is squeezed.',
        'It decreases, because work is done on the gas.',
        'It increases, because work done on the gas raises its internal energy.',
      ],
      3,
      m`With $Q = 0$, the first law gives $\Delta U = W$, where $W$ is the work done on the gas. Compressing the gas does positive work on it, so its internal energy, and its temperature, rise. This is why a bicycle pump gets warm.`,
      firstLaw,
    ),
    q(
      'pass-ap2-u9-005',
      m`A wall has an area of $10\ \text{m}^2$, a thickness of $0.20\ \text{m}$ and a thermal conductivity of $0.80\ \text{W/(m}\cdot \text{K)}$. The inside is $20\ \text{K}$ warmer than the outside. At what rate does heat flow through the wall?`,
      [m`$16\ \text{W}$`, m`$80\ \text{W}$`, m`$320\ \text{W}$`, m`$800\ \text{W}$`],
      3,
      m`For conduction through a slab,

$$
\frac{Q}{\Delta t} = \frac{kA\,\Delta T}{L} = \frac{(0.80)(10)(20)}{0.20} = 800\ \text{W}
$$

A thicker wall ($L$ larger) would let heat through more slowly.`,
      heat,
    ),
    q(
      'pass-ap2-u9-006',
      'Which statement about the entropy of an isolated system is consistent with the second law of thermodynamics?',
      [
        'It always stays exactly the same.',
        'It never decreases.',
        'It always decreases over time.',
        'It can increase or decrease with equal probability.',
      ],
      1,
      m`The second law says the total entropy of an isolated system never decreases; it increases in any real (irreversible) process and stays constant only in an idealized reversible one. Entropy *can* decrease in part of a system, like water freezing in a freezer, but only if it increases by at least as much somewhere else.`,
      secondLaw,
    ),
    q(
      'pass-ap2-u9-007',
      m`$1.0\ \text{kg}$ of water at $80^\circ\text{C}$ is mixed with $3.0\ \text{kg}$ of water at $20^\circ\text{C}$ in an insulated container. What is the final temperature?`,
      [m`$35^\circ\text{C}$`, m`$40^\circ\text{C}$`, m`$50^\circ\text{C}$`, m`$65^\circ\text{C}$`],
      0,
      m`Heat lost by the hot water equals heat gained by the cold water; the specific heat cancels:

$$
(1.0)(80 - T) = (3.0)(T - 20) \quad\Rightarrow\quad T = 35^\circ\text{C}
$$

$50^\circ\text{C}$ is the simple average, which would be right only for equal masses.`,
      heat,
    ),
    q(
      'pass-ap2-u9-008',
      m`A sealed rigid container of gas at $27^\circ\text{C}$ is heated until its pressure doubles. What is the new temperature?`,
      [m`$54^\circ\text{C}$`, m`$327^\circ\text{C}$`, m`$600^\circ\text{C}$`, m`$627^\circ\text{C}$`],
      1,
      m`At constant volume, $P \propto T$ only when $T$ is in kelvins. $27^\circ\text{C} = 300\ \text{K}$, so doubling the pressure means $T = 600\ \text{K} = 327^\circ\text{C}$. Doubling the Celsius temperature ($54^\circ\text{C}$) is the classic mistake.`,
      idealGas,
    ),
  ],

  'unit-10-electric-force-field-and-potential': [
    q(
      'pass-ap2-u10-001',
      m`A $+q$ charge and a $+4q$ charge are $0.30\ \text{m}$ apart. How far from the $+q$ charge, on the line between them, is the electric field zero?`,
      [m`$0.060\ \text{m}$`, m`$0.10\ \text{m}$`, m`$0.15\ \text{m}$`, m`$0.20\ \text{m}$`],
      1,
      m`Between the charges the two fields point in opposite directions, so they cancel where $\dfrac{kq}{x^2} = \dfrac{k(4q)}{(0.30 - x)^2}$. Taking square roots, $0.30 - x = 2x$, so $x = 0.10\ \text{m}$. The zero point is closer to the smaller charge.`,
      u10,
    ),
    q(
      'pass-ap2-u10-002',
      m`What is the electric potential $0.30\ \text{m}$ from a point charge of $+3.0\ \text{nC}$ (taking $V = 0$ far away)?`,
      [m`$9.0\ \text{V}$`, m`$30\ \text{V}$`, m`$90\ \text{V}$`, m`$300\ \text{V}$`],
      2,
      m`$$
V = \frac{kq}{r} = \frac{(9.0 \times 10^9)(3.0 \times 10^{-9})}{0.30} = 90\ \text{V}
$$

Potential falls off as $1/r$, not $1/r^2$ like the field; $300\ \text{V}$ divides by $r^2$.`,
      u10,
    ),
    q(
      'pass-ap2-u10-003',
      m`How much work must be done to move a $+2.0\ \mu\text{C}$ charge slowly from a point at $50\ \text{V}$ to a point at $200\ \text{V}$?`,
      [m`$1.0 \times 10^{-4}\ \text{J}$`, m`$3.0 \times 10^{-4}\ \text{J}$`, m`$4.0 \times 10^{-4}\ \text{J}$`, m`$5.0 \times 10^{-4}\ \text{J}$`],
      1,
      m`The work done by an outside agent equals the increase in electric potential energy:

$$
W = q\,\Delta V = (2.0 \times 10^{-6})(200 - 50) = 3.0 \times 10^{-4}\ \text{J}
$$

Only the potential *difference* matters, not the potential at either point alone.`,
      u10,
    ),
    q(
      'pass-ap2-u10-004',
      'A negatively charged rod is held near (not touching) a neutral metal sphere. The sphere is briefly connected to ground, the ground connection is removed, and then the rod is taken away. What charge does the sphere end up with?',
      [
        'Negative',
        'None: it is still neutral.',
        'Negative on one side and positive on the other, with zero net charge',
        'Positive',
      ],
      3,
      m`The rod repels electrons in the sphere, and while it is grounded some of them escape to the ground. Removing the ground connection traps the sphere with fewer electrons than protons. When the rod is taken away, the sphere keeps that net positive charge. Charging by induction always gives the opposite sign to the rod.`,
      u10,
    ),
    q(
      'pass-ap2-u10-005',
      'In a diagram of electric field lines, what does it mean where the lines are drawn closer together?',
      [
        'The electric field is stronger there.',
        'The electric potential is zero there.',
        'The electric field is weaker there.',
        'A charge placed there would feel no force.',
      ],
      0,
      m`The density of field lines shows the field's strength: lines crowd together near a charge, where the field is strong, and spread out farther away. The direction of the lines shows which way a positive test charge would be pushed.`,
      u10,
    ),
    q(
      'pass-ap2-u10-006',
      m`A parallel-plate capacitor has plates of area $0.020\ \text{m}^2$ separated by $1.0\ \text{mm}$ of air. What is its capacitance?`,
      [m`$1.8 \times 10^{-13}\ \text{F}$`, m`$1.8 \times 10^{-10}\ \text{F}$`, m`$1.8 \times 10^{-8}\ \text{F}$`, m`$1.8 \times 10^{-7}\ \text{F}$`],
      1,
      m`$$
C = \frac{\varepsilon_0 A}{d} = \frac{(8.85 \times 10^{-12})(0.020)}{1.0 \times 10^{-3}} \approx 1.8 \times 10^{-10}\ \text{F}
$$

Convert the gap to meters first; using $1.0$ (mm) for $d$ gives the $10^{-13}$ answer.`,
      u10,
    ),
    q(
      'pass-ap2-u10-007',
      m`A proton is released from rest in a uniform electric field of $2.0 \times 10^3\ \text{N/C}$. What is the magnitude of its acceleration?`,
      [m`$3.2 \times 10^{-16}\ \text{m/s}^2$`, m`$2.0 \times 10^3\ \text{m/s}^2$`, m`$1.9 \times 10^{11}\ \text{m/s}^2$`, m`$3.5 \times 10^{14}\ \text{m/s}^2$`],
      2,
      m`$$
a = \frac{eE}{m_p} = \frac{(1.6 \times 10^{-19})(2.0 \times 10^3)}{1.67 \times 10^{-27}} \approx 1.9 \times 10^{11}\ \text{m/s}^2
$$

$3.2 \times 10^{-16}$ is the force in newtons, and $3.5 \times 10^{14}$ uses the electron's mass. Gravity ($9.8\ \text{m/s}^2$) is negligible by comparison.`,
      u10,
    ),
    q(
      'pass-ap2-u10-008',
      'A charge is moved along an equipotential surface. Which statement is true?',
      [
        'The electric field does positive work on the charge.',
        'The electric field does negative work on the charge.',
        'The electric field does no work on the charge.',
        'The charge must be moving parallel to the electric field.',
      ],
      2,
      m`Every point on an equipotential has the same potential, so $\Delta V = 0$ and $W = -q\,\Delta V = 0$. This is why field lines always cross equipotential surfaces at right angles: there is no component of the field along the surface.`,
      u10,
    ),
  ],

  'unit-11-electric-circuits': [
    q(
      'pass-ap2-u11-001',
      m`A $4.0\ \Omega$ resistor is in series with a parallel pair of $6.0\ \Omega$ and $3.0\ \Omega$ resistors, all connected to an ideal $12\ \text{V}$ battery. What is the current in the $3.0\ \Omega$ resistor?`,
      [m`$0.67\ \text{A}$`, m`$1.3\ \text{A}$`, m`$2.0\ \text{A}$`, m`$4.0\ \text{A}$`],
      1,
      m`The parallel pair is equivalent to $2.0\ \Omega$, so the whole circuit is $6.0\ \Omega$ and the battery current is $12/6.0 = 2.0\ \text{A}$. The parallel pair has $(2.0)(2.0) = 4.0\ \text{V}$ across it, so

$$
I_3 = \frac{4.0}{3.0} \approx 1.3\ \text{A}
$$

The other $0.67\ \text{A}$ goes through the $6.0\ \Omega$ resistor.`,
      u11,
    ),
    q(
      'pass-ap2-u11-002',
      m`A battery with an emf of $9.0\ \text{V}$ and internal resistance $1.0\ \Omega$ is connected to an $8.0\ \Omega$ resistor. What is the potential difference across the battery's terminals?`,
      [m`$1.0\ \text{V}$`, m`$8.0\ \text{V}$`, m`$9.0\ \text{V}$`, m`$10\ \text{V}$`],
      1,
      m`The current is $I = \dfrac{\mathcal{E}}{R + r} = \dfrac{9.0}{9.0} = 1.0\ \text{A}$. The terminal voltage is the emf minus the drop across the internal resistance:

$$
\Delta V = \mathcal{E} - Ir = 9.0 - (1.0)(1.0) = 8.0\ \text{V}
$$`,
      u11,
    ),
    q(
      'pass-ap2-u11-003',
      'Kirchhoff’s loop rule says the potential differences around any closed loop of a circuit add up to zero. Which conservation law is it based on?',
      ['Conservation of charge', 'Conservation of momentum', 'Conservation of mass', 'Conservation of energy'],
      3,
      m`A charge that goes around a loop ends up at the same potential it started at, so it gains and loses equal amounts of energy along the way. That is conservation of energy. (The junction rule, that current in equals current out, comes from conservation of charge.)`,
      u11,
    ),
    q(
      'pass-ap2-u11-004',
      'One light bulb connected to an ideal battery glows normally. If three identical bulbs are connected in series to the same battery instead, how bright is each one?',
      [
        'As bright as the single bulb',
        'One-third as bright',
        'Dimmer than the single bulb: one-ninth of its power',
        'Three times as bright',
      ],
      2,
      m`The resistance triples, so the current is one-third as large. Each bulb's power is $P = I^2R$, so it is $(\tfrac{1}{3})^2 = \tfrac{1}{9}$ of the single bulb's power. (Each bulb also gets only a third of the battery's voltage: $P = (\Delta V)^2/R$ gives the same $\tfrac{1}{9}$.)`,
      u11,
    ),
    q(
      'pass-ap2-u11-005',
      'A wire is replaced by one of the same material with twice the length and twice the cross-sectional area. How does its resistance compare with the original?',
      ['It is the same.', 'It is twice as large.', 'It is half as large.', 'It is four times as large.'],
      0,
      m`$R = \dfrac{\rho L}{A}$. Doubling the length doubles $R$; doubling the area halves it. The two effects cancel.`,
      u11,
    ),
    q(
      'pass-ap2-u11-006',
      m`A $2.0\ \text{k}\Omega$ resistor and a $50\ \mu\text{F}$ capacitor are connected in series. What is the time constant of the circuit?`,
      [m`$0.10\ \text{s}$`, m`$1.0\ \text{s}$`, m`$10\ \text{s}$`, m`$100\ \text{s}$`],
      0,
      m`$$
\tau = RC = (2.0 \times 10^3)(50 \times 10^{-6}) = 0.10\ \text{s}
$$

After one time constant, a charging capacitor reaches about 63% of its final charge.`,
      u11,
    ),
    q(
      'pass-ap2-u11-007',
      m`A $3.0\ \mu\text{F}$ capacitor and a $6.0\ \mu\text{F}$ capacitor are connected in series. What is their equivalent capacitance?`,
      [m`$1.0\ \mu\text{F}$`, m`$1.5\ \mu\text{F}$`, m`$2.0\ \mu\text{F}$`, m`$9.0\ \mu\text{F}$`],
      2,
      m`Capacitors in series combine like resistors in parallel:

$$
\frac{1}{C_{\text{eq}}} = \frac{1}{3.0} + \frac{1}{6.0} = \frac{1}{2.0} \quad\Rightarrow\quad C_{\text{eq}} = 2.0\ \mu\text{F}
$$

$9.0\ \mu\text{F}$ is the parallel combination.`,
      u11,
    ),
    q(
      'pass-ap2-u11-008',
      'How should an ammeter and a voltmeter be connected to measure the current through, and the voltage across, a resistor?',
      [
        'Both in series with the resistor',
        'Both in parallel with the resistor',
        'Ammeter in parallel, voltmeter in series',
        'Ammeter in series, voltmeter in parallel',
      ],
      3,
      m`The ammeter must carry the same current as the resistor, so it goes in series, and it has a very small resistance so it barely changes that current. The voltmeter must have the same potential difference across it as the resistor, so it goes in parallel, and it has a very large resistance so it draws almost no current.`,
      u11,
    ),
  ],

  'unit-12-magnetism-and-electromagnetism': [
    q(
      'pass-ap2-u12-001',
      m`A proton moves at $1.0 \times 10^6\ \text{m/s}$ perpendicular to a uniform $0.10\ \text{T}$ magnetic field. What is the radius of its circular path?`,
      [m`$0.010\ \text{m}$`, m`$0.10\ \text{m}$`, m`$1.0\ \text{m}$`, m`$10\ \text{m}$`],
      1,
      m`The magnetic force provides the centripetal force: $qvB = \dfrac{mv^2}{r}$, so

$$
r = \frac{mv}{qB} = \frac{(1.67 \times 10^{-27})(1.0 \times 10^6)}{(1.6 \times 10^{-19})(0.10)} \approx 0.10\ \text{m}
$$`,
      u12,
    ),
    q(
      'pass-ap2-u12-002',
      'A proton moves to the right across the page through a uniform magnetic field that points into the page. In which direction is the magnetic force on the proton?',
      ['Toward the top of the page', 'Toward the bottom of the page', 'Out of the page', 'To the left'],
      0,
      m`Use the right-hand rule for $\vec F = q\vec v \times \vec B$: point your fingers right (along $\vec v$), curl them into the page (toward $\vec B$), and your thumb points toward the top of the page. The proton is positive, so the force is in that direction. (For an electron it would be reversed.)`,
      u12,
    ),
    q(
      'pass-ap2-u12-003',
      'Two long parallel wires carry currents in the same direction. What happens between them?',
      [
        'They repel each other.',
        'There is no force between them.',
        'They attract each other.',
        'They twist to become perpendicular.',
      ],
      2,
      m`Each wire sits in the magnetic field of the other. Using the right-hand rules, the force on each wire points toward the other when the currents are in the same direction: parallel currents attract, and antiparallel currents repel. (This is the opposite of the rule for like charges.)`,
      u12,
    ),
    q(
      'pass-ap2-u12-004',
      m`A metal rod $0.50\ \text{m}$ long moves at $4.0\ \text{m/s}$ perpendicular to a uniform $0.20\ \text{T}$ magnetic field, with the rod, its velocity and the field all mutually perpendicular. What emf is induced between its ends?`,
      [m`$0.025\ \text{V}$`, m`$0.10\ \text{V}$`, m`$0.20\ \text{V}$`, m`$0.40\ \text{V}$`],
      3,
      m`For a conductor moving through a field, the motional emf is

$$
\mathcal{E} = B\ell v = (0.20)(0.50)(4.0) = 0.40\ \text{V}
$$`,
      u12,
    ),
    q(
      'pass-ap2-u12-005',
      'A charged particle moves parallel to a uniform magnetic field. What magnetic force acts on it?',
      [
        m`A force of size $qvB$, perpendicular to its velocity`,
        m`A force of size $qvB$, along its velocity`,
        m`A force of size $qv/B$`,
        'No magnetic force',
      ],
      3,
      m`The magnetic force has size $qvB\sin\theta$, where $\theta$ is the angle between $\vec v$ and $\vec B$. Moving parallel to the field, $\theta = 0$ and $\sin\theta = 0$, so there is no magnetic force and the particle keeps moving in a straight line.`,
      u12,
    ),
    q(
      'pass-ap2-u12-006',
      m`A flat loop of area $0.020\ \text{m}^2$ sits in a uniform $0.50\ \text{T}$ field. The field makes an angle of $60^\circ$ with the loop's normal (the line perpendicular to its surface). What is the magnetic flux through the loop?`,
      [m`$5.0 \times 10^{-3}\ \text{Wb}$`, m`$8.7 \times 10^{-3}\ \text{Wb}$`, m`$1.0 \times 10^{-2}\ \text{Wb}$`, m`$0.25\ \text{Wb}$`],
      0,
      m`Flux counts only the component of the field through the loop, along its normal:

$$
\Phi_B = BA\cos\theta = (0.50)(0.020)\cos 60^\circ = 5.0 \times 10^{-3}\ \text{Wb}
$$

$8.7 \times 10^{-3}$ uses $\sin 60^\circ$; $1.0 \times 10^{-2}$ assumes the field is along the normal.`,
      u12,
    ),
    q(
      'pass-ap2-u12-007',
      'The magnetic field through a closed wire loop points upward and is getting weaker. What does the magnetic field produced by the induced current do inside the loop?',
      [
        'It points downward, to cancel the field.',
        'There is no induced current, because the field still points upward.',
        'It points upward, opposing the decrease in flux.',
        'It points sideways, perpendicular to the original field.',
      ],
      2,
      m`Lenz's law: the induced current opposes the *change* in flux, not the flux itself. The upward flux is decreasing, so the induced current makes its own upward field to make up for the loss.`,
      u12,
    ),
    q(
      'pass-ap2-u12-008',
      'A long straight wire lies along the page and carries current toward the top of the page. What is the direction of its magnetic field at a point just to the right of the wire?',
      ['Out of the page', 'Into the page', 'Toward the top of the page', 'To the right'],
      1,
      m`Point your right thumb along the current (toward the top of the page); your fingers curl around the wire. To the right of the wire they point into the page, and to the left, out of it. The field circles the wire; it never points along it or straight away from it.`,
      u12,
    ),
  ],

  'unit-13-geometric-optics': [
    q(
      'pass-ap2-u13-001',
      m`An object is $20\ \text{cm}$ in front of a diverging lens with a focal length of $-20\ \text{cm}$. Which describes the image?`,
      [
        m`Real, inverted, $10\ \text{cm}$ from the lens`,
        m`Virtual, upright, half the object's size, $10\ \text{cm}$ from the lens on the object's side`,
        m`Virtual, upright, twice the object's size, $20\ \text{cm}$ from the lens`,
        'No image is formed.',
      ],
      1,
      m`$$
\frac{1}{s_i} = \frac{1}{f} - \frac{1}{s_o} = -\frac{1}{20} - \frac{1}{20} = -\frac{1}{10} \quad\Rightarrow\quad s_i = -10\ \text{cm}
$$

The negative image distance means a virtual image on the same side as the object. $M = -s_i/s_o = +0.5$: upright and half size. A diverging lens always gives this kind of image of a real object.`,
      u13,
    ),
    q(
      'pass-ap2-u13-002',
      m`An object is $10\ \text{cm}$ in front of a concave mirror with a focal length of $15\ \text{cm}$. What is the magnification?`,
      [m`$-3.0$`, m`$-0.33$`, m`$+1.5$`, m`$+3.0$`],
      3,
      m`$$
\frac{1}{s_i} = \frac{1}{15} - \frac{1}{10} = -\frac{1}{30} \quad\Rightarrow\quad s_i = -30\ \text{cm}, \qquad M = -\frac{s_i}{s_o} = -\frac{-30}{10} = +3.0
$$

The object is inside the focal point, so the image is virtual, upright and three times as tall.`,
      u13,
    ),
    q(
      'pass-ap2-u13-003',
      m`What is the speed of light in glass with an index of refraction of $1.5$?`,
      [m`$1.0 \times 10^8\ \text{m/s}$`, m`$2.0 \times 10^8\ \text{m/s}$`, m`$3.0 \times 10^8\ \text{m/s}$`, m`$4.5 \times 10^8\ \text{m/s}$`],
      1,
      m`$$
v = \frac{c}{n} = \frac{3.0 \times 10^8}{1.5} = 2.0 \times 10^8\ \text{m/s}
$$

Light is slower in any material than in vacuum, so the answer must be less than $c$.`,
      u13,
    ),
    q(
      'pass-ap2-u13-004',
      m`You walk straight toward a flat mirror at $1.0\ \text{m/s}$. How fast does your image approach you?`,
      [m`$0$`, m`$1.0\ \text{m/s}$`, m`$2.0\ \text{m/s}$`, m`$4.0\ \text{m/s}$`],
      2,
      m`Your image is always as far behind the mirror as you are in front. As you approach at $1.0\ \text{m/s}$, the image approaches the mirror from the other side at $1.0\ \text{m/s}$, so the gap between you closes at $2.0\ \text{m/s}$.`,
      u13,
    ),
    q(
      'pass-ap2-u13-005',
      'A ray of light passes from water into air at an angle. How does it bend?',
      [
        'Away from the normal, because air has a lower index of refraction',
        'Toward the normal, because air has a lower index of refraction',
        'It does not bend, because both are transparent.',
        'Toward the normal, because light slows down in air',
      ],
      0,
      m`Light speeds up when it enters air (lower $n$), and by Snell's law $\sin\theta_2 = \dfrac{n_1}{n_2}\sin\theta_1$ gives a larger angle: the ray bends away from the normal. This is why a pool looks shallower than it is.`,
      u13,
    ),
    q(
      'pass-ap2-u13-006',
      m`Light with a wavelength of $600\ \text{nm}$ in vacuum enters water ($n = 1.33$). What are its wavelength and frequency in the water?`,
      [
        m`About $450\ \text{nm}$; the frequency is unchanged.`,
        m`$600\ \text{nm}$; the frequency is lower.`,
        m`About $800\ \text{nm}$; the frequency is unchanged.`,
        m`About $450\ \text{nm}$; the frequency is higher.`,
      ],
      0,
      m`The frequency is set by the source and doesn't change at a boundary. The speed drops by a factor of $n$, so the wavelength does too:

$$
\lambda_{\text{water}} = \frac{600}{1.33} \approx 450\ \text{nm}
$$`,
      u13,
    ),
    q(
      'pass-ap2-u13-007',
      'A converging lens is used as a magnifying glass. Where must the object be, and what kind of image is formed?',
      [
        'Beyond 2f; a real, inverted, smaller image',
        'Between f and 2f; a real, inverted, larger image',
        'Exactly at f; a virtual image at the lens',
        'Inside f; a virtual, upright, larger image',
      ],
      3,
      m`With the object inside the focal length, the rays leaving the lens still diverge. Traced back, they meet on the object's side, forming a virtual, upright, enlarged image that your eye can see through the lens.`,
      u13,
    ),
    q(
      'pass-ap2-u13-008',
      'An object is placed at twice the focal length (2f) in front of a converging lens. Which describes the image?',
      [
        'Virtual, upright, the same size, at 2f on the object’s side',
        'Real, inverted, half the size, at f',
        'Real, inverted, the same size, at 2f on the other side',
        'Real, upright, twice the size, at 4f',
      ],
      2,
      m`With $s_o = 2f$: $\dfrac{1}{s_i} = \dfrac{1}{f} - \dfrac{1}{2f} = \dfrac{1}{2f}$, so $s_i = 2f$ on the far side, and $M = -1$: real, inverted and the same size.`,
      u13,
    ),
  ],

  'unit-14-waves-sound-and-physical-optics': [
    q(
      'pass-ap2-u14-001',
      m`A pipe $0.85\ \text{m}$ long is closed at one end and open at the other. Sound travels at $340\ \text{m/s}$. What is its fundamental frequency?`,
      [m`$50\ \text{Hz}$`, m`$100\ \text{Hz}$`, m`$200\ \text{Hz}$`, m`$400\ \text{Hz}$`],
      1,
      m`A closed end is a displacement node and an open end an antinode, so the fundamental fits a quarter wavelength in the pipe: $\lambda = 4L = 3.4\ \text{m}$.

$$
f_1 = \frac{v}{4L} = \frac{340}{3.4} = 100\ \text{Hz}
$$

$200\ \text{Hz}$ is the fundamental of a pipe the same length open at both ends.`,
      u14,
    ),
    q(
      'pass-ap2-u14-002',
      m`For the closed pipe above (fundamental $100\ \text{Hz}$), what is the next higher frequency at which it resonates?`,
      [m`$150\ \text{Hz}$`, m`$200\ \text{Hz}$`, m`$300\ \text{Hz}$`, m`$400\ \text{Hz}$`],
      2,
      m`A pipe closed at one end supports only odd harmonics, because it must hold an odd number of quarter wavelengths. After $f_1 = 100\ \text{Hz}$ comes $3f_1 = 300\ \text{Hz}$. $200\ \text{Hz}$ would be the next harmonic for a pipe open at both ends.`,
      u14,
    ),
    q(
      'pass-ap2-u14-003',
      'Two wave pulses on a rope, each 3 cm high and both upright, travel toward each other. What happens when they overlap exactly?',
      [
        'They bounce off each other.',
        'They cancel and the rope is flat.',
        'The larger one absorbs the smaller one.',
        'The rope’s displacement is 6 cm at that instant, and afterward both pulses continue unchanged.',
      ],
      3,
      m`By the principle of superposition, overlapping waves add their displacements: $3 + 3 = 6\ \text{cm}$ (constructive interference). The pulses pass through each other and continue as before. Two pulses on opposite sides of the rope would cancel for an instant instead.`,
      u14,
    ),
    q(
      'pass-ap2-u14-004',
      m`Light with a wavelength of $600\ \text{nm}$ shines on a diffraction grating with $500$ lines per millimeter. At what angle is the first-order bright fringe?`,
      [m`$8.6^\circ$`, m`$17^\circ$`, m`$37^\circ$`, m`$64^\circ$`],
      1,
      m`The line spacing is $d = \dfrac{1\ \text{mm}}{500} = 2.0 \times 10^{-6}\ \text{m}$. For the first order, $d\sin\theta = \lambda$:

$$
\sin\theta = \frac{600 \times 10^{-9}}{2.0 \times 10^{-6}} = 0.30 \quad\Rightarrow\quad \theta \approx 17^\circ
$$

$37^\circ$ is the second order ($\sin\theta = 0.60$).`,
      u14,
    ),
    q(
      'pass-ap2-u14-005',
      m`A string $1.2\ \text{m}$ long, fixed at both ends, vibrates in its third harmonic (three loops). What is the wavelength of the standing wave?`,
      [m`$0.40\ \text{m}$`, m`$0.60\ \text{m}$`, m`$0.80\ \text{m}$`, m`$2.4\ \text{m}$`],
      2,
      m`Each loop is half a wavelength, so three loops fill the string: $3 \cdot \tfrac{\lambda}{2} = 1.2\ \text{m}$, giving

$$
\lambda = \frac{2(1.2)}{3} = 0.80\ \text{m}
$$

$0.40\ \text{m}$ is the length of one loop; $2.4\ \text{m}$ is the fundamental wavelength.`,
      u14,
    ),
    q(
      'pass-ap2-u14-006',
      'A sound wave passes from air into water, where sound travels faster. Which of its properties stays the same?',
      ['Its frequency', 'Its wavelength', 'Its speed', 'None of them'],
      0,
      m`The frequency is set by the source: every wave crest that arrives at the boundary sends one crest onward. Since $v = f\lambda$ and the speed increases, the wavelength increases by the same factor.`,
      u14,
    ),
    q(
      'pass-ap2-u14-007',
      m`Two speakers play the same tone in phase, with a wavelength of $1.0\ \text{m}$. A listener stands $3.0\ \text{m}$ from one speaker and $3.5\ \text{m}$ from the other. What kind of interference do they hear?`,
      [
        'Constructive: the sound is loud.',
        'Destructive: the sound is quiet.',
        'No interference, because the speakers are at different distances.',
        'It depends on how loud the speakers are.',
      ],
      1,
      m`The path difference is $0.5\ \text{m}$, exactly half a wavelength. Waves that set out in phase arrive half a cycle apart, so a crest from one meets a trough from the other: destructive interference. A path difference of a whole number of wavelengths would give constructive interference.`,
      u14,
    ),
    q(
      'pass-ap2-u14-008',
      'In a double-slit experiment, the two slits are moved closer together, with nothing else changed. What happens to the bright fringes on the screen?',
      [
        'They get closer together.',
        'They stay the same distance apart.',
        'They spread farther apart.',
        'They disappear.',
      ],
      2,
      m`The fringe spacing is $\Delta y = \dfrac{\lambda L}{d}$, so a smaller slit separation $d$ gives a *larger* spacing. Diffraction and interference effects become more noticeable as the openings get smaller and closer.`,
      u14,
    ),
  ],

  'unit-15-modern-physics': [
    q(
      'pass-ap2-u15-001',
      m`What is the de Broglie wavelength of an electron moving at $1.0 \times 10^6\ \text{m/s}$?`,
      [m`$7.3 \times 10^{-13}\ \text{m}$`, m`$7.3 \times 10^{-10}\ \text{m}$`, m`$7.3 \times 10^{-7}\ \text{m}$`, m`$7.3 \times 10^{-4}\ \text{m}$`],
      1,
      m`$$
\lambda = \frac{h}{mv} = \frac{6.63 \times 10^{-34}}{(9.11 \times 10^{-31})(1.0 \times 10^6)} \approx 7.3 \times 10^{-10}\ \text{m}
$$

That is about the spacing of atoms in a crystal, which is why electrons diffract off crystals.`,
      u15,
    ),
    q(
      'pass-ap2-u15-002',
      m`A metal has a work function of $2.3\ \text{eV}$. What is the longest wavelength of light that can eject electrons from it?`,
      [m`$540\ \text{nm}$`, m`$620\ \text{nm}$`, m`$1080\ \text{nm}$`, m`$2850\ \text{nm}$`],
      0,
      m`At the threshold, each photon has just enough energy to free an electron: $\dfrac{hc}{\lambda} = \phi$.

$$
\lambda = \frac{hc}{\phi} = \frac{1240\ \text{eV}\cdot \text{nm}}{2.3\ \text{eV}} \approx 540\ \text{nm}
$$

Longer wavelengths mean lower-energy photons, which can't free electrons however bright the light.`,
      spectra,
    ),
    q(
      'pass-ap2-u15-003',
      m`How much energy would be released if $1.0\ \text{g}$ of mass were converted completely into energy?`,
      [m`$3.0 \times 10^5\ \text{J}$`, m`$9.0 \times 10^{10}\ \text{J}$`, m`$9.0 \times 10^{13}\ \text{J}$`, m`$9.0 \times 10^{16}\ \text{J}$`],
      2,
      m`Convert to kilograms first:

$$
E = mc^2 = (1.0 \times 10^{-3})(3.0 \times 10^8)^2 = 9.0 \times 10^{13}\ \text{J}
$$

$9.0 \times 10^{16}\ \text{J}$ uses $1.0\ \text{kg}$.`,
      massEnergy,
    ),
    q(
      'pass-ap2-u15-004',
      'In one fission reaction, uranium-235 absorbs a neutron and splits into barium-141 and krypton-92. How many neutrons are released?',
      ['1', '2', '3', '4'],
      2,
      m`Nucleon number is conserved. Before: $235 + 1 = 236$. After: $141 + 92 = 233$, plus the released neutrons. So $236 - 233 = 3$ neutrons. (Charge is also conserved: $92 = 56 + 36$.)`,
      massEnergy,
    ),
    q(
      'pass-ap2-u15-005',
      'What happens inside a nucleus during beta-minus decay?',
      [
        'A proton changes into a neutron, and the mass number drops by 1.',
        'The nucleus emits two protons and two neutrons.',
        'An electron from the atom falls into the nucleus.',
        'A neutron changes into a proton, emitting an electron and an antineutrino; the mass number is unchanged and the atomic number rises by 1.',
      ],
      3,
      m`In beta-minus decay, $n \to p + e^- + \bar\nu$. The nucleus keeps the same number of nucleons (same $A$) but gains a proton ($Z$ goes up by 1), so it becomes the next element in the periodic table. Two protons and two neutrons leaving is alpha decay.`,
      decay,
    ),
    q(
      'pass-ap2-u15-006',
      m`The activity of a radioactive sample falls from $800$ to $100$ counts per second in $24$ hours. What is its half-life?`,
      [m`$3.0\ \text{h}$`, m`$4.0\ \text{h}$`, m`$6.0\ \text{h}$`, m`$8.0\ \text{h}$`],
      3,
      m`$800 \to 400 \to 200 \to 100$ is three halvings, so $24\ \text{h}$ is three half-lives:

$$
T_{1/2} = \frac{24}{3} = 8.0\ \text{h}
$$

$3.0\ \text{h}$ divides $24$ by $8$ (the factor the activity fell by) instead of counting halvings.`,
      decay,
    ),
    q(
      'pass-ap2-u15-007',
      m`What photon energy can raise a hydrogen atom from its ground state ($n = 1$) to $n = 3$? Use $E_n = -\dfrac{13.6\ \text{eV}}{n^2}$.`,
      [m`$1.51\ \text{eV}$`, m`$10.2\ \text{eV}$`, m`$12.1\ \text{eV}$`, m`$13.6\ \text{eV}$`],
      2,
      m`$E_1 = -13.6\ \text{eV}$ and $E_3 = -13.6/9 = -1.51\ \text{eV}$. The photon must supply exactly the difference:

$$
E = -1.51 - (-13.6) \approx 12.1\ \text{eV}
$$

$10.2\ \text{eV}$ would raise it only to $n = 2$; $13.6\ \text{eV}$ would ionize it.`,
      spectra,
    ),
    q(
      'pass-ap2-u15-008',
      'Light above the threshold frequency shines on a metal and ejects electrons. If the light is made brighter but its frequency stays the same, what happens?',
      [
        'More electrons are ejected each second, but their maximum kinetic energy stays the same.',
        'The same number of electrons are ejected, each with more kinetic energy.',
        'More electrons are ejected, each with more kinetic energy.',
        'Nothing changes.',
      ],
      0,
      m`Brighter light at the same frequency means more photons per second, each with the same energy $hf$. Each photon frees at most one electron, with $K_{\max} = hf - \phi$, so more electrons come out, but none faster. This was one of the key pieces of evidence for photons.`,
      spectra,
    ),
  ],
};
