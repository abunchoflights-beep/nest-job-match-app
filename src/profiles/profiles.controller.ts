import { Controller, Get, Query, Param, Post, Body, Put } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto.js';

@Controller('profiles')
export class ProfilesController {
    @Get()
    findAll(@Query('location') location: string){
        return [{ location }];
    }
    @Get(':id')
    findOne(@Param('id') id: number){
        return { id };
    }
    @Post()
    createProfile(@Body() createProfileDto: CreateProfileDto){
        return { 
            name: createProfileDto.name,
            description: createProfileDto.description,
         }
    }
    @Put()
    updateProfile(@Body() updateProfileDto: UpdateProfileDto){
        return {
            name: updateProfileDto.name,
            description: updateProfileDto.description,
        }
    }
}
