import { Injectable, NestMiddleware, BadRequestException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class EmployeeValidationBenTalebIlefMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log('🛡️ Middleware de validation BenTalebIlef activé');
    
    if (req.method === 'POST' && req.path === '/employees/AddEmploye') {
      const { fullName, rank, salary } = req.body;
      
      if (!fullName || typeof fullName !== 'string' || fullName.trim() === '') {
        throw new BadRequestException('Le nom complet est requis et doit être une chaîne de caractères');
      }
      
      if (![1, 2, 3].includes(Number(rank))) {
        throw new BadRequestException('Le rank doit être 1, 2 ou 3');
      }
      
      if (!salary || isNaN(Number(salary)) || Number(salary) < 0) {
        throw new BadRequestException('Le salaire doit être un nombre positif');
      }
      
      console.log('✅ Validation middleware BenTalebIlef réussie');
    }
    
    next();
  }
}