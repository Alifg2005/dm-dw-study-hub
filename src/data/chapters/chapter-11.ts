import type { Chapter } from '../../types/chapter'

const chapter: Chapter = {
  meta: {
    number: 11,
    slug: 'chapter-11',
    title: 'Outlier Detection',
    description:
      'Outliers versus noise and novelty, global, contextual, and collective outliers, detection method categories, boxplots, and histogram-based scores.',
  },

  overview: [
    '**Outlier detection** (also called anomaly detection) identifies data points that behave very differently from what is expected. Most credit card transactions follow normal spending patterns, but a transaction with an unusually large amount, or two transactions ten minutes apart at locations hundreds of kilometers away, deserves a closer look.',
    'The chapter first sets out the basic concepts: what outliers are, how they differ from noise and novelties, and the three types of outliers. It then classifies detection methods and introduces **statistical approaches**, both parametric and nonparametric, with the boxplot and histogram methods as worked tools.',
  ],

  objectives: [
    'Define an outlier and outlier detection, and name typical applications.',
    'Distinguish outlier detection from clustering, from noise, and from novelty detection.',
    'Describe global, contextual, and collective outliers, with examples.',
    'Separate contextual attributes from behavioral attributes.',
    'Relate global, local, and contextual outliers to one another.',
    'Classify detection methods by label availability and by detection approach.',
    'Contrast parametric and nonparametric statistical methods.',
    'Apply the boxplot (IQR) rule and compute histogram-based outlier scores.',
  ],

  keyConcepts: [
    { term: 'Different from expected', summary: 'An outlier does not follow the usual patterns or behavior in the data.' },
    { term: 'Outliers may matter', summary: 'Noise is random and unimportant, while outliers may reveal events, errors, or changes that need investigation.' },
    { term: 'Context changes meaning', summary: 'The same value can be normal in one context and unusual in another.' },
    { term: 'Groups can be unusual', summary: 'Collective outliers are normal individually but unusual together.' },
    { term: 'Low probability means suspicious', summary: 'Statistical methods flag points that are unlikely under the data distribution.' },
  ],

  definitions: [
    { term: 'Outlier', definition: 'A data point that is significantly different from most other points in a data set and does not follow the usual patterns.' },
    { term: 'Outlier detection (anomaly detection)', definition: 'Identifying data points that behave very differently from what is expected.' },
    { term: 'Noise', definition: 'Small, random variations or errors in data that do not represent meaningful patterns.' },
    { term: 'Novelty detection', definition: 'Identifying new patterns or behaviors that were not previously observed. Confirmed novelties may become part of normal behavior.' },
    { term: 'Global outlier', definition: 'A point that differs significantly from most other points in the entire data set, found by comparing it with the overall distribution.' },
    { term: 'Contextual (conditional) outlier', definition: 'A point that is unusual within a specific context, such as a time or location.' },
    { term: 'Local outlier', definition: 'A point that differs significantly from its nearby points, its local neighborhood.' },
    { term: 'Collective outlier', definition: 'A group of related points that together show an unusual pattern, although each may look normal on its own.' },
    { term: 'Contextual attributes', definition: 'Attributes that define the conditions under which a point is observed, such as date, season, or location.' },
    { term: 'Behavioral attributes', definition: 'Attributes examined to decide whether a point is unusual, such as temperature, humidity, or air pressure.' },
    { term: 'Parametric method', definition: 'A statistical method that assumes a specific distribution, estimates its parameters, and flags observations unlikely under it.' },
    { term: 'Nonparametric method', definition: 'A statistical method that assumes no specific distribution and estimates it, or finds unusual values, directly from the data.' },
    { term: 'Interquartile range (IQR)', definition: 'IQR = Q3 − Q1, the spread of the middle 50% of the data.' },
  ],

  sections: [
    {
      id: 'basic-concepts',
      title: 'Outliers and outlier detection',
      blocks: [
        {
          type: 'paragraph',
          text: 'An **outlier** is a data point that is significantly different from most other points in a data set. It does not follow the usual patterns or behavior observed in the data. **Outlier detection**, or anomaly detection, identifies such points.',
        },
        {
          type: 'list',
          title: 'Outliers may occur because of',
          items: [
            'Unusual events or behaviors.',
            'Measurement or data entry errors.',
            'Unexpected changes in the process generating the data.',
          ],
        },
        {
          type: 'paragraph',
          text: '**Applications:** fraud detection, healthcare, cybersecurity, equipment monitoring, and surveillance.',
        },
        {
          type: 'table',
          table: {
            caption: 'Two highly related but different tasks',
            headers: ['Aspect', 'Clustering', 'Outlier detection'],
            rows: [
              ['Purpose', 'Finds groups of similar data points', 'Finds data points that are unusually different'],
              ['Focus', 'Common patterns in the data', 'Unusual or exceptional patterns'],
              ['Student example', 'Groups students with similar study habits and exam performance', 'Finds a student who studies very little yet scores exceptionally high'],
            ],
          },
        },
        {
          type: 'callout',
          tone: 'key',
          text: 'Both tasks analyze patterns in data, so the same data set, such as study hours and exam scores, can be analyzed for either purpose.',
        },
      ],
    },
    {
      id: 'noise-novelty',
      title: 'Outliers versus noise and novelties',
      blocks: [
        {
          type: 'table',
          table: {
            caption: 'Outliers versus noise',
            headers: ['Aspect', 'Noise', 'Outlier'],
            rows: [
              ['Meaning', 'Small, random variations or errors with no meaningful pattern', 'Points that differ significantly from normal patterns'],
              ['Example', 'Daily coffee varies slightly between 2 and 3 cups', 'Someone who normally drinks 2 cups suddenly drinks 15'],
              ['Importance', 'Usually random and unimportant', 'May reveal important events, errors, or changes that need investigation'],
            ],
          },
        },
        {
          type: 'table',
          table: {
            caption: 'Outlier detection versus novelty detection',
            headers: ['Aspect', 'Outlier detection', 'Novelty detection'],
            rows: [
              ['Identifies', 'Points that differ significantly from normal patterns', 'New patterns or behaviors not previously observed'],
              ['Example', 'An unusually large credit card transaction', 'A new topic becoming popular on social media'],
              ['Afterward', 'Treated as unusual observations that may need investigation', 'May become part of normal behavior once confirmed'],
            ],
          },
        },
      ],
    },
    {
      id: 'global-contextual',
      title: 'Global and contextual outliers',
      blocks: [
        {
          type: 'paragraph',
          text: 'There are three types of outliers: **global**, **contextual** (or conditional), and **collective**.',
        },
        {
          type: 'paragraph',
          text: 'A **global outlier** differs significantly from most other points in the entire data set. It is found by comparing the point with the overall distribution, and it is the simplest and most common type considered in basic detection methods. In a scatter of points, it is a point lying far from the main mass.',
        },
        {
          type: 'list',
          title: 'Detecting global outliers',
          items: [
            'Measure how much a point differs from normal behavior. The right measure depends on the application and the type of data.',
            '**Network intrusion detection:** unusually high network traffic, or an unexpected number of login attempts.',
            '**Financial transaction monitoring:** transactions with unusually large amounts, or unexpected trading activity.',
          ],
        },
        {
          type: 'paragraph',
          text: 'A **contextual outlier** is unusual within a specific context. Whether a point is an outlier depends on the context in which it occurs: the same value may be normal in one context and unusual in another. In Toronto, 30°C is normal in summer but highly unusual in winter. The temperature is the same, but its interpretation changes with the season.',
        },
        {
          type: 'table',
          table: {
            caption: 'Two kinds of attributes',
            headers: ['Aspect', 'Contextual attributes', 'Behavioral attributes'],
            rows: [
              ['Purpose', 'Define the context', 'Describe what we evaluate'],
              ['Question', 'Under what conditions?', 'What value or behavior?'],
              ['Examples', 'Date, season, location', 'Temperature, humidity, air pressure'],
            ],
          },
        },
        {
          type: 'paragraph',
          text: 'A contextual outlier is identified by examining **behavioral attributes within a specific context**.',
        },
        {
          type: 'table',
          table: {
            caption: 'Global, local, and contextual outliers',
            headers: ['Type', 'Differs significantly from'],
            rows: [
              ['**Global**', 'The entire data set'],
              ['**Local**', 'Its nearby points (its local neighborhood)'],
              ['**Contextual**', 'What is usual under specific conditions, such as time or location'],
            ],
          },
        },
        {
          type: 'callout',
          tone: 'key',
          title: 'How they relate',
          text: 'Local outliers can be seen as a type of contextual outlier where the context is the local neighborhood. Global outlier detection can be seen as a special case where no specific context is considered.',
        },
        {
          type: 'paragraph',
          text: 'Contextual outlier analysis gives users **flexibility**, letting them find unusual points under different contexts. Its quality depends on **choosing relevant contextual attributes**, and on **measuring how much behavioral attributes differ from expected values** within that context.',
        },
      ],
    },
    {
      id: 'collective',
      title: 'Collective outliers',
      blocks: [
        {
          type: 'paragraph',
          text: 'A **collective outlier** is a group of related data points that, together, show an unusual pattern. Individual points may appear normal, but their collective behavior is unusual. Detecting them requires examining the relationships or patterns among multiple points.',
        },
        {
          type: 'paragraph',
          text: '**Student absences:** one student absent through illness is normal, but an unusually large number of students absent on the same day may indicate an outbreak of illness.',
        },
        {
          type: 'table',
          table: {
            caption: 'Applications of collective outliers',
            headers: ['Domain', 'Single item', 'Collective pattern'],
            rows: [
              ['Network security: Denial-of-Service (DoS) attacks', 'A single network request is usually normal', 'An unusually large number of requests in a short period may indicate a DoS attack'],
              ['Financial markets: suspicious trading', 'A single stock transaction may appear normal', 'Repeated transactions between the same parties in a short period may indicate market manipulation'],
            ],
          },
        },
        {
          type: 'callout',
          tone: 'key',
          text: 'Detecting collective outliers requires understanding how data points are related, using measures such as distance or similarity.',
        },
      ],
    },
    {
      id: 'method-categories',
      title: 'Categories of detection methods',
      blocks: [
        {
          type: 'paragraph',
          text: 'Outlier detection methods can be classified in two ways: by the **availability of labeled data**, and by the **detection approach**.',
        },
        {
          type: 'table',
          table: {
            caption: 'By availability of labeled data',
            headers: ['Category', 'Labels used', 'Key points'],
            rows: [
              ['**Supervised**', 'Labeled examples of both normal data and outliers', 'Outliers are rare, so data sets are imbalanced. Incorrect predictions may cause false alarms (false positives).'],
              ['**Semi-supervised**', 'A limited amount, often only normal observations', 'Learns what normal behavior looks like and flags observations that differ significantly from it.'],
              ['**Unsupervised**', 'None', 'Finds outliers from patterns in the data, assuming most observations are normal.'],
            ],
          },
        },
        {
          type: 'table',
          table: {
            caption: 'By detection approach',
            headers: ['Approach', 'Flags points that'],
            rows: [
              ['**Statistical**', 'Are unlikely under an assumed or estimated data distribution'],
              ['**Proximity-based**', 'Are far from other points, or have few nearby neighbors'],
              ['**Reconstruction-based**', 'A model recreates poorly from the original data'],
            ],
          },
        },
      ],
    },
    {
      id: 'statistical',
      title: 'Statistical approaches: boxplots and histograms',
      blocks: [
        {
          type: 'paragraph',
          text: 'Statistical methods use the **distribution of the data** to identify unusual observations. Points with a **low probability** of occurring are potential outliers.',
        },
        {
          type: 'table',
          table: {
            caption: 'Parametric versus nonparametric methods',
            headers: ['Aspect', 'Parametric', 'Nonparametric'],
            rows: [
              ['Assumption', 'Data follows a specific distribution, such as the normal distribution', 'No specific distribution is assumed'],
              ['Process', 'Estimate parameters (such as mean and standard deviation), then flag observations unlikely under the estimated distribution', 'Estimate the distribution, or find unusual values, directly from the data'],
              ['Example', 'Normal distribution with estimated mean and standard deviation', 'Histogram-based outlier detection'],
            ],
          },
        },
        {
          type: 'list',
          title: 'A boxplot summarizes numerical data using',
          items: [
            '**Q1** (first quartile): 25% of values fall below this point.',
            '**Median** (Q2): the middle value.',
            '**Q3** (third quartile): 75% of values fall below this point.',
            '**Whiskers:** extend to the smallest and largest values that are not considered outliers. Points beyond them are drawn individually as outliers.',
          ],
        },
        { type: 'formula', label: 'Interquartile range', expression: 'IQR = Q3 − Q1', note: 'The spread of the middle 50% of the data.' },
        { type: 'formula', label: 'Outlier boundaries', expression: 'Lower = Q1 − 1.5 × IQR;  Upper = Q3 + 1.5 × IQR', note: 'Values outside these boundaries are potential outliers.' },
        {
          type: 'paragraph',
          text: 'A **histogram** divides numerical data into intervals (bins) and shows how often values fall in each. **Histogram-based detection** uses these frequencies: points in low-frequency bins are more likely to be outliers.',
        },
        { type: 'formula', label: 'Histogram outlier score', expression: 'OutlierScore = 1 / Probability of the bin', note: 'A higher score means a more unusual observation.' },
        {
          type: 'table',
          table: {
            caption: 'Amount per transaction (bins in thousands of dollars)',
            headers: ['Bin', '0 to 1', '1 to 2', '2 to 3', '3 to 4', '4 to 5'],
            rows: [['Share of transactions', '60%', '20%', '10%', '6.7%', '3.1%']],
          },
        },
        {
          type: 'paragraph',
          text: 'A $385 transaction falls in the 60% bin, giving a score of 1 / 0.60 = 1.67. A $7,500 transaction falls in a bin holding only 0.2% of transactions, giving 1 / 0.002 = 500, so it is far more unusual.',
        },
        {
          type: 'callout',
          tone: 'supplement',
          text: 'The five plotted bins add up to 99.8%. The remaining 0.2% lies above $5,000, which is the bin containing the $7,500 transaction.',
        },
      ],
    },
  ],

  comparisons: [
    {
      id: 'outlier-types',
      title: 'The three types of outliers',
      table: {
        headers: ['Aspect', 'Global', 'Contextual', 'Collective'],
        rows: [
          ['Unit', 'One point', 'One point in a context', 'A group of related points'],
          ['Compared with', 'The whole data set', 'Expected behavior in that context', 'Normal relationships among points'],
          ['Example', 'An unusually large transaction', '30°C in a Toronto winter', 'Many students absent on the same day'],
          ['Requires', 'A measure of difference from normal behavior', 'Relevant contextual attributes', 'Measures of how points relate, such as distance or similarity'],
        ],
      },
    },
    {
      id: 'outlier-noise-novelty',
      title: 'Outliers, noise, and novelties',
      table: {
        headers: ['Aspect', 'Outlier', 'Noise', 'Novelty'],
        rows: [
          ['Nature', 'Significant departure from normal patterns', 'Small, random variation', 'A new, previously unseen pattern'],
          ['Importance', 'May need investigation', 'Usually unimportant', 'May become normal once confirmed'],
          ['Example', '15 cups of coffee instead of 2', '2 to 3 cups day to day', 'A new trending topic'],
        ],
      },
    },
    {
      id: 'label-availability',
      title: 'Supervised, semi-supervised, and unsupervised detection',
      table: {
        headers: ['Aspect', 'Supervised', 'Semi-supervised', 'Unsupervised'],
        rows: [
          ['Training labels', 'Normal and outlier examples', 'Limited, often only normal', 'None'],
          ['Idea', 'Train a model on both classes', 'Learn normal behavior, flag departures', 'Use patterns, assuming most data is normal'],
          ['Challenge', 'Rare outliers give imbalanced data; false alarms', 'Needs representative normal data', 'Relies on the majority being normal'],
        ],
      },
    },
    {
      id: 'clustering-outliers',
      title: 'Clustering versus outlier detection',
      table: {
        headers: ['Aspect', 'Clustering', 'Outlier detection'],
        rows: [
          ['Purpose', 'Find groups of similar points', 'Find unusually different points'],
          ['Focus', 'Common patterns', 'Exceptional patterns'],
        ],
      },
    },
  ],

  examples: [
    {
      id: 'c11-ex-boxplot',
      title: 'Boxplot rule for transaction amounts',
      scenario: 'Daily transaction amounts have Q1 = $40 and Q3 = $100. Check $180, $250, and $5.',
      steps: [
        'IQR = Q3 − Q1 = 100 − 40 = 60.',
        'Lower boundary = 40 − 1.5 × 60 = 40 − 90 = −50.',
        'Upper boundary = 100 + 1.5 × 60 = 100 + 90 = 190.',
        '$180 and $5 lie inside [−50, 190]. $250 lies above 190.',
      ],
      result: 'Only $250 is a potential outlier.',
    },
    {
      id: 'c11-ex-histogram',
      title: 'Histogram-based outlier scores',
      scenario: 'Use the transaction histogram (bins in thousands of dollars) to score several amounts.',
      table: {
        headers: ['Amount', 'Bin probability', 'Outlier score'],
        rows: [
          ['$385', '60%', '1 / 0.60 = 1.67'],
          ['$1,500', '20%', '1 / 0.20 = 5'],
          ['$3,500', '6.7%', '1 / 0.067 = 14.93'],
          ['$4,200', '3.1%', '1 / 0.031 = 32.26'],
          ['$7,500', '0.2%', '1 / 0.002 = 500'],
        ],
      },
      steps: [
        'Find the bin each amount falls in, and read the bin\'s probability.',
        'Take the inverse of that probability.',
        'Rank the amounts by score: the higher the score, the more unusual the amount.',
      ],
      result: 'The $7,500 transaction is by far the most unusual, with a score of 500.',
    },
    {
      id: 'c11-ex-context',
      title: 'Contextual outlier: temperature in Toronto',
      scenario: 'Two readings of 30°C are recorded in Toronto, one in July and one in January.',
      steps: [
        'Contextual attribute: the season (or date). Behavioral attribute: the temperature.',
        'In the summer context, 30°C matches expected values.',
        'In the winter context, 30°C differs greatly from expected values.',
      ],
      result: 'Only the January reading is a contextual outlier, although the value is identical.',
    },
  ],

  takeaways: [
    'An outlier differs significantly from most other points. Causes include unusual events, errors, and process changes.',
    'Clustering finds common patterns, while outlier detection finds exceptional ones, on the same data if needed.',
    'Noise is random and unimportant. Outliers may reveal something that needs investigation. Novelties may become normal.',
    'Global outliers differ from the whole data set, contextual outliers from what is usual in their context, and collective outliers as a group.',
    'Contextual detection examines behavioral attributes within a context defined by contextual attributes.',
    'Local outliers are contextual outliers whose context is the neighborhood. Global detection uses no context.',
    'Methods are supervised, semi-supervised, or unsupervised, and statistical, proximity-based, or reconstruction-based.',
    'Parametric methods assume a distribution. Nonparametric methods, such as histograms, do not.',
    'Boxplot rule: outside Q1 − 1.5 × IQR or Q3 + 1.5 × IQR. Histogram score: 1 / bin probability.',
  ],

  examNotes: [
    'For each outlier type, have one example ready: a large transaction, 30°C in winter, and mass absences or a DoS attack.',
    'When identifying a contextual outlier, name the contextual attribute and the behavioral attribute separately.',
    'Do not confuse noise (small and random) with outliers (significant and possibly meaningful).',
    'Remember the main challenge of supervised detection: outliers are rare, so the data is imbalanced.',
    'Practice the boxplot rule step by step: IQR first, then both boundaries, then compare each value.',
    'For histogram scores, convert percentages to proportions before inverting: 0.2% is 0.002.',
  ],

  mcqs: [
    {
      id: 'c11-q1', topic: 'Outliers', difficulty: 'easy', skill: 'definition',
      question: 'What is an outlier?',
      options: ['A data point significantly different from most other points in the data set', 'Any data point with a missing value', 'The most frequent value in a data set', 'The center of a cluster'],
      correctIndex: 0,
      explanation: 'An outlier does not follow the usual patterns or behavior observed in the data.',
    },
    {
      id: 'c11-q2', topic: 'Clustering versus outlier detection', difficulty: 'easy', skill: 'comparison',
      question: 'How does the purpose of outlier detection differ from that of clustering?',
      options: ['It finds unusually different points rather than groups of similar points', 'It needs labeled data, while clustering does not', 'It works only on categorical data', 'It always produces exactly two groups'],
      correctIndex: 0,
      explanation: 'Clustering focuses on common patterns, and outlier detection on unusual or exceptional ones. Both can analyze the same data set.',
    },
    {
      id: 'c11-q3', topic: 'Noise', difficulty: 'medium', skill: 'scenario',
      question: 'A person\'s daily coffee consumption varies between 2 and 3 cups. How should this variation be treated?',
      options: ['As noise: small, random, and unimportant', 'As a global outlier', 'As a collective outlier', 'As a novelty that will become normal'],
      correctIndex: 0,
      explanation: 'Noise is small random variation with no meaningful pattern. A sudden jump to 15 cups would be an outlier.',
    },
    {
      id: 'c11-q4', topic: 'Novelty detection', difficulty: 'medium', skill: 'comparison',
      question: 'A new topic suddenly becomes popular on social media and later stays popular. Which task describes detecting it?',
      options: ['Novelty detection, since the pattern may become part of normal behavior once confirmed', 'Noise removal, since it is a random variation', 'Global outlier detection, since it must be an error', 'Clustering, since it groups similar users'],
      correctIndex: 0,
      explanation: 'Novelty detection identifies new, previously unseen patterns. Unlike outliers, confirmed novelties can become normal.',
    },
    {
      id: 'c11-q5', topic: 'Causes of outliers', difficulty: 'easy', skill: 'scenario',
      question: 'A temperature sensor records 999°C because of a wiring fault. What cause of outliers does this illustrate?',
      options: ['A measurement or data entry error', 'An unusual but genuine event', 'A change in the data-generating process', 'A contextual attribute'],
      correctIndex: 0,
      explanation: 'Outliers can come from unusual events, measurement or data entry errors, or unexpected process changes. A wiring fault is a measurement error.',
    },
    {
      id: 'c11-q6', topic: 'Global outliers', difficulty: 'easy', skill: 'definition',
      question: 'How is a global outlier identified?',
      options: ['By comparing the point with the overall data distribution', 'By comparing it only with points recorded in the same season', 'By examining a group of related points together', 'By training on new, unseen patterns'],
      correctIndex: 0,
      explanation: 'A global outlier differs significantly from most points in the entire data set. It is the simplest and most common type.',
    },
    {
      id: 'c11-q7', topic: 'Contextual outliers', difficulty: 'medium', skill: 'scenario',
      question: 'A temperature of 30°C is recorded in Toronto in January. What type of outlier is it?',
      options: ['Contextual', 'Collective', 'Noise', 'None, because 30°C occurs in summer'],
      correctIndex: 0,
      explanation: 'The same value is normal in summer but highly unusual in winter. Whether it is an outlier depends on the context.',
    },
    {
      id: 'c11-q8', topic: 'Attributes', difficulty: 'medium', skill: 'concept',
      question: 'When detecting unusual air pressure readings by location and date, which are the behavioral attributes?',
      options: ['Air pressure', 'Location and date', 'Location only', 'Date only'],
      correctIndex: 0,
      explanation: 'Contextual attributes, such as location and date, define the conditions. Behavioral attributes, such as air pressure, are what we evaluate.',
    },
    {
      id: 'c11-q9', topic: 'Local outliers', difficulty: 'hard', skill: 'analysis',
      question: 'How do local outliers relate to contextual outliers?',
      options: ['A local outlier is a contextual outlier whose context is the local neighborhood', 'Local outliers are a special case of collective outliers', 'Local outliers are global outliers measured in a subspace', 'They are unrelated, since local outliers need labels'],
      correctIndex: 0,
      explanation: 'Local outliers differ from their nearby points, so the neighborhood acts as the context. Global detection is the special case with no context.',
    },
    {
      id: 'c11-q10', topic: 'Collective outliers', difficulty: 'medium', skill: 'scenario',
      question: 'An unusually large number of students are absent on the same day, each with a normal reason. What type of outlier does the group form?',
      options: ['Collective', 'Global', 'Contextual', 'Noise'],
      correctIndex: 0,
      explanation: 'Each absence looks normal, but together they show an unusual pattern, which may indicate an outbreak of illness.',
    },
    {
      id: 'c11-q11', topic: 'Collective outliers', difficulty: 'hard', skill: 'analysis',
      question: 'Why would a Denial-of-Service attack be missed by checking each network request on its own?',
      options: ['Each request looks normal; the anomaly is only in the many requests within a short period', 'Each request is a global outlier that gets filtered out', 'Network data has no contextual attributes', 'Requests cannot be compared by distance or similarity'],
      correctIndex: 0,
      explanation: 'A DoS attack is a collective outlier. It is detected by examining requests together and how they relate.',
    },
    {
      id: 'c11-q12', topic: 'Contextual outliers', difficulty: 'medium', skill: 'concept',
      question: 'The quality of contextual outlier detection depends mainly on which two things?',
      options: ['Choosing relevant contextual attributes, and measuring how far behavioral attributes are from expected values', 'Having many labeled outliers, and using a high learning rate', 'Choosing the number of clusters, and the initial centroids', 'Removing all noise, and normalizing every attribute'],
      correctIndex: 0,
      explanation: 'The context must be relevant, and the behavioral values must be compared with what is expected within that context.',
    },
    {
      id: 'c11-q13', topic: 'Supervised methods', difficulty: 'easy', skill: 'comparison',
      question: 'Which method category trains on labeled examples of both normal data and outliers?',
      options: ['Supervised', 'Semi-supervised', 'Unsupervised', 'Nonparametric'],
      correctIndex: 0,
      explanation: 'Semi-supervised methods use limited labels, often only normal data. Unsupervised methods use no labels.',
    },
    {
      id: 'c11-q14', topic: 'Supervised methods', difficulty: 'medium', skill: 'analysis',
      question: 'What is a major challenge for supervised outlier detection?',
      options: ['Outliers are rare, so the training data is imbalanced', 'Normal data is never available', 'It cannot use any labels', 'It assumes every observation is an outlier'],
      correctIndex: 0,
      explanation: 'Rare outliers give imbalanced data sets, and incorrect predictions may cause false alarms (false positives).',
    },
    {
      id: 'c11-q15', topic: 'Semi-supervised methods', difficulty: 'medium', skill: 'scenario',
      question: 'A bank has many transactions confirmed as legitimate but almost no confirmed frauds. Which approach fits?',
      options: ['Semi-supervised: learn normal behavior and flag significant departures', 'Supervised: train on balanced fraud and normal labels', 'Clustering into exactly two groups', 'Novelty detection only'],
      correctIndex: 0,
      explanation: 'Semi-supervised methods use limited labeled data, often only normal observations, to learn what normal looks like.',
    },
    {
      id: 'c11-q16', topic: 'Detection approaches', difficulty: 'medium', skill: 'comparison',
      question: 'Which approach flags points that a model recreates poorly from the original data?',
      options: ['Reconstruction-based', 'Proximity-based', 'Statistical', 'Contextual'],
      correctIndex: 0,
      explanation: 'Statistical methods use low probability under a distribution, and proximity-based methods use distance from other points or few neighbors.',
    },
    {
      id: 'c11-q17', topic: 'Statistical approaches', difficulty: 'medium', skill: 'comparison',
      question: 'Why is histogram-based outlier detection classed as nonparametric?',
      options: ['It estimates the distribution from the data without assuming a specific one', 'It assumes the data are normally distributed', 'It estimates a mean and standard deviation first', 'It needs labeled outliers'],
      correctIndex: 0,
      explanation: 'Parametric methods assume a distribution, such as the normal, and estimate its parameters. Nonparametric methods do not.',
    },
    {
      id: 'c11-q18', topic: 'Boxplot', difficulty: 'easy', skill: 'technical',
      question: 'Q1 = 12 and Q3 = 30. What is the IQR?',
      options: ['18', '42', '21', '27'],
      correctIndex: 0,
      explanation: 'IQR = Q3 − Q1 = 30 − 12 = 18. It measures the spread of the middle 50% of the data.',
    },
    {
      id: 'c11-q19', topic: 'Boxplot', difficulty: 'hard', skill: 'technical',
      question: 'Q1 = 20 and Q3 = 50. Which value is a potential outlier under the boxplot rule?',
      options: ['100', '90', '−20', '55'],
      correctIndex: 0,
      explanation: 'IQR = 30, so the boundaries are 20 − 45 = −25 and 50 + 45 = 95. Only 100 lies outside.',
    },
    {
      id: 'c11-q20', topic: 'Histogram method', difficulty: 'hard', skill: 'technical',
      question: 'A transaction falls in a bin containing 4% of all transactions. What is its histogram-based outlier score?',
      options: ['25', '4', '0.04', '96'],
      correctIndex: 0,
      explanation: 'Score = 1 / probability = 1 / 0.04 = 25. A lower bin probability gives a higher, more unusual score.',
    },
  ],

  written: [
    {
      id: 'c11-w1', format: 'short', topic: 'Outlier detection',
      prompt: 'What does outlier detection do, and where is it applied?',
      shortAnswer: 'It identifies data points that behave very differently from what is expected. Applications include fraud detection, healthcare, cybersecurity, equipment monitoring, and surveillance.',
      detailedAnswer: ['Most credit card transactions follow normal patterns. An unusually large amount, or two transactions ten minutes apart at places hundreds of kilometers away, is the kind of behavior outlier detection should flag.'],
    },
    {
      id: 'c11-w2', format: 'short', topic: 'Causes',
      prompt: 'Give three reasons why outliers occur.',
      shortAnswer: 'Unusual events or behaviors, measurement or data entry errors, and unexpected changes in the process generating the data.',
      detailedAnswer: ['This is why outliers need investigation rather than automatic deletion: some are errors to fix, while others reveal real events or changes.'],
    },
    {
      id: 'c11-w3', format: 'definition', topic: 'Contextual outliers',
      prompt: 'Define a **contextual (conditional) outlier**.',
      shortAnswer: 'A point that is unusual within a specific context, so the same value may be normal in one context and unusual in another.',
      detailedAnswer: ['It is found by examining behavioral attributes, such as temperature, within a context defined by contextual attributes, such as season. 30°C in a Toronto winter is the standard example.'],
    },
    {
      id: 'c11-w4', format: 'definition', topic: 'Collective outliers',
      prompt: 'Define a **collective outlier**.',
      shortAnswer: 'A group of related data points that together show an unusual pattern, even though each point may look normal on its own.',
      detailedAnswer: ['Detection requires examining relationships among points, using measures such as distance or similarity. Examples are mass student absences, DoS attacks, and repeated trades between the same parties.'],
    },
    {
      id: 'c11-w5', format: 'definition', topic: 'Boxplot',
      prompt: 'Define the **interquartile range (IQR)** and the boxplot outlier boundaries.',
      shortAnswer: 'IQR = Q3 − Q1. Lower boundary Q1 − 1.5 × IQR, upper boundary Q3 + 1.5 × IQR.',
      detailedAnswer: ['The IQR measures the spread of the middle 50% of the data. Values outside the boundaries are potential outliers, and the whiskers extend to the most extreme values that are not.'],
    },
    {
      id: 'c11-w6', format: 'matching', topic: 'Outlier types',
      prompt: 'Match each outlier type with an example.',
      pairs: [
        { term: 'Global outlier', definition: 'A transaction far larger than almost all others' },
        { term: 'Contextual outlier', definition: '30°C recorded in a Toronto winter' },
        { term: 'Collective outlier', definition: 'A burst of normal-looking requests forming a DoS attack' },
        { term: 'Local outlier', definition: 'A point far from its own neighbors, though not from the whole data set' },
      ],
      shortAnswer: 'Global: huge transaction. Contextual: 30°C in winter. Collective: DoS burst. Local: far from its neighbors.',
      detailedAnswer: ['Local outliers are a kind of contextual outlier where the context is the local neighborhood.'],
    },
    {
      id: 'c11-w7', format: 'matching', topic: 'Detection approaches',
      prompt: 'Match each detection approach with the points it flags.',
      pairs: [
        { term: 'Statistical', definition: 'Points unlikely under an assumed or estimated distribution' },
        { term: 'Proximity-based', definition: 'Points far from others, or with few nearby neighbors' },
        { term: 'Reconstruction-based', definition: 'Points a model recreates poorly' },
      ],
      shortAnswer: 'Statistical: low probability. Proximity-based: far or few neighbors. Reconstruction-based: poorly recreated.',
      detailedAnswer: ['These describe the detection approach. Methods are also classified by label availability: supervised, semi-supervised, or unsupervised.'],
    },
    {
      id: 'c11-w8', format: 'matching', topic: 'Label availability',
      prompt: 'Match each method category with its use of labels.',
      pairs: [
        { term: 'Supervised', definition: 'Labeled examples of both normal data and outliers' },
        { term: 'Semi-supervised', definition: 'Limited labels, often only normal observations' },
        { term: 'Unsupervised', definition: 'No labels, assuming most observations are normal' },
      ],
      shortAnswer: 'Supervised: both classes labeled. Semi-supervised: limited, often normal only. Unsupervised: no labels.',
      detailedAnswer: ['Supervised methods face imbalanced data and false alarms. Semi-supervised methods learn normal behavior and flag significant departures.'],
    },
    {
      id: 'c11-w9', format: 'compare', topic: 'Noise',
      prompt: 'Compare **outliers** and **noise**.',
      shortAnswer: 'Noise is small, random, and unimportant. Outliers differ significantly from normal patterns and may reveal events, errors, or changes.',
      detailedAnswer: ['Coffee varying between 2 and 3 cups is noise. A person who normally drinks 2 cups suddenly drinking 15 is an outlier worth investigating.'],
      answerTable: {
        headers: ['Aspect', 'Noise', 'Outlier'],
        rows: [
          ['Size of deviation', 'Small', 'Significant'],
          ['Pattern', 'Random', 'Departs from normal patterns'],
          ['Importance', 'Usually unimportant', 'May need investigation'],
          ['Example', '2 to 3 cups of coffee', '15 cups of coffee'],
        ],
      },
    },
    {
      id: 'c11-w10', format: 'compare', topic: 'Novelty detection',
      prompt: 'Compare **outlier detection** and **novelty detection**.',
      shortAnswer: 'Outlier detection finds points that differ significantly from normal patterns. Novelty detection finds new patterns that may become normal once confirmed.',
      detailedAnswer: ['An unusually large card transaction is an outlier to investigate. A new topic trending on social media is a novelty that may become part of normal behavior.'],
      answerTable: {
        headers: ['Aspect', 'Outlier detection', 'Novelty detection'],
        rows: [
          ['Finds', 'Significant departures', 'New, unseen patterns'],
          ['Example', 'Large card transaction', 'New trending topic'],
          ['Afterward', 'Investigate', 'May become normal'],
        ],
      },
    },
    {
      id: 'c11-w11', format: 'compare', topic: 'Attributes',
      prompt: 'Compare **contextual** and **behavioral** attributes.',
      shortAnswer: 'Contextual attributes define the conditions (under what conditions?). Behavioral attributes are what we evaluate (what value?).',
      detailedAnswer: ['Date, season, and location are contextual. Temperature, humidity, and air pressure are behavioral. A contextual outlier is found by examining behavioral attributes within a context.'],
      answerTable: {
        headers: ['Aspect', 'Contextual', 'Behavioral'],
        rows: [
          ['Purpose', 'Define the context', 'Describe what we evaluate'],
          ['Question', 'Under what conditions?', 'What value or behavior?'],
          ['Example', 'Season', 'Temperature'],
        ],
      },
    },
    {
      id: 'c11-w12', format: 'compare', topic: 'Statistical approaches',
      prompt: 'Compare **parametric** and **nonparametric** statistical methods.',
      shortAnswer: 'Parametric methods assume a specific distribution and estimate its parameters. Nonparametric methods assume none and work directly from the data.',
      detailedAnswer: ['A parametric method might assume a normal distribution, estimate its mean and standard deviation, and flag unlikely observations. A histogram-based method is nonparametric.'],
      answerTable: {
        headers: ['Aspect', 'Parametric', 'Nonparametric'],
        rows: [
          ['Assumes a distribution', 'Yes, such as normal', 'No'],
          ['Estimates', 'Parameters, such as mean and standard deviation', 'The distribution itself, or unusual values directly'],
          ['Example', 'Normal model', 'Histogram'],
        ],
      },
    },
    {
      id: 'c11-w13', format: 'fill-blank', topic: 'Boxplot',
      prompt: 'Complete the boxplot rule.',
      sentence: 'IQR = Q3 − ___. The lower boundary is Q1 − ___ × IQR, and the upper boundary is ___ + 1.5 × IQR. The IQR covers the middle ___% of the data.',
      blanks: [['Q1'], ['1.5'], ['Q3'], ['50']],
      shortAnswer: 'Q1; 1.5; Q3; 50.',
      detailedAnswer: ['Values outside the two boundaries are potential outliers, and are drawn as separate points beyond the whiskers.'],
    },
    {
      id: 'c11-w14', format: 'fill-blank', topic: 'Histogram method',
      prompt: 'Complete the statement about histogram-based detection.',
      sentence: 'Points in bins with ___ frequencies are more likely to be outliers. The outlier score is the ___ of the bin probability, and a ___ score means a more unusual observation.',
      blanks: [['low'], ['inverse', 'reciprocal'], ['higher', 'high']],
      shortAnswer: 'Low; inverse; higher.',
      detailedAnswer: ['A $7,500 transaction in a 0.2% bin scores 1 / 0.002 = 500, while a $385 transaction in the 60% bin scores 1.67.'],
    },
    {
      id: 'c11-w15', format: 'list', topic: 'Collective outliers',
      prompt: 'List two applications of collective outlier detection, and explain why each needs a collective view.',
      shortAnswer: 'DoS attacks in network security, and suspicious trading in financial markets. Single items look normal, but the group pattern is unusual.',
      detailedAnswer: ['A single network request is normal, but many in a short period may be a DoS attack. A single stock transaction is normal, but repeated trades between the same parties in a short period may indicate market manipulation.'],
    },
    {
      id: 'c11-w16', format: 'list', topic: 'Boxplot',
      prompt: 'List the parts of a boxplot and what each represents.',
      shortAnswer: 'Q1 (25% below), median (middle value), Q3 (75% below), whiskers (most extreme non-outliers), and individual outlier points.',
      detailedAnswer: ['The box spans Q1 to Q3, so its length is the IQR. Points beyond Q1 − 1.5 × IQR or Q3 + 1.5 × IQR are shown individually as potential outliers.'],
    },
    {
      id: 'c11-w17', format: 'explain', topic: 'Outlier types',
      prompt: 'Explain how global, local, and contextual outliers relate to one another.',
      shortAnswer: 'Local outliers are contextual outliers whose context is the neighborhood. Global outlier detection is the special case with no context.',
      detailedAnswer: [
        'A global outlier differs from the whole data set. A local outlier differs from its nearby points. A contextual outlier is unusual under specific conditions, such as a time or location.',
        'Treating the neighborhood as the context makes local outliers a kind of contextual outlier. Removing the context entirely leaves global outlier detection.',
      ],
    },
    {
      id: 'c11-w18', format: 'explain', topic: 'Supervised methods',
      prompt: 'Explain the main difficulties of supervised outlier detection, and how semi-supervised detection avoids them.',
      shortAnswer: 'Outliers are rare, so labeled data is imbalanced, and errors cause false alarms. Semi-supervised methods learn only what normal looks like.',
      detailedAnswer: [
        'Supervised methods need labeled examples of both classes. Because outliers are rare, the training set is imbalanced, and incorrect predictions may produce false positives.',
        'Semi-supervised methods need only limited labeled data, often normal observations alone. They model normal behavior and flag observations that differ significantly from it.',
      ],
    },
    {
      id: 'c11-w19', format: 'scenario', topic: 'Boxplot',
      prompt: 'Exam scores have Q1 = 55 and Q3 = 75. Find the outlier boundaries, and decide whether scores of 20, 30, 95, and 110 are potential outliers.',
      shortAnswer: 'IQR = 20. Boundaries 25 and 105. Potential outliers: 20 and 110.',
      detailedAnswer: [
        'IQR = 75 − 55 = 20. Lower = 55 − 1.5 × 20 = 25. Upper = 75 + 1.5 × 20 = 105.',
        '20 is below 25 and 110 is above 105, so both are potential outliers. 30 and 95 lie within the boundaries.',
      ],
    },
    {
      id: 'c11-w20', format: 'scenario', topic: 'Histogram method',
      prompt: 'Using the transaction histogram (60%, 20%, 10%, 6.7%, and 3.1% for bins 0 to 1, 1 to 2, 2 to 3, 3 to 4, and 4 to 5 thousand dollars), score transactions of $1,500, $2,500, and $4,200, and rank them.',
      shortAnswer: '$1,500: 5. $2,500: 10. $4,200: 32.26. Most unusual: $4,200.',
      detailedAnswer: ['$1,500 is in the 20% bin: 1 / 0.20 = 5. $2,500 is in the 10% bin: 1 / 0.10 = 10. $4,200 is in the 3.1% bin: 1 / 0.031 = 32.26. Higher scores are more unusual, so the ranking from most to least unusual is $4,200, $2,500, $1,500.'],
    },
    {
      id: 'c11-w21', format: 'scenario', topic: 'Contextual outliers',
      prompt: 'A heart rate of 150 beats per minute is normal while a patient exercises but alarming while the patient rests. Identify the outlier type and the two kinds of attributes.',
      shortAnswer: 'A contextual outlier when resting. Activity is the contextual attribute, and heart rate is the behavioral attribute.',
      detailedAnswer: ['The value is the same, but whether it is unusual depends on the context. Detection quality depends on choosing a relevant context, here the activity, and on measuring how far heart rate is from what is expected in that context.'],
    },
    {
      id: 'c11-w22', format: 'scenario', topic: 'Clustering versus outlier detection',
      prompt: 'A data set records students\' study hours and exam scores. Describe one clustering task and one outlier detection task on it.',
      shortAnswer: 'Clustering: group students with similar study habits and performance. Outlier detection: find a student who studies very little but scores exceptionally high.',
      detailedAnswer: ['Both tasks analyze patterns in the same data. Clustering focuses on common patterns, while outlier detection focuses on exceptional ones.'],
    },
  ],
}

export default chapter
