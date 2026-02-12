import { ContactForm } from "@/components/contact-form";
import { Badge } from "@/components/ui/badge";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle,
  ShieldCheck,
  Award
} from "lucide-react";

export default function ContactPage() {
  const contactInfo = [
    {
      icon: Phone,
      title: "Telefon",
      value: "0 (212) 555 00 00",
      href: "tel:02125550000",
      description: "Hafta içi 09:00 - 18:00"
    },
    {
      icon: Mail,
      title: "E-posta",
      value: "info@gucluyapi.com",
      href: "mailto:info@gucluyapi.com",
      description: "7/24 Mesaj Gönderebilirsiniz"
    },
    {
      icon: MapPin,
      title: "Adres",
      value: "Maslak Mah. Sarıyer, İstanbul",
      href: "#",
      description: "Genel Merkez Ofisimiz"
    }
  ];

  return (
    <div className="flex flex-col gap-0 pb-20">
      {/* Header Section */}
      <section className="bg-muted/30 border-b py-20 md:py-24">
        <div className="container">
          <div className="max-w-3xl space-y-6">
            <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5">İletişim</Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
              Bizimle <span className="text-primary">İletişime</span> Geçin
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Binanızın güçlendirilmesi ile ilgili her türlü sorunuz için uzman 
              ekibimiz size yardımcı olmaya hazır.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24 items-start">
            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-12">
              <div className="space-y-8">
                <h2 className="text-3xl font-bold tracking-tight">Size Nasıl Yardımcı Olabiliriz?</h2>
                <div className="grid grid-cols-1 gap-6">
                  {contactInfo.map((info, i) => (
                    <a 
                      key={i} 
                      href={info.href}
                      className="group flex items-start gap-6 p-6 rounded-2xl border border-border hover:border-primary/20 hover:bg-accent transition-all duration-300"
                    >
                      <div className="p-4 bg-primary/5 rounded-2xl group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shrink-0">
                        <info.icon className="w-6 h-6" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-bold text-sm text-muted-foreground uppercase tracking-widest">{info.title}</h3>
                        <p className="text-xl font-bold group-hover:text-primary transition-colors">{info.value}</p>
                        <p className="text-sm text-muted-foreground font-medium">{info.description}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="p-8 bg-muted/50 rounded-3xl border border-border space-y-8">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-background rounded-lg border shadow-sm">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                  </div>
                  <p className="font-bold">Mühendislik Garantisi</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-background rounded-lg border shadow-sm">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <p className="font-bold">Sertifikalı Uygulama</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-background rounded-lg border shadow-sm">
                    <MessageCircle className="w-5 h-5 text-primary" />
                  </div>
                  <p className="font-bold">Hızlı Geri Dönüş</p>
                </div>
              </div>
            </div>

            {/* Form Section */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="container pb-20">
        <div className="aspect-[21/9] bg-muted rounded-[2rem] border-2 border-dashed border-border flex items-center justify-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors duration-500" />
          <div className="relative z-10 text-center space-y-4">
            <MapPin className="w-12 h-12 text-primary mx-auto opacity-50" />
            <p className="font-bold text-muted-foreground uppercase tracking-widest">Harita Görünümü</p>
            <p className="text-sm text-muted-foreground px-8 max-w-sm">Buraya interaktif harita veya lokasyon görseli yerleştirilecektir.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
