import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Vehicule } from 'src/employes/Vehicule.models';
import { And, MongoRepository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateVehiculeDto } from 'src/employes/CreateVehiculeDto';
import { ObjectId } from 'mongodb';
@Injectable()
export class EmployeService {
  constructor(
    @InjectRepository(Vehicule)
    private readonly vehiculeRepository: MongoRepository<Vehicule>,
  ) {}

  async createvehiculeoussemasellami(data: Partial<CreateVehiculeDto>) {
    try {
      if (!data) {
        throw new NotFoundException();
      }
      
      const usernew = await this.vehiculeRepository.create(data);
      return await this.vehiculeRepository.save(usernew);
    } catch (error) {
      console.log('erreur' + error.message);
      throw new InternalServerErrorException();
    }
  }

  

  async findall(): Promise<Vehicule[]> {
    try {
      const user = await this.vehiculeRepository.find();
      if (user.length == 0) throw new NotFoundException();
      return user;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async finonebyid(id: ObjectId): Promise<Vehicule | null> {
    try {
      const user = await this.vehiculeRepository.findOneBy(id);

      if (!user) throw new NotFoundException();

      return user;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async deleteuseroussemasellami(id: ObjectId): Promise<string> {
    try {
      const user = await this.vehiculeRepository.findOneBy(id);
      if (!user) {
        throw new NotFoundException();
      }
      const res = await this.vehiculeRepository.remove(user);

      return 'user deleted';
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async updateuseroussemasellami(id: ObjectId, data: Vehicule): Promise<Vehicule | null> {
    try {
      const user = await this.vehiculeRepository.findOneBy(id);
      if (!user) {
        throw new NotFoundException();
      }
      const res = await this.vehiculeRepository.update(id, data);

      return await this.vehiculeRepository.findOneBy(id);
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async Searchoussemasellami(Brand: string, Model: string): Promise<Vehicule[] | null> {
    const user = await this.vehiculeRepository.find({ Brand, Model });
    return user;
  }

  async findBy2020oussemasellami(): Promise<Vehicule[]> {
    try {
      const employees = await this.vehiculeRepository.find({
        where: {
          Year: { $gt: 2020 },
        },
      });

      return employees;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async increaseSalaryoussemasellami(id: string, percentage: number): Promise<Vehicule> {
    try {
      const employee = await this.vehiculeRepository.findOneBy({
        _id: new ObjectId(id),
      });

      if (!employee) {
        throw new NotFoundException('Employé non trouvé');
      }

      // calcul de l’augmentation
      employee.PricePerDay = employee.PricePerDay * percentage;

      return await this.vehiculeRepository.save(employee);
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async countVehiculesoussemasellami(): Promise<{ totalAvailable: number }> {
  const count = await this.vehiculeRepository.countDocuments({ available: true });
  return { totalAvailable: count };
}

  

}
