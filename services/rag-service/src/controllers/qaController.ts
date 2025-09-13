import { Request, Response } from 'express';
import { createApiResponse, createErrorResponse } from 'shared';
import { RAGService } from '../services/ragService';

export class QAController {
  private ragService: RAGService | null = null;

  private getRAGService(): RAGService {
    if (!this.ragService) {
      this.ragService = new RAGService();
    }
    return this.ragService;
  }

  async askQuestion(req: Request, res: Response) {
    try {
      const { question } = req.body;

      if (!question) {
        return res.status(400).json(createErrorResponse('Question is required'));
      }

      const ragService = this.getRAGService();
      const answer = await ragService.askQuestion(question);
      res.json(createApiResponse({ answer }, 'Question answered successfully'));
    } catch (error) {
      console.error('QA error:', error);
      res.status(500).json(createErrorResponse('Failed to process question'));
    }
  }
}
