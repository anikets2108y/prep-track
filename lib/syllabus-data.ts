export interface Topic {
  id: string
  name: string
}

export interface Chapter {
  id: string
  name: string
  topics: Topic[]
}

export interface Unit {
  id: string
  name: string
  chapters: Chapter[]
}

export interface Subject {
  id: string
  name: string
  icon: string
  color: string
  units: Unit[]
}

export interface ExamSyllabus {
  id: string
  name: string
  subjects: Subject[]
}

function generateId(prefix: string, index: number): string {
  return `${prefix}-${index}`
}

const jeeMathematics: Subject = {
  id: "jee-math",
  name: "Mathematics",
  icon: "calculator",
  color: "hsl(217, 91%, 50%)",
  units: [
    {
      id: "jee-math-u1",
      name: "Sets, Relations & Functions",
      chapters: [
        {
          id: "jee-math-u1-c1",
          name: "Sets and Their Representation",
          topics: [
            { id: "jee-math-u1-c1-t1", name: "Union, Intersection & Complement" },
            { id: "jee-math-u1-c1-t2", name: "Algebraic Properties of Sets" },
            { id: "jee-math-u1-c1-t3", name: "Power Set" },
          ],
        },
        {
          id: "jee-math-u1-c2",
          name: "Relations and Functions",
          topics: [
            { id: "jee-math-u1-c2-t1", name: "Types of Relations" },
            { id: "jee-math-u1-c2-t2", name: "Equivalence Relations" },
            { id: "jee-math-u1-c2-t3", name: "One-one, Into, Onto Functions" },
            { id: "jee-math-u1-c2-t4", name: "Composition of Functions" },
          ],
        },
      ],
    },
    {
      id: "jee-math-u2",
      name: "Complex Numbers & Quadratic Equations",
      chapters: [
        {
          id: "jee-math-u2-c1",
          name: "Complex Numbers",
          topics: [
            { id: "jee-math-u2-c1-t1", name: "Ordered Pairs of Reals" },
            { id: "jee-math-u2-c1-t2", name: "Argand Diagram" },
            { id: "jee-math-u2-c1-t3", name: "Modulus & Argument" },
          ],
        },
        {
          id: "jee-math-u2-c2",
          name: "Quadratic Equations",
          topics: [
            { id: "jee-math-u2-c2-t1", name: "Solutions in Real & Complex Systems" },
            { id: "jee-math-u2-c2-t2", name: "Roots & Coefficients" },
            { id: "jee-math-u2-c2-t3", name: "Nature of Roots" },
          ],
        },
      ],
    },
    {
      id: "jee-math-u3",
      name: "Matrices & Determinants",
      chapters: [
        {
          id: "jee-math-u3-c1",
          name: "Matrices",
          topics: [
            { id: "jee-math-u3-c1-t1", name: "Algebra of Matrices" },
            { id: "jee-math-u3-c1-t2", name: "Types of Matrices" },
            { id: "jee-math-u3-c1-t3", name: "Adjoint & Inverse" },
          ],
        },
        {
          id: "jee-math-u3-c2",
          name: "Determinants",
          topics: [
            { id: "jee-math-u3-c2-t1", name: "Evaluation of Determinants" },
            { id: "jee-math-u3-c2-t2", name: "Area of Triangles" },
            { id: "jee-math-u3-c2-t3", name: "Simultaneous Linear Equations" },
          ],
        },
      ],
    },
    {
      id: "jee-math-u4",
      name: "Permutations & Combinations",
      chapters: [
        {
          id: "jee-math-u4-c1",
          name: "Permutations & Combinations",
          topics: [
            { id: "jee-math-u4-c1-t1", name: "Fundamental Principle of Counting" },
            { id: "jee-math-u4-c1-t2", name: "P(n,r) and C(n,r)" },
            { id: "jee-math-u4-c1-t3", name: "Simple Applications" },
          ],
        },
      ],
    },
    {
      id: "jee-math-u5",
      name: "Binomial Theorem",
      chapters: [
        {
          id: "jee-math-u5-c1",
          name: "Binomial Theorem",
          topics: [
            { id: "jee-math-u5-c1-t1", name: "Positive Integral Index" },
            { id: "jee-math-u5-c1-t2", name: "General & Middle Term" },
          ],
        },
      ],
    },
    {
      id: "jee-math-u6",
      name: "Sequences & Series",
      chapters: [
        {
          id: "jee-math-u6-c1",
          name: "Arithmetic & Geometric Progressions",
          topics: [
            { id: "jee-math-u6-c1-t1", name: "AP & GP Basics" },
            { id: "jee-math-u6-c1-t2", name: "Insertion of Means" },
            { id: "jee-math-u6-c1-t3", name: "Relation between AM & GM" },
          ],
        },
      ],
    },
    {
      id: "jee-math-u7",
      name: "Calculus",
      chapters: [
        {
          id: "jee-math-u7-c1",
          name: "Limits & Continuity",
          topics: [
            { id: "jee-math-u7-c1-t1", name: "Limits of Functions" },
            { id: "jee-math-u7-c1-t2", name: "Continuity" },
            { id: "jee-math-u7-c1-t3", name: "L'Hospital's Rule" },
          ],
        },
        {
          id: "jee-math-u7-c2",
          name: "Differentiation",
          topics: [
            { id: "jee-math-u7-c2-t1", name: "Sum, Difference, Product & Quotient" },
            { id: "jee-math-u7-c2-t2", name: "Trigonometric & Inverse Trig" },
            { id: "jee-math-u7-c2-t3", name: "Implicit & Parametric" },
            { id: "jee-math-u7-c2-t4", name: "Second Order Derivatives" },
          ],
        },
        {
          id: "jee-math-u7-c3",
          name: "Applications of Derivatives",
          topics: [
            { id: "jee-math-u7-c3-t1", name: "Rate of Change" },
            { id: "jee-math-u7-c3-t2", name: "Increasing & Decreasing Functions" },
            { id: "jee-math-u7-c3-t3", name: "Maxima & Minima" },
            { id: "jee-math-u7-c3-t4", name: "Tangents & Normals" },
          ],
        },
        {
          id: "jee-math-u7-c4",
          name: "Integration",
          topics: [
            { id: "jee-math-u7-c4-t1", name: "Indefinite Integrals" },
            { id: "jee-math-u7-c4-t2", name: "Definite Integrals" },
            { id: "jee-math-u7-c4-t3", name: "Integration by Parts" },
            { id: "jee-math-u7-c4-t4", name: "Partial Fractions" },
          ],
        },
        {
          id: "jee-math-u7-c5",
          name: "Differential Equations",
          topics: [
            { id: "jee-math-u7-c5-t1", name: "Order & Degree" },
            { id: "jee-math-u7-c5-t2", name: "Linear Differential Equations" },
            { id: "jee-math-u7-c5-t3", name: "Homogeneous Equations" },
          ],
        },
      ],
    },
    {
      id: "jee-math-u8",
      name: "Coordinate Geometry",
      chapters: [
        {
          id: "jee-math-u8-c1",
          name: "Straight Lines",
          topics: [
            { id: "jee-math-u8-c1-t1", name: "Various Forms of Equations" },
            { id: "jee-math-u8-c1-t2", name: "Angle between Lines" },
            { id: "jee-math-u8-c1-t3", name: "Distance of a Point from a Line" },
          ],
        },
        {
          id: "jee-math-u8-c2",
          name: "Conic Sections",
          topics: [
            { id: "jee-math-u8-c2-t1", name: "Circles" },
            { id: "jee-math-u8-c2-t2", name: "Parabola" },
            { id: "jee-math-u8-c2-t3", name: "Ellipse" },
            { id: "jee-math-u8-c2-t4", name: "Hyperbola" },
          ],
        },
      ],
    },
    {
      id: "jee-math-u9",
      name: "3D Geometry & Vectors",
      chapters: [
        {
          id: "jee-math-u9-c1",
          name: "Vectors",
          topics: [
            { id: "jee-math-u9-c1-t1", name: "Scalar & Vector Products" },
            { id: "jee-math-u9-c1-t2", name: "Addition of Vectors" },
            { id: "jee-math-u9-c1-t3", name: "Section Formula" },
          ],
        },
        {
          id: "jee-math-u9-c2",
          name: "Three Dimensional Geometry",
          topics: [
            { id: "jee-math-u9-c2-t1", name: "Direction Cosines & Ratios" },
            { id: "jee-math-u9-c2-t2", name: "Equation of Line & Plane" },
            { id: "jee-math-u9-c2-t3", name: "Angle between Planes" },
          ],
        },
      ],
    },
    {
      id: "jee-math-u10",
      name: "Statistics & Probability",
      chapters: [
        {
          id: "jee-math-u10-c1",
          name: "Statistics",
          topics: [
            { id: "jee-math-u10-c1-t1", name: "Mean, Median, Mode" },
            { id: "jee-math-u10-c1-t2", name: "Variance & Standard Deviation" },
          ],
        },
        {
          id: "jee-math-u10-c2",
          name: "Probability",
          topics: [
            { id: "jee-math-u10-c2-t1", name: "Conditional Probability" },
            { id: "jee-math-u10-c2-t2", name: "Bayes' Theorem" },
            { id: "jee-math-u10-c2-t3", name: "Binomial Distribution" },
          ],
        },
      ],
    },
    {
      id: "jee-math-u11",
      name: "Trigonometry",
      chapters: [
        {
          id: "jee-math-u11-c1",
          name: "Trigonometric Functions",
          topics: [
            { id: "jee-math-u11-c1-t1", name: "Identities & Equations" },
            { id: "jee-math-u11-c1-t2", name: "Inverse Trigonometric Functions" },
            { id: "jee-math-u11-c1-t3", name: "Properties of Triangles" },
            { id: "jee-math-u11-c1-t4", name: "Heights & Distances" },
          ],
        },
      ],
    },
  ],
}

