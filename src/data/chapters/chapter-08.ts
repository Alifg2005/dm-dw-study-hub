import type { Chapter } from '../../types/chapter'

const chapter: Chapter = {
  meta: {
    number: 8,
    slug: 'chapter-08',
    title: 'Cluster Analysis: Basic Concepts and Methods',
    description:
      'Partitioning with K-Means, K-Medoids, and K-Modes, hierarchical clustering and linkage measures, DBSCAN, STING, and evaluating clusters.',
  },

  overview: [
    '**Cluster analysis** groups data objects so that objects in the same cluster are similar and objects in different clusters are dissimilar. No class labels are given, so clustering is **unsupervised learning**. Think of flying over a city: you can pick out fields, forests, and residential areas from their features alone, without being told how to group them.',
    'The chapter answers four questions: how to measure similarity, how to cluster large data efficiently, how to find clusters of different shapes and sizes, and how to evaluate the quality of the result. It covers four families of methods: **partitioning**, **hierarchical**, **density-based**, and **grid-based**.',
  ],

  objectives: [
    'Define a cluster and cluster analysis, and explain why clustering is unsupervised.',
    'Describe the considerations, requirements, and challenges of cluster analysis.',
    'Compute the Sum of Squared Errors (SSE) and run K-Means by hand.',
    'Explain why initialization matters, and how K-Means++ chooses initial centroids.',
    'Explain K-Medoids, the PAM swap procedure, and K-Modes for categorical data.',
    'Contrast agglomerative (AGNES) and divisive (DIANA) clustering, and read a dendrogram.',
    'Calculate single, complete, average, and centroid link distances, and the GAAC merged centroid.',
    'Classify DBSCAN points as core, border, or noise, and define density-reachable and density-connected.',
    'Describe grid-based clustering and how STING answers queries.',
    'Explain clustering tendency, choosing the number of clusters, and extrinsic versus intrinsic evaluation.',
  ],

  keyConcepts: [
    { term: 'High intra-cluster, low inter-cluster similarity', summary: 'Objects inside a cluster are alike, and objects in different clusters are not.' },
    { term: 'Minimize an objective', summary: 'Partitioning methods iteratively reduce a clustering error such as SSE.' },
    { term: 'Representative choice', summary: 'A cluster can be represented by a mean (K-Means), a real data point (K-Medoids), or a mode (K-Modes).' },
    { term: 'Merge or split', summary: 'Hierarchical methods build a tree of clusters bottom-up or top-down, and decisions cannot be undone.' },
    { term: 'Density connects points', summary: 'DBSCAN grows clusters through dense neighborhoods, so it finds arbitrary shapes and labels noise.' },
    { term: 'Cells instead of points', summary: 'Grid-based methods work on cells, and the number of cells is far smaller than the number of points.' },
  ],

  definitions: [
    { term: 'Cluster', definition: 'A collection of data objects that are similar to one another within the same group and dissimilar to the objects in other groups.' },
    { term: 'Cluster analysis (clustering)', definition: 'Partitioning a set of data points into groups whose members are as similar as possible. It is unsupervised: there are no predefined classes.' },
    { term: 'Partitioning method', definition: 'Divides n data points into K clusters by iteratively minimizing an objective function, such as SSE.' },
    { term: 'Sum of Squared Errors (SSE)', definition: 'The sum, over all clusters, of the squared distances between each point and the center of its cluster.' },
    { term: 'Centroid', definition: 'The mean of the data points in a cluster. It is used by K-Means and need not be an actual data point.' },
    { term: 'Medoid', definition: 'An actual data point chosen to represent a cluster: the point with the smallest total distance to the other points in its cluster.' },
    { term: 'Mode', definition: 'The most frequent category. K-Modes represents each cluster by the mode of each attribute.' },
    { term: 'Dendrogram', definition: 'A tree of clusters produced by multi-level nested partitioning. Cutting it at a chosen level gives a clustering.' },
    { term: 'Eps (ε)', definition: 'In DBSCAN, the maximum radius of a point\'s neighborhood.' },
    { term: 'MinPts', definition: 'In DBSCAN, the minimum number of points required in the Eps-neighborhood of a point for it to be a core point.' },
    { term: 'Core point', definition: 'A point whose Eps-neighborhood contains at least MinPts points: a dense neighborhood.' },
    { term: 'Border point', definition: 'A point that belongs to a cluster, but whose own neighborhood is not dense.' },
    { term: 'Noise (outlier) point', definition: 'A point that is not in any cluster.' },
    { term: 'Clustering tendency', definition: 'Whether a data set has an inherent, non-random grouping structure that could lead to meaningful clusters.' },
    { term: 'Ground truth', definition: 'The ideal clustering, built by human experts, used by extrinsic evaluation methods.' },
  ],

  sections: [
    {
      id: 'cluster-analysis',
      title: 'What cluster analysis is',
      blocks: [
        {
          type: 'paragraph',
          text: 'Given a set of data points, **clustering** partitions them into groups (clusters) that are as similar as possible. A good cluster is similar or related **within** the group and dissimilar or unrelated to **other** groups. Because there are no predefined classes, clustering is **unsupervised learning**, in contrast with classification, which is supervised.',
        },
        {
          type: 'list',
          title: 'Why clustering is useful',
          items: [
            '**Organize data:** group similar points to make large data sets easier to understand.',
            '**Discover hidden patterns:** identify groups and relationships that may not be obvious.',
            '**Support other data mining tasks:** clustering can help classification, pattern discovery, and outlier detection.',
          ],
        },
        {
          type: 'table',
          table: {
            caption: 'Broad applications',
            headers: ['Application', 'Example'],
            rows: [
              ['Data summarization, compression, and reduction', 'Group similar data to simplify data sets and reduce storage, such as image compression'],
              ['Recommendation systems and customer segmentation', 'Group users or products by shopping habits or interests'],
              ['Dynamic trend detection', 'Cluster stream data and detect trends and patterns'],
              ['Multimedia, biological, and social network analysis', 'Group similar images, audio clips, genes, or social network users'],
              ['Supporting other data mining tasks', 'Simplify data before classification or pattern discovery'],
              ['Outlier detection', 'Find points that are far from all existing clusters'],
            ],
          },
        },
        {
          type: 'table',
          table: {
            caption: 'Clustering different types of data',
            headers: ['Data type', 'How similar data can be grouped'],
            rows: [
              ['Numerical', 'Students with similar grades and attendance rates'],
              ['Categorical', 'Customers with similar payment methods and preferred product categories'],
              ['Text', 'Documents or news articles discussing similar topics'],
              ['Multimedia', 'Images with similar visual features, or audio clips with similar sounds'],
              ['Time-series and sequence', 'Similar patterns in values or order, such as stock price trends or DNA sequences'],
              ['Network', 'Users with similar connections in a social network'],
            ],
          },
        },
      ],
    },
    {
      id: 'requirements-methods',
      title: 'Considerations, requirements, and method families',
      blocks: [
        {
          type: 'table',
          table: {
            caption: 'Four considerations for cluster analysis',
            headers: ['Consideration', 'Option A', 'Option B'],
            rows: [
              ['Clustering structure', '**Single-level:** divide data into groups at one level', '**Hierarchical:** organize groups into smaller groups at multiple levels'],
              ['Cluster membership', '**Exclusive:** each point belongs to only one cluster', '**Non-exclusive:** a point can belong to several clusters'],
              ['Similarity measure', '**Distance-based:** group points by how close they are', '**Connectivity-based:** group points by how they are connected, such as through dense regions'],
              ['Clustering space', '**Full space:** use all features', '**Subspaces:** use only selected features to find meaningful groups'],
            ],
          },
        },
        {
          type: 'list',
          title: 'Requirements and challenges',
          items: [
            '**Quality:** handle different data types (numerical, categorical, text) and mixtures of them, discover clusters of different shapes and sizes, and handle noisy data and outliers.',
            '**Scalability:** work efficiently with large data sets, handle high-dimensional data, and handle new or continuously arriving data.',
            '**Constraint-based clustering:** let users specify rules or requirements for how data should be grouped.',
            '**Interpretability and usability:** produce clusters that are easy to understand and useful in practice.',
          ],
        },
        {
          type: 'table',
          table: {
            caption: 'Typical clustering methodologies',
            headers: ['Family', 'Basis', 'Idea', 'Examples'],
            rows: [
              ['Partitioning', 'Distance', 'Divide data into a fixed number of clusters based on similarity', 'K-Means, K-Medians, K-Medoids'],
              ['Hierarchical', 'Distance', 'Build a hierarchy by repeatedly merging or splitting groups', 'Agglomerative (AGNES), divisive (DIANA)'],
              ['Density-based', 'Density', 'Connect nearby dense regions to form clusters of different shapes', 'DBSCAN'],
              ['Grid-based', 'Grid cells', 'Divide the data space into cells and find clusters from the cells', 'STING, CLIQUE'],
            ],
          },
        },
      ],
    },
    {
      id: 'k-means',
      title: 'Partitioning and K-Means',
      blocks: [
        {
          type: 'paragraph',
          text: 'A **partitioning method** divides a data set of n points into K clusters. It defines an objective function, a measure of clustering error, and improves the clusters iteratively to reduce that error.',
        },
        {
          type: 'formula',
          label: 'Sum of Squared Errors',
          expression: 'SSE(C) = Σ_{k=1..K} Σ_{x_{i} ∈ C_{k}} ||x_{i} − c_{k}||^{2}',
          note: 'K is the number of clusters, C_{k} is the k-th cluster, x_{i} is a point in C_{k}, and c_{k} is the center of C_{k}, such as its centroid.',
        },
        {
          type: 'paragraph',
          text: '**K-Means** (MacQueen 1967; Lloyd 1957 and 1982) divides **numerical** data into K clusters, each represented by a **centroid**: the mean of its points. Its goal is to minimize SSE.',
        },
        {
          type: 'flow',
          steps: [
            { label: 'Initialize', detail: 'Choose K initial centroids' },
            { label: 'Assign', detail: 'Put each point in the cluster with the nearest centroid' },
            { label: 'Update', detail: 'Recompute each centroid as the mean of its assigned points' },
            { label: 'Repeat', detail: 'Repeat assign and update until the clusters stop changing, or change very little' },
          ],
        },
        {
          type: 'paragraph',
          text: 'In the illustrated run with K = 2, two random centroids are chosen, points are assigned, centroids move to the mean of their clusters, and points are reassigned. Over six iterations the total distance falls from about 34.3 to about 23.2.',
        },
        {
          type: 'list',
          title: 'K-Means variations',
          items: [
            '**Better initial centroids:** K-Means++, Intelligent K-Means, Genetic K-Means.',
            '**Different cluster representatives:** K-Medoids, K-Medians, K-Modes.',
            '**Feature transformation:** Weighted K-Means, Kernel K-Means.',
          ],
        },
        {
          type: 'callout',
          tone: 'key',
          title: 'Initialization matters',
          text: 'K-Means often picks its initial centroids randomly. Different initial centroids can produce different results, and a poor start may give a higher SSE. Rerunning the same data with another random pair of seeds produces a visibly poorer clustering.',
        },
        {
          type: 'list',
          title: 'K-Means++: choosing initial centroids',
          ordered: true,
          items: [
            'Select the first centroid randomly.',
            'For each remaining point, calculate its distance to the nearest centroid already selected.',
            'Select the next centroid randomly, giving points farther from existing centroids a higher probability.',
            'Repeat until K centroids have been selected.',
            'Run standard K-Means from these centroids.',
          ],
        },
      ],
    },
    {
      id: 'k-medoids-k-modes',
      title: 'K-Medoids, PAM, and K-Modes',
      blocks: [
        {
          type: 'paragraph',
          text: 'K-Means is **sensitive to outliers**: an extreme value pulls the mean away from the main group. **K-Medoids** instead represents each cluster by a **medoid**, an actual data point with the smallest total distance to the other points in its cluster. This makes it generally less sensitive to outliers.',
        },
        {
          type: 'list',
          title: 'K-Medoids (swap-based approach)',
          ordered: true,
          items: [
            'Select K data points as the initial medoids.',
            'Assign each point to its nearest medoid.',
            'Try swapping a medoid with a non-medoid point.',
            'Calculate whether the swap reduces the total cost (the sum of distances).',
            'Keep the swap if it improves the clustering.',
            'Repeat until no further improvement is found.',
          ],
        },
        {
          type: 'flow',
          steps: [
            { label: 'Select', detail: 'K initial medoids, chosen arbitrarily' },
            { label: 'Assign', detail: 'Each point to its nearest medoid' },
            { label: 'Evaluate', detail: 'All possible swaps of a medoid with a non-medoid' },
            { label: 'Swap', detail: 'Perform the swap that reduces the total cost the most' },
            { label: 'Stop', detail: 'When no swap reduces the total cost' },
          ],
        },
        {
          type: 'paragraph',
          text: '**PAM** is a typical K-Medoids algorithm. It repeats the assign, evaluate, and swap steps until no improvement is possible.',
        },
        {
          type: 'paragraph',
          text: '**K-Modes** clusters **categorical** data. Converting categories into binary features can increase dimensionality and may reduce clustering quality, so K-Modes works on the categories directly.',
        },
        {
          type: 'list',
          title: 'How K-Modes differs from K-Means',
          items: [
            'Represents each cluster by the **mode**, the most frequent category of each attribute.',
            'Measures dissimilarity as the **number of attributes that do not match**.',
            'Updates each representative with the most frequent value of each attribute.',
          ],
        },
        {
          type: 'list',
          title: 'K-Modes algorithm',
          ordered: true,
          items: [
            'Select K initial modes.',
            'Assign each point to the cluster with the fewest attribute mismatches.',
            'Update each cluster\'s mode using the most frequent value of each attribute.',
            'Repeat steps 2 and 3 until the assignments stabilize.',
          ],
        },
      ],
    },
    {
      id: 'hierarchical',
      title: 'Hierarchical clustering',
      blocks: [
        {
          type: 'list',
          title: 'Basic properties',
          items: [
            'Generates a clustering hierarchy, drawn as a **dendrogram**.',
            'Does not require K, the number of clusters, to be specified.',
            'Is more deterministic than partitioning, with no iterative refinement.',
          ],
        },
        {
          type: 'table',
          table: {
            caption: 'Merging five objects a to e',
            headers: ['Agglomerative step (AGNES)', 'Clusters', 'Divisive step (DIANA)'],
            rows: [
              ['0', '{a}, {b}, {c}, {d}, {e}', '4'],
              ['1', '{a, b}, {c}, {d}, {e}', '3'],
              ['2', '{a, b}, {c}, {d, e}', '2'],
              ['3', '{a, b}, {c, d, e}', '1'],
              ['4', '{a, b, c, d, e}', '0'],
            ],
          },
        },
        {
          type: 'paragraph',
          text: 'Read the table downward for **agglomerative** clustering: start with singletons and merge two clusters at a time, bottom-up. Read it upward for **divisive** clustering: start with one macro-cluster and split it into two groups at a time, top-down.',
        },
        {
          type: 'paragraph',
          text: 'A **dendrogram** decomposes the objects into a tree of clusters by multi-level nested partitioning. To get a clustering, **cut the dendrogram** at the desired level: each connected component below the cut forms a cluster.',
        },
        {
          type: 'paragraph',
          text: '**AGNES** (AGglomerative NESting, Kaufmann and Rousseeuw 1990) uses the single-link method and a dissimilarity matrix. It repeatedly merges the nodes with the least dissimilarity until all nodes belong to one cluster. Agglomerative methods differ in how they measure distance between clusters.',
        },
        {
          type: 'table',
          table: {
            caption: 'Linkage measures',
            headers: ['Linkage', 'Distance between clusters', 'Behavior'],
            rows: [
              ['**Single link** (nearest neighbor)', 'Between their most similar (closest) members', 'Local: emphasizes close regions and ignores overall structure. Can find non-elliptical shapes. Sensitive to noise and outliers.'],
              ['**Complete link** (diameter)', 'Between their most dissimilar (farthest) members', 'Nonlocal: merges to form the cluster with the smallest diameter, giving compact clusters. Sensitive to outliers.'],
              ['**Average link** (group average)', 'Average over all pairs, one element from each cluster', 'Expensive to compute.'],
              ['**Centroid link**', 'Between the two centroids', 'Compares cluster centers only.'],
            ],
          },
        },
        {
          type: 'formula',
          label: 'Group Averaged Agglomerative Clustering (GAAC): merged centroid',
          expression: 'c_{a∪b} = (N_{a}c_{a} + N_{b}c_{b}) / (N_{a} + N_{b})',
          note: 'N_{a} and c_{a} are the cardinality and centroid of cluster C_{a}. The similarity measure for GAAC is the average of the distances.',
        },
        {
          type: 'paragraph',
          text: '**DIANA** (DIvisive ANAlysis, Kaufmann and Rousseeuw 1990) works in the inverse order of AGNES, until each node forms a cluster on its own. It is implemented in statistical packages such as S-Plus. Divisive clustering starts at the root with all points, recursively splits higher-level clusters to build the dendrogram, can be seen as a global approach, and is described as more efficient than agglomerative clustering.',
        },
        {
          type: 'list',
          title: 'Designing a divisive algorithm',
          items: [
            '**Which cluster to split:** the one with the largest SSE.',
            '**How to split:** Ward\'s criterion seeks the greatest reduction in SSE from a split. For categorical data, the Gini index can be used.',
            '**Handling noise:** use a threshold to stop, so that tiny clusters made mainly of noise are not generated.',
          ],
        },
        {
          type: 'callout',
          tone: 'key',
          title: 'Weaknesses of hierarchical methods',
          text: '**No revisit:** a merge or split cannot be undone. **Scalability bottleneck:** each merge or split examines many options, so time complexity is at least O(n^{2}) for n objects.',
        },
      ],
    },
    {
      id: 'density-based',
      title: 'Density-based clustering: DBSCAN',
      blocks: [
        {
          type: 'list',
          title: 'Major features of density-based methods',
          items: [
            'Discover clusters of **arbitrary shape**.',
            'Handle **noise**.',
            'Need **one scan**, examining only the local region to judge density.',
            'Need **density parameters** as a termination condition.',
          ],
        },
        {
          type: 'paragraph',
          text: '**DBSCAN** (Density-Based Spatial Clustering of Applications with Noise; Ester, Kriegel, Sander, and Xu, KDD 1996) defines a cluster as a **maximal set of density-connected points**. It uses two parameters: **Eps (ε)**, the maximum neighborhood radius, and **MinPts**, the minimum number of points in an Eps-neighborhood.',
        },
        { type: 'formula', label: 'Eps-neighborhood of q', expression: 'N_{Eps}(q) = {p ∈ D | dist(p, q) ≤ Eps}' },
        {
          type: 'table',
          table: {
            caption: 'Point types',
            headers: ['Type', 'Meaning'],
            rows: [
              ['**Core**', 'Dense neighborhood: |N_{Eps}(q)| ≥ MinPts'],
              ['**Border**', 'In a cluster, but its own neighborhood is not dense'],
              ['**Noise (outlier)**', 'Not in any cluster'],
            ],
          },
        },
        {
          type: 'list',
          title: 'Reachability and connectivity (with respect to Eps and MinPts)',
          items: [
            '**Directly density-reachable:** p is directly density-reachable from q if p ∈ N_{Eps}(q) and q is a core point, |N_{Eps}(q)| ≥ MinPts.',
            '**Density-reachable:** there is a chain p_{1}, …, p_{n} with p_{1} = q and p_{n} = p, where each p_{i+1} is directly density-reachable from p_{i}.',
            '**Density-connected:** there is a point o from which both p and q are density-reachable.',
          ],
        },
        {
          type: 'callout',
          tone: 'supplement',
          text: 'Direct density-reachability is not symmetric. A border point is directly density-reachable from a core point, but not the other way round, because the border point is not a core point. Density-connectivity is symmetric, which is why it is used to define a cluster.',
        },
        {
          type: 'list',
          title: 'The algorithm',
          ordered: true,
          items: [
            'Arbitrarily select a point p.',
            'Retrieve all points density-reachable from p with respect to Eps and MinPts.',
            'If p is a core point, a cluster is formed.',
            'If p is a border point, no points are density-reachable from p, and DBSCAN visits the next point.',
            'Continue until all points have been processed.',
          ],
        },
        {
          type: 'paragraph',
          text: '**Complexity:** O(n log n) with a spatial index, otherwise O(n^{2}), where n is the number of objects.',
        },
        {
          type: 'callout',
          tone: 'key',
          title: 'Sensitive to parameters',
          text: 'With MinPts = 4, one data set clustered well at Eps = 0.5 but broke a large cluster into many small ones at Eps = 0.4. Another data set gave clean results at Eps = 5.0 and fragmented clusters at 3.5 and 3.0. Small changes in Eps can change the result substantially.',
        },
      ],
    },
    {
      id: 'grid-based',
      title: 'Grid-based clustering: STING',
      blocks: [
        {
          type: 'paragraph',
          text: '**Grid-based clustering** uses a multi-resolution grid. It partitions the data space into a finite number of cells and finds clusters (dense regions) from the cells. Examples are STING and CLIQUE.',
        },
        {
          type: 'list',
          title: 'Features and challenges',
          items: [
            '**Efficiency and scalability:** the number of cells is much smaller than the number of points.',
            '**Uniformity:** uniform cells make highly irregular distributions hard to handle.',
            '**Locality:** limited by predefined cell sizes, borders, and the density threshold.',
            '**Curse of dimensionality:** hard to cluster high-dimensional data.',
          ],
        },
        {
          type: 'paragraph',
          text: '**STING** (STatistical INformation Grid; Wang, Yang, and Muntz, VLDB 1997) divides the spatial area into rectangular cells at several levels of resolution, forming a tree. Each high-level cell contains several smaller cells of the next lower level, from the 1st layer at the top down to the i-th layer at the bottom.',
        },
        {
          type: 'paragraph',
          text: 'Statistics for each cell are computed in advance and used to answer queries: **count, mean, standard deviation (s), min, max**, and the **type of distribution**, such as normal or uniform. Higher-level parameters are easily calculated from lower-level ones.',
        },
        {
          type: 'list',
          title: 'Processing a region query',
          ordered: true,
          items: [
            'Start at the root and move to the next lower level using the STING index.',
            'Using each cell\'s statistics, calculate the likelihood that the cell is relevant to the query at some confidence level.',
            'Recursively explore only the children of likely relevant cells.',
            'Repeat until the bottom layer is reached.',
          ],
        },
        {
          type: 'list',
          title: 'STING advantages and disadvantages',
          items: [
            '**Advantages:** query-independent, easy to parallelize, and supports incremental update.',
            '**Efficiency:** complexity is O(K), where K is the number of lowest-level grid cells and K is much smaller than N, the number of points.',
            '**Disadvantage:** its probabilistic nature may lose accuracy in query processing.',
          ],
        },
      ],
    },
    {
      id: 'evaluation',
      title: 'Evaluation of clustering',
      blocks: [
        {
          type: 'list',
          title: 'Three major issues',
          items: [
            '**Clustering tendency:** does the data have any inherent grouping structure?',
            '**Number of clusters:** what number leads to a good-quality clustering?',
            '**Clustering quality:** how good are the results?',
          ],
        },
        {
          type: 'paragraph',
          text: 'Assessing **clustering tendency** (clusterability) is hard, because there are many definitions of a cluster (partitioning, hierarchical, density-based, graph-based), and even for one type it is hard to define a suitable null model.',
        },
        {
          type: 'list',
          title: 'Clusterability assessment methods',
          items: [
            '**Spatial histogram:** contrast the histogram of the data with one generated from random samples.',
            '**Distance distribution:** compare pairwise point distances in the data with those from random samples.',
            '**Hopkins statistic:** a sparse sampling test for spatial randomness.',
          ],
        },
        {
          type: 'paragraph',
          text: 'The **number of clusters** controls the granularity of the analysis, balancing compressibility and accuracy. Two extremes are undesirable: the whole data set as one cluster gives no value, and every point as its own cluster gives no summarization. The right number depends on the shape and scale of the distribution and on the resolution the user needs.',
        },
        {
          type: 'formula',
          label: 'Empirical method',
          expression: 'k ≈ √(n / 2)',
          note: 'Each cluster then has about √(2n) points. For n = 200, k ≈ 10 with about 20 points per cluster.',
        },
        {
          type: 'paragraph',
          text: 'The **elbow method** plots the sum of within-cluster variance against the number of clusters and picks the turning point. Adding clusters always reduces within-cluster variance, but splitting an already cohesive cluster gives only a small reduction. In the plotted K-Means example, the average within-cluster sum of squares falls steeply from about 1.95 at k = 1 to 0.85 at k = 2 and 0.65 at k = 3, then levels off, so the elbow is at k = 3.',
        },
        {
          type: 'paragraph',
          text: 'There is no commonly recognized best measure of **clustering quality**. Methods are **extrinsic** or **intrinsic**, depending on whether ground truth is used.',
        },
      ],
    },
  ],

  comparisons: [
    {
      id: 'kmeans-kmedoids-kmodes',
      title: 'K-Means, K-Medoids, and K-Modes',
      table: {
        headers: ['Aspect', 'K-Means', 'K-Medoids', 'K-Modes'],
        rows: [
          ['Data', 'Numerical', 'Any data with a distance measure', 'Categorical'],
          ['Representative', 'Centroid (mean), may not be a real point', 'Medoid, an actual data point', 'Mode of each attribute'],
          ['Dissimilarity', 'Distance to centroid', 'Distance to medoid', 'Number of mismatched attributes'],
          ['Update', 'Recompute means', 'Swap a medoid with a non-medoid if cost drops', 'Most frequent value of each attribute'],
          ['Outliers', 'Sensitive', 'Less sensitive', 'Not discussed'],
        ],
      },
    },
    {
      id: 'agglomerative-divisive',
      title: 'Agglomerative versus divisive clustering',
      table: {
        headers: ['Aspect', 'Agglomerative (AGNES)', 'Divisive (DIANA)'],
        rows: [
          ['Direction', 'Bottom-up', 'Top-down'],
          ['Start', 'Each object is a singleton cluster', 'All objects in one macro-cluster'],
          ['Step', 'Merge the two least dissimilar clusters', 'Split a cluster into two groups'],
          ['End', 'All objects in one cluster', 'Each object in its own cluster'],
          ['Character', 'Local merging decisions', 'Global approach, described as more efficient'],
        ],
      },
    },
    {
      id: 'single-complete',
      title: 'Single link versus complete link',
      table: {
        headers: ['Aspect', 'Single link', 'Complete link'],
        rows: [
          ['Cluster distance', 'Closest pair of members', 'Farthest pair of members'],
          ['Behavior', 'Local', 'Nonlocal'],
          ['Cluster shape', 'Can be non-elliptical', 'Compact, smallest diameter'],
          ['Weakness', 'Sensitive to noise and outliers', 'Sensitive to outliers'],
        ],
      },
    },
    {
      id: 'method-families',
      title: 'The four method families',
      table: {
        headers: ['Aspect', 'Partitioning', 'Hierarchical', 'Density-based', 'Grid-based'],
        rows: [
          ['Needs K', 'Yes', 'No, cut the dendrogram', 'No, needs Eps and MinPts', 'No, needs cell sizes and density threshold'],
          ['Cluster shape', 'Distance-based groups', 'Depends on linkage', 'Arbitrary', 'Dense regions of cells'],
          ['Noise', 'K-Means sensitive to outliers', 'Single and complete link sensitive', 'Handled explicitly', 'Limited by threshold'],
          ['Key weakness', 'Depends on initialization', 'No revisit, at least O(n^{2})', 'Sensitive to parameters', 'Uniform cells, high dimensions'],
        ],
      },
    },
    {
      id: 'extrinsic-intrinsic',
      title: 'Extrinsic versus intrinsic evaluation',
      table: {
        headers: ['Aspect', 'Extrinsic', 'Intrinsic'],
        rows: [
          ['Ground truth', 'Used', 'Not used'],
          ['Nature', 'Supervised, criteria not inherent to the data', 'Unsupervised, criteria derived from the data'],
          ['How', 'Compare the clustering with expert-specified knowledge', 'Measure how well separated and how compact the clusters are'],
          ['Example', 'Compare with an expert labeling', 'Silhouette coefficient'],
        ],
      },
    },
    {
      id: 'clustering-classification',
      title: 'Clustering versus classification',
      table: {
        headers: ['Aspect', 'Clustering', 'Classification'],
        rows: [
          ['Learning type', 'Unsupervised', 'Supervised'],
          ['Classes', 'No predefined classes', 'Predefined class labels'],
          ['Goal', 'Discover groups of similar objects', 'Assign known labels to new objects'],
        ],
      },
    },
  ],

  examples: [
    {
      id: 'c8-ex-kmeans',
      title: 'K-Means by hand with K = 2',
      scenario: 'Four points A(1, 1), B(2, 1), C(4, 3), D(5, 4). Initial centroids are A and B. Use Euclidean distance.',
      table: {
        headers: ['Iteration', 'Clusters', 'New centroids', 'SSE'],
        rows: [
          ['1', '{A} and {B, C, D}', '(1, 1) and (3.67, 2.67)', '9.33'],
          ['2', '{A, B} and {C, D}', '(1.5, 1) and (4.5, 3.5)', '1.50'],
          ['3', 'No change', 'No change', '1.50'],
        ],
      },
      steps: [
        'Iteration 1: C is 3.61 from (1, 1) and 2.83 from (2, 1), and D is 5.00 and 4.24, so both join B. The new centroid is ((2 + 4 + 5)/3, (1 + 3 + 4)/3) = (3.67, 2.67).',
        'SSE after iteration 1: A contributes 0, B contributes 50/9, C contributes 2/9, and D contributes 32/9, giving 84/9 = 9.33.',
        'Iteration 2: B is 1 from (1, 1) but 2.36 from (3.67, 2.67), so B moves to the first cluster. The centroids become (1.5, 1) and (4.5, 3.5).',
        'SSE after iteration 2: 0.25 + 0.25 + 0.5 + 0.5 = 1.5.',
        'Iteration 3: every point keeps its cluster, so the algorithm has converged.',
      ],
      result: 'Final clusters {A, B} and {C, D}, with SSE falling from 9.33 to 1.5.',
    },
    {
      id: 'c8-ex-medoid',
      title: 'Mean versus medoid with an outlier',
      scenario: 'One-dimensional cluster {1, 2, 3, 4, 20}.',
      steps: [
        'Mean = (1 + 2 + 3 + 4 + 20) / 5 = 6, which is not close to any of the four main points.',
        'Total distance from 2 = 1 + 0 + 1 + 2 + 18 = 22. From 3 = 2 + 1 + 0 + 1 + 17 = 21. From 4 = 3 + 2 + 1 + 0 + 16 = 22.',
        'The medoid is the point with the smallest total distance: 3.',
      ],
      result: 'The outlier 20 pulls the mean to 6, while the medoid stays at 3, inside the main group.',
    },
    {
      id: 'c8-ex-pam',
      title: 'PAM swap evaluation',
      scenario: 'Points {1, 2, 3, 8, 9, 10}, K = 2, initial medoids 1 and 2. Cost is the sum of distances to the nearest medoid.',
      table: {
        headers: ['Medoids', 'Cost', 'Note'],
        rows: [
          ['{1, 2}', '0 + 0 + 1 + 6 + 7 + 8 = 22', 'Initial'],
          ['{2, 9}', '1 + 0 + 1 + 1 + 0 + 1 = 4', 'Swap 1 for 9: best swap'],
          ['{1, 9}', '0 + 1 + 2 + 1 + 0 + 1 = 5', 'Swap 2 for 9'],
          ['{2, 8}', '1 + 0 + 1 + 0 + 1 + 2 = 5', 'Swap 1 for 8'],
          ['{2, 10}', '1 + 0 + 1 + 2 + 1 + 0 = 5', 'Swap 1 for 10'],
        ],
      },
      steps: [
        'Evaluate every swap of a medoid with a non-medoid, and compute the total cost of each.',
        'The swap of 1 for 9 reduces the cost the most, from 22 to 4, so PAM performs it.',
        'From {2, 9}, every possible swap gives a cost of at least 5, so no swap reduces the cost.',
      ],
      result: 'PAM stops with medoids 2 and 9, clusters {1, 2, 3} and {8, 9, 10}, and total cost 4.',
    },
    {
      id: 'c8-ex-kmodes',
      title: 'K-Modes assignment',
      scenario: 'Cluster 1 holds (Card, Electronics, Online), (Card, Books, Online), and (Cash, Electronics, Online). Cluster 2 has mode (Cash, Books, Store). Assign the new record (Cash, Books, Online).',
      steps: [
        'Mode of cluster 1, attribute by attribute: Card (2 of 3), Electronics (2 of 3), Online (3 of 3).',
        'Mismatches with (Card, Electronics, Online): Cash differs, Books differs, Online matches, so 2.',
        'Mismatches with (Cash, Books, Store): Cash matches, Books matches, Online differs, so 1.',
      ],
      result: 'Assign the record to cluster 2, which has fewer mismatches.',
    },
    {
      id: 'c8-ex-linkage',
      title: 'Single link versus complete link merges',
      scenario: 'Five one-dimensional points a = 1, b = 2, c = 4, d = 8, e = 9.5.',
      table: {
        headers: ['Merge', 'Single link distance', 'Complete link distance'],
        rows: [
          ['{a} + {b}', '1', '1'],
          ['{d} + {e}', '1.5', '1.5'],
          ['{a, b} + {c}', 'min(3, 2) = 2', 'max(3, 2) = 3'],
          ['{a, b, c} + {d, e}', 'min over pairs = 4 (c to d)', 'max over pairs = 8.5 (a to e)'],
        ],
      },
      steps: [
        'Both methods merge a and b first (distance 1), then d and e (1.5).',
        'Next, the closest clusters are {a, b} and c under both methods, at 2 for single link and 3 for complete link.',
        'The final merge happens at height 4 for single link and 8.5 for complete link.',
        'For comparison, the final merge has average link (7 + 8.5 + 6 + 7.5 + 4 + 5.5) / 6 = 38.5 / 6 = 6.42, and centroid link 8.75 − 2.33 = 6.42.',
      ],
      result: 'The merge order is the same here, but the dendrogram heights differ, because single link uses the closest pair and complete link the farthest.',
    },
    {
      id: 'c8-ex-dbscan',
      title: 'DBSCAN point types',
      scenario: 'Points {1, 2, 3, 4, 6, 10} on a line, Eps = 1, MinPts = 3. A point\'s neighborhood includes itself.',
      table: {
        headers: ['Point', 'N_{Eps}', 'Size', 'Type'],
        rows: [
          ['1', '{1, 2}', '2', 'Border (within Eps of core point 2)'],
          ['2', '{1, 2, 3}', '3', 'Core'],
          ['3', '{2, 3, 4}', '3', 'Core'],
          ['4', '{3, 4}', '2', 'Border (within Eps of core point 3)'],
          ['6', '{6}', '1', 'Noise'],
          ['10', '{10}', '1', 'Noise'],
        ],
      },
      steps: [
        '1 is directly density-reachable from 2, because 1 ∈ N_{Eps}(2) and 2 is a core point.',
        '4 is density-reachable from 2 through the chain 2, 3, 4.',
        '1 and 4 are density-connected, because both are density-reachable from 2.',
      ],
      result: 'One cluster {1, 2, 3, 4} with cores 2 and 3 and borders 1 and 4. Points 6 and 10 are noise.',
    },
  ],

  takeaways: [
    'Clustering is unsupervised: high similarity within clusters and low similarity between them.',
    'Partitioning methods minimize an objective such as SSE. K-Means alternates assigning points and recomputing means.',
    'K-Means depends on initialization, and K-Means++ spreads the initial centroids apart.',
    'K-Medoids uses real data points and is less sensitive to outliers. PAM performs the best cost-reducing swap until none remains.',
    'K-Modes handles categorical data with modes and mismatch counts.',
    'Hierarchical clustering builds a dendrogram, needs no K, but cannot undo decisions and costs at least O(n^{2}).',
    'Linkage choice matters: single link finds elongated shapes, complete link gives compact clusters.',
    'DBSCAN finds arbitrary shapes and handles noise, but is sensitive to Eps and MinPts.',
    'STING answers queries from precomputed cell statistics in O(K) time.',
    'Evaluate clustering through tendency, the number of clusters, and extrinsic or intrinsic quality measures.',
  ],

  examNotes: [
    'Practice a full K-Means run by hand: assign, recompute means, and check for convergence. Show the SSE.',
    'Do not confuse a centroid (a mean, possibly not a data point) with a medoid (an actual data point).',
    'For linkage questions, single link uses the minimum pairwise distance, complete link the maximum, and average link the mean of all pairs.',
    'For DBSCAN, check |N_{Eps}(q)| ≥ MinPts to find core points first, then border points, then noise.',
    'For p to be directly density-reachable from q, q must be a core point. The relation is not symmetric.',
    'Know the empirical rule k ≈ √(n / 2), and that each cluster then holds about √(2n) points.',
    'Extrinsic methods use ground truth. Intrinsic methods, such as the silhouette coefficient, do not.',
  ],

  mcqs: [
    {
      id: 'c8-q1', topic: 'Cluster analysis', difficulty: 'easy', skill: 'concept',
      question: 'Why is cluster analysis described as unsupervised learning?',
      options: ['There are no predefined classes for the data', 'It always uses a decision tree', 'It needs a labeled training set', 'It predicts continuous values'],
      correctIndex: 0,
      explanation: 'Clustering groups data without class labels. Classification, by contrast, is supervised and learns from labeled data.',
    },
    {
      id: 'c8-q2', topic: 'Cluster analysis', difficulty: 'easy', skill: 'definition',
      question: 'Which describes a good cluster?',
      options: ['Members are similar to one another and dissimilar to objects in other clusters', 'Members are dissimilar to one another and similar to other clusters', 'It always contains the same number of objects as other clusters', 'Its members share one identical attribute value'],
      correctIndex: 0,
      explanation: 'A cluster is a collection of objects that are similar within the group and dissimilar to objects in other groups.',
    },
    {
      id: 'c8-q3', topic: 'Considerations', difficulty: 'medium', skill: 'scenario',
      question: 'A news article about electric car subsidies is placed in both a Technology group and a Politics group. What kind of cluster membership is this?',
      options: ['Non-exclusive', 'Exclusive', 'Single-level', 'Full space'],
      correctIndex: 0,
      explanation: 'In non-exclusive clustering a data point can belong to several clusters. Exclusive clustering would allow only one.',
    },
    {
      id: 'c8-q4', topic: 'SSE', difficulty: 'medium', skill: 'technical',
      question: 'Cluster 1 holds (1, 1) and (3, 1) with centroid (2, 1). Cluster 2 holds only (8, 8). What is the SSE?',
      options: ['2', '4', '1', '0'],
      correctIndex: 0,
      explanation: 'Each point in cluster 1 is at squared distance 1 from (2, 1), giving 2. The single point in cluster 2 is its own centroid and adds 0.',
    },
    {
      id: 'c8-q5', topic: 'K-Means', difficulty: 'hard', skill: 'technical',
      question: 'One-dimensional points 2, 4, 10, 12 are clustered with K = 2 and initial centroids 2 and 4. What are the centroids after the first update?',
      options: ['2 and 8.67', '3 and 11', '2 and 4', '3 and 8.67'],
      correctIndex: 0,
      explanation: '10 and 12 are closer to 4 than to 2, so the clusters are {2} and {4, 10, 12}. The new centroids are 2 and (4 + 10 + 12) / 3 = 8.67.',
    },
    {
      id: 'c8-q6', topic: 'K-Means++', difficulty: 'medium', skill: 'concept',
      question: 'How does K-Means++ choose each centroid after the first?',
      options: ['Randomly, giving points farther from existing centroids a higher probability', 'By always taking the point closest to the existing centroids', 'By taking the mean of all points', 'By choosing the most frequent category'],
      correctIndex: 0,
      explanation: 'K-Means++ computes each point\'s distance to the nearest chosen centroid and favors distant points, spreading initial centroids apart.',
    },
    {
      id: 'c8-q7', topic: 'K-Medoids', difficulty: 'medium', skill: 'analysis',
      question: 'For the cluster {1, 2, 3, 4, 20}, which representative stays inside the main group of points?',
      options: ['The medoid, 3', 'The mean, 6', 'The mean, 3', 'The medoid, 20'],
      correctIndex: 0,
      explanation: 'The outlier pulls the mean to 6. The medoid, the point with the smallest total distance (21), is 3. This is why K-Medoids is less sensitive to outliers.',
    },
    {
      id: 'c8-q8', topic: 'PAM', difficulty: 'hard', skill: 'scenario',
      question: 'The current PAM cost is 20. Three candidate swaps give costs of 18, 9, and 25. What does PAM do?',
      options: ['Perform the swap giving cost 9', 'Perform the swap giving cost 18, the first improvement', 'Perform the swap giving cost 25', 'Stop, because one swap increases the cost'],
      correctIndex: 0,
      explanation: 'PAM evaluates all possible swaps and performs the one that reduces the total cost the most. It stops only when no swap reduces the cost.',
    },
    {
      id: 'c8-q9', topic: 'K-Modes', difficulty: 'easy', skill: 'technical',
      question: 'Under K-Modes, what is the dissimilarity between (Red, Small, Cotton) and the mode (Red, Large, Wool)?',
      options: ['2', '1', '3', '0'],
      correctIndex: 0,
      explanation: 'K-Modes counts mismatched attributes. Color matches, while size and material differ, giving 2.',
    },
    {
      id: 'c8-q10', topic: 'Hierarchical clustering', difficulty: 'easy', skill: 'comparison',
      question: 'How does agglomerative clustering differ from divisive clustering?',
      options: ['It starts with singleton clusters and merges bottom-up', 'It starts with one cluster and splits top-down', 'It requires K to be specified in advance', 'It uses grid cells instead of distances'],
      correctIndex: 0,
      explanation: 'Agglomerative (AGNES) merges singletons into larger clusters. Divisive (DIANA) starts with one macro-cluster and splits it.',
    },
    {
      id: 'c8-q11', topic: 'Hierarchical clustering', difficulty: 'easy', skill: 'concept',
      question: 'What does "no revisit" mean as a weakness of hierarchical clustering?',
      options: ['A merge or split decision cannot be undone later', 'Each object can be visited only by one linkage', 'The dendrogram cannot be cut', 'The data are scanned exactly once'],
      correctIndex: 0,
      explanation: 'Once two clusters are merged or a cluster is split, the method never reconsiders it. The other weakness is scalability, at least O(n^{2}).',
    },
    {
      id: 'c8-q12', topic: 'Linkage', difficulty: 'hard', skill: 'technical',
      question: 'Clusters {1, 2} and {5, 9} lie on a line. What are the single link and complete link distances between them?',
      options: ['Single 3, complete 8', 'Single 8, complete 3', 'Single 3, complete 5.5', 'Single 4.5, complete 8'],
      correctIndex: 0,
      explanation: 'The pairwise distances are 4, 8, 3, and 7. Single link takes the minimum, 3. Complete link takes the maximum, 8. Their average, 5.5, would be the average link.',
    },
    {
      id: 'c8-q13', topic: 'Linkage', difficulty: 'medium', skill: 'comparison',
      question: 'Which linkage merges clusters to form the one with the smallest diameter, producing compact clusters?',
      options: ['Complete link', 'Single link', 'Centroid link', 'Mode link'],
      correctIndex: 0,
      explanation: 'Complete link uses the most dissimilar members, so it is nonlocal and gives compact clusters. Single link is local and can produce non-elliptical shapes.',
    },
    {
      id: 'c8-q14', topic: 'GAAC', difficulty: 'hard', skill: 'technical',
      question: 'Cluster C_{a} has 2 points with centroid 4, and C_{b} has 3 points with centroid 9. What is the GAAC centroid of the merged cluster?',
      options: ['7', '6.5', '6', '35'],
      correctIndex: 0,
      explanation: 'c = (N_{a}c_{a} + N_{b}c_{b}) / (N_{a} + N_{b}) = (2 × 4 + 3 × 9) / 5 = 35 / 5 = 7. The unweighted midpoint 6.5 ignores cluster sizes.',
    },
    {
      id: 'c8-q15', topic: 'DBSCAN', difficulty: 'medium', skill: 'scenario',
      question: 'With MinPts = 5, point p has 3 points in its Eps-neighborhood, and one of them is a core point. How is p classified?',
      options: ['Border point', 'Core point', 'Noise point', 'Medoid'],
      correctIndex: 0,
      explanation: 'p is not dense itself (3 < 5), but it lies in the neighborhood of a core point, so it belongs to a cluster as a border point.',
    },
    {
      id: 'c8-q16', topic: 'DBSCAN', difficulty: 'hard', skill: 'analysis',
      question: 'Point p is directly density-reachable from point q. What must be true?',
      options: ['p lies in N_{Eps}(q), and q has at least MinPts points in its neighborhood', 'q lies in N_{Eps}(p), and p is a core point', 'p and q are both border points', 'A chain of several core points connects p and q'],
      correctIndex: 0,
      explanation: 'The definition requires p ∈ N_{Eps}(q) and the core point condition on q. A chain describes density-reachability, a weaker relation.',
    },
    {
      id: 'c8-q17', topic: 'DBSCAN', difficulty: 'medium', skill: 'scenario',
      question: 'Customer locations form two curved, crescent-shaped groups with scattered noise. Which method suits this best?',
      options: ['DBSCAN', 'K-Means', 'K-Modes', 'Complete link hierarchical clustering'],
      correctIndex: 0,
      explanation: 'Density-based methods discover clusters of arbitrary shape and handle noise. K-Means and complete link favor compact groups, and K-Modes is for categorical data.',
    },
    {
      id: 'c8-q18', topic: 'STING', difficulty: 'hard', skill: 'analysis',
      question: 'Why can STING answer region queries in O(K) time?',
      options: ['It works on precomputed statistics of K lowest-level grid cells, and K is much smaller than the number of points', 'It visits each data point once per query', 'It stores a dendrogram of all points', 'It evaluates every possible medoid swap'],
      correctIndex: 0,
      explanation: 'Each cell stores count, mean, standard deviation, min, max, and distribution type. Queries explore only relevant cells, so cost depends on cells, not points.',
    },
    {
      id: 'c8-q19', topic: 'Number of clusters', difficulty: 'medium', skill: 'technical',
      question: 'Using the empirical rule, about how many clusters suit a data set of 800 points?',
      options: ['20', '400', '40', '28'],
      correctIndex: 0,
      explanation: 'k ≈ √(n / 2) = √400 = 20. Each cluster then holds about √(2n) = 40 points.',
    },
    {
      id: 'c8-q20', topic: 'Clustering quality', difficulty: 'medium', skill: 'comparison',
      question: 'The silhouette coefficient evaluates clusters by how well separated and compact they are. What kind of method is it?',
      options: ['Intrinsic, because it uses no ground truth', 'Extrinsic, because it uses expert labels', 'A clustering tendency test', 'A method for choosing initial centroids'],
      correctIndex: 0,
      explanation: 'Intrinsic methods are unsupervised and use criteria derived from the data itself. Extrinsic methods compare against ground truth.',
    },
  ],

  written: [
    {
      id: 'c8-w1', format: 'short', topic: 'Cluster analysis',
      prompt: 'Why is clustering useful? Give three reasons.',
      shortAnswer: 'It organizes large data sets, discovers hidden patterns, and supports other mining tasks such as classification and outlier detection.',
      detailedAnswer: ['Grouping similar points makes large data easier to understand, reveals groups and relationships that may not be obvious, and can simplify data before classification or pattern discovery. Points far from all clusters are candidate outliers.'],
    },
    {
      id: 'c8-w2', format: 'short', topic: 'Number of clusters',
      prompt: 'What are the two undesirable extremes when choosing the number of clusters?',
      shortAnswer: 'One cluster for the whole data set (no value) and one cluster per point (no summarization).',
      detailedAnswer: ['The number of clusters controls the granularity of the analysis. A good choice balances compressibility against accuracy, and depends on the shape and scale of the distribution and the resolution the user needs.'],
    },
    {
      id: 'c8-w3', format: 'definition', topic: 'SSE',
      prompt: 'Define the **Sum of Squared Errors (SSE)** and give its formula.',
      shortAnswer: 'SSE(C) = Σ_{k=1..K} Σ_{x_{i} ∈ C_{k}} ||x_{i} − c_{k}||^{2}: the total squared distance from each point to its cluster center.',
      detailedAnswer: ['K is the number of clusters, C_{k} is the k-th cluster, x_{i} is a point in it, and c_{k} is its center, such as its centroid. Partitioning methods such as K-Means try to minimize SSE.'],
    },
    {
      id: 'c8-w4', format: 'definition', topic: 'K-Medoids',
      prompt: 'Define a **medoid**, and explain how it differs from a centroid.',
      shortAnswer: 'A medoid is an actual data point with the smallest total distance to the other points in its cluster. A centroid is the mean and may not be a data point.',
      detailedAnswer: ['Because the medoid must be a real point, an extreme value cannot drag it away from the main group the way it drags a mean. This makes K-Medoids generally less sensitive to outliers.'],
    },
    {
      id: 'c8-w5', format: 'definition', topic: 'Dendrogram',
      prompt: 'Define a **dendrogram**, and explain how a clustering is obtained from it.',
      shortAnswer: 'A tree of clusters built by multi-level nested partitioning. Cut it at the desired level, and each connected component becomes a cluster.',
      detailedAnswer: ['Hierarchical clustering produces a dendrogram instead of a single partition, which is why it does not need K in advance. Cutting higher gives fewer, larger clusters, and cutting lower gives more, smaller ones.'],
    },
    {
      id: 'c8-w6', format: 'matching', topic: 'Method families',
      prompt: 'Match each algorithm with its family.',
      pairs: [
        { term: 'K-Means', definition: 'Partitioning, centroid-based' },
        { term: 'AGNES', definition: 'Hierarchical, agglomerative' },
        { term: 'DIANA', definition: 'Hierarchical, divisive' },
        { term: 'DBSCAN', definition: 'Density-based' },
        { term: 'STING', definition: 'Grid-based' },
      ],
      shortAnswer: 'K-Means: partitioning. AGNES: agglomerative. DIANA: divisive. DBSCAN: density-based. STING: grid-based.',
      detailedAnswer: ['Partitioning and hierarchical methods are distance-based. DBSCAN connects dense regions, and STING works on a multi-resolution grid of cells.'],
    },
    {
      id: 'c8-w7', format: 'matching', topic: 'Linkage',
      prompt: 'Match each linkage measure with how it computes the distance between two clusters.',
      pairs: [
        { term: 'Single link', definition: 'Distance between the closest pair of members' },
        { term: 'Complete link', definition: 'Distance between the farthest pair of members' },
        { term: 'Average link', definition: 'Average distance over all pairs, one from each cluster' },
        { term: 'Centroid link', definition: 'Distance between the two centroids' },
      ],
      shortAnswer: 'Single: closest pair. Complete: farthest pair. Average: mean of all pairs. Centroid: between centroids.',
      detailedAnswer: ['Single link is local and can find non-elliptical shapes but is sensitive to noise. Complete link gives compact clusters. Average link is expensive to compute.'],
    },
    {
      id: 'c8-w8', format: 'compare', topic: 'K-Means and K-Medoids',
      prompt: 'Compare **K-Means** and **K-Medoids**.',
      shortAnswer: 'K-Means represents a cluster by its mean and is sensitive to outliers. K-Medoids uses an actual data point and is less sensitive.',
      detailedAnswer: ['K-Means alternates assigning points and recomputing means until clusters stop changing. K-Medoids, as in PAM, evaluates swaps of medoids with non-medoids and keeps the swap that reduces total cost the most, stopping when no swap helps.'],
      answerTable: {
        headers: ['Aspect', 'K-Means', 'K-Medoids'],
        rows: [
          ['Representative', 'Centroid (mean)', 'Medoid (real point)'],
          ['Update', 'Recompute means', 'Swap if cost drops'],
          ['Cost', 'SSE', 'Sum of distances'],
          ['Outliers', 'Sensitive', 'Less sensitive'],
        ],
      },
    },
    {
      id: 'c8-w9', format: 'compare', topic: 'Hierarchical clustering',
      prompt: 'Compare **agglomerative** and **divisive** hierarchical clustering.',
      shortAnswer: 'Agglomerative starts with singletons and merges bottom-up. Divisive starts with one cluster and splits top-down.',
      detailedAnswer: ['AGNES merges the least dissimilar clusters until one remains. DIANA works in the inverse order until each object stands alone, chooses the cluster with the largest SSE to split, and is described as a more efficient, global approach. Neither can undo a decision.'],
      answerTable: {
        headers: ['Aspect', 'Agglomerative', 'Divisive'],
        rows: [
          ['Direction', 'Bottom-up', 'Top-down'],
          ['Start', 'Singletons', 'One macro-cluster'],
          ['Step', 'Merge two clusters', 'Split into two groups'],
          ['Example', 'AGNES', 'DIANA'],
        ],
      },
    },
    {
      id: 'c8-w10', format: 'compare', topic: 'Clustering quality',
      prompt: 'Compare **extrinsic** and **intrinsic** methods of measuring clustering quality.',
      shortAnswer: 'Extrinsic methods compare the clustering with ground truth. Intrinsic methods use only the data, measuring separation and compactness.',
      detailedAnswer: ['Ground truth is the ideal clustering built by human experts. Extrinsic methods are supervised and use criteria not inherent to the data. Intrinsic methods are unsupervised, for example the silhouette coefficient.'],
      answerTable: {
        headers: ['Aspect', 'Extrinsic', 'Intrinsic'],
        rows: [
          ['Ground truth', 'Required', 'Not used'],
          ['Nature', 'Supervised', 'Unsupervised'],
          ['Example', 'Comparison with expert labels', 'Silhouette coefficient'],
        ],
      },
    },
    {
      id: 'c8-w11', format: 'fill-blank', topic: 'K-Means',
      prompt: 'Complete the K-Means algorithm.',
      sentence: 'Choose K initial ___. Assign each point to the cluster with the ___ centroid. Recalculate each centroid as the ___ of its points. Repeat until the clusters stop ___.',
      blanks: [['centroids', 'centers'], ['nearest', 'closest'], ['mean', 'average'], ['changing', 'change']],
      shortAnswer: 'Centroids; nearest; mean; changing.',
      detailedAnswer: ['The goal is to minimize SSE. Because the result depends on the initial centroids, K-Means++ is often used to choose them.'],
    },
    {
      id: 'c8-w12', format: 'fill-blank', topic: 'DBSCAN',
      prompt: 'Complete the DBSCAN definitions.',
      sentence: 'Eps is the maximum ___ of a neighborhood. MinPts is the minimum number of ___ in an Eps-neighborhood. A point whose neighborhood holds at least MinPts points is a ___ point.',
      blanks: [['radius'], ['points'], ['core']],
      shortAnswer: 'Radius; points; core.',
      detailedAnswer: ['A border point lies in a cluster but its neighborhood is not dense. A noise point is not in any cluster.'],
    },
    {
      id: 'c8-w13', format: 'list', topic: 'Requirements',
      prompt: 'List the requirements and challenges of cluster analysis.',
      shortAnswer: 'Quality, scalability, constraint-based clustering, and interpretability and usability.',
      detailedAnswer: [
        'Quality: handle different and mixed data types, find clusters of different shapes and sizes, and handle noise and outliers.',
        'Scalability: large data sets, high-dimensional data, and new or continuously arriving data. Constraint-based clustering lets users specify grouping rules, and results should be easy to understand and useful.',
      ],
    },
    {
      id: 'c8-w14', format: 'list', topic: 'Considerations',
      prompt: 'List the four considerations for cluster analysis, with both options for each.',
      shortAnswer: 'Structure: single-level or hierarchical. Membership: exclusive or non-exclusive. Similarity: distance or connectivity. Space: full space or subspaces.',
      detailedAnswer: ['Hierarchical structure organizes groups into smaller groups at several levels. Non-exclusive membership lets a point belong to several clusters. Connectivity-based similarity groups points connected through dense regions. Subspace clustering uses only selected features.'],
    },
    {
      id: 'c8-w15', format: 'list', topic: 'Grid-based',
      prompt: 'List the features and challenges of a typical grid-based clustering algorithm.',
      shortAnswer: 'Efficiency and scalability, uniformity, locality, and the curse of dimensionality.',
      detailedAnswer: ['It is efficient because the number of cells is much smaller than the number of points. Uniform cells struggle with highly irregular distributions, results are limited by predefined cell sizes, borders, and the density threshold, and high-dimensional data is hard to cluster.'],
    },
    {
      id: 'c8-w16', format: 'explain', topic: 'Initialization',
      prompt: 'Explain why initialization matters in K-Means, and how K-Means++ addresses it.',
      shortAnswer: 'Different initial centroids can give different clusterings and a higher SSE. K-Means++ chooses spread-out initial centroids.',
      detailedAnswer: [
        'K-Means often starts from random centroids. A poor start can converge to a poor-quality clustering, as a rerun of the same data with different random seeds shows.',
        'K-Means++ picks the first centroid randomly. For every other point it computes the distance to the nearest chosen centroid, and it picks the next centroid randomly with higher probability for farther points. After K centroids are chosen, standard K-Means runs.',
      ],
    },
    {
      id: 'c8-w17', format: 'explain', topic: 'DBSCAN',
      prompt: 'Explain directly density-reachable, density-reachable, and density-connected.',
      shortAnswer: 'Directly: p is in q\'s Eps-neighborhood and q is a core point. Reachable: a chain of direct steps. Connected: both points are reachable from a common point o.',
      detailedAnswer: [
        'Directly density-reachable requires p ∈ N_{Eps}(q) and |N_{Eps}(q)| ≥ MinPts. Density-reachable allows a chain p_{1} = q, …, p_{n} = p, where each step is directly density-reachable.',
        'Two border points may not be reachable from each other, yet both can be reachable from one core point. Density-connectivity captures this, and a DBSCAN cluster is a maximal set of density-connected points.',
      ],
    },
    {
      id: 'c8-w18', format: 'explain', topic: 'Elbow method',
      prompt: 'Explain the elbow method for choosing the number of clusters.',
      shortAnswer: 'Plot within-cluster variance against the number of clusters and pick the turning point, where adding clusters stops helping much.',
      detailedAnswer: ['More clusters always reduce within-cluster variance, but once natural groups are found, extra clusters only split cohesive clusters and give small reductions. In the K-Means example, the curve drops steeply to k = 3 and then flattens, so k = 3 is chosen.'],
    },
    {
      id: 'c8-w19', format: 'scenario', topic: 'K-Means',
      prompt: 'Run K-Means with K = 2 on the points 1, 3, 8, 10, 12, starting from centroids 1 and 3. Give the final clusters, centroids, and SSE.',
      shortAnswer: 'Clusters {1, 3} and {8, 10, 12}, centroids 2 and 10, SSE = 10.',
      detailedAnswer: [
        'Iteration 1: 8, 10, and 12 are closer to 3, giving {1} and {3, 8, 10, 12}. Centroids become 1 and 33 / 4 = 8.25.',
        'Iteration 2: 3 is 2 from 1 but 5.25 from 8.25, so it moves. Clusters {1, 3} and {8, 10, 12}, centroids 2 and 10. Iteration 3 changes nothing.',
        'SSE = (1 − 2)^{2} + (3 − 2)^{2} + (8 − 10)^{2} + (10 − 10)^{2} + (12 − 10)^{2} = 1 + 1 + 4 + 0 + 4 = 10.',
      ],
    },
    {
      id: 'c8-w20', format: 'scenario', topic: 'Linkage',
      prompt: 'Clusters {2, 4} and {7, 11} lie on a line. Calculate the single link, complete link, average link, and centroid link distances.',
      shortAnswer: 'Single 3, complete 9, average 6, centroid 6.',
      detailedAnswer: [
        'Pairwise distances: 2 to 7 is 5, 2 to 11 is 9, 4 to 7 is 3, 4 to 11 is 7.',
        'Single link = min = 3. Complete link = max = 9. Average link = (5 + 9 + 3 + 7) / 4 = 6. The centroids are 3 and 9, so centroid link = 6.',
      ],
    },
    {
      id: 'c8-w21', format: 'scenario', topic: 'DBSCAN',
      prompt: 'Points 1, 2, 3, 5, 6, 7, 12 lie on a line, with Eps = 1 and MinPts = 3 (a neighborhood includes the point itself). Classify each point and give the clusters.',
      shortAnswer: 'Cores 2 and 6. Borders 1, 3, 5, 7. Noise 12. Clusters {1, 2, 3} and {5, 6, 7}.',
      detailedAnswer: [
        'N(2) = {1, 2, 3} and N(6) = {5, 6, 7} each hold 3 points, so 2 and 6 are core points. Points 1, 3, 5, and 7 have only 2 points in their neighborhoods, but each lies within Eps of a core point, so they are border points.',
        'Point 12 has only itself in its neighborhood and is not near any core point, so it is noise. Points 3 and 5 are 2 apart, so the two clusters do not connect.',
      ],
    },
    {
      id: 'c8-w22', format: 'scenario', topic: 'Number of clusters',
      prompt: 'A data set has 50 points. Use the empirical rule to estimate the number of clusters and the points per cluster.',
      shortAnswer: 'k ≈ √(50 / 2) = 5 clusters, with about √100 = 10 points each.',
      detailedAnswer: ['The rule k ≈ √(n / 2) gives 5. Each cluster then holds about √(2n) = 10 points, and 5 × 10 = 50, which checks out. The elbow method can then confirm or refine this estimate.'],
    },
    {
      id: 'c8-w23', format: 'scenario', topic: 'Choosing a method',
      prompt: 'Choose a suitable method for each case: (a) customer records with only categorical attributes, (b) spatial data with irregular shapes and noise, (c) a need to view groupings at several levels of detail.',
      shortAnswer: '(a) K-Modes. (b) DBSCAN. (c) Hierarchical clustering with a dendrogram.',
      detailedAnswer: ['K-Modes uses modes and mismatch counts, avoiding binary conversion that raises dimensionality. DBSCAN finds arbitrary shapes and labels noise, though Eps and MinPts must be chosen carefully. A dendrogram can be cut at different levels to give coarser or finer clusterings.'],
    },
  ],
}

export default chapter
