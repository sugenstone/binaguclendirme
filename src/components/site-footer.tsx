import Link from "next/link";
import { Building2, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted border-t">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand & Description */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <div className="p-1.5 bg-primary rounded-lg text-primary-foreground">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight">Güçlü Yapı</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Profesyonel bina güçlendirme çözümleriyle yapılarınızı depreme karşı 
              güvenli hale getiriyoruz. 20 yılı aşkın tecrübe ve mühendislik uzmanlığı.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://twitter.com/gucluyapi" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Twitter'da takip edin"
              >
                <Twitter className="w-5 h-5" aria-hidden="true" />
              </a>
              <a 
                href="https://linkedin.com/company/gucluyapi" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn'de bağlanın"
              >
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>
              <a 
                href="https://facebook.com/gucluyapi" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Facebook'ta beğenin"
              >
                <Facebook className="w-5 h-5" aria-hidden="true" />
              </a>
              <a 
                href="https://instagram.com/gucluyapi" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Instagram'da keşfedin"
              >
                <Instagram className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-base mb-6">Hızlı Bağlantılar</h3>
            <ul className="space-y-4">
              {["Hakkımızda", "Hizmetler", "Projelerimiz", "Blog", "İletişim"].map((item) => (
                <li key={item}>
                  <Link 
                    href={`/${item.toLowerCase().replace(/ /g, "-").replace(/ı/g, "i").replace(/ç/g, "c").replace(/ş/g, "s")}`}
                    className="text-muted-foreground hover:text-primary text-sm transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-base mb-6">Hizmetlerimiz</h3>
            <ul className="space-y-4">
              {[
                "Karbon Fiber Güçlendirme",
                "Çelik Mantolama",
                "Betonarme Mantolama",
                "Dışarıdan Güçlendirme",
                "Zemin İyileştirme"
              ].map((service) => (
                <li key={service}>
                  <Link 
                    href="/hizmetler" 
                    className="text-muted-foreground hover:text-primary text-sm transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-base mb-6">İletişim</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 group">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span className="text-muted-foreground text-sm leading-snug">
                  Maslak Mah. Büyükdere Cad. No:123<br />Sarıyer, İstanbul
                </span>
              </li>
              <li className="flex items-center space-x-3 group">
                <Phone className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                <a href="tel:02125550000" className="text-muted-foreground hover:text-primary text-sm transition-colors" aria-label="Telefon: 0 (212) 555 00 00">
                  0 (212) 555 00 00
                </a>
              </li>
              <li className="flex items-center space-x-3 group">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:info@gucluyapi.com" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  info@gucluyapi.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-xs">
            © {currentYear} Güçlü Yapı Mühendislik. Tüm hakları saklıdır.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-muted-foreground hover:text-primary text-xs transition-colors">
              Gizlilik Politikası
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary text-xs transition-colors">
              Kullanım Şartları
            </Link>
            <Link href="/sitemap.xml" className="text-muted-foreground hover:text-primary text-xs transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