const jeePhysics: Subject = {
  id: "jee-phys",
  name: "Physics",
  icon: "atom",
  color: "hsl(38, 92%, 50%)",
  units: [
    {
      id: "jee-phys-u1",
      name: "Mechanics",
      chapters: [
        {
          id: "jee-phys-u1-c1",
          name: "Kinematics",
          topics: [
            { id: "jee-phys-u1-c1-t1", name: "Motion in Straight Line" },
            { id: "jee-phys-u1-c1-t2", name: "Motion in a Plane" },
            { id: "jee-phys-u1-c1-t3", name: "Projectile Motion" },
          ],
        },
        {
          id: "jee-phys-u1-c2",
          name: "Laws of Motion",
          topics: [
            { id: "jee-phys-u1-c2-t1", name: "Newton's Laws" },
            { id: "jee-phys-u1-c2-t2", name: "Friction" },
            { id: "jee-phys-u1-c2-t3", name: "Circular Motion" },
          ],
        },
        {
          id: "jee-phys-u1-c3",
          name: "Work, Energy & Power",
          topics: [
            { id: "jee-phys-u1-c3-t1", name: "Work-Energy Theorem" },
            { id: "jee-phys-u1-c3-t2", name: "Conservation of Energy" },
            { id: "jee-phys-u1-c3-t3", name: "Collisions" },
          ],
        },
        {
          id: "jee-phys-u1-c4",
          name: "Rotational Motion",
          topics: [
            { id: "jee-phys-u1-c4-t1", name: "Moment of Inertia" },
            { id: "jee-phys-u1-c4-t2", name: "Torque & Angular Momentum" },
            { id: "jee-phys-u1-c4-t3", name: "Rolling Motion" },
          ],
        },
        {
          id: "jee-phys-u1-c5",
          name: "Gravitation",
          topics: [
            { id: "jee-phys-u1-c5-t1", name: "Universal Law of Gravitation" },
            { id: "jee-phys-u1-c5-t2", name: "Kepler's Laws" },
            { id: "jee-phys-u1-c5-t3", name: "Gravitational Potential Energy" },
          ],
        },
      ],
    },
    {
      id: "jee-phys-u2",
      name: "Thermodynamics & Kinetic Theory",
      chapters: [
        {
          id: "jee-phys-u2-c1",
          name: "Thermal Properties of Matter",
          topics: [
            { id: "jee-phys-u2-c1-t1", name: "Heat & Temperature" },
            { id: "jee-phys-u2-c1-t2", name: "Thermal Expansion" },
            { id: "jee-phys-u2-c1-t3", name: "Calorimetry" },
          ],
        },
        {
          id: "jee-phys-u2-c2",
          name: "Thermodynamics",
          topics: [
            { id: "jee-phys-u2-c2-t1", name: "Laws of Thermodynamics" },
            { id: "jee-phys-u2-c2-t2", name: "Heat Engines & Refrigerators" },
            { id: "jee-phys-u2-c2-t3", name: "Entropy" },
          ],
        },
        {
          id: "jee-phys-u2-c3",
          name: "Kinetic Theory of Gases",
          topics: [
            { id: "jee-phys-u2-c3-t1", name: "Ideal Gas Equation" },
            { id: "jee-phys-u2-c3-t2", name: "RMS Speed" },
            { id: "jee-phys-u2-c3-t3", name: "Degrees of Freedom" },
          ],
        },
      ],
    },
    {
      id: "jee-phys-u3",
      name: "Waves & Oscillations",
      chapters: [
        {
          id: "jee-phys-u3-c1",
          name: "Oscillations",
          topics: [
            { id: "jee-phys-u3-c1-t1", name: "Simple Harmonic Motion" },
            { id: "jee-phys-u3-c1-t2", name: "Spring-Mass System" },
            { id: "jee-phys-u3-c1-t3", name: "Damped & Forced Oscillations" },
          ],
        },
        {
          id: "jee-phys-u3-c2",
          name: "Waves",
          topics: [
            { id: "jee-phys-u3-c2-t1", name: "Transverse & Longitudinal Waves" },
            { id: "jee-phys-u3-c2-t2", name: "Superposition & Standing Waves" },
            { id: "jee-phys-u3-c2-t3", name: "Doppler Effect" },
          ],
        },
      ],
    },
    {
      id: "jee-phys-u4",
      name: "Electrostatics & Current Electricity",
      chapters: [
        {
          id: "jee-phys-u4-c1",
          name: "Electrostatics",
          topics: [
            { id: "jee-phys-u4-c1-t1", name: "Coulomb's Law & Electric Field" },
            { id: "jee-phys-u4-c1-t2", name: "Electric Potential" },
            { id: "jee-phys-u4-c1-t3", name: "Capacitance" },
            { id: "jee-phys-u4-c1-t4", name: "Gauss's Law" },
          ],
        },
        {
          id: "jee-phys-u4-c2",
          name: "Current Electricity",
          topics: [
            { id: "jee-phys-u4-c2-t1", name: "Ohm's Law" },
            { id: "jee-phys-u4-c2-t2", name: "Kirchhoff's Laws" },
            { id: "jee-phys-u4-c2-t3", name: "Wheatstone Bridge" },
          ],
        },
      ],
    },
    {
      id: "jee-phys-u5",
      name: "Magnetism & EMI",
      chapters: [
        {
          id: "jee-phys-u5-c1",
          name: "Magnetic Effects of Current",
          topics: [
            { id: "jee-phys-u5-c1-t1", name: "Biot-Savart Law" },
            { id: "jee-phys-u5-c1-t2", name: "Ampere's Law" },
            { id: "jee-phys-u5-c1-t3", name: "Force on a Current-Carrying Conductor" },
          ],
        },
        {
          id: "jee-phys-u5-c2",
          name: "Electromagnetic Induction",
          topics: [
            { id: "jee-phys-u5-c2-t1", name: "Faraday's Law" },
            { id: "jee-phys-u5-c2-t2", name: "Lenz's Law" },
            { id: "jee-phys-u5-c2-t3", name: "Self & Mutual Inductance" },
          ],
        },
        {
          id: "jee-phys-u5-c3",
          name: "Alternating Current",
          topics: [
            { id: "jee-phys-u5-c3-t1", name: "AC Circuits" },
            { id: "jee-phys-u5-c3-t2", name: "LCR Circuit" },
            { id: "jee-phys-u5-c3-t3", name: "Transformers" },
          ],
        },
      ],
    },
    {
      id: "jee-phys-u6",
      name: "Optics & Modern Physics",
      chapters: [
        {
          id: "jee-phys-u6-c1",
          name: "Ray Optics",
          topics: [
            { id: "jee-phys-u6-c1-t1", name: "Reflection & Refraction" },
            { id: "jee-phys-u6-c1-t2", name: "Lenses & Mirrors" },
            { id: "jee-phys-u6-c1-t3", name: "Prism & Dispersion" },
          ],
        },
        {
          id: "jee-phys-u6-c2",
          name: "Wave Optics",
          topics: [
            { id: "jee-phys-u6-c2-t1", name: "Interference" },
            { id: "jee-phys-u6-c2-t2", name: "Diffraction" },
            { id: "jee-phys-u6-c2-t3", name: "Polarization" },
          ],
        },
        {
          id: "jee-phys-u6-c3",
          name: "Modern Physics",
          topics: [
            { id: "jee-phys-u6-c3-t1", name: "Photoelectric Effect" },
            { id: "jee-phys-u6-c3-t2", name: "Bohr's Model" },
            { id: "jee-phys-u6-c3-t3", name: "Nuclear Physics" },
            { id: "jee-phys-u6-c3-t4", name: "Radioactivity" },
          ],
        },
      ],
    },
  ],
}

