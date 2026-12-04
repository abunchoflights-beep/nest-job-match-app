import { CreateProfileDto } from './dto/create-profile.dto.js';
export declare class ProfilesController {
    findAll(location: string): {
        location: string;
    }[];
    findOne(id: number): {
        id: number;
    };
    create(CreateProfileDto: CreateProfileDto): {
        name: string;
        description: string;
    };
}
