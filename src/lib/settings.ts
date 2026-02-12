import { prisma } from "./prisma";

export async function getSettings(): Promise<Record<string, string>> {
  const settings = await prisma.siteSettings.findMany();
  const map: Record<string, string> = {};
  for (const s of settings) {
    map[s.key] = s.value;
  }
  return map;
}

export async function getSetting(key: string): Promise<string | null> {
  const setting = await prisma.siteSettings.findUnique({ where: { key } });
  return setting?.value ?? null;
}
