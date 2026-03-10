import { Entity, Column, PrimaryColumn } from "typeorm";

@Entity()
export class UserEntity{
    @PrimaryColumn()
    SecretKey: string;

    @Column()
    Displayname: string;

    @Column()
    Checkin: number;

}
