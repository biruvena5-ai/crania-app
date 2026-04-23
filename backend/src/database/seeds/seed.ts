import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { UsersService } from '../../modules/users/users.service';
import * as bcrypt from 'bcrypt';
import { UserRole } from '../../modules/users/entities/user.entity';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const usersService = app.get(UsersService);

  console.log('🌱 Seeding database...');

  // Create default class (will be added when Classes module is complete)
  
  // Create admin user
  const adminExists = await usersService.findByEmail('admin@fkunp.ac.id');
  if (!adminExists) {
    await usersService.create({
      email: 'admin@fkunp.ac.id',
      nim: '2025000001',
      password: await bcrypt.hash('Admin123!', 10),
      fullName: 'Admin Craniora',
      role: UserRole.ADMIN,
      isActive: true,
      isEmailVerified: true,
    });
    console.log('✅ Admin user created');
  }

  // Create bendahara user
  const bendaharaExists = await usersService.findByEmail('bendahara@fkunp.ac.id');
  if (!bendaharaExists) {
    await usersService.create({
      email: 'bendahara@fkunp.ac.id',
      nim: '2025000002',
      password: await bcrypt.hash('Bendahara123!', 10),
      fullName: 'Bendahara Kelas',
      role: UserRole.BENDAHARA,
      isActive: true,
      isEmailVerified: true,
    });
    console.log('✅ Bendahara user created');
  }

  // Create sample students
  const students = [
    { email: 'mahasiswa1@fkunp.ac.id', nim: '2025000003', name: 'Ahmad Rizki' },
    { email: 'mahasiswa2@fkunp.ac.id', nim: '2025000004', name: 'Siti Nurhaliza' },
    { email: 'mahasiswa3@fkunp.ac.id', nim: '2025000005', name: 'Budi Santoso' },
    { email: 'mahasiswa4@fkunp.ac.id', nim: '2025000006', name: 'Dewi Lestari' },
    { email: 'mahasiswa5@fkunp.ac.id', nim: '2025000007', name: 'Eko Prasetyo' },
  ];

  for (const student of students) {
    const exists = await usersService.findByEmail(student.email);
    if (!exists) {
      await usersService.create({
        email: student.email,
        nim: student.nim,
        password: await bcrypt.hash('Mahasiswa123!', 10),
        fullName: student.name,
        role: UserRole.MAHASISWA,
        isActive: true,
        isEmailVerified: true,
      });
      console.log(`✅ Student ${student.name} created`);
    }
  }

  console.log('🎉 Seeding completed!');
  await app.close();
}

seed().catch((error) => {
  console.error('❌ Seeding failed:', error);
  process.exit(1);
});
