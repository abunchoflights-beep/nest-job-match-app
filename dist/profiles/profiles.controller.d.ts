import { CreateProfileDto } from './dto/create-profile.dto.js';
export declare class ProfilesController {
    findAll(location: string): {
        location: string;
    }[];
    findOne(id: number): {
        id: number;
    };
    createProfile(createProfileDto: CreateProfileDto): {
        name: string;
        description: string;
    };
    updateProfile(updateProfileDto: UpdateProfileDto): {
        name: any;
        description: any;
    };
}
