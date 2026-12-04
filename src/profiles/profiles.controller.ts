import { Controller, Get, Query, Param, Post, Body } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto.js'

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
    @Post
    create(@Body() CreateProfileDto: CreateProfileDto){
        return {
            name: CreateProfileDto.name,
            description: CreateProfileDto.description,
        }
    }
}
