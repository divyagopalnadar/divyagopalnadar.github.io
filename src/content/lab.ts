// Course titles describe the curriculum. The experiments below are documented work.
export const courses = {
  'AIT 500': 'Concepts of Artificial Intelligence',
  'AIT 506': 'Advanced Machine Learning',
  'AIT 508': 'Advanced AI Programming and Frameworks',
  'AIT 509': 'Natural Language Processing',
  'AIT 510': 'Neural Networks and Deep Learning',
  'MIS 500': 'Managing Information Systems & Technology',
  'MIS 510': 'Information Technology Project Management',
  'MIS 520': 'Leading Strategic Change with Technology',
  'MIS 540': 'Management Information Security',
  'MIS 545': 'Business Architecture & Organizational Transformation',
  'MIS 550': 'Big Data Analytics & Visualization',
  'CAP 690': 'Masters Applied Capstone',
};

interface Experiment {
  id: string;
  course: keyof typeof courses;
  keywords: string;
  title: string;
  question: string;
  method: string;
  measure: string;
  options: { label: string; values: number[]; labels?: string[]; finding: string }[];
  labels: string[];
  max: number;
  decimals?: number;
  unit?: string;
}

export const experiments: Experiment[] = [
  {
    id: 'rag',
    keywords: 'rag retrieval llama prompting bge',
    course: 'AIT 509',
    title: 'Student policy assistant',
    question: 'When does retrieval help a small language model?',
    method: 'I asked Llama 3.2 1B the same 15 questions with three prompts, then repeated each test with the two closest matches from 12 policy passages. I graded all 90 answers by hand.',
    measure: 'Mean task success · 1 to 5',
    labels: ['Zero-shot', 'Few-shot', 'Structured'],
    max: 5,
    decimals: 2,
    options: [
      { label: 'With retrieval', values: [2.67, 1.93, 3.53], finding: 'The structured prompt jumped from 1.67 to 3.53. It asked for the facts first, then the answer. Adding passages actually lowered the few-shot score.' },
      { label: 'Prompt only', values: [1.87, 2.13, 1.67], finding: 'Examples helped most when the model had to answer from memory. Even the strongest prompt averaged just 2.13 out of 5.' },
    ],
  },
  {
    id: 'delivery',
    keywords: 'delivery random forest',
    course: 'AIT 506',
    title: 'CEROP delivery risk',
    question: 'How many late orders would we miss?',
    method: 'Our team tuned a Random Forest to flag late deliveries. I integrated the data pipelines and built the risk console. These two cutoffs were tested on the same 34,393 orders.',
    measure: 'Sealed test set · %',
    labels: ['Recall', 'Precision', 'F1 score'],
    max: 100,
    decimals: 2,
    unit: '%',
    options: [
      { label: 'Cutoff 0.39', values: [84.90, 69.44, 76.39], finding: 'We caught 4,147 more late orders. False alarms climbed from 2,166 to 7,045, a trade-off the operations team would need to weigh.' },
      { label: 'Cutoff 0.50', values: [62.90, 84.56, 72.14], finding: 'The higher cutoff made alerts more precise, but the model missed 6,994 late orders. Lowering it brought that count down to 2,847.' },
    ],
  },
  {
    id: 'iris',
    keywords: 'iris dbscan clustering',
    course: 'AIT 508',
    title: 'Iris clustering',
    question: 'What counts as an outlier?',
    method: 'I compared K-Means, hierarchical clustering and DBSCAN on 150 Iris samples. For DBSCAN I kept the minimum sample count at five and changed the neighborhood radius, ε.',
    measure: 'Samples out of 150',
    labels: ['Clustered', 'Noise'],
    max: 150,
    options: [
      { label: 'ε = 0.4', values: [84, 66], finding: 'At this small radius, DBSCAN found six clusters and left 66 samples outside them.' },
      { label: 'ε = 0.5', values: [116, 34], finding: 'Two clusters remained. Their silhouette score of 0.656 excluded 34 noise points, so comparing it directly with K-Means would be misleading.' },
      { label: 'ε = 0.8', values: [146, 4], finding: 'There were still two clusters, but only four samples fell outside them. The cluster count alone hid that change.' },
    ],
  },
  {
    id: 'digits',
    keywords: 'autoencoder digits mnist',
    course: 'AIT 510',
    title: 'Handwritten digits',
    question: 'Can 16 numbers capture a handwritten digit?',
    method: 'I trained a PyTorch autoencoder on 60,000 MNIST images for ten epochs. It turns each set of 784 pixels into 16 values, then tries to rebuild the image.',
    measure: 'Reconstruction error · mean squared error',
    labels: ['Epoch 1', 'Epoch 10'],
    max: 0.07,
    decimals: 6,
    options: [
      { label: 'Training', values: [0.060199, 0.015790], finding: 'Training error fell by about 74%. The reconstructed digits kept their basic shapes, but thin strokes often looked softer.' },
      { label: 'Test', labels: ['Final test'], values: [0.015121], finding: 'The final model scored 0.015121 on 10,000 unseen images. This measured reconstruction quality. Recognizing digits would need a separate test.' },
    ],
  },
  {
    id: 'cnn',
    keywords: 'cnn fashion filters',
    course: 'AIT 510',
    title: 'Fashion classification',
    question: 'Are more convolution filters worth it?',
    method: 'I trained two convolutional networks on Fashion-MNIST. I changed the number of filters and kept the batch size, validation split and ten training epochs the same.',
    measure: 'Classification accuracy · %',
    labels: ['Training', 'Validation', 'Test'],
    max: 100,
    unit: '%',
    decimals: 2,
    options: [
      { label: 'Baseline', values: [94.67, 90.82, 90.15], finding: 'The baseline reached 90.15% on the 10,000 test images. Its test loss was 0.2813.' },
      { label: 'More filters', values: [96.38, 91.48, 90.60], finding: 'Test accuracy rose by 0.45 percentage points, but test loss climbed to 0.3022. The extra filters gave a mixed result.' },
    ],
  },
];

