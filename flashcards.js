// Flashcards for COMP 7650 Data Mining
// Each card: { cluster, term, definition }
// cluster ∈ {"A","B","C","D","E","F"}

const FLASHCARDS = [
  // ============ A · Data & Proximity ============
  { cluster:"A", term:"Nominal attribute", definition:"Categories with no order, e.g. eye colour. Only =/≠ are meaningful." },
  { cluster:"A", term:"Ordinal attribute", definition:"Ordered categories (e.g. small/medium/large) but differences are not meaningful." },
  { cluster:"A", term:"Interval attribute", definition:"Numeric with meaningful differences but no true zero (e.g. Celsius)." },
  { cluster:"A", term:"Ratio attribute", definition:"Numeric with a true zero — ratios are meaningful (e.g. height, weight)." },
  { cluster:"A", term:"Discrete vs continuous", definition:"Discrete: countable values. Continuous: any real value within a range." },
  { cluster:"A", term:"Tukey fence rule", definition:"Outlier if x < Q1 − 1.5·IQR or x > Q3 + 1.5·IQR." },
  { cluster:"A", term:"Min–max normalization", definition:"Linear rescale to a fixed interval, usually [0,1]; preserves shape, sensitive to outliers." },
  { cluster:"A", term:"Z-score normalization", definition:"v' = (v − μ)/σ. Result has mean 0, std 1; needed before mixing units." },
  { cluster:"A", term:"Manhattan vs Euclidean", definition:"Minkowski with h=1 vs h=2. L∞ (Chebyshev) is the max coordinate-wise difference." },
  { cluster:"A", term:"SMC", definition:"Simple Matching Coefficient: matches (1-1 + 0-0) over total — symmetric binary." },
  { cluster:"A", term:"Jaccard similarity", definition:"|A∩B|/|A∪B| — ignores joint absences (asymmetric binary)." },
  { cluster:"A", term:"Cosine similarity", definition:"cos θ = (a·b)/(‖a‖‖b‖); standard for sparse text vectors." },
  { cluster:"A", term:"Tabular data", definition:"Records described by a fixed set of attributes — the row/column form most lectures assume." },
  { cluster:"A", term:"Missing data strategies", definition:"Ignore record, fill with mean/mode, model-based imputation, or treat 'missing' as its own value." },

  // ============ B · Classification ============
  { cluster:"B", term:"Decision tree", definition:"Greedy top-down split that maximises a purity gain (entropy/Gini)." },
  { cluster:"B", term:"Entropy", definition:"I(t) = −Σ p log₂ p. 0 = pure node, 1 = max impurity for 2 classes." },
  { cluster:"B", term:"Information gain", definition:"Gain = parent entropy − weighted child entropy. ID3 picks attribute with largest Gain." },
  { cluster:"B", term:"Gain ratio (C4.5)", definition:"Gain ÷ SplitInfo. Penalises attributes with many values (e.g. ID columns)." },
  { cluster:"B", term:"Gini index", definition:"1 − Σ p². CART picks split with the smallest weighted Gini of children." },
  { cluster:"B", term:"Misclassification error", definition:"E(t) = 1 − max p(j|t). An impurity measure used as an alternative to Gini/entropy." },
  { cluster:"B", term:"Naive Bayes", definition:"Classifier assuming attributes are conditionally independent given the class." },
  { cluster:"B", term:"Laplace smoothing", definition:"Add 1 to every count so no P(Aᵢ|C) is zero — prevents NB product collapsing." },
  { cluster:"B", term:"Confusion matrix", definition:"Counts of TP, FP, TN, FN — basis for accuracy, precision, recall, F1." },
  { cluster:"B", term:"Precision", definition:"P = TP / (TP + FP). 'Of those predicted positive, how many are correct.'" },
  { cluster:"B", term:"Recall", definition:"R = TP / (TP + FN). 'Of true positives, how many were caught.'" },
  { cluster:"B", term:"F1 score", definition:"Harmonic mean of P and R: 2PR/(P+R). Useful when classes imbalanced." },
  { cluster:"B", term:"Cost-sensitive classification", definition:"Use a cost matrix C(i|j); minimise total cost rather than error count." },
  { cluster:"B", term:"Overfitting", definition:"Tree (or model) too tailored to training noise; mitigated by pruning, validation, simpler models." },

  // ============ C · Association ============
  { cluster:"C", term:"Itemset", definition:"A set of items that may co-occur in a transaction (e.g. {Bread, Milk})." },
  { cluster:"C", term:"Support count σ(X)", definition:"Number of transactions containing every item of X." },
  { cluster:"C", term:"Support s(X)", definition:"σ(X) divided by total transactions |D|." },
  { cluster:"C", term:"Confidence c(X→Y)", definition:"σ(X∪Y)/σ(X) = P(Y | X). 'How often Y appears when X does.'" },
  { cluster:"C", term:"Lift", definition:"c(X→Y)/s(Y). >1 positive, =1 independent, <1 negative correlation." },
  { cluster:"C", term:"Frequent itemset", definition:"Itemset whose support meets a user-given minsup." },
  { cluster:"C", term:"Apriori principle", definition:"All non-empty subsets of a frequent itemset are frequent (anti-monotone)." },
  { cluster:"C", term:"Candidate generation", definition:"Join two L_{k-1} that share k−2 items, then prune any candidate with an infrequent (k−1)-subset." },
  { cluster:"C", term:"Closed frequent itemset", definition:"Frequent itemset with no superset of equal support — lossless compact representation." },
  { cluster:"C", term:"Maximal frequent itemset", definition:"Frequent itemset whose immediate supersets are all infrequent." },
  { cluster:"C", term:"Strong rule", definition:"Rule meeting both minsup and minconf thresholds." },

  // ============ D · Clustering ============
  { cluster:"D", term:"k-means objective", definition:"Minimise SSE = Σ Σ ‖x − mᵢ‖² over assignment + centroids." },
  { cluster:"D", term:"k-means steps", definition:"Init k centroids → assign each point to nearest → recompute centroids → repeat until stable." },
  { cluster:"D", term:"Sequential k-means update", definition:"After each new assignment to cluster i: mᵢ ← mᵢ + (x − mᵢ)/nᵢ." },
  { cluster:"D", term:"Single linkage (MIN)", definition:"Cluster distance = min pairwise distance. Tends to produce chained clusters." },
  { cluster:"D", term:"Complete linkage (MAX)", definition:"Cluster distance = max pairwise distance. Produces compact, similar-diameter clusters." },
  { cluster:"D", term:"Group average linkage", definition:"Average of all pairwise distances between two clusters." },
  { cluster:"D", term:"Ward linkage", definition:"Merge the pair that minimises the increase in total SSE." },
  { cluster:"D", term:"Agglomerative vs divisive", definition:"Bottom-up merging vs top-down splitting in hierarchical clustering." },
  { cluster:"D", term:"Polythetic divisive split", definition:"Iteratively move the point with largest Δ_x = D(x,B) − D(x,A) > 0 from B to A." },
  { cluster:"D", term:"DBSCAN core point", definition:"Has at least MinPts neighbours inside its Eps radius." },
  { cluster:"D", term:"DBSCAN border point", definition:"Inside the Eps neighbourhood of a core point but is not itself core." },
  { cluster:"D", term:"DBSCAN noise", definition:"Point that is neither core nor border." },
  { cluster:"D", term:"Density-reachable", definition:"p is density-reachable from q if there is a chain of core points q=p₁,…,pₙ=p, each within Eps of the next." },

  // ============ E · Outliers ============
  { cluster:"E", term:"Global outlier", definition:"Point far from the rest of the dataset overall (e.g. detected by Tukey, z-score)." },
  { cluster:"E", term:"Contextual outlier", definition:"Anomalous only in a particular context (e.g. high temperature in winter)." },
  { cluster:"E", term:"Collective outlier", definition:"A subset of points whose joint behaviour is anomalous, even if individuals are not." },
  { cluster:"E", term:"k-distance(p)", definition:"Distance from p to its k-th nearest neighbour." },
  { cluster:"E", term:"Reachability distance", definition:"reach_distₖ(p,o) = max{ k-distance(o), d(p,o) }." },
  { cluster:"E", term:"Local reachability density", definition:"Inverse of average reachability distance from p to its k neighbours." },
  { cluster:"E", term:"LOF score meaning", definition:"≈1 inlier; >1 local outlier (point sits in a sparser region than its neighbours)." },
  { cluster:"E", term:"Why LOF is 'local'", definition:"Each point is compared with the density of its own neighbourhood, not a global threshold." },

  // ============ F · Graph mining ============
  { cluster:"F", term:"Degree centrality", definition:"Number of edges incident to a node; normalised by |V|−1." },
  { cluster:"F", term:"Closeness centrality", definition:"(|V|−1) divided by the sum of shortest-path distances from v to all others." },
  { cluster:"F", term:"Betweenness centrality", definition:"Fraction of shortest paths between other node pairs that pass through v." },
  { cluster:"F", term:"Local clustering coefficient", definition:"Fraction of pairs of v's neighbours that are themselves connected." },
  { cluster:"F", term:"Common neighbours score", definition:"|N(x) ∩ N(y)| — simplest link-prediction heuristic." },
  { cluster:"F", term:"Adamic / Adar", definition:"Σ 1/log|N(z)| over shared neighbours z — discounts very popular hubs." },
  { cluster:"F", term:"Katz score", definition:"Sum over all path lengths of β^ℓ · #paths(x,y); 0 < β < 1 dampens long paths." },
  { cluster:"F", term:"Linear Threshold Model (LTM)", definition:"Node v becomes active when total weight from active neighbours ≥ its threshold θ_v." },
  { cluster:"F", term:"Independent Cascade Model (ICM)", definition:"Each newly-active u gets one chance to activate each inactive neighbour v with probability p_{u,v}." },
  { cluster:"F", term:"Influence maximisation", definition:"Pick a seed set S of size k that maximises expected number of nodes eventually activated." },
  { cluster:"F", term:"Submodular spread", definition:"Marginal gain of adding a node to S decreases as S grows — enables greedy 1−1/e approximation." }
];

if (typeof module !== "undefined") module.exports = FLASHCARDS;
