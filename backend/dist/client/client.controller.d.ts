import { ClientService } from './client.service.js';
import { CreateClientDto } from './dto/create-client.dto.js';
import { UpdateClientDto } from './dto/update-client.dto.js';
export declare class ClientController {
    private readonly clientService;
    constructor(clientService: ClientService);
    create(createClientDto: CreateClientDto): Promise<import("./entities/client.entity.js").Client>;
    findAll(name?: string, email?: string, phone?: string): Promise<import("./entities/client.entity.js").Client[]>;
    findOne(id: number): Promise<import("./entities/client.entity.js").Client>;
    update(id: number, updateClientDto: UpdateClientDto): Promise<import("./entities/client.entity.js").Client>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
