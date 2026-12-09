import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import type { CreateProfileDto } from './dto/create-profile.dto.js';
import type { UpdateProfileDto } from './dto/update-profile.dto.js';

@Injectable()
export class ProfilesService {
    private profiles = [
        {
            id: randomUUID(),
            name: 'Shereeka Jones',
            description: `Just tryna find the perfect match! Are you familiar with the @nest/cli? I'm trying to build a service provider lol`
        },
        {
            id: randomUUID(),
            name: 'Jason Schouldice',
            description: `I really just want to work with David Cicery aka xyzte lmao`
        }
    ];
    findAll() {
        return this.profiles;
    }
    findOne(id: string) {
        const matchingProfile = this.profiles.find(profile => profile.id === id);
        if(!matchingProfile) {
            throw new NotFoundException(`Id ${id} not found`);
        } 
        return matchingProfile;
    }
    createProfile(createProfileDto: CreateProfileDto) {
        const createdProfile = {
            id: randomUUID(),
            ...createProfileDto,
        }
        this.profiles.push(createdProfile);
        return createdProfile;
    }
    updateProfile(id: string, updateProfileDto: UpdateProfileDto) {
        const matchingProfile = this.profiles.find((profile) => profile.id === id);
        if(!matchingProfile) return {};
        matchingProfile.name = updateProfileDto.name;
        matchingProfile.description = updateProfileDto.description;
        return matchingProfile;
    }
    deleteProfile(id: string): void {
        const toDeleteIndex = this.profiles.findIndex((existingProfile) => existingProfile.id === id);
        if(toDeleteIndex > -1){
            this.profiles.splice(toDeleteIndex, 1);
        }
    }
}

