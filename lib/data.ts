export interface Semester {
  name: string;
  courses: Course[];
}

export interface Course {
  id: string;
  code: string;
  title: string;
  currentGrade: number;
  targetGrade: number;
  neededOnFinal: number | null;
  credits: number;
  assignments: Assignment[];
}

export interface Assignment {
  name: string;
  weight: number;
  score: number | null;
  dueDate: string;
  impactOnGrade: number | null;
}

export interface Prediction {
  currentGPA: number;
  targetGPA: number;
  projectedGPA: number;
  trajectory: 'up' | 'down' | 'stable';
}

export const semesterData: Semester = {
  name: 'Spring 2025',
  courses: [
    {
      id: 'cs301',
      code: 'CS 301',
      title: 'Data Structures & Algorithms',
      currentGrade: 87,
      targetGrade: 93,
      neededOnFinal: 78,
      credits: 4,
      assignments: [
        { name: 'Homework 1', weight: 5, score: 92, dueDate: '2025-02-10', impactOnGrade: null },
        { name: 'Homework 2', weight: 5, score: 85, dueDate: '2025-02-24', impactOnGrade: null },
        { name: 'Midterm', weight: 25, score: 88, dueDate: '2025-03-15', impactOnGrade: null },
        { name: 'Homework 3', weight: 5, score: null, dueDate: '2025-04-05', impactOnGrade: 1.2 },
        { name: 'Final Project', weight: 30, score: null, dueDate: '2025-05-10', impactOnGrade: 3.4 },
        { name: 'Final Exam', weight: 30, score: null, dueDate: '2025-05-15', impactOnGrade: 4.1 },
      ],
    },
    {
      id: 'eng205',
      code: 'ENG 205',
      title: 'American Literature Survey',
      currentGrade: 91,
      targetGrade: 95,
      neededOnFinal: 82,
      credits: 3,
      assignments: [
        { name: 'Essay 1', weight: 15, score: 89, dueDate: '2025-02-18', impactOnGrade: null },
        { name: 'Essay 2', weight: 15, score: 94, dueDate: '2025-03-22', impactOnGrade: null },
        { name: 'Midterm', weight: 20, score: 90, dueDate: '2025-04-01', impactOnGrade: null },
        { name: 'Final Essay', weight: 25, score: null, dueDate: '2025-05-08', impactOnGrade: 2.8 },
        { name: 'Final Exam', weight: 25, score: null, dueDate: '2025-05-14', impactOnGrade: 3.1 },
      ],
    },
    {
      id: 'phy101',
      code: 'PHY 101',
      title: 'General Physics I',
      currentGrade: 76,
      targetGrade: 85,
      neededOnFinal: 91,
      credits: 4,
      assignments: [
        { name: 'Lab Reports Avg', weight: 15, score: 82, dueDate: '2025-03-01', impactOnGrade: null },
        { name: 'Quiz Avg', weight: 10, score: 70, dueDate: '2025-03-20', impactOnGrade: null },
        { name: 'Midterm', weight: 30, score: 72, dueDate: '2025-04-05', impactOnGrade: null },
        { name: 'Homework Avg', weight: 10, score: 88, dueDate: '2025-04-15', impactOnGrade: null },
        { name: 'Final Exam', weight: 35, score: null, dueDate: '2025-05-12', impactOnGrade: 7.2 },
      ],
    },
    {
      id: 'hist200',
      code: 'HIST 200',
      title: 'Modern European History',
      currentGrade: 84,
      targetGrade: 90,
      neededOnFinal: 79,
      credits: 3,
      assignments: [
        { name: 'Response Papers', weight: 10, score: 86, dueDate: '2025-02-28', impactOnGrade: null },
        { name: 'Midterm', weight: 25, score: 82, dueDate: '2025-03-18', impactOnGrade: null },
        { name: 'Research Paper', weight: 30, score: null, dueDate: '2025-04-25', impactOnGrade: 3.6 },
        { name: 'Final Exam', weight: 35, score: null, dueDate: '2025-05-13', impactOnGrade: 4.8 },
      ],
    },
  ],
};

export function computePrediction(semester: Semester): Prediction {
  const totalCredits = semester.courses.reduce((sum, c) => sum + c.credits, 0);
  const currentPoints = semester.courses.reduce((sum, c) => sum + (c.currentGrade / 100 * 4.0) * c.credits, 0);
  const targetPoints = semester.courses.reduce((sum, c) => sum + (c.targetGrade / 100 * 4.0) * c.credits, 0);
  const projectedPoints = semester.courses.reduce((sum, c) => {
    // Simple projection: if neededOnFinal exists, assume student gets that score
    // otherwise hold current
    const projected = c.neededOnFinal !== null ? c.neededOnFinal : c.currentGrade;
    // blend: current assignments + final projection (weighted by remaining)
    // rough: take current grade and apply needed delta if final exists
    const remainingWeight = c.assignments.filter(a => a.score === null).reduce((w, a) => w + a.weight, 0);
    const completedWeight = 100 - remainingWeight;
    const projectedGrade = completedWeight > 0 
      ? (c.currentGrade * completedWeight + (c.neededOnFinal ?? c.currentGrade) * remainingWeight) / 100
      : c.currentGrade;
    return sum + (projectedGrade / 100 * 4.0) * c.credits;
  }, 0);

  const currentGPA = parseFloat((currentPoints / totalCredits).toFixed(2));
  const targetGPA = parseFloat((targetPoints / totalCredits).toFixed(2));
  const projectedGPA = parseFloat((projectedPoints / totalCredits).toFixed(2));
  const trajectory = projectedGPA > currentGPA ? 'up' : projectedGPA < currentGPA ? 'down' : 'stable';

  return { currentGPA, targetGPA, projectedGPA, trajectory };
}
// not sure why
// tweak
// hmm
