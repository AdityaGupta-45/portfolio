export type ExperienceItem = {
  date: string
  location: string
  title: string
  company: string
  type: string
  github: string
  live: string
  heading: string
  bullets: string[]
  tech: string[]
}

export const experience: ExperienceItem[] = [
  {
    date: 'Nov 2026 – Present',
    location: 'Remote',
    title: 'AI/ML Intern',
    company: 'Maincrafts Technology',
    type: 'Internship',
    github: '', // abhi empty
    live: '', // abhi empty
    heading: 'Artificial Intelligence & Machine Learning',
    bullets: [
      'Working as an AI/ML intern in a 16-week remote internship program.',
      'Built and evaluated a Linear Regression model to predict California house prices.',
      'Trained a baseline Decision Tree Regressor and evaluated it with RMSE and R² score.',
      'Used K-Fold Cross-Validation to get more reliable model performance.',
      'Tuned max_depth and min_samples_split with GridSearchCV to reduce overfitting.',
      'Built an end-to-end Logistic Regression classifier using Python and scikit-learn.',
      'Evaluated models with Confusion Matrix, Precision, Recall, F1-Score and ROC-AUC.',
      'Handled imbalanced data using class weights and compared results with a Decision Tree.',
    ],
    tech: ['Python', 'Scikit-learn'],
  },
]