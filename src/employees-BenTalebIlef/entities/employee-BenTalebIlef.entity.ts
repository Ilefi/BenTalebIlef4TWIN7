import { Entity, ObjectIdColumn, ObjectId, Column } from 'typeorm';

@Entity('employees') // Collection MongoDB
export class EmployeeBenTalebIlef {
  @ObjectIdColumn()
  _id: ObjectId;

  @Column()
  fullName: string;

  @Column()
  rank: number; // 1, 2 ou 3

  @Column()
  salary: number;
}