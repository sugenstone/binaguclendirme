import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Building2, 
  ShieldCheck, 
  Award, 
  Users, 
} from "lucide-react";
import Link from "next/link";

export const revalidate = 3600;

export default async function AboutPage() {
  const page = await prisma.page.findUnique({
    where: { slug: "hakkimizda", isPublished: true },
  });

  if (!page) notFound();

  const values = [
    {
      title: "Mühendislik Etiği",
      description: "Tüm projelerimizde bilimsel gerçekler ve mühendislik etiği çerçevesinde hareket ediyoruz.",
      icon: ShieldCheck
    },
    {
      title: "Güven Odaklılık",
      description: "Yaşam alanlarınızı kendi evimiz gibi görüyor, güvenliği en üst seviyede tutuyoruz.",
      icon: Award
    },
    {
      title: "İnovasyon",
      description: "Dünyadaki en güncel güçlendirme teknolojilerini ve malzemelerini kullanıyoruz.",
      icon: Building2
    },
    {
      title: "Şeffaflık",
      description: "Maliyet ve süreç yönetiminde müşterilerimize her adımda detaylı bilgi sağlıyoruz.",
      icon: Users
    }
  ];

  return (
    <div className="flex flex-col gap-0 pb-20">
      {/* Hero Section */}
      <section className="bg-muted/30 border-b py-20 md:py-32">
        <div className="container">
          <div className="max-w-4xl space-y-8">
            <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5 px-4 py-1.5">Hakkımızda</Badge>
            <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
              Geleceği <span className="text-primary">Güvenle</span> İnşa Ediyoruz
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              20 yılı aşkın tecrübemizle, binlerce aileyi depreme karşı daha güvenli evlerle buluşturmanın gururunu yaşıyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* Stats / Story Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">{page.h1}</h2>
              <div className="prose prose-lg prose-slate dark:prose-invert max-w-none">
                <div 
                  dangerouslySetInnerHTML={{ __html: page.content }} 
                  className="prose-h2:text-3xl prose-h2:font-bold prose-h2:mt-12 prose-h2:mb-6 prose-p:text-muted-foreground prose-p:leading-relaxed"
                />
              </div>
              <div className="pt-8 grid grid-cols-2 gap-8 border-t border-border">
                <div className="space-y-2">
                  <p className="text-4xl font-extrabold text-primary">20+</p>
                  <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Yıllık Tecrübe</p>
                </div>
                <div className="space-y-2">
                  <p className="text-4xl font-extrabold text-primary">250+</p>
                  <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Başarılı Proje</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-[4/5] bg-muted rounded-[3rem] border-2 border-border overflow-hidden relative group">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                  <div className="space-y-4 opacity-50 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700">
                    <Building2 className="w-24 h-24 text-primary mx-auto mb-6" />
                    <p className="font-bold text-xl tracking-tight">Güçlü Yapı Mühendislik</p>
                    <p className="text-sm text-muted-foreground font-medium uppercase tracking-[0.2em]">Quality Since 2006</p>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -top-8 -right-8 w-40 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="bg-muted/30 border-y py-20 md:py-32">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 md:mb-24">
            <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5">Değerlerimiz</Badge>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Bizi Biz Yapan İlkelerimiz</h2>
            <p className="text-lg text-muted-foreground">
              İşimizi sadece bir inşaat faaliyeti olarak değil, hayat kurtaran bir sorumluluk olarak görüyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <div key={i} className="bg-card p-10 rounded-3xl border border-border space-y-6 hover:shadow-xl transition-all duration-300 group">
                <div className="p-4 bg-primary/5 rounded-2xl w-fit group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shrink-0">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold leading-tight">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="bg-muted/50 rounded-[3rem] p-8 md:p-20 text-center space-y-12 border border-border relative overflow-hidden">
            <div className="space-y-6 relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight italic text-foreground">&quot;Güvenli Bir Gelecek, Güçlü Bir Yapı İle Başlar.&quot;</h2>
              <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
                <Link href="/hizmetler">
                  <Button size="lg" className="h-14 px-10 font-bold bg-primary hover:bg-primary/90 text-primary-foreground">Hizmetlerimizi Tanıyın</Button>
                </Link>
                <Link href="/iletisim">
                  <Button size="lg" variant="outline" className="h-14 px-10 font-bold border-primary/20 hover:bg-accent text-foreground">Bize Ulaşın</Button>
                </Link>
              </div>
            </div>
            {/* Background pattern placeholder */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none overflow-hidden">
              <div className="text-[20rem] font-black absolute -bottom-20 -right-20 leading-none text-foreground">BUILD</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
