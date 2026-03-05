import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Param,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { PromptsService } from './prompts.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreatePromptDto } from './dto/create-prompt.dto';
import { UpdatePromptDto } from './dto/update-prompt.dto';

@ApiTags('prompts')
@Controller('prompts')
export class PromptsController {
  constructor(private readonly promptsService: PromptsService) {}

  @Get()
  @ApiQuery({
    name: 'search',
    required: false,
    description: 'Case-insensitive search on title and body',
  })
  @ApiQuery({
    name: 'tags',
    required: false,
    description:
      'Comma-separated list of tags; all specified tags must be present on the prompt',
  })
  findAll(
    @Query('search') search?: string,
    @Query('tags') tagsRaw?: string,
  ) {
    const tags =
      tagsRaw
        ?.split(',')
        .map((t) => t.trim())
        .filter(Boolean) ?? [];

    return this.promptsService.findAll({
      search,
      tags: tags.length > 0 ? tags : undefined,
    });
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreatePromptDto, @Req() req: any) {
    const userId = req.user.userId;
    return this.promptsService.create({ ...dto, authorId: userId });
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdatePromptDto,
    @Req() req: any,
  ) {
    const userId = req.user.userId;
    return this.promptsService.update(id, userId, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string, @Req() req: any) {
    const userId = req.user.userId;
    return this.promptsService.remove(id, userId);
  }
}

