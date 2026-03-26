import { Injectable } from '@nestjs/common';

@Injectable()
export class BotService {

    generateReply(message: string): string {
        const text = (message || '').trim().toLowerCase();

        if (!text) {
            return 'No pude leer tu mensaje. Intenta nuevamente.';
        }

        if (text.includes('hola')) {
            return 'Hola 👋 ¿En qué puedo ayudarte?\n1. Horarios\n2. Soporte\n3. Estado de pedido';
        }

        if (text.includes('horario')) {
            return 'Nuestro horario de atención es de lunes a viernes de 08:00 a 18:00.';
        }

        if (text.includes('soporte')) {
            return 'Claro, cuéntame el inconveniente y te ayudo.';
        }

        if (text.includes('estado') || text.includes('pedido')) {
            return 'Envíame tu código de pedido y reviso su estado.';
        }

        if (text.includes('gracias')) {
            return 'Con gusto 🙌';
        }

        return `Recibí tu mensaje: "${message}". Aún estoy en modo básico, pero ya estoy funcionando.`;
    }



}
