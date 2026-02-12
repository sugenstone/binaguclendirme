import prisma from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Calendar, Wrench } from "lucide-react";

export const revalidate = 3600;

export const metadata = {
  title: "Projelerimiz | Tamamlanan Güçlendirme Projeleri",
  description: "Karbon fiber, çelik mantolama ve betonarme güçlendirme yöntemleriyle tamamladığımız projelerimize göz atın.",
};

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({
    where: { isPublished: true },
    orderBy: { order: "asc" },
  });

  return (
    <div className="flex flex-col gap-0 pb-20">
      {/* Header */}
      <section className="bg-muted/30 border-b py-20 md:py-24">
        <div className="container">
          <div className="max-w-3xl space-y-6">
            <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5">
              Referanslarımız
            </Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground">
              Tamamlanan <span className="text-primary">Projelerimiz</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Türkiye genelinde gerçekleştirdiğimiz bina güçlendirme projelerimizi 
              inceleyin, uzman mühendislik anlayışımızı keşfedin.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container">
          {projects.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              <p className="text-lg">Henüz proje eklenmemiş.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projelerimiz/${project.slug}`}
                  className="group"
                >
                  <article className="flex flex-col h-full bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300">
                    {/* Görsel */}
                    <div className="aspect-[16/10] bg-muted relative overflow-hidden">
                      {project.coverImage ? (
                        <Image
                          src={project.coverImage}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/5 transition-colors duration-300 flex items-center justify-center">
                          <Wrench className="w-16 h-16 text-primary/30" />
                        </div>
                      )}
                      <div className="absolute top-4 left-4 z-10">
                        <Badge className="bg-primary text-primary-foreground border-none shadow-md">
                          {project.method}
                        </Badge>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-4 flex flex-col flex-1">
                      <div className="flex items-center gap-4 text-xs font-bold text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-primary" />
                          {project.location}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-primary" />
                          {project.year}
                        </div>
                      </div>
                      <h2 className="text-xl font-bold group-hover:text-primary transition-colors leading-tight text-foreground">
                        {project.title}
                      </h2>
                      <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed">
                        {project.description}
                      </p>
                      <div className="pt-4 mt-auto border-t border-border/50">
                        <span className="text-sm font-extrabold text-primary flex items-center">
                          Proje Detayları <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-muted/30 border-y py-20">
        <div className="container text-center max-w-3xl space-y-8">
          <h3 className="text-3xl font-bold tracking-tight text-foreground">
            Binanız İçin Güçlendirme Projesi Oluşturalım
          </h3>
          <p className="text-muted-foreground text-lg">
            Uzman mühendislerimizle binanızın durumunu analiz edelim ve en doğru güçlendirme çözümünü belirleyelim.
          </p>
          <Link href="/iletisim">
            <Button size="lg" className="h-14 px-8 font-bold bg-primary hover:bg-primary/90 text-primary-foreground">
              Ücretsiz Keşif Talep Edin
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
