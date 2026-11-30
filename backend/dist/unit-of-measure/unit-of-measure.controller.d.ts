import { UnitOfMeasureService } from './unit-of-measure.service.js';
import { CreateUnitOfMeasureDto } from './dto/create-unit-of-measure.dto.js';
import { UpdateUnitOfMeasureDto } from './dto/update-unit-of-measure.dto.js';
export declare class UnitOfMeasureController {
    private readonly unitOfMeasureService;
    constructor(unitOfMeasureService: UnitOfMeasureService);
    create(createUnitOfMeasureDto: CreateUnitOfMeasureDto): Promise<import("./entities/unit-of-measure.entity.js").UnitOfMeasure>;
    findAll(name?: string, code?: string, symbol?: string): Promise<import("./entities/unit-of-measure.entity.js").UnitOfMeasure[]>;
    findOne(id: number): Promise<import("./entities/unit-of-measure.entity.js").UnitOfMeasure>;
    update(id: number, updateUnitOfMeasureDto: UpdateUnitOfMeasureDto): Promise<import("./entities/unit-of-measure.entity.js").UnitOfMeasure | null>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
