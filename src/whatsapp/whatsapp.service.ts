import { HttpService } from '@nestjs/axios';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class WhatsappService {
    private readonly logger = new Logger(WhatsappService.name);

    constructor(
        private readonly httpService: HttpService,
        private readonly configService: ConfigService,
    ) { }

    async sendTextMessage(to: string, body: string) {
        const apiVersion = this.configService.get<string>('WHATSAPP_API_VERSION');
        const phoneNumberId = this.configService.get<string>('WHATSAPP_PHONE_NUMBER_ID');
        const accessToken = this.configService.get<string>('WHATSAPP_ACCESS_TOKEN');

        const url = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;

        const payload = {
            messaging_product: 'whatsapp',
            to,
            type: 'text',
            text: {
                body,
            },
        };

        const headers = {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
        };

        try {
            const response = await firstValueFrom(
                this.httpService.post(url, payload, { headers }),
            );

            return response.data;
        } catch (error: any) {
            this.logger.error(
                `Error enviando mensaje: ${error?.response?.data
                    ? JSON.stringify(error.response.data)
                    : error.message
                }`,
            );
            throw error;
        }
    }
}