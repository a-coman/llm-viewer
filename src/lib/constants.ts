// Shared constants
export const DATASETS = new Set<string>([
  "gpt_4o",
  "gpt_5_2",
]);

export const MODELS = {
  bank: "Bank",
  restaurant: "Restaurant",
  addressBook: "AddressBook",
  pickupNet: "PickupNet",
  hotelManagement: "HotelManagement",
  football: "Football",
  myExpenses: "MyExpenses",
  videoClub: "VideoClub",
  vehicleRental: "VehicleRental",
  statemachine: "Statemachine",
} as const;

export const MODELS_VALUES = Object.values(MODELS);
export const MODELS_LOWER = MODELS_VALUES.map((m) => m.toLowerCase());

export const COT_CATEGORIES = {
  baseline: "baseline",
  boundary: "boundary",
  complex: "complex",
  edge: "edge",
  invalid: "invalid",
} as const;

export const COT_CATEGORIES_VALUES = Object.values(COT_CATEGORIES);

export const QUERY_MODES = {
  simple: "simple",
  cot: "cot",
} as const;

export const QUERY_AGENTS = {
  modelAnalyzer: "IModelAnalyzer",
  listCreator: "IListCreator",
  listInstantiator: "IListInstantiator",
  judge: "Judge",
} as const;

export const QUERY_VIEWS = {
  instanceDiagram: "instance-diagram",
  grakelGraph: "grakel-graph",
  shannonGraph: "shannon-graph",
} as const;

export const QUERY_KEYS = {
  mode: "type",
  category: "category",
  agent: "agent",
  view: "view",
} as const;

export const QUERY_CATEGORIES = COT_CATEGORIES;

export const SIMPLE_GEN_COUNT = 30;
export const COT_GEN_COUNT = 6;

export const prices = {
  GPT_4O_OLD: {
    input: 2.5,
    output: 10,
  },
  GPT_4O: {
    input: 2.5,
    output: 10,
  },
  GPT_5_2: {
    input: 1.75,
    output: 14,
  },
  GEMINI_3_PRO: {
    input: 1.4,
    output: 12.0,
  },
  GEMINI_3_1_PRO: {
    input: 2.0,
    output: 12.0,
  },
} as const;

// Color ranges for getColor(value, green, red)
// Lower green value = greener at lower cost, higher red = redder at higher cost
export const COLOR_RANGES = {
  price: {
    summary: { green: 10, red: 25 }, // Dashboard summary totals
    model: { green: 2, red: 8 }, // Per-model cost
    generation: { green: 1, red: 3 }, // Per-generation cost
  },
  validation: {
    percent: { green: 1, red: 0 }, // 100% = green, 0% = red
  },
} as const;

// Display constants
export const INFINITY_SYMBOL = "∞";

