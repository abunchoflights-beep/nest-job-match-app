var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
let ProfilesService = class ProfilesService {
    profiles = [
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
    findOne(id) {
        const matchingProfile = this.profiles.find(profile => profile.id === id);
        if (!matchingProfile) {
            throw new NotFoundException(`Id ${id} not found`);
        }
        return matchingProfile;
    }
    createProfile(createProfileDto) {
        const createdProfile = {
            id: randomUUID(),
            ...createProfileDto,
        };
        this.profiles.push(createdProfile);
        return createdProfile;
    }
    updateProfile(id, updateProfileDto) {
        const matchingProfile = this.profiles.find((profile) => profile.id === id);
        if (!matchingProfile)
            return {};
        matchingProfile.name = updateProfileDto.name;
        matchingProfile.description = updateProfileDto.description;
        return matchingProfile;
    }
    deleteProfile(id) {
        const toDeleteIndex = this.profiles.findIndex((existingProfile) => existingProfile.id === id);
        if (toDeleteIndex > -1) {
            this.profiles.splice(toDeleteIndex, 1);
        }
    }
};
ProfilesService = __decorate([
    Injectable()
], ProfilesService);
export { ProfilesService };
//# sourceMappingURL=profiles.service.js.map