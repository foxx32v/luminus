import { WebSocketGateway, WebSocketServer, SubscribeMessage, MessageBody, ConnectedSocket } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { MatrixService } from './matrix.service';
import { AnimateDTO, MatrixAnimate } from './matrix.animate';

export interface MatrixUpdateDto {
    matrix: number[];
}

export interface PointUpdateDto {
    index: number
    color: {
        red: number
        green: number
        blue: number
    }
}

@WebSocketGateway({cors: { origin: '*' }})
export class MatrixGateway {
    constructor(private matrixService: MatrixService,
    private animate: MatrixAnimate) {}
    @WebSocketServer()
    server!: Server;
    async handleConnection(@ConnectedSocket() client: Socket) {
    try {
        const matrix = await this.matrixService.get();
        client.emit('matrix:update', { matrix: matrix ?? Array(256).fill(0xffffff) });
    } catch (e) {client.emit('matrix:error', { message: 'init failed' })}}

    @SubscribeMessage('matrix:update')
    async handleMatrixUpdate(@MessageBody() data: MatrixUpdateDto) {
        this.server.emit('matrix:update', data);
        await this.matrixService.save(data.matrix)
    }

    @SubscribeMessage('point:update')
    async handlePointUpdate(@MessageBody() data: PointUpdateDto) {
        this.server.emit('point:update', data)
        let newMatrix = await this.matrixService.get() || Array(256).fill(0)
        const {red,green,blue} = data.color
        newMatrix[data.index] = (red << 16) | (green << 8) | blue
        await this.matrixService.save(newMatrix)
    }

    @SubscribeMessage('matrix:get')
    async handleMatrixGet(@ConnectedSocket() client: Socket ) {
        const matrix = await this.matrixService.get()
        client.emit('matrix:update', {matrix:matrix??Array(256).fill(0x000000)})
    }

    @SubscribeMessage('preset:animate')
        async handleAnimate(@MessageBody() data: AnimateDTO|null) {
            if (!data) return
        await this.animate.animate({ from: data.from, to: data.to, step: data.step });
}}
