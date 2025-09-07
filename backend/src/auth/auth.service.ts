import { BadRequestException, Injectable } from '@nestjs/common';
import { DbService } from 'src/db/db.service';
import * as bcrypt from 'bcryptjs';
@Injectable()
export class AuthService {
  constructor(private readonly dbService: DbService) {}
  async register(userName: string, email: string, password: string) {
    const user = await this.dbService.user.findFirst({
      where: {
        OR: [{ email }, { userName: userName }],
      },
    });

    if (user) {
      throw new BadRequestException('User already exists');
    }

    const profileImage = `https://api.dicebear.com/7.x/initials/svg?seed=${userName}`;

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await this.dbService.user.create({
      data: {
        userName,
        email,
        encryptedPassword: hashedPassword,
        profileImage: profileImage,
      },
    });

    const { encryptedPassword, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  }

  async login(email: string, password: string) {
    const user = await this.dbService.user.findFirst({
      where: { email },
    });

    if (!user) {
      throw new BadRequestException('User not found');
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.encryptedPassword,
    );

    if (!isPasswordValid) {
      throw new BadRequestException('Invalid password');
    }

    const { encryptedPassword, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}