export const fieldNotes = [
  {
    course: 'AIT 509',
    keywords: 'airline chatbot',
    title: 'Airline chatbot reliability',
    text: 'In a ten-turn conversation, the chatbot remembered the booking after a topic change, yet recommended a cheaper option without knowing the replacement fare or available credit. I proposed a verification step that asks for missing costs before comparing options.',
  },
  {
    course: 'AIT 509',
    keywords: 'translation japanese nllb',
    title: 'English-to-Japanese translation',
    text: 'I evaluated NLLB-200 on 50 FLORES+ sentence pairs. BLEU was 22.60 and chrF was 31.92. Reading each translation exposed errors the scores couldn’t explain, including a missing job qualification and two different scientific terms translated as one.',
  },
  {
    course: 'AIT 508',
    keywords: 'pca logistic regression',
    title: 'Feature reduction with PCA',
    text: 'On the Wisconsin breast cancer dataset, I reduced 30 features to 10 principal components. Logistic regression still identified 63 of 64 positive test examples, but precision fell from 98.44% to 94.03%.',
  },
  {
    course: 'MIS 550',
    keywords: 'tableau certification',
    title: 'Learning analytics in Tableau',
    text: 'I built a dashboard with 290 HarvardX and MITx course records. Comparing participation with average certification rates by subject showed why enrollment and course completion need separate views.',
  },
  {
    course: 'AIT 500',
    keywords: 'traffic signals',
    title: 'Traffic signal design',
    text: 'I designed rules for a traffic agent that considers queues, pedestrian crossings and emergency vehicles. I proposed a maximum wait for quieter streets and a fallback timing plan if the model failed.',
  },
  {
    course: 'AIT 510',
    keywords: 'imbalance stroke',
    title: 'Class imbalance in PyTorch',
    text: 'A majority-class baseline scored 95.11% accuracy while missing all 50 positive examples in a stroke dataset. My weighted network found 40 but raised 260 false alarms. Reporting those counts made the limitations clear.',
  },
  {
    course: 'AIT 510',
    keywords: 'spam',
    title: 'Spam detection in TensorFlow',
    text: 'I trained a binary classifier with Adam for ten epochs. Test accuracy reached 92.73%, yet one of five individual emails I checked was a legitimate message that the model confidently marked as spam.',
  },
  {
    course: 'Leadership presentation',
    keywords: 'collaboration microsoft',
    title: 'Changing how teams collaborate',
    text: 'I used Microsoft’s cultural shift under Satya Nadella to examine how incentives shape collaboration. My presentation focused on what managers can do to make it easier for engineers to share knowledge and learn from mistakes.',
  },
];
