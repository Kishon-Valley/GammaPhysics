// AP Physics 1 and 2 units mapped to GammaPhysics notes and simulations.
// Unit names and exam weightings follow the College Board course pages
// (apstudents.collegeboard.org, course framework effective fall 2024).
// Re-check them each school year.

export interface Link {
  title: string;
  url: string;
}

export interface ApUnit {
  number: number;
  slug: string;
  title: string;
  weight: string;
  summary: string;
  keyIdeas: string[];
  notes: Link[];
  sims: Link[];
  /** Notes that go beyond this course (calculus-based or university level). */
  beyond: Link[];
}

export interface ApCourse {
  slug: 'ap-physics-1' | 'ap-physics-2';
  title: string;
  shortTitle: string;
  description: string;
  collegeBoardUrl: string;
  units: ApUnit[];
}

const SIM = {
  freeFall: { title: 'Free fall with air resistance', url: '/free-fall' },
  newton: { title: "Newton's laws: forces and motion", url: '/simulations/newtonian-mechanics' },
  conservation: { title: 'Conservation of energy and momentum', url: '/simulations/conservation-laws' },
  oscillations: { title: 'Simple harmonic motion', url: '/simulations/oscillations' },
};

export const AP_COURSES: ApCourse[] = [
  {
    slug: 'ap-physics-1',
    title: 'AP Physics 1: Algebra-Based',
    shortTitle: 'AP Physics 1',
    description:
      'Free AP Physics 1 study guide organised by College Board unit: kinematics, forces, energy, momentum, rotation, oscillations and fluids, with notes and interactive simulations.',
    collegeBoardUrl: 'https://apstudents.collegeboard.org/courses/ap-physics-1-algebra-based',
    units: [
      {
        number: 1,
        slug: 'unit-1-kinematics',
        title: 'Kinematics',
        weight: '10–15%',
        summary:
          'How to describe motion with position, displacement, velocity and acceleration, using equations, motion graphs and vectors, in one and two dimensions.',
        keyIdeas: [
          'Displacement, velocity and acceleration are vectors; distance and speed are not.',
          'The slope of a position–time graph is velocity; the slope of a velocity–time graph is acceleration, and the area under it is displacement.',
          'The constant-acceleration equations apply only when acceleration is constant.',
          'Projectile motion splits into independent horizontal (constant velocity) and vertical (constant acceleration g) motion.',
        ],
        notes: [
          { title: 'Motion in one dimension', url: '/classical-mechanics/kinematics/motion-one-dimension' },
          { title: 'Motion in two and three dimensions', url: '/classical-mechanics/kinematics/motion-in-two-three-dimensions' },
        ],
        sims: [SIM.freeFall],
        beyond: [],
      },
      {
        number: 2,
        slug: 'unit-2-force-and-translational-dynamics',
        title: 'Force and Translational Dynamics',
        weight: '18–23%',
        summary:
          "Forces and Newton's three laws: free-body diagrams, friction, tension, springs, circular motion and gravitation, and how net force determines a system's acceleration.",
        keyIdeas: [
          'Draw a free-body diagram before writing Newton’s second law, ΣF = ma.',
          'Newton’s third-law force pairs act on different objects, so they never cancel on one free-body diagram.',
          'In uniform circular motion the net force points toward the centre, with magnitude mv²/r.',
          'Gravitational force between masses follows an inverse-square law.',
        ],
        notes: [
          { title: "Newton's laws of motion", url: '/classical-mechanics/dynamics/newtons-laws' },
          { title: 'Forces', url: '/classical-mechanics/dynamics/forces' },
          { title: "Applications of Newton's laws", url: '/classical-mechanics/dynamics/applications-newtons-laws' },
          { title: 'Circular motion', url: '/classical-mechanics/kinematics/circular-motion' },
          { title: 'Universal gravitation', url: '/classical-mechanics/gravitation/universal-gravitation' },
        ],
        sims: [SIM.newton],
        beyond: [{ title: 'Non-inertial reference frames', url: '/classical-mechanics/non-inertial-frames/non-inertial-reference-frames' }],
      },
      {
        number: 3,
        slug: 'unit-3-work-energy-and-power',
        title: 'Work, Energy, and Power',
        weight: '18–23%',
        summary:
          'Work done by forces, kinetic and potential energy, conservation of energy in systems with and without friction, and power as the rate of energy transfer.',
        keyIdeas: [
          'Work is force times displacement along the force: W = Fd cos θ.',
          'The work–energy theorem: net work on an object equals its change in kinetic energy.',
          'Mechanical energy is conserved only when no non-conservative forces (like friction) do work on the system.',
          'Power is the rate of doing work, P = W/Δt, measured in watts.',
        ],
        notes: [
          { title: 'Work', url: '/classical-mechanics/work-energy-power/work' },
          { title: 'Energy', url: '/classical-mechanics/work-energy-power/energy' },
          { title: 'Power', url: '/classical-mechanics/work-energy-power/power' },
        ],
        sims: [SIM.conservation],
        beyond: [],
      },
      {
        number: 4,
        slug: 'unit-4-linear-momentum',
        title: 'Linear Momentum',
        weight: '10–15%',
        summary:
          'Momentum and impulse, conservation of momentum in collisions and explosions, elastic and inelastic collisions, and the motion of a system’s centre of mass.',
        keyIdeas: [
          'Momentum p = mv is a vector; impulse J = FΔt equals the change in momentum.',
          'Total momentum is conserved when the net external force on the system is zero.',
          'Kinetic energy is conserved only in elastic collisions.',
          'With no net external force, the centre of mass moves at constant velocity.',
        ],
        notes: [
          { title: 'Momentum', url: '/classical-mechanics/systems-of-particles/momentum' },
          { title: 'Collisions', url: '/classical-mechanics/systems-of-particles/collisions' },
          { title: 'Centre of mass', url: '/classical-mechanics/systems-of-particles/center-of-mass' },
        ],
        sims: [SIM.conservation],
        beyond: [],
      },
      {
        number: 5,
        slug: 'unit-5-torque-and-rotational-dynamics',
        title: 'Torque and Rotational Dynamics',
        weight: '10–15%',
        summary:
          'Rotational kinematics, torque, rotational inertia and Newton’s second law for rotation, including objects in rotational equilibrium.',
        keyIdeas: [
          'Angular displacement, velocity and acceleration mirror their linear counterparts.',
          'Torque is τ = rF sin θ: force times its lever arm.',
          'Rotational inertia depends on how mass is distributed about the axis, not just on total mass.',
          'Net torque causes angular acceleration: Στ = Iα. Equilibrium needs both ΣF = 0 and Στ = 0.',
        ],
        notes: [
          { title: 'Rotational kinematics', url: '/classical-mechanics/rotational-motion/rotational-kinematics' },
          { title: 'Angular kinematics', url: '/classical-mechanics/rotational-motion/angular-kinematics' },
          { title: 'Rotational dynamics', url: '/classical-mechanics/rotational-motion/rotational-dynamics' },
        ],
        sims: [],
        beyond: [],
      },
      {
        number: 6,
        slug: 'unit-6-energy-and-momentum-of-rotating-systems',
        title: 'Energy and Momentum of Rotating Systems',
        weight: '5–8%',
        summary:
          'Rotational kinetic energy, rolling without slipping, angular momentum and its conservation, and orbits.',
        keyIdeas: [
          'Rotational kinetic energy is ½Iω²; a rolling object has both translational and rotational kinetic energy.',
          'Angular momentum L = Iω is conserved when the net external torque is zero.',
          'A spinning skater who pulls in their arms lowers I, so ω increases.',
        ],
        notes: [
          { title: 'Rolling motion', url: '/classical-mechanics/rotational-motion/rolling-motion' },
          { title: 'Planetary motion', url: '/classical-mechanics/gravitation/planetary-motion' },
        ],
        sims: [],
        beyond: [],
      },
      {
        number: 7,
        slug: 'unit-7-oscillations',
        title: 'Oscillations',
        weight: '5–8%',
        summary:
          'Simple harmonic motion of springs and pendulums: period, frequency, amplitude, and how energy moves between kinetic and potential forms.',
        keyIdeas: [
          'SHM happens when the restoring force is proportional to displacement.',
          'A mass on a spring has period T = 2π√(m/k); a simple pendulum has T = 2π√(L/g).',
          'The period of SHM does not depend on amplitude.',
          'Total mechanical energy stays constant; it shifts between kinetic and potential energy.',
        ],
        notes: [
          { title: 'Simple harmonic motion', url: '/classical-mechanics/oscillations/simple-harmonic-motion' },
          { title: 'Energy in SHM', url: '/classical-mechanics/oscillations/energy-in-shm' },
        ],
        sims: [SIM.oscillations],
        beyond: [
          { title: 'Damped oscillations', url: '/classical-mechanics/oscillations/damped-oscillations' },
          { title: 'Driven oscillations and resonance', url: '/classical-mechanics/oscillations/driven-oscillations' },
        ],
      },
      {
        number: 8,
        slug: 'unit-8-fluids',
        title: 'Fluids',
        weight: '10–15%',
        summary:
          'Density, pressure, buoyancy and fluid flow: Pascal’s and Archimedes’ principles, the continuity equation and Bernoulli’s equation.',
        keyIdeas: [
          'Pressure in a fluid increases with depth: P = P₀ + ρgh.',
          'The buoyant force equals the weight of the fluid displaced.',
          'For an incompressible fluid, A₁v₁ = A₂v₂: flow speeds up where the pipe narrows.',
          'Bernoulli’s equation is conservation of energy per unit volume for a flowing fluid.',
        ],
        notes: [
          { title: 'Fluid statics', url: '/classical-mechanics/fluid-mechanics/fluid-statics' },
          { title: 'Fluid dynamics', url: '/classical-mechanics/fluid-mechanics/fluid-dynamics' },
        ],
        sims: [],
        beyond: [],
      },
    ],
  },
  {
    slug: 'ap-physics-2',
    title: 'AP Physics 2: Algebra-Based',
    shortTitle: 'AP Physics 2',
    description:
      'Free AP Physics 2 study guide organised by College Board unit: thermodynamics, electric force and potential, circuits, magnetism, optics, waves and modern physics.',
    collegeBoardUrl: 'https://apstudents.collegeboard.org/courses/ap-physics-2-algebra-based',
    units: [
      {
        number: 9,
        slug: 'unit-9-thermodynamics',
        title: 'Thermodynamics',
        weight: '15–18%',
        summary:
          'Temperature and heat, the ideal gas law and kinetic theory, the first law of thermodynamics with PV diagrams, and entropy and heat engines.',
        keyIdeas: [
          'Temperature measures the average kinetic energy of particles; heat is energy transferred because of a temperature difference.',
          'For an ideal gas, PV = nRT = Nk_BT.',
          'First law (AP convention): ΔU = Q + W, where W is work done on the gas.',
          'Work done on or by a gas equals the area under its PV-diagram path.',
          'Entropy of an isolated system never decreases.',
        ],
        notes: [
          { title: 'Temperature and heat', url: '/thermodynamics/thermal-physics/temperature-and-heat' },
          { title: 'The ideal gas law and kinetic theory', url: '/thermodynamics/thermal-physics/ideal-gas-and-kinetic-theory' },
          { title: 'The first law and PV diagrams', url: '/thermodynamics/laws/first-law-and-pv-diagrams' },
          { title: 'The second law, entropy and heat engines', url: '/thermodynamics/laws/second-law-and-heat-engines' },
        ],
        sims: [],
        beyond: [],
      },
      {
        number: 10,
        slug: 'unit-10-electric-force-field-and-potential',
        title: 'Electric Force, Field, and Potential',
        weight: '15–18%',
        summary:
          'Electric charge, Coulomb’s law, electric fields and field lines, electric potential energy, potential difference and equipotentials, and capacitors.',
        keyIdeas: [
          'Like charges repel and unlike charges attract with force kq₁q₂/r².',
          'The electric field is force per unit charge and points away from positive charges.',
          'Electric potential is energy per unit charge; field lines point toward lower potential.',
          'A capacitor stores charge Q = CV and energy ½CV².',
        ],
        notes: [
          { title: "Coulomb's law", url: '/electromagnetism/electric-fields/coulombs-law' },
          { title: 'Electric field', url: '/electromagnetism/electric-fields/electric-field' },
          { title: 'Electric field lines', url: '/electromagnetism/electric-fields/field-lines' },
          { title: 'Electric potential energy', url: '/electromagnetism/electric-potential/potential-energy' },
          { title: 'Voltage (potential difference)', url: '/electromagnetism/electric-potential/voltage' },
          { title: 'Equipotential surfaces', url: '/electromagnetism/electric-potential/equipotential' },
          { title: 'Capacitors', url: '/electromagnetism/capacitance/capacitors' },
        ],
        sims: [],
        beyond: [
          { title: "Gauss's law (AP Physics C)", url: '/electromagnetism/electric-fields/gauss-law' },
          { title: 'Dielectrics', url: '/electromagnetism/capacitance/dielectrics' },
        ],
      },
      {
        number: 11,
        slug: 'unit-11-electric-circuits',
        title: 'Electric Circuits',
        weight: '15–18%',
        summary:
          'Current, resistance and Ohm’s law, series and parallel circuits, Kirchhoff’s rules, electrical power, and capacitors in circuits.',
        keyIdeas: [
          'Current is the rate of flow of charge; resistance R = ρL/A depends on material and shape.',
          'Ohm’s law: ΔV = IR. Power: P = IΔV.',
          'Series resistors add; parallel resistors combine as 1/R = 1/R₁ + 1/R₂ + ….',
          'Kirchhoff’s rules are conservation of charge (junctions) and of energy (loops).',
        ],
        notes: [
          { title: 'Electric current', url: '/electromagnetism/current/electric-current' },
          { title: "Ohm's law", url: '/electromagnetism/current/ohms-law' },
          { title: 'Resistance', url: '/electromagnetism/current/resistance' },
          { title: 'DC circuit analysis', url: '/electromagnetism/dc-circuits/dc-analysis' },
          { title: 'Energy stored in capacitors', url: '/electromagnetism/capacitance/energy-storage' },
        ],
        sims: [],
        beyond: [
          { title: 'Network theorems', url: '/electromagnetism/dc-circuits/network-theorems' },
          { title: 'Transient (RC and RL) analysis', url: '/electromagnetism/dc-circuits/transient-analysis' },
        ],
      },
      {
        number: 12,
        slug: 'unit-12-magnetism-and-electromagnetism',
        title: 'Magnetism and Electromagnetism',
        weight: '12–15%',
        summary:
          'Magnetic fields from magnets and currents, magnetic forces on moving charges and wires, and electromagnetic induction with Faraday’s and Lenz’s laws.',
        keyIdeas: [
          'A charge moving through a magnetic field feels F = qvB sin θ, perpendicular to both v and B.',
          'Currents create magnetic fields; use a right-hand rule for direction.',
          'A changing magnetic flux induces an emf (Faraday’s law).',
          'The induced current opposes the change in flux that caused it (Lenz’s law).',
        ],
        notes: [
          { title: 'Introduction to magnetic fields', url: '/electromagnetism/magnetic-fields/magnetic-field-intro' },
          { title: 'Magnetic force', url: '/electromagnetism/magnetic-fields/magnetic-force' },
          { title: 'Sources of magnetic fields', url: '/electromagnetism/magnetostatics/magnetic-field-sources' },
          { title: "Faraday's law", url: '/electromagnetism/electromagnetic-induction/faradays-law' },
          { title: "Lenz's law", url: '/electromagnetism/electromagnetic-induction/lenzs-law' },
          { title: 'Moving conductors in magnetic fields', url: '/electromagnetism/electromagnetic-induction/moving-conductors' },
          { title: 'Applications of induction', url: '/electromagnetism/electromagnetic-induction/applications' },
        ],
        sims: [],
        beyond: [
          { title: 'Biot–Savart law', url: '/electromagnetism/magnetic-fields/biot-savart' },
          { title: 'Inductance', url: '/electromagnetism/electromagnetic-induction/inductance' },
          { title: 'Magnetic circuits', url: '/electromagnetism/magnetostatics/magnetic-circuits' },
        ],
      },
      {
        number: 13,
        slug: 'unit-13-geometric-optics',
        title: 'Geometric Optics',
        weight: '12–15%',
        summary:
          'Reflection and refraction, Snell’s law and total internal reflection, and image formation by mirrors and thin lenses using ray diagrams and the thin-lens equation.',
        keyIdeas: [
          'The angle of incidence equals the angle of reflection.',
          'Snell’s law: n₁ sin θ₁ = n₂ sin θ₂; light bends toward the normal entering a slower medium.',
          'Total internal reflection happens beyond the critical angle, going from higher to lower n.',
          'Thin lenses and mirrors: 1/s₀ + 1/sᵢ = 1/f, with magnification M = hᵢ/h₀ = −sᵢ/s₀.',
        ],
        notes: [
          { title: 'Reflection and refraction', url: '/light/geometrical/reflection-refraction' },
          { title: 'Optical laws', url: '/light/geometrical/optical-laws' },
          { title: 'Mirrors and lenses', url: '/light/geometrical/mirrors-lenses' },
          { title: 'Optical instruments', url: '/light/geometrical/optical-instruments' },
        ],
        sims: [],
        beyond: [],
      },
      {
        number: 14,
        slug: 'unit-14-waves-sound-and-physical-optics',
        title: 'Waves, Sound, and Physical Optics',
        weight: '12–15%',
        summary:
          'Wave properties, sound, the Doppler effect, superposition, standing waves and interference, and the wave behaviour of light: diffraction, double-slit interference and polarization.',
        keyIdeas: [
          'Wave speed v = fλ is set by the medium; frequency is set by the source.',
          'Waves superpose: constructive interference when path difference is a whole number of wavelengths.',
          'Standing waves form at specific (resonant) frequencies set by the boundary conditions.',
          'Double-slit bright fringes occur where d sin θ = mλ.',
        ],
        notes: [
          { title: 'Wave characteristics', url: '/waves-and-oscillations/wave-fundamentals/wave-characteristics' },
          { title: 'Types of waves', url: '/waves-and-oscillations/wave-fundamentals/wave-types' },
          { title: 'Wave speed', url: '/waves-and-oscillations/wave-propagation/wave-speed' },
          { title: 'Properties of sound', url: '/waves-and-oscillations/sound-waves/sound-properties' },
          { title: 'Sound intensity', url: '/waves-and-oscillations/sound-waves/sound-intensity' },
          { title: 'The Doppler effect for sound', url: '/waves-and-oscillations/sound-waves/sound-doppler' },
          { title: 'Superposition', url: '/waves-and-oscillations/superposition-interference/superposition-principle' },
          { title: 'Interference', url: '/waves-and-oscillations/superposition-interference/interference' },
          { title: 'Standing waves', url: '/waves-and-oscillations/superposition-interference/standing-waves' },
          { title: 'Beats', url: '/waves-and-oscillations/superposition-interference/beats' },
          { title: 'Interference of light', url: '/light/physical/interference' },
          { title: 'Diffraction', url: '/light/physical/diffraction' },
          { title: 'Polarization', url: '/light/physical/polarization' },
        ],
        sims: [],
        beyond: [
          { title: 'Fourier analysis', url: '/waves-and-oscillations/advanced-topics/fourier-analysis' },
          { title: 'Nonlinear waves', url: '/waves-and-oscillations/advanced-topics/nonlinear-waves' },
        ],
      },
      {
        number: 15,
        slug: 'unit-15-modern-physics',
        title: 'Modern Physics',
        weight: '12–15%',
        summary:
          'Photons and the photoelectric effect, wave–particle duality, atomic energy levels and spectra, radioactive decay and half-life, and mass–energy equivalence.',
        keyIdeas: [
          'Light comes in photons of energy E = hf; the photoelectric effect depends on frequency, not intensity.',
          'Electrons in atoms have quantized energy levels; transitions emit or absorb photons of energy ΔE.',
          'Radioactive decay is random for one nucleus but predictable for many: the half-life is constant.',
          'Mass and energy are equivalent: E = mc² explains the energy released in fission and fusion.',
        ],
        notes: [
          { title: 'Photons', url: '/light/quantum/photons' },
          { title: 'The photoelectric effect', url: '/light/quantum/photoelectric' },
          { title: 'Planck and blackbody radiation', url: '/light/quantum/planck' },
          { title: 'Wave–particle duality', url: '/light/nature/wave-particle' },
          { title: 'Energy levels and atomic spectra', url: '/modern-physics/atoms/energy-levels-and-spectra' },
          { title: 'Radioactive decay and half-life', url: '/modern-physics/nuclear/radioactive-decay-and-half-life' },
          { title: 'Mass–energy equivalence and binding energy', url: '/modern-physics/nuclear/mass-energy-and-binding-energy' },
        ],
        sims: [],
        beyond: [{ title: 'Introduction to quantum physics', url: '/content/quantum-physics' }],
      },
    ],
  },
];

export function findCourse(slug?: string) {
  return AP_COURSES.find((c) => c.slug === slug);
}

export function findUnit(courseSlug?: string, unitSlug?: string) {
  const course = findCourse(courseSlug);
  const unit = course?.units.find((u) => u.slug === unitSlug);
  return course && unit ? { course, unit } : undefined;
}