// Metric Explanations
export const METRIC_EXPLANATIONS = {
  cost: {
    title: "Stats",
    description:
      "Breakdown of the total cost and elapsed time for generating the instances.",
    examples: [
      "Elapsed Time = Console Time (ie. Processing Time + API Calls)",
      "Cost = (input tokens * input price) + (output tokens * output price)",
    ],
  },
  validation: {
    title: "Validation",
    description:
      "Measures the correctness of the instantiation using the USE check function.",
    examples: [
      "Syntax = 1 - (Total Number of syntax errors [use check] / Total Number of lines [instance])",
      "Multiplicities = 1 - (Total Number of multiplicities errors [use check] / Total Number of relationships ([instance] !insert))",
      "Invariants = 1 - (Total Number of invariants errors [use check] / Total Number of invariants ([model] constraints))",
    ],
  },
  diversity: {
    title: "Diversity",
    description: [
      "Measures the variability of the generated instances. ",
      "Attributes (NumericEquals, StringEquals, StringLv): It identifies how much the LLM repeats specific values versus generating unique data points across instances (100%: Diverse, 0%: Repetitive). Values are only compared with values of the same attribute (Class.attribute, from the .use model): each numeric or String attribute with at least two values gets a pairwise score, and the scores are averaged over the attributes, each with the same weight. Attributes with fewer than two values are left out. ",
      "Structure (GED): Measures normalized Graph Edit Distance dissimilarity between instances. ",
      "Structure (GraKeL): Measures Weisfeiler-Lehman graph-kernel dissimilarity between instances, which is largely insensitive to instance size. ",
      "Distribution (Shannon): Measures the entropy and evenness (balanced distribution) of the generated enum values."
    ],
    examples: [
      "NumericEquals = Mean over the numeric attributes of: number of value pairs of the attribute with different values / Total number of possible pairs (n * (n - 1) / 2)",
      "StringEquals = Mean over the String attributes of: number of value pairs of the attribute that are NOT exactly identical / Total number of possible pairs (n * (n - 1) / 2)",
      "StringLv = Mean over the String attributes of: sum of (Levenshtein Distance(a, b) / max(length(a), length(b))) for all value pairs of the attribute / Total number of possible pairs (n * (n - 1) / 2)",
      "GED = Normalized diversity D = GED / (|V_A| + |E_A| + |V_B| + |E_B|). Empty vs empty is 0. 0 = red = identical graphs; values closer to 1 = green = more structurally different. Edit operations: nodes, edges, node labels, edge labels [https://github.com/a-coman/ged]",
      "GraKeL = Normalized dissimilarity = sqrt(max(0, 1 - normalized kernel similarity)), using the Weisfeiler-Lehman subtree kernel where every link is a node labeled by its association. 0 = red = same proportions of patterns; values closer to 1 = green = more structurally different. Two graphs without links score 0 to each other and 1 to any other graph [https://github.com/a-coman/graphdiff]",
      "Shannon Enums (Active) = Entropy / log2(Number of unique literals actually generated). Measures how evenly the generated values are distributed, considering only the categories the LLM actually used.",
      "Shannon Enums (All) = Entropy / log2(Total number of literals defined in the enumeration). Measures how evenly the generated values are distributed against the full spectrum of all possible valid options defined in the .use file.",
      "Shannon Booleans = Entropy / log2(2), the same evenness for Boolean attributes, reported separately. With two literals, the Active and All scores always coincide.",
    ],
  },
  coverage: {
    title: "Model Coverage",
    description:
      'Measures the breadth of the instantiation. It answers: "How much of the structural blueprint (the model) was used?"',
    examples: [
      "Classes = Total Unique Classes instantiated (!new) in the .soil / Total Number of classes (class) in the model .use",
      "Attributes = Total Unique Attributes instantiated (!Class.Attribute or !set) in the .soil / Total Number of attributes (attributes) in the model .use",
      "Relationships = Total Unique Relationships instantiated (!insert) in the .soil / Total Number of relationships (association, composition, aggregation) in the model .use",
    ],
  },
  instantiation: {
    title: "Instance Instantiation",
    description:
      "Measures the depth or density of the data. It answers: \"Of the objects the LLM decided to create, how many of their available 'slots' did it fill?\"",
    examples: [
      "Classes = Total Number of classes (!new) in the instance / Total possible that could have been instantiated (infinity)",
      "Attributes = Total Number of attributes (!Class.Attribute or !set) in the instance / Total possible that could have been instantiated (sum(number of classes instantiated of that type * Class.Attributes))",
      "Relationships = Total Number of relationships (!insert) in the instance / Total possible that could have been instantiated (infinity)",
    ],
  },
  realism: {
    title: "Quality",
    description:
      "Measures the realism of the generated instances. It identifies how much the LLM respects real-world logic. Using Gemini 3.1 Pro as an LLM as a Judge we ask it to rate (realistic, unrealistic, doubtful) the realism of each instance and explain its decision.",
    examples: [
      'Realism = Total Number of "realistic" instances / Total Number of instances',
      "Judge Cost = (input tokens * input price) + (output tokens * output price)",
    ],
  },

  ged: {
    title: "GED Dissimilarity",
    description:
      "Measures normalized Graph Edit Distance (GED) dissimilarity between instances",
    examples: [
      "D = GED / (|V_A| + |E_A| + |V_B| + |E_B|)",
      "Empty vs empty is 0",
      "0 = red = identical graphs",
      "Values closer to 1 = green = more structurally different",
      "Edit operations: nodes, edges, node labels, edge labels [https://github.com/a-coman/ged]",
    ],
  },
} as const;
