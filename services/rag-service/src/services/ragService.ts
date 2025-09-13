import Groq from 'groq-sdk';

interface HRPolicy {
  id: string;
  title: string;
  content: string;
  category: string;
}

export class RAGService {
  private groq: Groq;
  private hrPolicies: HRPolicy[];

  constructor() {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      throw new Error('GROQ_API_KEY environment variable is required');
    }
    
    this.groq = new Groq({
      apiKey: apiKey,
    });
    
    // Initialize HR policies dataset
    this.hrPolicies = this.initializeHRPolicies();
  }

  private initializeHRPolicies(): HRPolicy[] {
    return [
      {
        id: '1',
        title: 'Leave Policy',
        category: 'Leave Management',
        content: `Leave Policy:
        - Employees are entitled to 21 days of annual leave per year
        - Sick leave: 12 days per year with medical certificate required after 3 days
        - Maternity leave: 26 weeks (6 months) for female employees
        - Paternity leave: 15 days for male employees
        - Leave requests must be submitted at least 2 weeks in advance
        - Emergency leave can be taken with manager approval
        - Unused leave can be carried forward to next year (maximum 5 days)`
      },
      {
        id: '2',
        title: 'Work Hours Policy',
        category: 'Work Schedule',
        content: `Work Hours Policy:
        - Standard working hours: 9 AM to 6 PM, Monday to Friday
        - Flexible working hours: 8 AM to 10 AM start time allowed
        - Lunch break: 1 hour (12 PM to 1 PM)
        - Overtime: Must be pre-approved by manager
        - Remote work: 2 days per week allowed with manager approval
        - Core hours: 10 AM to 4 PM (must be present in office or online)`
      },
      {
        id: '3',
        title: 'Performance Review Policy',
        category: 'Performance Management',
        content: `Performance Review Policy:
        - Annual performance reviews conducted in December
        - Quarterly check-ins with managers
        - Self-assessment required before review
        - 360-degree feedback from peers and subordinates
        - Performance improvement plans for underperforming employees
        - Promotion considerations based on performance ratings
        - Bonus eligibility tied to performance scores`
      },
      {
        id: '4',
        title: 'Code of Conduct',
        category: 'Employee Behavior',
        content: `Code of Conduct:
        - Treat all colleagues with respect and dignity
        - Maintain confidentiality of company information
        - No discrimination based on race, gender, religion, or age
        - Report any harassment or unethical behavior
        - Use company resources responsibly
        - Follow all safety protocols
        - Maintain professional appearance and behavior`
      },
      {
        id: '5',
        title: 'Expense Reimbursement',
        category: 'Financial Policies',
        content: `Expense Reimbursement Policy:
        - Business expenses must be pre-approved by manager
        - Submit expense reports within 30 days
        - Receipts required for all expenses over $25
        - Travel expenses: economy class for domestic, business for international
        - Meal expenses: $50 per day maximum for business meals
        - Reimbursement processed within 2 weeks of approval`
      }
    ];
  }

  async askQuestion(question: string): Promise<string> {
    try {
      // Find relevant policies using simple keyword matching
      const relevantPolicies = this.findRelevantPolicies(question);
      
      // Create context from relevant policies
      const context = relevantPolicies
        .map(policy => `${policy.title}:\n${policy.content}`)
        .join('\n\n');

      // Generate answer using Groq
      const completion = await this.groq.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: `You are an HR assistant. Answer questions based on the provided HR policies. 
            If the question is not covered by the policies, say so politely and suggest contacting HR directly.
            
            HR Policies:
            ${context}`
          },
          {
            role: 'user',
            content: question
          }
        ],
        model: 'llama3-8b-8192',
        temperature: 0.7,
        max_tokens: 500
      });

      return completion.choices[0]?.message?.content || 'I apologize, but I could not generate an answer.';
    } catch (error) {
      console.error('RAG Service Error:', error);
      throw new Error('Failed to process question with AI');
    }
  }

  private findRelevantPolicies(question: string): HRPolicy[] {
    const questionLower = question.toLowerCase();
    const keywords = questionLower.split(' ').filter(word => word.length > 3);
    
    return this.hrPolicies.filter(policy => {
      const policyText = (policy.title + ' ' + policy.content + ' ' + policy.category).toLowerCase();
      return keywords.some(keyword => policyText.includes(keyword));
    }).slice(0, 3); // Return top 3 most relevant policies
  }
}
