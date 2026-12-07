import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';

@Injectable()
export class ProfilesService {
    private profiles = [
        {
            id: randomUUID(),
            name: 'Shereeka Jones',
            description: `Just tryna find the perfect match! Are you familiar with the @nest/cli? I'm trying to build a service provider lol`
        }
    ];
    findAll() {
        return this.profiles;
    }
}