const jeeChemistry: Subject = {
  id: "jee-chem",
  name: "Chemistry",
  icon: "flask-conical",
  color: "hsl(152, 60%, 46%)",
  units: [
    {
      id: "jee-chem-u1",
      name: "Physical Chemistry",
      chapters: [
        {
          id: "jee-chem-u1-c1",
          name: "Some Basic Concepts of Chemistry",
          topics: [
            { id: "jee-chem-u1-c1-t1", name: "Mole Concept" },
            { id: "jee-chem-u1-c1-t2", name: "Stoichiometry" },
            { id: "jee-chem-u1-c1-t3", name: "Atomic & Molecular Masses" },
          ],
        },
        {
          id: "jee-chem-u1-c2",
          name: "Atomic Structure",
          topics: [
            { id: "jee-chem-u1-c2-t1", name: "Bohr's Model" },
            { id: "jee-chem-u1-c2-t2", name: "Quantum Numbers" },
            { id: "jee-chem-u1-c2-t3", name: "Electronic Configuration" },
          ],
        },
        {
          id: "jee-chem-u1-c3",
          name: "Chemical Thermodynamics",
          topics: [
            { id: "jee-chem-u1-c3-t1", name: "First Law" },
            { id: "jee-chem-u1-c3-t2", name: "Enthalpy" },
            { id: "jee-chem-u1-c3-t3", name: "Hess's Law" },
            { id: "jee-chem-u1-c3-t4", name: "Entropy & Free Energy" },
          ],
        },
        {
          id: "jee-chem-u1-c4",
          name: "Chemical Equilibrium",
          topics: [
            { id: "jee-chem-u1-c4-t1", name: "Law of Mass Action" },
            { id: "jee-chem-u1-c4-t2", name: "Le Chatelier's Principle" },
            { id: "jee-chem-u1-c4-t3", name: "Ionic Equilibrium" },
          ],
        },
        {
          id: "jee-chem-u1-c5",
          name: "Chemical Kinetics",
          topics: [
            { id: "jee-chem-u1-c5-t1", name: "Rate of Reaction" },
            { id: "jee-chem-u1-c5-t2", name: "Order & Molecularity" },
            { id: "jee-chem-u1-c5-t3", name: "Arrhenius Equation" },
          ],
        },
        {
          id: "jee-chem-u1-c6",
          name: "Electrochemistry",
          topics: [
            { id: "jee-chem-u1-c6-t1", name: "Electrolysis" },
            { id: "jee-chem-u1-c6-t2", name: "Nernst Equation" },
            { id: "jee-chem-u1-c6-t3", name: "Conductance" },
          ],
        },
        {
          id: "jee-chem-u1-c7",
          name: "Solutions",
          topics: [
            { id: "jee-chem-u1-c7-t1", name: "Concentration Units" },
            { id: "jee-chem-u1-c7-t2", name: "Colligative Properties" },
            { id: "jee-chem-u1-c7-t3", name: "Raoult's Law" },
          ],
        },
      ],
    },
    {
      id: "jee-chem-u2",
      name: "Inorganic Chemistry",
      chapters: [
        {
          id: "jee-chem-u2-c1",
          name: "Periodic Table & Properties",
          topics: [
            { id: "jee-chem-u2-c1-t1", name: "Modern Periodic Law" },
            { id: "jee-chem-u2-c1-t2", name: "Periodic Trends" },
          ],
        },
        {
          id: "jee-chem-u2-c2",
          name: "Chemical Bonding",
          topics: [
            { id: "jee-chem-u2-c2-t1", name: "Ionic Bond" },
            { id: "jee-chem-u2-c2-t2", name: "Covalent Bond" },
            { id: "jee-chem-u2-c2-t3", name: "VSEPR Theory" },
            { id: "jee-chem-u2-c2-t4", name: "Molecular Orbital Theory" },
          ],
        },
        {
          id: "jee-chem-u2-c3",
          name: "s-Block & p-Block Elements",
          topics: [
            { id: "jee-chem-u2-c3-t1", name: "Alkali & Alkaline Earth Metals" },
            { id: "jee-chem-u2-c3-t2", name: "Group 13-18 Elements" },
          ],
        },
        {
          id: "jee-chem-u2-c4",
          name: "d & f-Block Elements",
          topics: [
            { id: "jee-chem-u2-c4-t1", name: "Transition Elements" },
            { id: "jee-chem-u2-c4-t2", name: "Coordination Compounds" },
          ],
        },
      ],
    },
    {
      id: "jee-chem-u3",
      name: "Organic Chemistry",
      chapters: [
        {
          id: "jee-chem-u3-c1",
          name: "Basic Organic Chemistry",
          topics: [
            { id: "jee-chem-u3-c1-t1", name: "IUPAC Nomenclature" },
            { id: "jee-chem-u3-c1-t2", name: "Isomerism" },
            { id: "jee-chem-u3-c1-t3", name: "Reaction Mechanisms" },
          ],
        },
        {
          id: "jee-chem-u3-c2",
          name: "Hydrocarbons",
          topics: [
            { id: "jee-chem-u3-c2-t1", name: "Alkanes, Alkenes, Alkynes" },
            { id: "jee-chem-u3-c2-t2", name: "Aromatic Hydrocarbons" },
          ],
        },
        {
          id: "jee-chem-u3-c3",
          name: "Organic Compounds with Functional Groups",
          topics: [
            { id: "jee-chem-u3-c3-t1", name: "Alcohols, Phenols, Ethers" },
            { id: "jee-chem-u3-c3-t2", name: "Aldehydes, Ketones, Carboxylic Acids" },
            { id: "jee-chem-u3-c3-t3", name: "Amines" },
          ],
        },
        {
          id: "jee-chem-u3-c4",
          name: "Biomolecules & Polymers",
          topics: [
            { id: "jee-chem-u3-c4-t1", name: "Carbohydrates, Proteins, Nucleic Acids" },
            { id: "jee-chem-u3-c4-t2", name: "Polymers" },
            { id: "jee-chem-u3-c4-t3", name: "Chemistry in Everyday Life" },
          ],
        },
      ],
    },
  ],
}

