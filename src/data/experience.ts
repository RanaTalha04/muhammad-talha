export interface TimelineItem {
  title: string;
  organization: string;
  period: string;
  location?: string;
  points: string[];
  technologies?: string[];
}

// Most recent first.
export const experiences: TimelineItem[] = [
  {
    title: "Customer Service Representative",
    organization: "UBL (United Bank Limited)",
    period: "Oct 2026 - Present",
    location: "Lahore",
    points: [
      "I help bank customers with their questions every day, in Urdu and English.",
      "Seeing how support teams work gave me the idea for my AI Support Draft Agent.",
    ],
  },
  {
    title: "Data Science Trainee",
    organization: "Machine Learning 1",
    period: "Jun 2026 - Jul 2026",
    location: "Lahore",
    points: [
      "Built an end-to-end predictive system in Python and Scikit-learn on the Heart Disease dataset to classify patient clinical risk.",
      "Benchmarked Logistic Regression, SVM, KNN, Decision Trees, and Naive Bayes classifiers.",
      "Tuned the best Logistic Regression model to 87% accuracy and an 88% F1-score.",
    ],
    technologies: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
  },
];

export const education: TimelineItem[] = [
  {
    title: "BS in Computer Science",
    organization: "University of Engineering and Technology (UET), Lahore",
    period: "2022 - 2026",
    location: "Lahore",
    points: [
      "Coursework: Machine Learning, Artificial Intelligence, NLP, Data Science, Databases, Data Structures, Object-Oriented Programming.",
    ],
  },
];
