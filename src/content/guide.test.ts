import { describe, expect, it } from 'vitest';
import { answerQuestion } from './guide';

describe('Ask Divya', () => {
  it.each([
    ['What roles are you open to?', 'Role interests'],
    ['How can I reach Divya?', 'Contact'],
    ['Where are you based?', 'Location'],
    ['What did you build at Fortinet?', 'Fortinet'],
    ['Tell me about FortiAI', 'AI assistant for security analysts'],
    ['Do you have any management experience?', 'Engineering leadership'],
    ['Would you consider an FDE role?', 'Forward-deployed engineering'],
    ['What is your full stack experience?', 'Full-stack work'],
    ['Front end expertise?', 'Frontend engineering'],
    ['Tell me about your ML projects', 'AI and machine learning'],
    ['What is your machine learning experience?', 'AI and machine learning'],
    ['How did you test RAG?', 'Student policy assistant'],
    ['What was your DBSCAN result?', 'Iris clustering'],
    ['What did you learn from the airline chatbot?', 'Airline chatbot reliability'],
    ['What is your tech stack?', 'Technical skills'],
    ['Tell me about CEROP', 'CEROP Risk Console'],
    ['Aurel studio', 'Aurél Studio'],
    ['What did you study at Westcliff?', 'Education'],
    ['How many years of experience?', 'Experience'],
    ['What is your salary?', 'Contact Divya'],
  ])('routes %s to %s', (question, label) => {
    expect(answerQuestion(question).label).toBe(label);
  });
});
