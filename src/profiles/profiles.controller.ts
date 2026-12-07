import { Controller, Get, Query, Param, Post, Body, Put, Delete, HttpCode, HttpStatus, NotFoundException } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto.js';
import { UpdateProfileDto } from './dto/update-profile.dto.js';
import { ProfilesService } from './profiles.service.js'

@Controller('profiles')
export class ProfilesController {
    constructor(private profilesService: ProfilesService){}
    @Get()
    findAll(){
        return this.profilesService.findAll();
    }
    @Get(':id')
    findOne(@Param('id') id: string) {
        // return this.profilesService.findOne(id);
        throw new NotFoundException();
    }
    @Post()
    createProfile(@Body() createProfileDto: CreateProfileDto) {
        return this.profilesService.createProfile(createProfileDto);
    }
    @Put(':id')
    updateProfile(
        @Param('id') id: string,
        @Body() updateProfileDto: UpdateProfileDto
    ) {
        return this.profilesService.updateProfile(id, updateProfileDto);
    }
    @Delete(':id')
    @HttpCode(HttpStatus.OK)
    remove(@Param('id') id: string) {
        return this.profilesService.deleteProfile(id);
    }
}
