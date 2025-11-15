import { BadRequestException, Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/create-auth.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Auth } from './entities/auth.entity';
import * as bcrypt from "bcrypt";
import * as nodemailer from "nodemailer";

@Injectable()
export class AuthService {
  private transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "alisherabror2023@gmail.com",
      pass: process.env.APP_KEY
    }
  });

  constructor(@InjectModel(Auth) private authModel: typeof Auth) { }

  async register(registerDto: RegisterDto): Promise<{ message: string }> {
    const { username, email, password } = registerDto;

    const user = await this.authModel.findOne({ where: { email } });
    if (user) throw new BadRequestException("User already exists");

    const hashPassword = await bcrypt.hash(password, 12);

    const randomNumber = Array.from({ length: 6 }, () => Math.floor(Math.random() * 10)).join("");

    const otpTime = Date.now() + 120000;

    await this.authModel.create({
      username,
      email,
      password: hashPassword,
      otp: randomNumber,
      otp_time: otpTime
    });

    await this.transporter.sendMail({
      from: "alisherabror2023@gmail.com",
      to: email,
      subject: "lesson",
      text: "prosti",
      html: `<b>${randomNumber}</b>`
    });

    return { message: "Registered please check your email." };
  }
}
