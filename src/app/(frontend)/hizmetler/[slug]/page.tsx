import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle2, 
  ChevronRight,
  MessageSquare,
  Tag as TagIcon
} from "lucide-react";
import Link from "next/link";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 3600;

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  
  const service = await prisma.service.findFirst({
    where: { slug, isPublished: true },
    include: { tags: true }
  });

  if (!service) notFound();

  // İlgili içerikler (Blog yazıları): Bu hizmetle ortak etiketi olan blog yazıları
  const tagIds = service.tags.map(t => t.id);
  const relatedPosts = await prisma.blogPost.findMany({
    where: { 
      isPublished: true,
      tags: { some: { id: { in: tagIds } } }
    },
    take: 3,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="pb-20">
      <section className="bg-muted/30 border-b py-12 md:py-20">
        <div className="container">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8 overflow-x-auto whitespace-nowrap pb-2">
            <Link href="/" className="hover:text-primary transition-colors">Ana Sayfa</Link>
            <ChevronRight className="w-4 h-4 shrink-0" />
            <Link href="/hizmetler" className="hover:text-primary transition-colors">Hizmetler</Link>
            <ChevronRight className="w-4 h-4 shrink-0" />
            <span className="text-foreground font-medium">{service.title}</span>
          </nav>
          
          <div className="max-w-4xl space-y-6">
            <div className="flex flex-wrap gap-2">
              {service.tags.map(tag => (
                <Badge key={tag.id} variant="outline" className="text-primary border-primary/20 bg-primary/5 font-bold uppercase tracking-wider text-[10px]">
                  {tag.name}
                </Badge>
              ))}
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-foreground">
              {service.h1}
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
              {service.description}
            </p>
          </div>
        </div>
      </section>

      {/* Cover Image */}
      {service.coverImage && (
        <div className="container -mt-8 mb-8 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl border relative">
              <Image 
                src={service.coverImage} 
                alt={service.h1} 
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      )}

      <div className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <main className="lg:col-span-8">
            <article className="prose prose-lg prose-slate dark:prose-invert max-w-none">
              <div 
                dangerouslySetInnerHTML={{ __html: service.content }} 
                className="prose-h2:text-3xl prose-h2:font-bold prose-h2:tracking-tight prose-h2:mt-12 prose-h2:mb-6 prose-p:text-muted-foreground prose-p:leading-relaxed prose-li:text-muted-foreground prose-a:text-primary prose-a:font-bold prose-a:no-underline hover:prose-a:underline"
              />
            </article>

            <div className="mt-20 p-8 md:p-12 bg-muted/30 rounded-3xl border border-border">
              <h3 className="text-2xl font-bold mb-8 text-foreground">Neden Bizi Tercih Etmelisiniz?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  "Uzman Mühendislik Kadrosu",
                  "Deprem Yönetmeliğine %100 Uygunluk",
                  "Yüksek Kaliteli Sertifikalı Malzeme",
                  "Ekonomik ve Dayanıklı Çözümler",
                  "Hızlı ve Temiz Uygulama Süreci",
                  "Ücretsiz Keşif ve Teknik Destek"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </main>

          <aside className="lg:col-span-4 space-y-8">
            <div className="p-8 bg-primary rounded-3xl text-primary-foreground space-y-6 shadow-xl sticky top-24">
              <div className="p-3 bg-white/20 rounded-xl w-fit">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold leading-tight text-primary-foreground">Fiyat Teklifi Almak İster misiniz?</h3>
              <p className="text-primary-foreground/80 font-medium">
                Binanızın durumu hakkında bilgi verin, size en uygun güçlendirme maliyetini hesaplayalım.
              </p>
              <Link href="/iletisim" className="block text-primary">
                <Button variant="secondary" className="w-full h-12 text-base font-bold shadow-lg">
                  Hemen Başvurun
                </Button>
              </Link>
            </div>

            {relatedPosts.length > 0 && (
              <div className="bg-card rounded-3xl border border-border p-8 space-y-6">
                <h4 className="font-bold text-lg border-b pb-4 text-foreground flex items-center gap-2">
                  <TagIcon className="w-4 h-4 text-primary" />
                  İlgili Rehberler
                </h4>
                <nav className="flex flex-col gap-6">
                  {relatedPosts.map((p) => (
                    <Link 
                      key={p.id} 
                      href={`/blog/${p.slug}`}
                      className="group block space-y-2"
                    >
                      <h5 className="font-bold text-sm text-muted-foreground group-hover:text-primary transition-colors leading-snug">{p.title}</h5>
                      <div className="text-[10px] font-bold text-primary uppercase tracking-widest flex items-center gap-1">
                        Okumaya Başla <ChevronRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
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
