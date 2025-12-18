import { EmployeService } from '../service/employe/vehicule.service';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { CreateVehiculeDto } from 'src/employes/CreateVehiculeDto';
import { ObjectId } from 'mongodb';
import { Vehicule } from 'src/employes/Vehicule.models';

@Controller('vehicule')
export class UserControllerController {
  constructor(private readonly employeService: EmployeService) {}

  @Post('create')
  createuser(@Body() data: Partial<CreateVehiculeDto>) {
    return this.employeService.createvehiculeoussemasellami(data);
  }

  @Get('/showVehicules')
  async findAll() {
    return await this.employeService.findall();
  }
  @Get('/showVehicules/:id')
  async findAllid(@Param('id') id: ObjectId) {
    return await this.employeService.finonebyid(id);
  }
  @Get('search')
  async findAlname(
    @Query('Brand') Brand: string,
    @Query('Model') Model: string,
  ) {
    return await this.employeService.Searchoussemasellami(Brand, Model);
  }
  

  @Get('recent')
  async findByRank(): Promise<Vehicule[]> {
    return this.employeService.findBy2020oussemasellami();
  }

  @Post('calculateRent/:id')
  async increaseSalary(
    @Param('id') id: string,
    @Body('days') percentage: number,
  ): Promise<Vehicule> {
    return this.employeService.increaseSalaryoussemasellami(id, percentage);
  }

  @Put('/UpdateVehicule/:id')
  updateuser(@Param('id') id: ObjectId, @Body() data: Vehicule) {
    console.log('id :' + id);
    return this.employeService.updateuseroussemasellami(id, data);
  }

  @Delete('/DeleteVehicule/:id')
  deleteusermdb(@Param('id') id: ObjectId) {
    console.log('id :' + id);
    return this.employeService.deleteuseroussemasellami(id);
  }

  @Get('total')
  async countAvailableVehicules() {
    return this.employeService.countVehiculesoussemasellami();
  }
}
