export const questionsArrayToString = (questions: string[]) => {
  let output = "";
  for (let i = 0; i < questions?.length; i++) {
    output += i + 1 + "- " + questions[i] + "\n";
  }
  return output;
};

export const formatDataPointQuestions = (
  questions: { question: string; answer: string }[],
) => {
  if (!questions || questions.length === 0) return "";

  let output = "";
  for (let i = 0; i < questions?.length; i++) {
    output += i + 1 + ". " + questions[i].question + "\n";
  }
  return output;
};

const DP: Record<string, string> = {
  STAR: "Did the candidate use STAR(Situation, Task, Action, Result) method to answer the questions",
};

export const processReportGenerationPoints = (
  points: string[],
  index: number,
): [string, number] => {
  if (!points || points.length === 0) {
    return ["", index];
  }

  let result = "";
  for (let i = 0; i < points.length; i++) {
    const point = points[i];
    if (DP[point]) {
      index++;
      result += `${index} :\n    Q : ${DP[point]}\n`;
    }
  }
  return [result, index];
};

export const processDataCollectionPoints = (
  questions: { question: string; answer: string }[],
  index: number,
): [string, number] => {
  if (!questions || questions.length === 0) {
    return ["", index];
  }

  let result = "";
  for (let i = 0; i < questions.length; i++) {
    const question = questions[i];
    index++;
    result += `${index} :\n    Q : ${question.question}\n    A : ${question.answer}\n`;
  }
  return [result, index];
};
