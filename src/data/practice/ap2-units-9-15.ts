import type { McqQuestion } from './index';

// AP Physics 2, Units 9-15. Drafts: set `reviewed: true` only after a person has
// worked each problem and checked the answer and explanation.
// Uses the AP equation sheet values: g = 9.8 m/s², R = 8.31 J/(mol·K),
// k = 9.0 × 10⁹ N·m²/C², e = 1.6 × 10⁻¹⁹ C, μ₀ = 4π × 10⁻⁷ T·m/A, hc = 1240 eV·nm.

const m = String.raw;

export const AP2_UNITS_9_15: Record<string, McqQuestion[]> = {
  'unit-9-thermodynamics': [
    {
      id: 'ap2-u9-001',
      stem: m`A container holds $2.0\ \text{mol}$ of an ideal gas at $300\ \text{K}$ in a volume of $0.050\ \text{m}^3$. What is the pressure of the gas?`,
      choices: [m`$1.0 \times 10^3\ \text{Pa}$`, m`$1.0 \times 10^4\ \text{Pa}$`, m`$1.0 \times 10^5\ \text{Pa}$`, m`$1.0 \times 10^6\ \text{Pa}$`],
      answer: 2,
      explanation: m`From the ideal gas law, $PV = nRT$:

$$
P = \frac{nRT}{V} = \frac{(2.0)(8.31)(300)}{0.050} \approx 1.0 \times 10^5\ \text{Pa}
$$

That is about atmospheric pressure.`,
      reviewed: false,
    },
    {
      id: 'ap2-u9-002',
      stem: m`A gas absorbs $500\ \text{J}$ of heat while doing $200\ \text{J}$ of work on its surroundings. Using the AP convention $\Delta U = Q + W$, where $W$ is the work done on the gas, what is the change in the gas's internal energy?`,
      choices: [m`$-300\ \text{J}$`, m`$200\ \text{J}$`, m`$300\ \text{J}$`, m`$700\ \text{J}$`],
      answer: 2,
      explanation: m`Heat flows in, so $Q = +500\ \text{J}$. The gas does $200\ \text{J}$ of work on its surroundings, so the work done on the gas is $W = -200\ \text{J}$:

$$
\Delta U = Q + W = 500 + (-200) = 300\ \text{J}
$$

$700\ \text{J}$ comes from using the wrong sign for the work.`,
      reviewed: false,
    },
    {
      id: 'ap2-u9-003',
      stem: m`A gas at a constant pressure of $2.0 \times 10^5\ \text{Pa}$ expands from $0.010\ \text{m}^3$ to $0.030\ \text{m}^3$. What is the work done on the gas?`,
      choices: [m`$-6.0 \times 10^3\ \text{J}$`, m`$-4.0 \times 10^3\ \text{J}$`, m`$0$`, m`$+4.0 \times 10^3\ \text{J}$`],
      answer: 1,
      explanation: m`For a constant-pressure process, the work done on the gas is

$$
W = -P\,\Delta V = -(2.0 \times 10^5)(0.030 - 0.010) = -4.0 \times 10^3\ \text{J}
$$

It is negative because the gas expands and pushes its surroundings outward. The magnitude is the area under the line on a PV diagram.`,
      reviewed: false,
    },
    {
      id: 'ap2-u9-004',
      stem: 'The absolute (kelvin) temperature of an ideal gas is doubled. By what factor does the root-mean-square speed of its molecules change?',
      choices: [m`$\sqrt{2}$`, '2', '4', 'It does not change.'],
      answer: 0,
      explanation: m`The average kinetic energy of a molecule is proportional to the absolute temperature: $\tfrac{1}{2}mv_{\text{rms}}^2 = \tfrac{3}{2}k_BT$. Doubling $T$ doubles $v_{\text{rms}}^2$, so $v_{\text{rms}}$ increases by a factor of $\sqrt{2}$. (The average kinetic energy doubles.)`,
      reviewed: false,
    },
    {
      id: 'ap2-u9-005',
      stem: m`In each cycle, a heat engine takes in $1000\ \text{J}$ of heat from a hot reservoir and releases $600\ \text{J}$ to a cold reservoir. What is its efficiency?`,
      choices: ['40%', '60%', '67%', '167%'],
      answer: 0,
      explanation: m`The useful work is the difference, $W = 1000 - 600 = 400\ \text{J}$. Efficiency is the work out divided by the heat in:

$$
e = \frac{W}{Q_H} = \frac{400}{1000} = 0.40 = 40\%
$$`,
      reviewed: false,
    },
  ],

  'unit-10-electric-force-field-and-potential': [
    {
      id: 'ap2-u10-001',
      stem: m`A $+2.0\ \mu\text{C}$ charge and a $-3.0\ \mu\text{C}$ charge are $0.30\ \text{m}$ apart. What is the electric force between them?`,
      choices: [m`$0.18\ \text{N}$, attractive`, m`$0.60\ \text{N}$, attractive`, m`$0.60\ \text{N}$, repulsive`, m`$1.8\ \text{N}$, attractive`],
      answer: 1,
      explanation: m`Coulomb's law:

$$
F = \frac{k|q_1q_2|}{r^2} = \frac{(9.0 \times 10^9)(2.0 \times 10^{-6})(3.0 \times 10^{-6})}{(0.30)^2} = 0.60\ \text{N}
$$

Opposite charges attract. $0.18\ \text{N}$ comes from dividing by $r$ instead of $r^2$.`,
      reviewed: false,
    },
    {
      id: 'ap2-u10-002',
      stem: 'The distance between two point charges is tripled. By what factor does the electric force between them change?',
      choices: ['1/9', '1/3', '3', '9'],
      answer: 0,
      explanation: m`Coulomb's law is an inverse-square law, $F \propto 1/r^2$. Tripling $r$ multiplies $r^2$ by 9, so the force becomes $\tfrac{1}{9}$ as large.`,
      reviewed: false,
    },
    {
      id: 'ap2-u10-003',
      stem: m`What is the magnitude of the electric field $0.20\ \text{m}$ from a point charge of $4.0\ \text{nC}$?`,
      choices: [m`$180\ \text{N/C}$`, m`$900\ \text{N/C}$`, m`$1800\ \text{N/C}$`, m`$4500\ \text{N/C}$`],
      answer: 1,
      explanation: m`$$
E = \frac{kq}{r^2} = \frac{(9.0 \times 10^9)(4.0 \times 10^{-9})}{(0.20)^2} = \frac{36}{0.040} = 900\ \text{N/C}
$$`,
      reviewed: false,
    },
    {
      id: 'ap2-u10-004',
      stem: m`An electron starts from rest and is accelerated through a potential difference of $100\ \text{V}$. How much kinetic energy does it gain?`,
      choices: [m`$1.6 \times 10^{-21}\ \text{J}$`, m`$1.6 \times 10^{-19}\ \text{J}$`, m`$1.6 \times 10^{-17}\ \text{J}$`, m`$100\ \text{J}$`],
      answer: 2,
      explanation: m`The work done by the field is $|q|\Delta V$, and all of it becomes kinetic energy:

$$
K = |q|\,\Delta V = (1.6 \times 10^{-19})(100) = 1.6 \times 10^{-17}\ \text{J}
$$

In electron-volts this is simply $100\ \text{eV}$.`,
      reviewed: false,
    },
    {
      id: 'ap2-u10-005',
      stem: m`Two large parallel plates $4.0\ \text{mm}$ apart are connected to a $12\ \text{V}$ battery. What is the magnitude of the uniform electric field between them?`,
      choices: [m`$0.048\ \text{V/m}$`, m`$3.0 \times 10^2\ \text{V/m}$`, m`$3.0 \times 10^3\ \text{V/m}$`, m`$3.0 \times 10^4\ \text{V/m}$`],
      answer: 2,
      explanation: m`In a uniform field, $E = \dfrac{\Delta V}{d}$. Convert the gap to meters first:

$$
E = \frac{12}{4.0 \times 10^{-3}} = 3.0 \times 10^3\ \text{V/m}
$$

(One volt per meter is the same as one newton per coulomb.)`,
      reviewed: false,
    },
  ],

  'unit-11-electric-circuits': [
    {
      id: 'ap2-u11-001',
      stem: m`A $4.0\ \Omega$ resistor and a $6.0\ \Omega$ resistor are connected in series to an ideal $12\ \text{V}$ battery. What is the potential difference across the $6.0\ \Omega$ resistor?`,
      choices: [m`$4.8\ \text{V}$`, m`$6.0\ \text{V}$`, m`$7.2\ \text{V}$`, m`$12\ \text{V}$`],
      answer: 2,
      explanation: m`The equivalent resistance is $10\ \Omega$, so the current everywhere in the series loop is $I = 12/10 = 1.2\ \text{A}$. Then

$$
\Delta V_6 = IR = (1.2)(6.0) = 7.2\ \text{V}
$$

The larger resistor gets the larger share of the battery's voltage.`,
      reviewed: false,
    },
    {
      id: 'ap2-u11-002',
      stem: m`What is the equivalent resistance of a $6.0\ \Omega$ resistor and a $3.0\ \Omega$ resistor connected in parallel?`,
      choices: [m`$2.0\ \Omega$`, m`$4.5\ \Omega$`, m`$9.0\ \Omega$`, m`$18\ \Omega$`],
      answer: 0,
      explanation: m`$$
\frac{1}{R_{\text{eq}}} = \frac{1}{6.0} + \frac{1}{3.0} = \frac{3}{6.0} \quad\Rightarrow\quad R_{\text{eq}} = 2.0\ \Omega
$$

A parallel combination is always smaller than its smallest resistor.`,
      reviewed: false,
    },
    {
      id: 'ap2-u11-003',
      stem: m`A light bulb is rated $60\ \text{W}$ at $120\ \text{V}$. What is its resistance when operating normally?`,
      choices: [m`$0.50\ \Omega$`, m`$2.0\ \Omega$`, m`$240\ \Omega$`, m`$7200\ \Omega$`],
      answer: 2,
      explanation: m`Use $P = \dfrac{(\Delta V)^2}{R}$:

$$
R = \frac{(\Delta V)^2}{P} = \frac{(120)^2}{60} = 240\ \Omega
$$

Check: the current is $P/\Delta V = 0.50\ \text{A}$, and $120/0.50 = 240\ \Omega$.`,
      reviewed: false,
    },
    {
      id: 'ap2-u11-004',
      stem: m`A $10\ \mu\text{F}$ capacitor is fully charged by a $12\ \text{V}$ battery. How much energy does it store?`,
      choices: [m`$6.0 \times 10^{-5}\ \text{J}$`, m`$1.2 \times 10^{-4}\ \text{J}$`, m`$7.2 \times 10^{-4}\ \text{J}$`, m`$1.4 \times 10^{-3}\ \text{J}$`],
      answer: 2,
      explanation: m`$$
U = \tfrac{1}{2}C(\Delta V)^2 = \tfrac{1}{2}(10 \times 10^{-6})(12)^2 = 7.2 \times 10^{-4}\ \text{J}
$$

$1.4 \times 10^{-3}\ \text{J}$ leaves out the $\tfrac{1}{2}$.`,
      reviewed: false,
    },
    {
      id: 'ap2-u11-005',
      stem: 'A light bulb is connected to an ideal battery. A second, identical bulb is then connected in parallel with the first. What happens to the brightness of the first bulb and to the current drawn from the battery?',
      choices: [
        'The first bulb gets dimmer; the battery current stays the same.',
        'The first bulb gets dimmer; the battery current doubles.',
        'The first bulb gets brighter; the battery current halves.',
        'The first bulb is unchanged; the battery current doubles.',
      ],
      answer: 3,
      explanation: m`Each parallel branch has the full battery voltage across it, so the first bulb has the same voltage, current and power as before and is just as bright. The battery now supplies current to two identical branches, so its total current doubles.`,
      reviewed: false,
    },
  ],

  'unit-12-magnetism-and-electromagnetism': [
    {
      id: 'ap2-u12-001',
      stem: m`A proton moves at $2.0 \times 10^6\ \text{m/s}$ perpendicular to a uniform $0.50\ \text{T}$ magnetic field. What is the magnitude of the magnetic force on it?`,
      choices: [m`$0$`, m`$1.6 \times 10^{-13}\ \text{N}$`, m`$3.2 \times 10^{-13}\ \text{N}$`, m`$6.4 \times 10^{-13}\ \text{N}$`],
      answer: 1,
      explanation: m`$$
F = qvB\sin\theta = (1.6 \times 10^{-19})(2.0 \times 10^6)(0.50)(\sin 90^\circ) = 1.6 \times 10^{-13}\ \text{N}
$$

The force would be zero only if the proton moved parallel to the field.`,
      reviewed: false,
    },
    {
      id: 'ap2-u12-002',
      stem: m`A straight wire $0.40\ \text{m}$ long carries $3.0\ \text{A}$ perpendicular to a uniform $0.25\ \text{T}$ magnetic field. What is the magnitude of the magnetic force on the wire?`,
      choices: [m`$0.030\ \text{N}$`, m`$0.30\ \text{N}$`, m`$3.0\ \text{N}$`, m`$4.8\ \text{N}$`],
      answer: 1,
      explanation: m`$$
F = I\ell B\sin\theta = (3.0)(0.40)(0.25)(1) = 0.30\ \text{N}
$$`,
      reviewed: false,
    },
    {
      id: 'ap2-u12-003',
      stem: m`A long straight wire carries a current of $10\ \text{A}$. What is the magnitude of the magnetic field $2.0\ \text{cm}$ from the wire?`,
      choices: [m`$1.0 \times 10^{-6}\ \text{T}$`, m`$1.0 \times 10^{-4}\ \text{T}$`, m`$6.3 \times 10^{-4}\ \text{T}$`, m`$1.0 \times 10^{-2}\ \text{T}$`],
      answer: 1,
      explanation: m`$$
B = \frac{\mu_0 I}{2\pi r} = \frac{(4\pi \times 10^{-7})(10)}{2\pi(0.020)} = 1.0 \times 10^{-4}\ \text{T}
$$

$6.3 \times 10^{-4}\ \text{T}$ leaves out the $2\pi$ in the denominator.`,
      reviewed: false,
    },
    {
      id: 'ap2-u12-004',
      stem: m`The magnetic flux through each turn of a $50$-turn coil decreases steadily from $0.020\ \text{Wb}$ to zero in $0.10\ \text{s}$. What is the magnitude of the average induced emf?`,
      choices: [m`$0.20\ \text{V}$`, m`$1.0\ \text{V}$`, m`$10\ \text{V}$`, m`$100\ \text{V}$`],
      answer: 2,
      explanation: m`Faraday's law, with $N$ turns:

$$
|\mathcal{E}| = N\frac{|\Delta\Phi_B|}{\Delta t} = (50)\frac{0.020}{0.10} = 10\ \text{V}
$$

$0.20\ \text{V}$ is the emf in a single turn.`,
      reviewed: false,
    },
    {
      id: 'ap2-u12-005',
      stem: 'The north pole of a bar magnet is pushed toward a closed wire loop. Which statement describes the current induced in the loop?',
      choices: [
        'It makes the face of the loop nearest the magnet act as a south pole, attracting the magnet.',
        'No current is induced, because the magnet does not touch the loop.',
        'A current is induced only if the magnet stops moving.',
        'It makes the face of the loop nearest the magnet act as a north pole, repelling the magnet.',
      ],
      answer: 3,
      explanation: m`By Lenz's law, the induced current opposes the change in flux that causes it. The flux from the approaching north pole is increasing, so the loop's own field points back toward the magnet: its near face acts as a north pole and pushes against the motion. If it attracted the magnet instead, energy would not be conserved.`,
      reviewed: false,
    },
  ],

  'unit-13-geometric-optics': [
    {
      id: 'ap2-u13-001',
      stem: m`Light in air strikes a flat glass surface ($n = 1.50$) at $30^\circ$ from the normal. What is the angle of refraction?`,
      choices: [m`$19^\circ$`, m`$30^\circ$`, m`$45^\circ$`, m`$49^\circ$`],
      answer: 0,
      explanation: m`Snell's law, $n_1\sin\theta_1 = n_2\sin\theta_2$:

$$
\sin\theta_2 = \frac{(1.00)\sin 30^\circ}{1.50} = 0.333 \quad\Rightarrow\quad \theta_2 \approx 19^\circ
$$

Light bends toward the normal when it enters a medium with a higher index.`,
      reviewed: false,
    },
    {
      id: 'ap2-u13-002',
      stem: m`What is the critical angle for light traveling from glass ($n = 1.50$) into air?`,
      choices: [m`$34^\circ$`, m`$42^\circ$`, m`$48^\circ$`, m`$56^\circ$`],
      answer: 1,
      explanation: m`At the critical angle the refracted ray travels along the surface ($\theta_2 = 90^\circ$):

$$
\sin\theta_c = \frac{n_2}{n_1} = \frac{1.00}{1.50} = 0.667 \quad\Rightarrow\quad \theta_c \approx 42^\circ
$$

Beyond this angle, the light is totally internally reflected.`,
      reviewed: false,
    },
    {
      id: 'ap2-u13-003',
      stem: m`An object is placed $30\ \text{cm}$ in front of a converging lens with a focal length of $10\ \text{cm}$. Which describes the image?`,
      choices: [
        m`$15\ \text{cm}$ from the lens; real, inverted, half the object's size`,
        m`$15\ \text{cm}$ from the lens; virtual, upright, half the object's size`,
        m`$7.5\ \text{cm}$ from the lens; real, inverted, one-quarter the object's size`,
        m`$30\ \text{cm}$ from the lens; real, inverted, the same size as the object`,
      ],
      answer: 0,
      explanation: m`The thin lens equation:

$$
\frac{1}{s_i} = \frac{1}{f} - \frac{1}{s_o} = \frac{1}{10} - \frac{1}{30} = \frac{2}{30} \quad\Rightarrow\quad s_i = 15\ \text{cm}
$$

A positive image distance means a real image on the far side of the lens. The magnification is $M = -s_i/s_o = -0.5$: inverted and half size.`,
      reviewed: false,
    },
    {
      id: 'ap2-u13-004',
      stem: 'An object is placed between a concave mirror and its focal point. Which describes the image?',
      choices: [
        'Real, inverted, and enlarged',
        'Real, inverted, and reduced',
        'Virtual, upright, and enlarged',
        'No image is formed.',
      ],
      answer: 2,
      explanation: m`Inside the focal point, the reflected rays diverge, so they never meet in front of the mirror. Traced backward they meet behind the mirror, forming a virtual, upright, enlarged image. This is how a makeup or shaving mirror works. (No image forms when the object is exactly at the focal point.)`,
      reviewed: false,
    },
  ],

  'unit-14-waves-sound-and-physical-optics': [
    {
      id: 'ap2-u14-001',
      stem: m`A sound wave with a frequency of $680\ \text{Hz}$ travels through air at $340\ \text{m/s}$. What is its wavelength?`,
      choices: [m`$0.50\ \text{m}$`, m`$2.0\ \text{m}$`, m`$340\ \text{m}$`, m`$2.3 \times 10^5\ \text{m}$`],
      answer: 0,
      explanation: m`$$
\lambda = \frac{v}{f} = \frac{340}{680} = 0.50\ \text{m}
$$`,
      reviewed: false,
    },
    {
      id: 'ap2-u14-002',
      stem: m`A string $0.60\ \text{m}$ long is fixed at both ends. Waves travel on it at $240\ \text{m/s}$. What is its fundamental frequency?`,
      choices: [m`$100\ \text{Hz}$`, m`$144\ \text{Hz}$`, m`$200\ \text{Hz}$`, m`$400\ \text{Hz}$`],
      answer: 2,
      explanation: m`In the fundamental mode the string holds half a wavelength, so $\lambda = 2L = 1.2\ \text{m}$:

$$
f_1 = \frac{v}{2L} = \frac{240}{1.2} = 200\ \text{Hz}
$$

$400\ \text{Hz}$ comes from taking $\lambda = L$.`,
      reviewed: false,
    },
    {
      id: 'ap2-u14-003',
      stem: m`Light of wavelength $600\ \text{nm}$ passes through two slits $0.20\ \text{mm}$ apart. The pattern falls on a screen $2.0\ \text{m}$ away. What is the spacing between neighboring bright fringes?`,
      choices: [m`$0.60\ \text{mm}$`, m`$3.0\ \text{mm}$`, m`$6.0\ \text{mm}$`, m`$60\ \text{mm}$`],
      answer: 2,
      explanation: m`For small angles, the fringe spacing is

$$
\Delta y = \frac{\lambda L}{d} = \frac{(600 \times 10^{-9})(2.0)}{0.20 \times 10^{-3}} = 6.0 \times 10^{-3}\ \text{m} = 6.0\ \text{mm}
$$`,
      reviewed: false,
    },
    {
      id: 'ap2-u14-004',
      stem: 'A siren moves toward a stationary listener at constant speed. Compared with the sound heard when the siren is at rest, the listener hears:',
      choices: [
        'a higher frequency, because the sound travels faster through the air',
        'a lower frequency, because the waves are stretched out',
        'the same frequency, because the siren’s frequency does not change',
        'a higher frequency, because the waves ahead of the siren are bunched closer together',
      ],
      answer: 3,
      explanation: m`The speed of sound depends on the air, not on the source, so it is unchanged. Each new wavefront is emitted from a point closer to the listener, so the wavelength in front of the siren is shorter, and the listener receives more wavefronts per second: a higher frequency.`,
      reviewed: false,
    },
    {
      id: 'ap2-u14-005',
      stem: m`Two tuning forks with frequencies of $440\ \text{Hz}$ and $444\ \text{Hz}$ are sounded together. How many beats per second are heard?`,
      choices: ['2', '4', '442', '884'],
      answer: 1,
      explanation: m`The beat frequency is the difference between the two frequencies: $f_{\text{beat}} = |444 - 440| = 4\ \text{Hz}$. The loudness rises and falls 4 times each second.`,
      reviewed: false,
    },
  ],

  'unit-15-modern-physics': [
    {
      id: 'ap2-u15-001',
      stem: m`What is the energy of a photon of green light with a wavelength of $500\ \text{nm}$? (Use $hc = 1240\ \text{eV}\cdot \text{nm}$.)`,
      choices: [m`$0.40\ \text{eV}$`, m`$2.5\ \text{eV}$`, m`$4.0\ \text{eV}$`, m`$620\ \text{eV}$`],
      answer: 1,
      explanation: m`$$
E = \frac{hc}{\lambda} = \frac{1240\ \text{eV}\cdot \text{nm}}{500\ \text{nm}} \approx 2.5\ \text{eV}
$$`,
      reviewed: false,
    },
    {
      id: 'ap2-u15-002',
      stem: m`Photons of energy $3.5\ \text{eV}$ shine on a metal whose work function is $2.0\ \text{eV}$. What is the maximum kinetic energy of the emitted electrons?`,
      choices: [m`$1.5\ \text{eV}$`, m`$2.0\ \text{eV}$`, m`$3.5\ \text{eV}$`, m`$5.5\ \text{eV}$`],
      answer: 0,
      explanation: m`Each photon gives all its energy to one electron, which needs at least the work function to escape:

$$
K_{\max} = hf - \phi = 3.5 - 2.0 = 1.5\ \text{eV}
$$

Making the light brighter would release more electrons but would not change $K_{\max}$.`,
      reviewed: false,
    },
    {
      id: 'ap2-u15-003',
      stem: m`A sample contains $80\ \text{g}$ of a radioactive isotope with a half-life of $5.0$ days. How much of the isotope remains after $15$ days?`,
      choices: [m`$5.0\ \text{g}$`, m`$10\ \text{g}$`, m`$20\ \text{g}$`, m`$27\ \text{g}$`],
      answer: 1,
      explanation: m`Fifteen days is three half-lives. The amount halves each time: $80 \to 40 \to 20 \to 10\ \text{g}$.

$$
m = m_0\left(\tfrac{1}{2}\right)^{t/T_{1/2}} = 80\left(\tfrac{1}{2}\right)^3 = 10\ \text{g}
$$

$27\ \text{g}$ wrongly treats the decay as dividing by 3.`,
      reviewed: false,
    },
    {
      id: 'ap2-u15-004',
      stem: m`The energy levels of hydrogen are $E_n = -\dfrac{13.6\ \text{eV}}{n^2}$. What is the energy of the photon emitted when an electron drops from $n = 3$ to $n = 2$?`,
      choices: [m`$1.51\ \text{eV}$`, m`$1.89\ \text{eV}$`, m`$3.40\ \text{eV}$`, m`$12.1\ \text{eV}$`],
      answer: 1,
      explanation: m`$E_3 = -13.6/9 = -1.51\ \text{eV}$ and $E_2 = -13.6/4 = -3.40\ \text{eV}$. The photon carries away the difference:

$$
E_{\text{photon}} = E_3 - E_2 = -1.51 - (-3.40) = 1.89\ \text{eV}
$$

This is the red line in hydrogen's visible spectrum (about $656\ \text{nm}$).`,
      reviewed: false,
    },
    {
      id: 'ap2-u15-005',
      stem: m`When a nucleus undergoes alpha decay, how do its mass number $A$ and atomic number $Z$ change?`,
      choices: [
        m`$A$ decreases by 4; $Z$ decreases by 2.`,
        m`$A$ decreases by 2; $Z$ decreases by 4.`,
        m`$A$ is unchanged; $Z$ increases by 1.`,
        m`$A$ decreases by 4; $Z$ increases by 2.`,
      ],
      answer: 0,
      explanation: m`An alpha particle is a helium-4 nucleus: 2 protons and 2 neutrons, so $A = 4$ and $Z = 2$. The parent nucleus loses exactly these. For example, uranium-238 ($Z = 92$) decays to thorium-234 ($Z = 90$). "$A$ unchanged, $Z$ increases by 1" describes beta-minus decay.`,
      reviewed: false,
    },
  ],
};
