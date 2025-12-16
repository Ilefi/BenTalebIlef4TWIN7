import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

interface SalaryAlertBenTalebIlef {
  employeeId: string;
  employeeName: string;
  salary: number;
  threshold: number;
  date: Date;
}

@WebSocketGateway({
  cors: {
    origin: '*', // Autorise toutes les origines
  },
})
export class SalaryAlertBenTalebIlefGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  // ✅ Quand un client se connecte
  handleConnection(client: Socket) {
    console.log(`🔌 Client WebSocket connecté BenTalebIlef: ${client.id}`);
    client.emit('connected', { 
      message: 'Connecté au service d\'alertes salariales BenTalebIlef',
      threshold: 4000 
    });
  }

  // ✅ Quand un client se déconnecte
  handleDisconnect(client: Socket) {
    console.log(`🔌 Client WebSocket déconnecté BenTalebIlef: ${client.id}`);
  }

  // ✅ Méthode pour envoyer une alerte salaire
  sendSalaryAlert(alert: SalaryAlertBenTalebIlef) {
    console.log(`📢 Émission alerte salaire BenTalebIlef: ${alert.employeeName} - ${alert.salary} DT`);
    
    this.server.emit('salary-alert', {
      type: 'SALARY_ALERT_BenTalebIlef',
      message: `🚨 ALERTE: ${alert.employeeName} dépasse 4000 DT`,
      details: `Salaire: ${alert.salary} DT | Seuil: ${alert.threshold} DT`,
      data: alert,
      timestamp: new Date().toISOString(),
    });
  }

  // ✅ Méthode bonus pour notifications générales
  sendNotification(message: string) {
    this.server.emit('notification', {
      type: 'NOTIFICATION_BenTalebIlef',
      message,
      timestamp: new Date().toISOString(),
    });
  }
}