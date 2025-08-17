
import { PropertiesRepository, CreatePropertyDTO, PropertyWithImages } from "../repositories/properties-repository";

export class CreatePropertyUseCase {
    constructor(private propertiesRepository: PropertiesRepository) { }

    async execute(data: CreatePropertyDTO):Promise<PropertyWithImages> {
        const property = await this.propertiesRepository.create(data);
        return property;
    }
}
