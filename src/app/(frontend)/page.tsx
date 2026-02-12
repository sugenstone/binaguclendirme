import prisma from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { 
  ShieldCheck, 
  Building2, 
  Layers, 
  Hammer, 
  ArrowRight, 
  CheckCircle2, 
  TrendingUp,
  FileText,
  MapPin,
  Calendar,
  Wrench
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

export default async function HomePage() {
  const services = await prisma.service.findMany({
    where: { isPublished: true },
    take: 4,
    orderBy: { order: "asc" },
  });

  const latestPosts = await prisma.blogPost.findMany({
    where: { isPublished: true },
    take: 3,
    orderBy: { createdAt: "desc" },
  });

  const latestProjects = await prisma.project.findMany({
    where: { isPublished: true },
    take: 4,
    orderBy: { order: "asc" },
  });

  const stats = [
    { label: "Tamamlanan Proje", value: "250+", icon: CheckCircle2 },
    { label: "Uzman Mühendis", value: "15+", icon: ShieldCheck },
    { label: "Yıllık Tecrübe", value: "20+", icon: TrendingUp },
    { label: "Memnun Müşteri", value: "%100", icon: Building2 },
  ];

  // Hero section için bir görsel alalım (eğer varsa ilk hizmetin görselini veya sabit bir görseli kullanabiliriz)
  const heroImage = "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop";

  return (
    <div className="flex flex-col gap-0">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background py-20 md:py-32 border-b">
        <div className="absolute inset-0 z-0">
          <Image 
            src={heroImage} 
            alt="Bina Güçlendirme Hero" 
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-10 dark:opacity-5 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>
        <div className="container relative z-10">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">
            <Badge variant="outline" className="px-4 py-1.5 border-primary border-2 text-foreground bg-primary/10 animate-in fade-in slide-in-from-bottom-2 duration-500">
              Depreme Karşı Yapı Güvenliği
            </Badge>
            <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
              Geleceğinizi <span className="text-primary">Güçlendirin</span>, Yaşamınızı Koruyun
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Bina güçlendirme, maliyet, karbon fiber uygulama ve devlet desteği konularında uzman mühendislik çözümleriyle yanınızdayız.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button asChild size="lg" className="h-14 px-8 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/iletisim">
                  Hemen Ücretsiz Keşif Al <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 px-8 text-base font-semibold border-2 border-primary text-foreground hover:bg-primary hover:text-primary-foreground">
                <Link href="/hizmetler">
                  Hizmetlerimizi İnceleyin
                </Link>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* Stats Section */}
      <section className="bg-muted/30 py-12 md:py-16 border-b">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center text-center space-y-2">
                <div className="p-3 bg-background rounded-2xl shadow-sm ring-1 ring-border">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl md:text-4xl font-bold tracking-tight">{stat.value}</div>
                <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-2xl space-y-4 text-left">
              <Badge variant="default" className="bg-primary text-primary-foreground border-0">Hizmetlerimiz</Badge>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Profesyonel <span className="text-primary">Güçlendirme</span> Çözümleri</h2>
              <p className="text-lg text-muted-foreground">
                Yapınızın ihtiyacına en uygun güçlendirme yöntemini uzman mühendislerimizle belirliyoruz.
              </p>
            </div>
            <Link href="/hizmetler">
              <Button variant="ghost" className="text-foreground font-semibold hover:bg-primary hover:text-primary-foreground border border-border" aria-label="Tüm Hizmetleri Görüntüle">
                Tüm Hizmetler <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <Card key={service.id} className="group hover:shadow-xl transition-all duration-300 border-border hover:border-primary/20 bg-card overflow-hidden flex flex-col">
                {service.coverImage && (
                  <div className="aspect-video overflow-hidden relative">
                    <Image 
                      src={service.coverImage} 
                      alt={service.title} 
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                )}
                <CardHeader className="p-6">
                  <div className="mb-4 p-3 bg-primary/5 rounded-xl w-fit group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-bold mb-2 leading-tight">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-3 text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 pt-0 mt-auto">
                  <Link href={`/hizmetler/${service.slug}`}>
                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      Detayları Gör
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 md:py-32 bg-muted/30 border-y">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <Badge variant="default" className="bg-primary text-primary-foreground border-0">Bilgi Rehberi</Badge>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Güçlendirme Hakkında Merak Ettikleriniz</h2>
            <p className="text-lg text-muted-foreground">
              Bina güçlendirme maliyeti, yöntemleri ve devlet destekleri hakkında güncel yazılarımızı okuyun.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group">
                <article className="flex flex-col h-full bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300">
                  <div className="aspect-[16/10] bg-muted relative overflow-hidden">
                    {post.coverImage ? (
                      <Image 
                        src={post.coverImage} 
                        alt={post.title} 
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/5 transition-colors duration-300" />
                    )}
                    <div className="absolute top-4 left-4 z-10">
                      <Badge className="bg-background/90 text-foreground backdrop-blur-sm border-none shadow-sm">
                        {post.keyword}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-6 space-y-4 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                      <FileText className="w-4 h-4" />
                      {new Date(post.createdAt).toLocaleDateString("tr-TR")}
                    </div>
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors leading-tight">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="pt-4 mt-auto flex items-center text-sm font-bold text-foreground">
                      Hemen Oku <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Projelerimiz Section */}
      {latestProjects.length > 0 && (
        <section className="py-20 md:py-32 bg-background">
          <div className="container">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
              <div className="max-w-2xl space-y-4 text-left">
                <Badge variant="default" className="bg-primary text-primary-foreground border-0">Referanslar</Badge>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Tamamlanan <span className="text-primary">Projelerimiz</span></h2>
                <p className="text-lg text-muted-foreground">
                  Türkiye genelinde başarıyla tamamladığımız güçlendirme projelerimizi inceleyin.
                </p>
              </div>
              <Link href="/projelerimiz">
                <Button variant="ghost" className="text-foreground font-semibold hover:bg-primary hover:text-primary-foreground border border-border" aria-label="Tüm Projeleri Görüntüle">
                  Tüm Projeler <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {latestProjects.map((project) => (
                <Link key={project.id} href={`/projelerimiz/${project.slug}`} className="group">
                  <div className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                    <div className="aspect-[4/3] bg-muted relative overflow-hidden">
                      {project.coverImage ? (
                        <Image
                          src={project.coverImage}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                          <Wrench className="w-12 h-12 text-primary/30" />
                        </div>
                      )}
                      <div className="absolute top-3 left-3 z-10">
                        <Badge className="bg-primary text-primary-foreground border-none shadow-md text-[11px]">
                          {project.method}
                        </Badge>
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1 space-y-3">
                      <div className="flex items-center gap-3 text-[11px] font-bold text-muted-foreground">
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {project.location}</span>
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {project.year}</span>
                      </div>
                      <h3 className="text-base font-bold group-hover:text-primary transition-colors leading-tight line-clamp-2 text-foreground">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="bg-primary rounded-[2rem] p-8 md:p-16 relative overflow-hidden text-primary-foreground text-center space-y-8">
            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Binanız İçin En Güvenli Adımı Atın</h2>
              <p className="text-lg md:text-xl text-primary-foreground/80 font-medium">
                Ücretsiz keşif ve detaylı analiz için uzman mühendislerimizle hemen iletişime geçin. 
                Güvenli bir yaşam alanı için yanınızdayız.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button asChild size="lg" variant="secondary" className="h-14 px-8 text-base font-bold shadow-xl bg-background text-foreground hover:bg-background/90">
                  <Link href="/iletisim">
                    Hemen İletişime Geçin
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-14 px-8 text-base font-bold border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  <a href="tel:02125550000" aria-label="Bizi Arayın: 0212 555 00 00">
                    Bizi Arayın: 0212 555 00 00
                  </a>
                </Button>
              </div>
            </div>
            {/* CTA Background Decoration */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-black/10 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />
          </div>
        </div>
      </section>
    </div>
  );
}
