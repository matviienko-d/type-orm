import {
  Body,
  Controller, Delete,
  Get,
  NotFoundException,
  Param,
  Post, Query,
} from '@nestjs/common';
import { AppService } from './app.service';
import { Client } from './client.entity';
import { Banker } from './banker.entity';
import { ETransactionType, Transaction } from './transaction.entity';

class CreateClientDto {
  name: string;
  email: string;
  balance: number;
  card_number: string;
  isActive: boolean;
  additional_info: string;
  family_members: string[];
}

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('/client')
  async createClient(@Body() body: any) {
    const client = Client.create(body);
    return Client.save(client);
  }

  @Post('/banker')
  async createBanker(@Body() body: any) {
    const client = Banker.create(body);
    return Banker.save(client);
  }

  @Post('/transaction')
  async createTransaction(
    @Body() { amount, type }: { amount: number; type: ETransactionType },
    @Query('id') clientId: number,
  ): Promise<any> {
    const client = await Client.findOne({ where: { id: clientId } });
    if (!client)
      throw new NotFoundException(`Client with id ${clientId} not found`);

    const transaction = Transaction.create({ amount, type, client });
    if (type === ETransactionType.DEPOSIT) {
      client.balance = +client.balance + Number(amount);
    } else if (type === ETransactionType.WITHDRAW) {
      client.balance = +client.balance - Number(amount);
    }
    await Client.save(client);

    return Transaction.save(transaction);
  }

  @Post('/client/:clientId/banker/:bankerId')
  async connectClientToBanker(@Param('clientId') clientId: number, @Param('bankerId') bankerId: number) {
    const client = await Client.findOne({ where: { id: clientId } });
    const banker = await Banker.findOne({ where: { id: bankerId }, relations: ['clients'] });

    if (!client) {
      throw new NotFoundException(`Client with id ${clientId} not found`);
    }

    if (!banker) {
      throw new NotFoundException(`Banker with id ${bankerId} not found`);
    }

    if (!banker.clients) {
      banker.clients = [];
    }

    if (!banker.clients.some(c => c.id === client.id)) {
      banker.clients.push(client);
    }

    return Banker.save(banker);
  }

  @Delete('/client/:clientId')
  async deleteClient(@Param('clientId') clientId: number): Promise<any> {
    return Client.delete(clientId);
  }

  @Get('/clientById/:clientId')
  async getClientById(@Param('clientId') clientId: number): Promise<any> {
    const client = await Client.createQueryBuilder('client').select('client.email')
      .where('client.id = :clientId', { clientId })
      .leftJoinAndSelect('client.transactions', 'transactions')
      .getOne();

    if (!client) {
      throw new NotFoundException(`Client with id ${clientId} not found`);
    }

    return client;
  }
}
