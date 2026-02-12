import prisma from "../src/lib/prisma";
import bcrypt from "bcryptjs";

async function main() {
  const email = "admin@guclu-yapi.com";
  const password = "Admin123!"; // İlk giriş şifresi - mutlaka değiştirin!
  
  // Şifreyi hashle
  const hashedPassword = await bcrypt.hash(password, 10);
  
  // Admin user'ı kontrol et
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });
  
  if (existingUser) {
    console.log("✅ Admin kullanıcı zaten mevcut:", email);
    return;
  }
  
  // Yeni admin user oluştur
  const admin = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name: "Admin",
      role: "admin",
    },
  });
  
  console.log("✅ Admin kullanıcı oluşturuldu!");
  console.log("📧 Email:", email);
  console.log("🔑 Şifre:", password);
  console.log("\n⚠️  GÜVENLİK UYARISI: İlk girişten sonra şifrenizi mutlaka değiştirin!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
