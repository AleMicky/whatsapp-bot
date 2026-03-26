import {
    Body,
    Controller,
    Get,
    HttpCode,
    Post,
    Query,
    Res,
} from '@nestjs/common';
import type { Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { WhatsappService } from './whatsapp.service';
import { BotService } from '../bot/bot.service';

@Controller('webhook')
export class WhatsappController {
    constructor(
        private readonly configService: ConfigService,
        private readonly whatsappService: WhatsappService,
        private readonly botService: BotService,
    ) { }

    @Get()
    verifyWebhook(
        @Query('hub.mode') mode: string,
        @Query('hub.verify_token') token: string,
        @Query('hub.challenge') challenge: string,
        @Res() res: Response,
    ) {
        const verifyToken = this.configService.get<string>('WHATSAPP_VERIFY_TOKEN');

        if (mode === 'subscribe' && token === verifyToken) {
            return res.status(200).send(challenge);
        }

        return res.sendStatus(403);
    }

    @Post()
    @HttpCode(200)
    async receiveWebhook(@Body() body: any) {
        const entries = body?.entry ?? [];

        for (const entry of entries) {
            for (const change of entry?.changes ?? []) {
                const value = change?.value;
                const messages = value?.messages ?? [];

                for (const message of messages) {
                    const from = message?.from;
                    const type = message?.type;

                    if (type !== 'text') continue;

                    const text = message?.text?.body ?? '';
                    const reply = this.botService.generateReply(text);

                    if (from && reply) {
                        await this.whatsappService.sendTextMessage(from, reply);
                    }
                }
            }
        }

        return { received: true };
    }
}