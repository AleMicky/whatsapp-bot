import { Module } from '@nestjs/common';
import { WhatsappController } from './whatsapp.controller';
import { WhatsappService } from './whatsapp.service';
import { BotModule } from 'src/bot/bot.module';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [BotModule, HttpModule],
  controllers: [WhatsappController],
  providers: [WhatsappService],

})
export class WhatsappModule { }