const neetBiology: Subject = {
  id: "neet-bio",
  name: "Biology",
  icon: "dna",
  color: "hsl(152, 60%, 46%)",
  units: [
    {
      id: "neet-bio-u1",
      name: "Diversity in Living World",
      chapters: [
        {
          id: "neet-bio-u1-c1",
          name: "The Living World",
          topics: [
            { id: "neet-bio-u1-c1-t1", name: "Biodiversity & Classification" },
            { id: "neet-bio-u1-c1-t2", name: "Taxonomic Categories" },
            { id: "neet-bio-u1-c1-t3", name: "Nomenclature" },
          ],
        },
        {
          id: "neet-bio-u1-c2",
          name: "Biological Classification",
          topics: [
            { id: "neet-bio-u1-c2-t1", name: "Five Kingdom Classification" },
            { id: "neet-bio-u1-c2-t2", name: "Viruses, Viroids, Prions" },
          ],
        },
        {
          id: "neet-bio-u1-c3",
          name: "Plant Kingdom",
          topics: [
            { id: "neet-bio-u1-c3-t1", name: "Algae, Bryophytes, Pteridophytes" },
            { id: "neet-bio-u1-c3-t2", name: "Gymnosperms & Angiosperms" },
          ],
        },
        {
          id: "neet-bio-u1-c4",
          name: "Animal Kingdom",
          topics: [
            { id: "neet-bio-u1-c4-t1", name: "Non-Chordates" },
            { id: "neet-bio-u1-c4-t2", name: "Chordates" },
          ],
        },
      ],
    },
    {
      id: "neet-bio-u2",
      name: "Structural Organisation",
      chapters: [
        {
          id: "neet-bio-u2-c1",
          name: "Morphology of Flowering Plants",
          topics: [
            { id: "neet-bio-u2-c1-t1", name: "Root, Stem, Leaf" },
            { id: "neet-bio-u2-c1-t2", name: "Flower, Fruit, Seed" },
          ],
        },
        {
          id: "neet-bio-u2-c2",
          name: "Anatomy of Flowering Plants",
          topics: [
            { id: "neet-bio-u2-c2-t1", name: "Tissues" },
            { id: "neet-bio-u2-c2-t2", name: "Tissue Systems" },
          ],
        },
        {
          id: "neet-bio-u2-c3",
          name: "Animal Tissues",
          topics: [
            { id: "neet-bio-u2-c3-t1", name: "Epithelial, Connective, Muscle, Neural" },
          ],
        },
      ],
    },
    {
      id: "neet-bio-u3",
      name: "Cell Biology",
      chapters: [
        {
          id: "neet-bio-u3-c1",
          name: "Cell Structure & Function",
          topics: [
            { id: "neet-bio-u3-c1-t1", name: "Cell Theory" },
            { id: "neet-bio-u3-c1-t2", name: "Cell Organelles" },
            { id: "neet-bio-u3-c1-t3", name: "Biomolecules" },
          ],
        },
        {
          id: "neet-bio-u3-c2",
          name: "Cell Division",
          topics: [
            { id: "neet-bio-u3-c2-t1", name: "Mitosis" },
            { id: "neet-bio-u3-c2-t2", name: "Meiosis" },
          ],
        },
      ],
    },
    {
      id: "neet-bio-u4",
      name: "Plant Physiology",
      chapters: [
        {
          id: "neet-bio-u4-c1",
          name: "Transport in Plants",
          topics: [
            { id: "neet-bio-u4-c1-t1", name: "Water & Mineral Absorption" },
            { id: "neet-bio-u4-c1-t2", name: "Transpiration" },
          ],
        },
        {
          id: "neet-bio-u4-c2",
          name: "Photosynthesis",
          topics: [
            { id: "neet-bio-u4-c2-t1", name: "Light Reactions" },
            { id: "neet-bio-u4-c2-t2", name: "Calvin Cycle" },
          ],
        },
        {
          id: "neet-bio-u4-c3",
          name: "Respiration in Plants",
          topics: [
            { id: "neet-bio-u4-c3-t1", name: "Glycolysis, Krebs Cycle" },
            { id: "neet-bio-u4-c3-t2", name: "Electron Transport Chain" },
          ],
        },
        {
          id: "neet-bio-u4-c4",
          name: "Plant Growth & Development",
          topics: [
            { id: "neet-bio-u4-c4-t1", name: "Plant Hormones" },
            { id: "neet-bio-u4-c4-t2", name: "Photoperiodism" },
          ],
        },
      ],
    },
    {
      id: "neet-bio-u5",
      name: "Human Physiology",
      chapters: [
        {
          id: "neet-bio-u5-c1",
          name: "Digestion & Absorption",
          topics: [
            { id: "neet-bio-u5-c1-t1", name: "Digestive System" },
            { id: "neet-bio-u5-c1-t2", name: "Digestion of Food" },
          ],
        },
        {
          id: "neet-bio-u5-c2",
          name: "Breathing & Exchange of Gases",
          topics: [
            { id: "neet-bio-u5-c2-t1", name: "Respiratory System" },
            { id: "neet-bio-u5-c2-t2", name: "Gas Exchange" },
          ],
        },
        {
          id: "neet-bio-u5-c3",
          name: "Body Fluids & Circulation",
          topics: [
            { id: "neet-bio-u5-c3-t1", name: "Blood & Blood Groups" },
            { id: "neet-bio-u5-c3-t2", name: "Heart & Cardiac Cycle" },
          ],
        },
        {
          id: "neet-bio-u5-c4",
          name: "Excretory Products & Elimination",
          topics: [
            { id: "neet-bio-u5-c4-t1", name: "Kidney Structure & Function" },
            { id: "neet-bio-u5-c4-t2", name: "Urine Formation" },
          ],
        },
        {
          id: "neet-bio-u5-c5",
          name: "Neural Control & Coordination",
          topics: [
            { id: "neet-bio-u5-c5-t1", name: "Nervous System" },
            { id: "neet-bio-u5-c5-t2", name: "Reflex Arc" },
            { id: "neet-bio-u5-c5-t3", name: "Sensory Organs" },
          ],
        },
      ],
    },
    {
      id: "neet-bio-u6",
      name: "Genetics & Evolution",
      chapters: [
        {
          id: "neet-bio-u6-c1",
          name: "Principles of Inheritance",
          topics: [
            { id: "neet-bio-u6-c1-t1", name: "Mendel's Laws" },
            { id: "neet-bio-u6-c1-t2", name: "Chromosomal Theory" },
            { id: "neet-bio-u6-c1-t3", name: "Sex Determination" },
          ],
        },
        {
          id: "neet-bio-u6-c2",
          name: "Molecular Basis of Inheritance",
          topics: [
            { id: "neet-bio-u6-c2-t1", name: "DNA Structure & Replication" },
            { id: "neet-bio-u6-c2-t2", name: "Transcription & Translation" },
            { id: "neet-bio-u6-c2-t3", name: "Gene Expression" },
          ],
        },
        {
          id: "neet-bio-u6-c3",
          name: "Evolution",
          topics: [
            { id: "neet-bio-u6-c3-t1", name: "Origin of Life" },
            { id: "neet-bio-u6-c3-t2", name: "Darwin's Theory" },
            { id: "neet-bio-u6-c3-t3", name: "Hardy-Weinberg Principle" },
          ],
        },
      ],
    },
    {
      id: "neet-bio-u7",
      name: "Ecology & Environment",
      chapters: [
        {
          id: "neet-bio-u7-c1",
          name: "Organisms & Environment",
          topics: [
            { id: "neet-bio-u7-c1-t1", name: "Ecology Concepts" },
            { id: "neet-bio-u7-c1-t2", name: "Population Attributes" },
          ],
        },
        {
          id: "neet-bio-u7-c2",
          name: "Ecosystem",
          topics: [
            { id: "neet-bio-u7-c2-t1", name: "Energy Flow" },
            { id: "neet-bio-u7-c2-t2", name: "Nutrient Cycling" },
            { id: "neet-bio-u7-c2-t3", name: "Ecological Succession" },
          ],
        },
        {
          id: "neet-bio-u7-c3",
          name: "Biodiversity & Conservation",
          topics: [
            { id: "neet-bio-u7-c3-t1", name: "Biodiversity Patterns" },
            { id: "neet-bio-u7-c3-t2", name: "Conservation Strategies" },
          ],
        },
      ],
    },
  ],
}

