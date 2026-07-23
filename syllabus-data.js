const SYLLABUS_DATA = [
  {
    id: "sec-1",
    title: "Section 01: BE-01 Basics of Science and Engineering",
    code: "BE-01",
    totalMarks: 100,
    topics: [
      {
        id: "s1-t1",
        name: "Units and Measurement",
        weightage: 12,
        subtopics: [
          { id: "s1-t1-st1", name: "Physical quantities and units." },
          { id: "s1-t1-st2", name: "Interconversion of units MKS (SI) to CGS and vice versa." },
          { id: "s1-t1-st3", name: "Errors, Estimation of error, relative error, percentage error, propagation of errors." },
          { id: "s1-t1-st4", name: "Measurement with Vernier caliper and micrometer screw gauge." }
        ]
      },
      {
        id: "s1-t2",
        name: "Classical Mechanics",
        weightage: 12,
        subtopics: [
          { id: "s1-t2-st1", name: "Linear motion, velocity, acceleration, force, Newton’s laws of motion, linear momentum and impulse of force." },
          { id: "s1-t2-st2", name: "Circular motion, angular velocity, angular acceleration, centripetal and centrifugal force." },
          { id: "s1-t2-st3", name: "Work, energy, kinetic energy, potential energy, power." }
        ]
      },
      {
        id: "s1-t3",
        name: "Electric Current",
        weightage: 12,
        subtopics: [
          { id: "s1-t3-st1", name: "Ohm’s Law and application." },
          { id: "s1-t3-st2", name: "Charge, interaction of charges, Coulomb’s force." },
          { id: "s1-t3-st3", name: "Electric field, electric potential, electric flux, electric current." },
          { id: "s1-t3-st4", name: "Resistance, conductance, resistivity, conductivity, series and parallel combination of resistors." },
          { id: "s1-t3-st5", name: "Capacitance, parallel plate capacitor, series and parallel combination of capacitors." }
        ]
      },
      {
        id: "s1-t4",
        name: "Heat and Thermometry",
        weightage: 12,
        subtopics: [
          { id: "s1-t4-st1", name: "Modes of heat transfer." },
          { id: "s1-t4-st2", name: "Various temperature scale, conversion of temperature, Kelvin – Celsius, Kelvin – Fahrenheit, Fahrenheit – Celsius and vice versa." },
          { id: "s1-t4-st3", name: "Heat capacity and specific heat." },
          { id: "s1-t4-st4", name: "Thermal conductivity, coefficient of thermal conductivity, linear thermal expansion." }
        ]
      },
      {
        id: "s1-t5",
        name: "Wave Motion, Optics and Acoustics",
        weightage: 12,
        subtopics: [
          { id: "s1-t5-st1", name: "Types of waves (progressive, stationary, mechanical, non-mechanical, transverse, longitudinal)." },
          { id: "s1-t5-st2", name: "Frequency, wavelength, periodic time and their relations." },
          { id: "s1-t5-st3", name: "Properties and applications of electromagnetic waves (ordinary light, LASER) and sound waves (ultrasonic wave, audible wave)." },
          { id: "s1-t5-st4", name: "Amplitude, intensity, phase and wave equations." },
          { id: "s1-t5-st5", name: "Reflection, refraction, Snell’s law, absolute refractive index, relative refractive index, total internal reflection, critical angle, optical fiber (construction, properties and applications)." },
          { id: "s1-t5-st6", name: "Reverberation, Reverberation time, Sabine’s formula, echo, absorption coefficient." }
        ]
      },
      {
        id: "s1-t6",
        name: "Chemical Reactions and Equations",
        weightage: 6,
        subtopics: [
          { id: "s1-t6-st1", name: "Chemical Equations: Writing a Chemical Equation, Balanced Chemical Equations." },
          { id: "s1-t6-st2", name: "Types of Chemical Reactions: Combination Reaction, Decomposition Reaction, Displacement Reaction, Double Displacement Reaction." }
        ]
      },
      {
        id: "s1-t7",
        name: "Acids, Bases and Salts",
        weightage: 8,
        subtopics: [
          { id: "s1-t7-st1", name: "Understanding the Chemical Properties of Acids and Bases." },
          { id: "s1-t7-st2", name: "Reaction of Metallic Oxides with Acids." },
          { id: "s1-t7-st3", name: "Reactions of an Acid or a Base in Water Solutions." },
          { id: "s1-t7-st4", name: "Importance of pH in Everyday life." },
          { id: "s1-t7-st5", name: "Salts: Family of salts, pH of salts." }
        ]
      },
      {
        id: "s1-t8",
        name: "Metals and Non-metals",
        weightage: 6,
        subtopics: [
          { id: "s1-t8-st1", name: "Physical properties of Metals and Non-metals." },
          { id: "s1-t8-st2", name: "Chemical Properties of Metals." },
          { id: "s1-t8-st3", name: "How do Metals and Non-metals React? : Properties of Ionic compounds." },
          { id: "s1-t8-st4", name: "Corrosion of Metals." }
        ]
      },
      {
        id: "s1-t9",
        name: "Computer Practice",
        weightage: 10,
        subtopics: [
          { id: "s1-t9-st1", name: "Basics of Computer System." },
          { id: "s1-t9-st2", name: "Introduction to Internet HTML." },
          { id: "s1-t9-st3", name: "Using MS - Word / MS-Excel / MS-Power Point." }
        ]
      },
      {
        id: "s1-t10",
        name: "Environmental Sciences",
        weightage: 10,
        subtopics: [
          { id: "s1-t10-st1", name: "Ecosystem." },
          { id: "s1-t10-st2", name: "Pollution and its types." },
          { id: "s1-t10-st3", name: "Climate Change." },
          { id: "s1-t10-st4", name: "Renewable Sources of Energy such as Hydro, Solar, Wind, Bio-mass, Tidal and Geothermal - their availability and limitations." }
        ]
      }
    ]
  },
  {
    id: "sec-2",
    title: "Section 02: BE-02 Aptitude Test (Mathematics & Soft Skill)",
    code: "BE-02",
    totalMarks: 100,
    topics: [
      {
        id: "s2-t1",
        name: "Determinant and Matrices",
        weightage: 8,
        subtopics: [
          { id: "s2-t1-st1", name: "Determinant and its value up to 3rd order (Without properties)." },
          { id: "s2-t1-st2", name: "Concept of a Matrix." },
          { id: "s2-t1-st3", name: "Types of Matrices (Rectangular, Square, Null, Diagonal, Scalar, Identity, Singular and Non-singular)." },
          { id: "s2-t1-st4", name: "Addition, Subtraction and multiplication by scalar of matrices." },
          { id: "s2-t1-st5", name: "Product of two matrices." },
          { id: "s2-t1-st6", name: "Adjoint and Inverse of a matrix of order 2X2." },
          { id: "s2-t1-st7", name: "Solution of Simultaneous linear equations of two variables." }
        ]
      },
      {
        id: "s2-t2",
        name: "Trigonometry",
        weightage: 6,
        subtopics: [
          { id: "s2-t2-st1", name: "Units of Angles (degree and radian)." },
          { id: "s2-t2-st2", name: "Trigonometric Functions." },
          { id: "s2-t2-st3", name: "Periods of Trigonometric functions." },
          { id: "s2-t2-st4", name: "Allied & Compound Angles, Multiple – Submultiples angles." },
          { id: "s2-t2-st5", name: "Sum and factor formula." }
        ]
      },
      {
        id: "s2-t3",
        name: "Vectors",
        weightage: 4,
        subtopics: [
          { id: "s2-t3-st1", name: "Introduction of a Vector, Direction and Magnitude." },
          { id: "s2-t3-st2", name: "Types of vectors (Null vector, Unit Vector)." },
          { id: "s2-t3-st3", name: "Addition, Subtraction of vectors." },
          { id: "s2-t3-st4", name: "Scalar product (Dot product) and Vector Product (Cross product)." },
          { id: "s2-t3-st5", name: "Angle between two Vectors." }
        ]
      },
      {
        id: "s2-t4",
        name: "Coordinate Geometry",
        weightage: 4,
        subtopics: [
          { id: "s2-t4-st1", name: "Introduction and slope of a line." },
          { id: "s2-t4-st2", name: "Equation of a line (Two-point form, Slope point form, Intercept form, General form)." },
          { id: "s2-t4-st3", name: "Condition of parallel and perpendicular lines & Equation of Parallel and Perpendicular lines to given line." },
          { id: "s2-t4-st4", name: "Angle between two lines." },
          { id: "s2-t4-st5", name: "Equation of a circle with centre and radius." },
          { id: "s2-t4-st6", name: "To find centre and radius from general equation of a circle." }
        ]
      },
      {
        id: "s2-t5",
        name: "Function & Limit",
        weightage: 6,
        subtopics: [
          { id: "s2-t5-st1", name: "Function and simple examples." },
          { id: "s2-t5-st2", name: "Limit of a Function." },
          { id: "s2-t5-st3", name: "Standard formulae of Limit and related simple examples." }
        ]
      },
      {
        id: "s2-t6",
        name: "Differentiation and its Applications",
        weightage: 8,
        subtopics: [
          { id: "s2-t6-st1", name: "Concept of Differentiation." },
          { id: "s2-t6-st2", name: "Working rule: Sum, Subtraction, Product and Quotient." },
          { id: "s2-t6-st3", name: "Chain Rule." },
          { id: "s2-t6-st4", name: "Derivative of Implicit functions, Parametric functions." },
          { id: "s2-t6-st5", name: "Logarithmic Differentiation." },
          { id: "s2-t6-st6", name: "Successive Differentiation up to second order." },
          { id: "s2-t6-st7", name: "Applications: Velocity, Acceleration of given simple functions." }
        ]
      },
      {
        id: "s2-t7",
        name: "Integration",
        weightage: 8,
        subtopics: [
          { id: "s2-t7-st1", name: "Concept of Integration." },
          { id: "s2-t7-st2", name: "Working rules and Integral of standard functions." },
          { id: "s2-t7-st3", name: "Method of substitution & Integration by parts (simple examples)." },
          { id: "s2-t7-st4", name: "Definite Integral (simple examples)." }
        ]
      },
      {
        id: "s2-t8",
        name: "Logarithm",
        weightage: 4,
        subtopics: [
          { id: "s2-t8-st1", name: "Logarithm as a function." },
          { id: "s2-t8-st2", name: "Laws of Logarithm and related Simple examples." }
        ]
      },
      {
        id: "s2-t9",
        name: "Statistics",
        weightage: 2,
        subtopics: [
          { id: "s2-t9-st1", name: "Mean, Median and Mode for ungrouped data." }
        ]
      },
      {
        id: "s2-t10",
        name: "Comprehension of Unseen Passage",
        weightage: 10,
        subtopics: [
          { id: "s2-t10-st1", name: "Unseen passage reading & answering 5 comprehension questions." }
        ]
      },
      {
        id: "s2-t11",
        name: "Theory of Communication",
        weightage: 10,
        subtopics: [
          { id: "s2-t11-st1", name: "Process of Communication." },
          { id: "s2-t11-st2", name: "Verbal and Non-verbal Communication." },
          { id: "s2-t11-st3", name: "Barriers to Communication." }
        ]
      },
      {
        id: "s2-t12",
        name: "Techniques of Writing",
        weightage: 10,
        subtopics: [
          { id: "s2-t12-st1", name: "Parts of Letter and Email." },
          { id: "s2-t12-st2", name: "Types of Business Letter (Inquiry, Reply, Order, Complaint, Adjustment)." },
          { id: "s2-t12-st3", name: "Common Abbreviations used in Business Letter." }
        ]
      },
      {
        id: "s2-t13",
        name: "Grammar",
        weightage: 10,
        subtopics: [
          { id: "s2-t13-st1", name: "Parts of Speech: Noun, Pronoun, Adjective, Adverb." },
          { id: "s2-t13-st2", name: "Parts of Speech: Verb, Preposition, Connectors, Interjection." },
          { id: "s2-t13-st3", name: "Tenses & Subject-Verb Agreement." }
        ]
      },
      {
        id: "s2-t14",
        name: "Correction of Incorrect Words and Sentences",
        weightage: 10,
        subtopics: [
          { id: "s2-t14-st1", name: "Word Correction: Choosing correct spelling from options." },
          { id: "s2-t14-st2", name: "Sentence Correction: Choosing grammatically or structurally correct sentences." }
        ]
      }
    ]
  }
];
