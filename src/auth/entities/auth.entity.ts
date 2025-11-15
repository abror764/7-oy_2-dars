import { DataTypes } from "sequelize";
import { AllowNull, Column, Model, Table } from "sequelize-typescript";

@Table({ tableName: 'auth' })
export class Auth extends Model {
    @Column({
        type: DataTypes.STRING,
        allowNull: false
    })
    username: string

    @Column({
        type: DataTypes.STRING,
        allowNull: false
    })
    email: string

    @Column({
        type: DataTypes.STRING,
        allowNull: false
    })
    password: string

    @Column({
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        allowNull: true
    })
    isVerified?: boolean

    @Column({
        type: DataTypes.INTEGER
    })
    otp: number

    @Column({
        type: DataTypes.BIGINT
    })
    otp_time: number


}