const neetPhysics: Subject = {
  ...jeePhysics,
  id: "neet-phys",
}

const neetChemistry: Subject = {
  ...jeeChemistry,
  id: "neet-chem",
}

export const examSyllabi: ExamSyllabus[] = [
  {
    id: "jee",
    name: "JEE Main",
    subjects: [jeeMathematics, jeePhysics, jeeChemistry],
  },
  {
    id: "neet",
    name: "NEET",
    subjects: [neetBiology, neetPhysics, neetChemistry],
  },
]

export function getExam(examId: string): ExamSyllabus | undefined {
  return examSyllabi.find((e) => e.id === examId)
}

export function getTotalTopics(exam: ExamSyllabus): number {
  let count = 0
  for (const subject of exam.subjects) {
    for (const unit of subject.units) {
      for (const chapter of unit.chapters) {
        count += chapter.topics.length
      }
    }
  }
  return count
}

export function getSubjectTopicCount(subject: Subject): number {
  let count = 0
  for (const unit of subject.units) {
    for (const chapter of unit.chapters) {
      count += chapter.topics.length
    }
  }
  return count
}

export function getUnitTopicCount(unit: Unit): number {
  let count = 0
  for (const chapter of unit.chapters) {
    count += chapter.topics.length
  }
  return count
}

export function getChapterTopicCount(chapter: Chapter): number {
  return chapter.topics.length
}
