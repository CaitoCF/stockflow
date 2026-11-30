import { CreateUnitOfMeasureDto } from './dto/create-unit-of-measure.dto.js';
import { UpdateUnitOfMeasureDto } from './dto/update-unit-of-measure.dto.js';
import { Repository } from 'typeorm';
import { UnitOfMeasure } from './entities/unit-of-measure.entity.js';
export declare class UnitOfMeasureService {
    private readonly unitOfMeasureRepository;
    constructor(unitOfMeasureRepository: Repository<UnitOfMeasure>);
    create(createUnitOfMeasureDto: CreateUnitOfMeasureDto): Promise<UnitOfMeasure>;
    findAll(name?: string, code?: string, symbol?: string): Promise<UnitOfMeasure[]>;
    findOne(id: number): Promise<UnitOfMeasure>;
    update(id: number, updateUnitOfMeasureDto: UpdateUnitOfMeasureDto): Promise<UnitOfMeasure | null>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
