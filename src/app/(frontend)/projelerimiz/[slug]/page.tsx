import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChevronRight,
  MapPin,
  Calendar,
  Wrench,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 3600;

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;

  const project = await prisma.project.findFirst({
    where: { slug, isPublished: true },
  });

  if (!project) notFound();

  // Diğer projeler (ilgili projeler)
  const otherProjects = await prisma.project.findMany({
    where: {
      isPublished: true,
      NOT: { id: project.id },
    },
    take: 3,
    orderBy: { order: "asc" },
  });

  // Görseller (JSON'dan parse)
  let projectImages: string[] = [];
  if (project.images) {
    try {
      projectImages = JSON.parse(project.images);
    } catch {
      projectImages = [];
    }
  }

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="bg-muted/30 border-b py-12 md:py-20">
        <div className="container">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8 overflow-x-auto whitespace-nowrap pb-2">
            <Link href="/" className="hover:text-primary transition-colors">Ana Sayfa</Link>
            <ChevronRight className="w-4 h-4 shrink-0" />
            <Link href="/projelerimiz" className="hover:text-primary transition-colors">Projelerimiz</Link>
            <ChevronRight className="w-4 h-4 shrink-0" />
            <span className="text-foreground font-medium">{project.title}</span>
          </nav>

          <div className="max-w-4xl space-y-6">
            <div className="flex flex-wrap gap-3">
              <Badge className="bg-primary text-primary-foreground">{project.method}</Badge>
              <Badge variant="outline" className="text-muted-foreground">
                <MapPin className="w-3 h-3 mr-1" /> {project.location}
              </Badge>
              <Badge variant="outline" className="text-muted-foreground">
                <Calendar className="w-3 h-3 mr-1" /> {project.year}
              </Badge>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-foreground">
              {project.h1}
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* Cover Image */}
      {project.coverImage && (
        <div className="container -mt-8 mb-8 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl border relative">
              <Image
                src={project.coverImage}
                alt={project.h1}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <main className="lg:col-span-8">
            <article className="prose prose-lg prose-slate dark:prose-invert max-w-none">
              <div
                dangerouslySetInnerHTML={{ __html: project.content }}
                className="prose-h2:text-3xl prose-h2:font-bold prose-h2:tracking-tight prose-h2:mt-12 prose-h2:mb-6 prose-p:text-muted-foreground prose-p:leading-relaxed prose-li:text-muted-foreground prose-a:text-primary prose-a:font-bold prose-a:no-underline hover:prose-a:underline"
              />
            </article>

            {/* Proje Görselleri */}
            {projectImages.length > 0 && (
              <div className="mt-16">
                <h3 className="text-2xl font-bold mb-8 text-foreground">Proje Görselleri</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projectImages.map((img, i) => (
                    <div key={i} className="aspect-video rounded-xl overflow-hidden border relative">
                      <Image 
                        src={img} 
                        alt={`${project.title} - Görsel ${i + 1}`} 
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover" 
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </main>

          <aside className="lg:col-span-4 space-y-8">
            {/* Proje Bilgileri */}
            <div className="bg-card border rounded-3xl p-8 space-y-6">
              <h3 className="text-lg font-bold text-foreground border-b pb-4">Proje Bilgileri</h3>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Konum</span>
                  <span className="font-bold text-foreground">{project.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Yıl</span>
                  <span className="font-bold text-foreground">{project.year}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Yöntem</span>
                  <span className="font-bold text-foreground">{project.method}</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="p-8 bg-primary rounded-3xl text-primary-foreground space-y-6 shadow-xl sticky top-24">
              <div className="p-3 bg-white/20 rounded-xl w-fit">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold leading-tight text-primary-foreground">Benzer Bir Proje Mi Düşünüyorsunuz?</h3>
              <p className="text-primary-foreground/80 font-medium">
                Binanız için ücretsiz keşif ve maliyet analizi hizmetimizden yararlanın.
              </p>
              <Link href="/iletisim" className="block text-primary">
                <Button variant="secondary" className="w-full h-12 text-base font-bold shadow-lg">
                  Hemen Başvurun
                </Button>
              </Link>
            </div>

            {/* Diğer Projeler */}
            {otherProjects.length > 0 && (
              <div className="bg-card rounded-3xl border p-8 space-y-6">
                <h4 className="font-bold text-lg border-b pb-4 text-foreground flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-primary" />
                  Diğer Projeler
                </h4>
                <nav className="flex flex-col gap-6">
                  {otherProjects.map((p) => (
                    <Link
                      key={p.id}
                      href={`/projelerimiz/${p.slug}`}
                      className="group block space-y-2"
                    >
                      {p.coverImage && (
                        <div className="aspect-video rounded-lg overflow-hidden relative">
                          <Image 
                            src={p.coverImage} 
                            alt={p.title} 
                            fill
                            sizes="(max-width: 768px) 100vw, 400px"
                            className="object-cover group-hover:scale-105 transition-transform duration-300" 
                          />
                        </div>
                      )}
                      <h5 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors leading-snug">
                        {p.title}
                      </h5>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3" /> {p.location}
                      </div>
                    </Link>
                  ))}
                </nav>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
