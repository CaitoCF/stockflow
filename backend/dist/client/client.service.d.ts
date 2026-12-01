import { Repository } from 'typeorm';
import { Client } from './entities/client.entity.js';
import { User } from '../user/entities/user.entity.js';
import { CreateClientDto } from './dto/create-client.dto.js';
import { UpdateClientDto } from './dto/update-client.dto.js';
export declare class ClientService {
    private readonly clientRepository;
    private readonly userRepository;
    constructor(clientRepository: Repository<Client>, userRepository: Repository<User>);
    create(createClientDto: CreateClientDto): Promise<Client>;
    findAll(name?: string, email?: string, phone?: string): Promise<Client[]>;
    findOne(id: number): Promise<Client>;
    update(id: number, updateClientDto: UpdateClientDto): Promise<Client>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
