export const KNOT_DENSITIES = [40, 60, 100, 120, 150, 200];

export const KNOT_IMPLICATIONS = {
  40: { desc: "Simpler large-scale motifs", complexity: "low", refinement: "Chunky, texture-driven, bold definition." },
  60: { desc: "Moderate balanced detail", complexity: "medium-low", refinement: "Suitable for versatile modern styles." },
  100: { desc: "Refined lines and transitions", complexity: "medium", refinement: "Sophisticated intricate motifs." },
  120: { desc: "Luxury detail level", complexity: "high", refinement: "Sharper pattern articulation, strong high-end feel." },
  150: { desc: "Very fine detail", complexity: "very-high", refinement: "Nuanced texture and delicate motif expression." },
  200: { desc: "Ultra-premium definition", complexity: "ultra", refinement: "Exceptional resolution, suitable for photorealistic or extreme intricacies." },
};

export const INITIAL_SPEC = {
  projectName: "Untitled Rug",
  prompt: "",
  roomType: null, // dining, living, bedroom, office
  roomStyle: null, // modern, contemporary, eclectic
  trafficLevel: null, // low, medium, high
  pets: null, // yes, no
  
  shape: null, // rectangle, square, round, oval, organic
  dimensions: {
    length: null,
    width: null,
    units: "feet", // feet, meters
    custom: null
  },
  
  designDirection: {
    symmetry: null, // symmetrical, asymmetrical
    movement: null, // geometrical, organic
    designStyle: null, 
    pattern: null, // abstract, floral, geometric, minimal
    designEffect: null, // bold, subtle, tonal, graphic
    mood: [],
    inspirationKeywords: []
  },
  
  colors: {
    primary: [],
    secondary: [],
    tertiary: []
  },
  
  finishing: {
    fringeType: null,
    fringeHeight: null,
    fringeColor: null,
    binding: null,
    bindingColor: null,
    embossing: null, // none, subtle, deep carving
    specialRequests: ""
  },
  
  construction: {
    material: null, // Tibetan wool, New Zealand wool, silk blend
    knotDensity: 100, // Default 100
    technique: "hand-knotted",
    countryOfManufacture: "Nepal",
    manufacturabilityNotes: ""
  },

  status: {
    readyForCheckout: false,
    priceEstimate: null
  }
};

export function updateSpecConstraints(spec) {
  // Business logic: Evaluate the structured spec and calculate feasibility
  let notes = [];
  
  const implications = KNOT_IMPLICATIONS[spec.construction.knotDensity];
  
  if (spec.designDirection.designEffect === "photorealistic" && spec.construction.knotDensity < 150) {
    notes.push("Warning: Photorealistic effects require a higher knot density (150 or 200). Lower density will result in a more stylized, abstract interpretation.");
  }

  if (spec.construction.knotDensity <= 60 && spec.designDirection.pattern === "intricate") {
    notes.push("Recommendation: Intricate patterns at lower knot densities may lose sharpness. We will adapt the design into bolder, larger-scale motifs suitable for hand-knotting.");
  }

  return {
    ...spec,
    construction: {
      ...spec.construction,
      manufacturabilityNotes: notes.join(" ") || implications.refinement
    }
  };
}
