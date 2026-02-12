import prisma from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import { 
  Building2, 
  ArrowRight, 
  ShieldCheck, 
  Layers, 
  HardHat, 
  DraftingCompass 
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const revalidate = 3600;

const iconMap: Record<string, React.ElementType> = {
  Layers: Layers,
  Shield: ShieldCheck,
  Building: Building2,
  Home: HardHat,
};

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    where: { isPublished: true },
    orderBy: { order: "asc" },
  });

  return (
    <div className="flex flex-col gap-0 pb-20">
      {/* Header Section */}
      <section className="bg-muted/30 border-b py-20 md:py-24">
        <div className="container">
          <div className="max-w-3xl space-y-6">
            <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5">Hizmetlerimiz</Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground">
              Yapı Güçlendirme <span className="text-primary">Çözümleri</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Mevcut binaların deprem güvenliğini artırmak için uluslararası standartlarda, 
              mühendislik odaklı güçlendirme hizmetleri sunuyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = service.icon && iconMap[service.icon] ? iconMap[service.icon] : Building2;
              return (
                <Link key={service.id} href={`/hizmetler/${service.slug}`} className="group">
                  <Card className="h-full border-border hover:border-primary/20 hover:shadow-xl transition-all duration-300 bg-card overflow-hidden flex flex-col">
                    {service.coverImage && (
                      <div className="aspect-video overflow-hidden relative">
                        <Image 
                          src={service.coverImage} 
                          alt={service.title} 
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}
                    <CardHeader className="p-8">
                      <div className="mb-6 p-4 bg-primary/5 rounded-2xl w-fit group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 transform group-hover:-translate-y-1 text-primary">
                        <Icon className="w-8 h-8" />
                      </div>
                      <CardTitle className="text-2xl font-bold mb-4 leading-tight group-hover:text-primary transition-colors text-foreground">
                        {service.title}
                      </CardTitle>
                      <CardDescription className="text-base leading-relaxed line-clamp-4 text-muted-foreground">
                        {service.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="px-8 pb-8 mt-auto pt-0">
                      <div className="flex items-center text-primary font-bold text-sm">
                        Hizmet Detayları <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/30 border-y py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="p-3 bg-background rounded-xl w-fit border shadow-sm text-primary">
                <DraftingCompass className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Mühendislik Analizi</h3>
              <p className="text-muted-foreground leading-relaxed">
                Her bina için özel deprem analizi ve statik raporlar hazırlayarak 
                en doğru güçlendirme projesini oluşturuyoruz.
              </p>
            </div>
            <div className="space-y-4">
              <div className="p-3 bg-background rounded-xl w-fit border shadow-sm text-primary">
                <HardHat className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Uzman Uygulama</h3>
              <p className="text-muted-foreground leading-relaxed">
                Yılların tecrübesine sahip uygulama ekiplerimizle, projeye %100 
                sadık kalarak yüksek kalitede işçilik sunuyoruz.
              </p>
            </div>
            <div className="space-y-4">
              <div className="p-3 bg-background rounded-xl w-fit border shadow-sm text-primary">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Sertifikalı Malzemeler</h3>
              <p className="text-muted-foreground leading-relaxed">
                Karbon fiberden çelik elemanlara kadar kullanılan tüm malzemeler 
                uluslararası testlerden geçmiş, sertifikalı ürünlerdir.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
