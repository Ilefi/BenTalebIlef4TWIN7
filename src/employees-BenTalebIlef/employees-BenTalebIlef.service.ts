import { 
  Injectable, 
  NotFoundException, 
  InternalServerErrorException,
  BadRequestException 
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { EmployeeBenTalebIlef } from './entities/employee-BenTalebIlef.entity';
import { CreateEmployeeBenTalebIlefDto } from './dto/create-employee-BenTalebIlef.dto';
import { UpdateEmployeeBenTalebIlefDto } from './dto/update-employee-BenTalebIlef.dto';
import { IncreaseSalaryBenTalebIlefDto } from './dto/increase-salary-BenTalebIlef.dto';
import { SalaryAlertBenTalebIlefGateway } from './gateways/salary-alert-BenTalebIlef.gateway';
import { ObjectId } from 'mongodb';  // <-- IMPORT CORRECT


@Injectable()
export class EmployeesBenTalebIlefService {
  constructor(
    @InjectRepository(EmployeeBenTalebIlef)
    private readonly employeeRepository: MongoRepository<EmployeeBenTalebIlef>,
    private readonly salaryAlertGateway: SalaryAlertBenTalebIlefGateway,
  ) {}

  // ==================== 1. AJOUT EMPLOYÉ ====================
  async create(createEmployeeDto: CreateEmployeeBenTalebIlefDto) {
    try {
      console.log('🚀 Début création employé BenTalebIlef...');
      
      if (!createEmployeeDto) {
        throw new BadRequestException('Les données de l\'employé sont requises');
      }
      
      const employee = this.employeeRepository.create(createEmployeeDto);
      const savedEmployee = await this.employeeRepository.save(employee);
      
      console.log(`✅ Employé "${savedEmployee.fullName}" créé BenTalebIlef. ID: ${savedEmployee._id}`);
      
      this.checkSalaryAlertBenTalebIlef(savedEmployee);
      
      return savedEmployee;
      
    } catch (error) {
      console.error('❌ Erreur création employé BenTalebIlef:', error.message);
      
      if (error instanceof BadRequestException) {
        throw error;
      }
      
      throw new InternalServerErrorException(
        `Échec création employé BenTalebIlef: ${error.message}`
      );
    }
  }

  // ==================== 2. TOUS LES EMPLOYÉS ====================
  async findAll() {
    try {
      console.log('🔍 Début récupération tous les employés BenTalebIlef...');
      
      const employees = await this.employeeRepository.find({
        order: { fullName: 'ASC' },
      });
      
      if (!employees || employees.length === 0) {
        console.log('⚠️ Aucun employé trouvé BenTalebIlef');
        throw new NotFoundException('Aucun employé trouvé dans la base');
      }
      
      console.log(`✅ ${employees.length} employé(s) récupéré(s) BenTalebIlef`);
      return employees;
      
    } catch (error) {
      console.error('❌ Erreur récupération employés BenTalebIlef:', error.message);
      
      if (error instanceof NotFoundException) {
        throw error;
      }
      
      throw new InternalServerErrorException(
        `Échec récupération employés BenTalebIlef: ${error.message}`
      );
    }
  }

  // ==================== 3. EMPLOYÉ PAR ID ====================
  async findOne(id: string) {
    try {
      console.log(`🔍 Recherche employé ID BenTalebIlef: ${id}`);
      
      if (!id || id.trim() === '') {
        throw new BadRequestException('ID employé requis BenTalebIlef');
      }
      
      const objectId = new ObjectId(id);
      const employee = await this.employeeRepository.findOne({
        where: { _id: objectId },
      });
      
      if (!employee) {
        console.log(`⚠️ Employé ${id} non trouvé BenTalebIlef`);
        throw new NotFoundException(`Employé avec ID ${id} non trouvé`);
      }
      
      console.log(`✅ Employé trouvé BenTalebIlef: ${employee.fullName}`);
      return employee;
      
    } catch (error) {
      console.error(`❌ Erreur recherche employé ${id} BenTalebIlef:`, error.message);
      
      if (error instanceof BadRequestException || error instanceof NotFoundException) {
        throw error;
      }
      
      throw new InternalServerErrorException(
        `Échec recherche employé BenTalebIlef: ${error.message}`
      );
    }
  }

  // ==================== 4. SUPPRESSION ====================
  async remove(id: string) {
    try {
      console.log(`🗑️ Début suppression employé ID BenTalebIlef: ${id}`);
      
      if (!id) {
        throw new BadRequestException('ID employé requis BenTalebIlef');
      }
      
      const objectId = new ObjectId(id);
      const employee = await this.employeeRepository.findOne({
        where: { _id: objectId },
      });
      
      if (!employee) {
        throw new NotFoundException(`Employé avec ID ${id} non trouvé BenTalebIlef`);
      }
      
      await this.employeeRepository.remove(employee);
      
      console.log(`✅ Employé ${employee.fullName} supprimé BenTalebIlef`);
      return { 
        message: 'Employé supprimé avec succès BenTalebIlef', 
        id,
        fullName: employee.fullName 
      };
      
    } catch (error) {
      console.error(`❌ Erreur suppression employé ${id} BenTalebIlef:`, error.message);
      
      if (error instanceof BadRequestException || error instanceof NotFoundException) {
        throw error;
      }
      
      throw new InternalServerErrorException(
        `Échec suppression employé BenTalebIlef: ${error.message}`
      );
    }
  }

  // ==================== 5. MODIFICATION ====================
  async update(id: string, updateEmployeeDto: UpdateEmployeeBenTalebIlefDto) {
    try {
      console.log(`🔄 Début mise à jour employé ID BenTalebIlef: ${id}`);
      
      if (!id) {
        throw new BadRequestException('ID employé requis BenTalebIlef');
      }
      
      const existingEmployee = await this.findOne(id);
      const updatedEmployee = Object.assign(existingEmployee, updateEmployeeDto);
      
      const savedEmployee = await this.employeeRepository.save(updatedEmployee);
      
      console.log(`✅ Employé ${savedEmployee.fullName} mis à jour BenTalebIlef`);
      
      this.checkSalaryAlertBenTalebIlef(savedEmployee);
      
      return savedEmployee;
      
    } catch (error) {
      console.error(`❌ Erreur mise à jour employé ${id} BenTalebIlef:`, error.message);
      
      if (error instanceof BadRequestException || error instanceof NotFoundException) {
        throw error;
      }
      
      throw new InternalServerErrorException(
        `Échec mise à jour employé BenTalebIlef: ${error.message}`
      );
    }
  }

  // ==================== 6. RECHERCHE PAR NOM ====================
  async searchByName(fullName: string) {
    try {
      console.log(`🔍 Recherche employé par nom BenTalebIlef: "${fullName}"`);
      
      if (!fullName || fullName.trim() === '') {
        throw new BadRequestException('Le nom de l\'employé est requis BenTalebIlef');
      }
      
      const employees = await this.employeeRepository.find({
        where: {
          fullName: {
            $regex: fullName,
            $options: 'i'
          }
        }
      });
      
      if (!employees || employees.length === 0) {
        console.log(`⚠️ Aucun employé trouvé BenTalebIlef avec le nom: ${fullName}`);
        throw new NotFoundException(`Aucun employé trouvé avec le nom: ${fullName}`);
      }
      
      console.log(`✅ ${employees.length} employé(s) trouvé(s) BenTalebIlef avec le nom: ${fullName}`);
      return employees;
      
    } catch (error) {
      console.error(`❌ Erreur recherche par nom ${fullName} BenTalebIlef:`, error.message);
      
      if (error instanceof BadRequestException || error instanceof NotFoundException) {
        throw error;
      }
      
      throw new InternalServerErrorException(
        `Échec recherche par nom BenTalebIlef: ${error.message}`
      );
    }
  }

  // ==================== 7. AUGMENTATION SALAIRE ====================
  async increaseSalary(id: string, increaseSalaryDto: IncreaseSalaryBenTalebIlefDto) {
    try {
      console.log(`💰 Début augmentation salaire employé ID BenTalebIlef: ${id}`);
      
      if (!id) {
        throw new BadRequestException('ID employé requis BenTalebIlef');
      }
      
      const employee = await this.findOne(id);
      
      const percentage = increaseSalaryDto.percentage;
      const oldSalary = employee.salary;
      const increaseAmount = (oldSalary * percentage) / 100;
      const newSalary = oldSalary + increaseAmount;
      
      employee.salary = newSalary;
      const updatedEmployee = await this.employeeRepository.save(employee);
      
      console.log(`✅ Salaire de ${employee.fullName} augmenté BenTalebIlef: ${oldSalary} → ${newSalary} (+${percentage}%)`);
      
      this.checkSalaryAlertBenTalebIlef(updatedEmployee);
      
      return {
        message: `Salaire augmenté de ${percentage}% BenTalebIlef`,
        oldSalary,
        newSalary,
        increaseAmount,
        employee: updatedEmployee
      };
      
    } catch (error) {
      console.error(`❌ Erreur augmentation salaire ${id} BenTalebIlef:`, error.message);
      
      if (error instanceof BadRequestException || error instanceof NotFoundException) {
        throw error;
      }
      
      throw new InternalServerErrorException(
        `Échec augmentation salaire BenTalebIlef: ${error.message}`
      );
    }
  }

  // ==================== 8. MOYENNE SALAIRES ====================
  async findAboveAverage() {
    try {
      console.log('📊 Début calcul moyenne salaires BenTalebIlef...');
      
      const allEmployees = await this.employeeRepository.find();
      
      if (!allEmployees || allEmployees.length === 0) {
        throw new NotFoundException('Aucun employé trouvé pour calculer la moyenne BenTalebIlef');
      }
      
      const totalSalary = allEmployees.reduce((sum, emp) => sum + emp.salary, 0);
      const averageSalary = totalSalary / allEmployees.length;
      
      console.log(`📊 Moyenne des salaires BenTalebIlef: ${averageSalary.toFixed(2)} DT`);
      
      const aboveAverage = allEmployees.filter(emp => emp.salary > averageSalary);
      
      if (aboveAverage.length === 0) {
        console.log('⚠️ Aucun employé n\'a un salaire supérieur à la moyenne BenTalebIlef');
        throw new NotFoundException('Aucun employé n\'a un salaire supérieur à la moyenne');
      }
      
      console.log(`✅ ${aboveAverage.length} employé(s) avec salaire > moyenne BenTalebIlef`);
      return {
        averageSalary: parseFloat(averageSalary.toFixed(2)),
        count: aboveAverage.length,
        employees: aboveAverage
      };
      
    } catch (error) {
      console.error('❌ Erreur calcul moyenne salaires BenTalebIlef:', error.message);
      
      if (error instanceof NotFoundException) {
        throw error;
      }
      
      throw new InternalServerErrorException(
        `Échec calcul moyenne salaires BenTalebIlef: ${error.message}`
      );
    }
  }

  // ==================== 9. RECHERCHE PAR RANK ====================
  async findByRank(minRank: number) {
    try {
      console.log(`🔍 Recherche employés avec rank >= ${minRank} BenTalebIlef`);
      
      if (!minRank || minRank < 1) {
        throw new BadRequestException('Le rank minimum doit être >= 1 BenTalebIlef');
      }
      
      const employees = await this.employeeRepository.find({
        where: {
          rank: { $gte: minRank }
        },
        order: { rank: 'DESC', salary: 'DESC' }
      });
      
      if (!employees || employees.length === 0) {
        console.log(`⚠️ Aucun employé avec rank >= ${minRank} BenTalebIlef`);
        throw new NotFoundException(`Aucun employé avec rank >= ${minRank}`);
      }
      
      console.log(`✅ ${employees.length} employé(s) avec rank >= ${minRank} BenTalebIlef`);
      return employees;
      
    } catch (error) {
      console.error(`❌ Erreur recherche par rank ${minRank} BenTalebIlef:`, error.message);
      
      if (error instanceof BadRequestException || error instanceof NotFoundException) {
        throw error;
      }
      
      throw new InternalServerErrorException(
        `Échec recherche par rank BenTalebIlef: ${error.message}`
      );
    }
  }

  // ==================== ALERTE SALAIRE ====================
  private checkSalaryAlertBenTalebIlef(employee: EmployeeBenTalebIlef) {
    const SALARY_THRESHOLD = 4000;
    
    if (employee.salary > SALARY_THRESHOLD) {
      console.warn(`🚨 ALERTE BenTalebIlef: ${employee.fullName} a un salaire de ${employee.salary} DT (> ${SALARY_THRESHOLD} DT)`);
      
      this.salaryAlertGateway.sendSalaryAlert({
        employeeId: employee._id.toString(),
        employeeName: employee.fullName,
        salary: employee.salary,
        threshold: SALARY_THRESHOLD,
        date: new Date()
      });
    }
  }
}