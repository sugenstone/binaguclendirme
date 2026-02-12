import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Calendar, 
  Tag as TagIcon, 
  Share2, 
  ChevronRight,
  User,
  Clock,
  ArrowLeft,
  MessageSquare
} from "lucide-react";
import Link from "next/link";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 3600;

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  
  const post = await prisma.blogPost.findFirst({
    where: { slug, isPublished: true },
    include: { tags: true } // Etiketleri dahil et
  });

  if (!post) notFound();

  // İlgili içerikler: Ortak etiketi olan diğer yazılar
  const tagIds = post.tags.map(t => t.id);
  const relatedPosts = await prisma.blogPost.findMany({
    where: { 
      isPublished: true,
      NOT: { id: post.id },
      tags: { some: { id: { in: tagIds } } }
    },
    take: 3,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="pb-20">
      <section className="bg-muted/30 border-b py-16 md:py-24">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <Link href="/blog" className="flex items-center gap-2 text-sm font-bold text-primary group">
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              Blog&apos;a Geri Dön
            </Link>
            
            <div className="space-y-6">
              <div className="flex flex-wrap gap-2">
                {post.tags.map(tag => (
                  <Badge key={tag.id} variant="outline" className="text-primary border-primary/20 px-3 py-1 bg-primary/5">
                    #{tag.name}
                  </Badge>
                ))}
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-foreground">
                {post.h1}
              </h1>
              <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-muted-foreground border-t border-border/50 pt-8">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>Güçlü Yapı Editör</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(post.createdAt).toLocaleDateString("tr-TR")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>5 Dakika Okuma</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cover Image */}
      {post.coverImage && (
        <div className="container -mt-8 mb-8 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl border relative">
              <Image 
                src={post.coverImage} 
                alt={post.h1} 
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      )}

      <div className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <article className="lg:col-span-8 max-w-none">
            <div className="prose prose-lg prose-slate dark:prose-invert max-w-none">
              <div 
                dangerouslySetInnerHTML={{ __html: post.content }} 
                className="prose-h2:text-3xl prose-h2:font-bold prose-h2:tracking-tight prose-h2:mt-12 prose-h2:mb-6 prose-p:text-muted-foreground prose-p:leading-relaxed prose-li:text-muted-foreground prose-a:text-primary prose-a:font-bold prose-a:no-underline hover:prose-a:underline"
              />
            </div>

            <div className="mt-16 pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex flex-wrap items-center gap-4">
                <TagIcon className="w-5 h-5 text-primary" />
                {post.tags.map(tag => (
                  <Badge key={tag.id} variant="secondary" className="px-3 py-1 font-medium">{tag.name}</Badge>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-muted-foreground mr-2 text-foreground">Paylaş:</span>
                <Button variant="outline" size="icon" className="rounded-full w-10 h-10 border-border" aria-label="Bu makaleyi paylaş">
                  <Share2 className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-12">
            <div className="p-8 bg-primary rounded-3xl text-primary-foreground space-y-6 shadow-xl">
              <div className="p-3 bg-white/20 rounded-xl w-fit">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold leading-tight text-primary-foreground">Profesyonel Destek Alın</h3>
              <p className="text-primary-foreground/80 font-medium leading-relaxed">
                Binanız için güçlendirme projesi veya maliyet analizi mi gerekiyor? 
                Hemen mühendislerimize danışın.
              </p>
              <Link href="/iletisim" className="block text-primary">
                <Button variant="secondary" className="w-full h-12 text-base font-bold shadow-lg">
                  Bize Ulaşın
                </Button>
              </Link>
            </div>

            {relatedPosts.length > 0 && (
              <div className="space-y-6">
                <h4 className="font-bold text-xl border-b pb-4 text-foreground">İlgili Yazılar</h4>
                <div className="flex flex-col gap-8">
                  {relatedPosts.map((rp) => (
                    <Link key={rp.id} href={`/blog/${rp.slug}`} className="group space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold text-primary">
                        <Calendar className="w-3 h-3" />
                        {new Date(rp.createdAt).toLocaleDateString("tr-TR")}
                      </div>
                      <h5 className="font-bold text-base leading-snug group-hover:text-primary transition-colors line-clamp-2 text-foreground">
                        {rp.title}
                      </h5>
                      <div className="text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all text-primary">
                        Devamını Oku <ChevronRight className="w-4 h-4" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
