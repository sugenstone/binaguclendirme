import prisma from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import { 
  Calendar, 
  ArrowRight, 
  Search, 
  Clock,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const revalidate = 3600;

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="flex flex-col gap-0 pb-20">
      {/* Header Section */}
      <section className="bg-muted/30 border-b py-20 md:py-24">
        <div className="container text-center max-w-4xl mx-auto space-y-8">
          <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5 px-4 py-1.5">Bilgi Rehberi</Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground">
            Güçlendirme <span className="text-primary">Kütüphanesi</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Bina güçlendirme maliyetleri, yöntemleri, devlet destekleri ve 
            güncel deprem yönetmelikleri hakkında uzman yazılar.
          </p>
          
          {/* Search bar placeholder */}
          <div className="max-w-md mx-auto relative pt-4">
            <label htmlFor="blog-search" className="sr-only">Blog yazılarında ara</label>
            <Input 
              id="blog-search"
              type="search"
              placeholder="Makale ara..." 
              aria-label="Blog yazılarında ara"
              className="h-12 pl-12 rounded-full border-border bg-background focus-visible:ring-primary text-foreground" 
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5 mt-2" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group">
                <article className="flex flex-col h-full bg-card rounded-3xl border border-border overflow-hidden hover:shadow-2xl transition-all duration-300">
                  {/* Image Placeholder with Keyword Badge */}
                  <div className="aspect-[16/10] bg-muted relative overflow-hidden">
                    {post.coverImage ? (
                      <Image 
                        src={post.coverImage} 
                        alt={post.title} 
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/5 transition-all duration-500 transform group-hover:scale-105" />
                    )}
                    <div className="absolute top-6 left-6 z-10">
                      <Badge className="bg-background/90 text-foreground backdrop-blur-md border-none shadow-md px-4 py-1.5 font-bold">
                        {post.keyword}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="p-8 space-y-6 flex flex-col flex-1">
                    <div className="flex items-center gap-6 text-xs font-bold text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        {new Date(post.createdAt).toLocaleDateString("tr-TR")}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary" />
                        5 dk
                      </div>
                    </div>
                    
                    <h2 className="text-2xl font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2 text-foreground">
                      {post.title}
                    </h2>
                    
                    <p className="text-muted-foreground text-base leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="pt-4 mt-auto border-t border-border/50 flex items-center justify-between">
                      <span className="text-sm font-extrabold text-primary flex items-center">
                        Okumaya Başla <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="bg-muted/30 border-y py-20">
        <div className="container text-center max-w-2xl space-y-8">
          <h3 className="text-3xl font-bold tracking-tight text-foreground">E-Bültenimize Katılın</h3>
          <p className="text-muted-foreground text-lg">
            En güncel bina güçlendirme yöntemleri ve devlet desteği duyurularından 
            ilk siz haberdar olun.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Input placeholder="E-posta adresiniz" className="h-12 rounded-xl text-foreground" />
            <Button size="lg" className="h-12 px-8 font-bold bg-primary hover:bg-primary/90 text-primary-foreground">
              Kayıt Ol
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
