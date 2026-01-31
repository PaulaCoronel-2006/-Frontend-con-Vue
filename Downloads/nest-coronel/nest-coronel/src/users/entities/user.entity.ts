export class User {
  id: number;          // ID único del usuario
  nombre: string;      // Nombre completo
  email: string;       // Email único
  password: string;    // Contraseña hasheada
  createdAt: Date;     // Fecha de creación
  updatedAt?: Date;    // Fecha de actualización (opcional)
}
