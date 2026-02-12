import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL || "file:./prisma/dev.db",
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // 1. Temizlik
  await prisma.tag.deleteMany({});
  await prisma.blogPost.deleteMany({});
  await prisma.service.deleteMany({});
  await prisma.page.deleteMany({});
  await prisma.siteSettings.deleteMany({});
  await prisma.fAQ.deleteMany({});
  await prisma.project.deleteMany({});

  // 2. Site Ayarları
  const settings = [
    { key: "companyName", value: "Güçlü Yapı Mühendislik & Güçlendirme" },
    { key: "phone", value: "0 (212) 555 00 00" },
    { key: "email", value: "info@gucluyapi.com" },
    { key: "address", value: "Maslak Mah. Büyükdere Cad. No:123, Sarıyer, İstanbul" },
    { key: "description", value: "2026 güncel deprem yönetmeliğine tam uyumlu, Karbon Fiber (CFRP), Çelik Mantolama ve Betonarme Perde sistemleri ile profesyonel bina güçlendirme çözümleri sunuyoruz." },
    { key: "footerText", value: "© 2026 Güçlü Yapı Mühendislik. Tüm hakları saklıdır. Deprem güvenliği bir seçenek değil, zorunluluktur." },
  ];
  for (const s of settings) { await prisma.siteSettings.create({ data: s }); }

  // 3. Etiketler
  const tagData = [
    { name: "Maliyet", slug: "maliyet" },
    { name: "Karbon Fiber", slug: "karbon-fiber" },
    { name: "Deprem Güvenliği", slug: "deprem-guvenligi" },
    { name: "Yasal Mevzuat", slug: "yasal-mevzuat" },
    { name: "İstanbul", slug: "istanbul" },
    { name: "Mühendislik", slug: "muhendislik" },
    { name: "Devlet Desteği", slug: "devlet-destegi" },
    { name: "Çelik Güçlendirme", slug: "celik-guclendirme" },
    { name: "Betonarme", slug: "betonarme" },
  ];
  const tags: any = {};
  for (const t of tagData) { tags[t.slug] = await prisma.tag.create({ data: t }); }

  // 4. Hizmetler
  const services = [
    {
      slug: "karbon-fiber-guclendirme",
      title: "Karbon Fiber Güçlendirme (CFRP)",
      h1: "Karbon Fiber (CFRP) Sistemleri ile Yapısal Güçlendirme",
      metaTitle: "Karbon Fiber Güçlendirme | Bina Güçlendirme Karbon Fiber 2026",
      metaDescription: "Karbon fiber (CFRP) ile bina güçlendirme nedir? Hızlı, kırmadan uygulama ve 2026 maliyetleri.",
      description: "Çelikten 10 kat daha dayanıklı Karbon Fiber (CFRP) ile yapılarınızı kırmadan, dökmeden ve alan kaybetmeden güçlendiriyoruz.",
      icon: "Layers",
      order: 1,
      isPublished: true,
      tags: { connect: [{ id: tags["karbon-fiber"].id }, { id: tags["muhendislik"].id }, { id: tags["deprem-guvenligi"].id }] },
      content: `
        <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ec4?q=80&w=2070&auto=format&fit=crop" alt="Karbon Fiber Uygulaması" class="w-full h-auto rounded-xl mb-6" />
        <h2>Karbon Fiber (CFRP) Nedir?</h2>
        <p>Carbon Fiber Reinforced Polymer (CFRP), 2026 yılında yapı güçlendirme sektörünün vazgeçilmez teknolojisidir. Havacılık sanayinden inşaata aktarılan bu malzeme, çelikten 10 kat daha dayanıklı ancak çok daha hafiftir. Özellikle <a href="/blog/bina-guclendirme-maliyet">bina güçlendirme maliyeti</a> açısından betonarme yöntemlere göre işçilik ve süre avantajı sağlar.</p>
        <h3>Uygulama Süreci</h3>
        <ol>
          <li><strong>Yüzey Hazırlığı:</strong> Beton yüzeyi taşlanarak temizlenir.</li>
          <li><strong>Astar:</strong> Epoksi esaslı astar ile yapışma yüzeyi hazırlanır.</li>
          <li><strong>Laminasyon:</strong> Karbon fiber kumaşlar epoksi reçine ile kolona sarılır.</li>
        </ol>
        <p>Daha fazla bilgi için <a href="/blog/bina-guclendirme-karbon-fiber">karbon fiber rehberimizi</a> okuyabilirsiniz.</p>
      `
    },
    {
      slug: "celik-mantolama",
      title: "Çelik Mantolama Çözümleri",
      h1: "Çelik Sistemlerle Yapısal Kapasite Artırımı",
      metaTitle: "Çelik Mantolama | Çelik Kafes Güçlendirme 2026",
      metaDescription: "Yüksek mukavemetli çelik kafes sistemleri ile bina güçlendirme çözümleri.",
      description: "Yapısal elemanların çevresine örülen yüksek mukavemetli çelik karkas sistemlerle, binanızın taşıma kapasitesini artırın.",
      icon: "Shield",
      order: 2,
      isPublished: true,
      tags: { connect: [{ id: tags["celik-guclendirme"].id }, { id: tags["muhendislik"].id }] },
      content: `
        <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop" alt="Çelik Mantolama" class="w-full h-auto rounded-xl mb-6" />
        <h2>Çelik Mantolama Teknikleri</h2>
        <p>Çelik mantolama, betonarme elemanların çelik levhalar veya köşebentler ile hapsedilmesi işlemidir. Bu yöntem <a href="/hizmetler/karbon-fiber-guclendirme">karbon fiber güçlendirme</a> ile hibrit olarak da kullanılabilir.</p>
        <p>2026 yılı güncel yasal düzenlemeleri hakkında bilgi için <a href="/blog/bina-guclendirme-devlet-destegi">devlet desteği</a> yazımızı okuyabilirsiniz.</p>
      `
    },
    {
      slug: "betonarme-mantolama",
      title: "Betonarme Mantolama ve Perde Duvar",
      h1: "Geleneksel ve Güvenilir: Betonarme Güçlendirme",
      metaTitle: "Betonarme Mantolama | Bina Güçlendirme Teknikleri",
      metaDescription: "Kesit büyütme ve perde duvar ekleme yöntemleriyle bina güçlendirme rehberi.",
      description: "Mevcut taşıyıcı sistemi yeni donatı ve yüksek dayanımlı beton ile sararak yapınızı adeta yeniden inşa edin.",
      icon: "Building",
      order: 3,
      isPublished: true,
      tags: { connect: [{ id: tags["betonarme"].id }, { id: tags["deprem-guvenligi"].id }] },
      content: `
        <img src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop" alt="Betonarme Güçlendirme" class="w-full h-auto rounded-xl mb-6" />
        <h2>Betonarme Mantolama Nedir?</h2>
        <p>Betonarme mantolama, mevcut kolonların etrafına yeni donatı örülerek beton dökülmesi ve kesitinin büyütülmesidir. Yapının rijitliğini en çok artıran yöntemdir. Bu işlem sırasında <a href="/blog/bina-guclendirme-nasil-yapilir">uygulama adımlarını</a> takip etmek hayati önem taşır.</p>
      `
    },
    {
      slug: "disaridan-guclendirme",
      title: "Dışarıdan Bina Güçlendirme",
      h1: "Bina Tahliyesi Gerektirmeyen Dıştan Güçlendirme",
      metaTitle: "Dışarıdan Bina Güçlendirme | Tahliyesiz Güçlendirme 2026",
      metaDescription: "Dışarıdan bina güçlendirme nasıl yapılır? Bina sakinleri evdeyken uygulanan modern yöntemler.",
      description: "Binanızın içine girmeden, sadece dış cepheden uygulanan perde duvar sistemleri ile hayatınıza ara vermeden güçlenin.",
      icon: "Home",
      order: 4,
      isPublished: true,
      tags: { connect: [{ id: tags["istanbul"].id }, { id: tags["muhendislik"].id }] },
      content: `
        <img src="https://images.unsplash.com/photo-1590069230002-70cc69476052?q=80&w=2071&auto=format&fit=crop" alt="Dışarıdan Güçlendirme" class="w-full h-auto rounded-xl mb-6" />
        <h2>Dışarıdan Güçlendirme Avantajları</h2>
        <p>Binanın dış aksına eklenen yeni perdeler sayesinde <a href="/blog/disaridan-bina-guclendirme">dışarıdan bina güçlendirme</a> işlemi bina sakinlerini tahliye etmeden tamamlanabilir.</p>
      `
    }
  ];
  for (const s of services) { await prisma.service.create({ data: s }); }

  // 5. Blog Yazıları
  const posts = [
    {
      slug: "bina-guclendirme-nedir",
      title: "Bina Güçlendirme Nedir? 2026 Kapsamlı Rehber",
      h1: "Bina Güçlendirme Hakkında Bilmeniz Gereken Her Şey",
      metaTitle: "Bina Güçlendirme Nedir? | 2026 Deprem Güvenliği Rehberi",
      metaDescription: "Bina güçlendirme nedir, neden yapılır? Riskli yapı tespiti ve güçlendirme süreci hakkında güncel bilgiler.",
      excerpt: "Bina güçlendirme, mevcut yapıların deprem performansını artırmak için yapılan mühendislik müdahaleleridir. İşte detaylar.",
      keyword: "bina güçlendirme nedir",
      coverImage: "https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?q=80&w=2070&auto=format&fit=crop",
      isPublished: true,
      publishedAt: new Date(),
      tags: { connect: [{ id: tags["deprem-guvenligi"].id }, { id: tags["muhendislik"].id }] },
      content: `
        <p><strong>Bina güçlendirme</strong>, deprem kuşağında yer alan ülkemizde can güvenliğini sağlamanın en etkili yoludur. Süreç hakkında detaylı bilgi için <a href="/blog/bina-guclendirme-nasil-yapilir">nasıl yapılır</a> yazımıza bakabilirsiniz.</p>
        <h2>Neden Önemli?</h2>
        <p>1999 öncesi yapılan binaların çoğu güncel yönetmeliklere uygun değildir. <a href="/hizmetler/karbon-fiber-guclendirme">Karbon fiber</a> gibi yöntemlerle bu binalar kurtarılabilir.</p>
      `
    },
    {
      slug: "bina-guclendirme-maliyet",
      title: "Bina Güçlendirme Maliyet Rehberi 2026",
      h1: "2026 Bina Güçlendirme Maliyetleri ve Birim Fiyatlar",
      metaTitle: "Bina Güçlendirme Maliyet 2026 | Güncel m2 Fiyatları",
      metaDescription: "2026 bina güçlendirme maliyeti ne kadar? Karbon fiber ve çelik maliyet karşılaştırması.",
      excerpt: "2026 yılı piyasa koşullarında bina güçlendirme maliyetlerini tüm detaylarıyla analiz ediyoruz.",
      keyword: "bina güçlendirme maliyet",
      coverImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2070&auto=format&fit=crop",
      isPublished: true,
      publishedAt: new Date(),
      tags: { connect: [{ id: tags["maliyet"].id }, { id: tags["devlet-destegi"].id }] },
      content: `
        <p>2026 yılı itibarıyla m² maliyetleri 2.800 TL'den başlamaktadır. <a href="/blog/bina-guclendirme-devlet-destegi">Devlet desteği</a> ile bu maliyetler daha katlanılabilir hale gelmektedir.</p>
        <h2>Yöntemlere Göre Fiyatlar</h2>
        <ul>
          <li>Karbon Fiber: 2.800 - 4.500 TL/m²</li>
          <li>Betonarme: 3.500 - 6.000 TL/m²</li>
        </ul>
      `
    },
    {
      slug: "bina-guclendirme-nasil-yapilir",
      title: "Bina Güçlendirme Nasıl Yapılır? 2026 Adım Adım Rehber",
      h1: "Türkiye'de Bina Güçlendirme Süreci: 2026 Güncel Adımlar",
      metaTitle: "Bina Güçlendirme Nasıl Yapılır? | 2026 Adım Adım Uygulama",
      metaDescription: "2026 Türkiye Bina Deprem Yönetmeliği ve güncel yasalar eşliğinde adım adım bina güçlendirme süreci, maliyetler ve devlet destekleri.",
      excerpt: "Türkiye'de bina güçlendirme süreci, 2026 güncel yönetmelikleri, maliyetleri ve devlet destekleriyle adım adım nasıl işler? İşte uzman rehberi.",
      keyword: "bina güçlendirme nasıl yapılır",
      coverImage: "https://images.unsplash.com/photo-1503387762-592dee58c460?q=80&w=2070&auto=format&fit=crop",
      isPublished: true,
      publishedAt: new Date(),
      tags: { connect: [{ id: tags["muhendislik"].id }, { id: tags["yasal-mevzuat"].id }, { id: tags["deprem-guvenligi"].id }] },
      content: `
        <p>Türkiye'de <strong>bina güçlendirme süreci</strong>, özellikle 1999 Marmara Depremi ve 2023 Kahramanmaraş depremleri sonrası büyük önem kazandı. 2026 itibarıyla süreç, <strong>Türkiye Bina Deprem Yönetmeliği (TBDY-2018)</strong> Bölüm 15 esas alınarak yürütülüyor; ancak Çevre, Şehircilik ve İklim Değişikliği Bakanlığı'nın 2025-2026 döneminde hazırladığı ayrı bir <strong>"Türkiye Bina Deprem Güçlendirme Yönetmeliği"</strong> taslağı çalışmaları devam ediyor.</p>
        
        <p>2026'da güçlendirme, hem <strong>6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun</strong> hem de <strong>Kat Mülkiyeti Kanunu md. 19/2</strong> yoluyla iki farklı kulvarda ilerliyor. Maliyetler daire başına ortalama 900.000 TL'den başlayıp 4.500.000 TL'ye kadar çıkabiliyor.</p>

        <h3>1. Ön Değerlendirme ve Farkındalık Aşaması (1-3 Ay)</h3>
        <p>Binanızın depreme karşı durumunu anlamadan güçlendirme başlamaz. Bina yaşınız 1999 öncesi ise risk çok yüksektir. 2026'da Bakanlık, kamu binalarında <strong>KADEV projesi</strong> gibi enerji + deprem güçlendirme çalışmalarını yaygınlaştırıyor.</p>

        <h3>2. Riskli Yapı Tespiti veya Bağımsız Performans Analizi (2-6 Ay)</h3>
        <p>İki yol mevcuttur:</p>
        <ul>
          <li><strong>A) Riskli Yapı Tespiti:</strong> 6306 sayılı Kanun yoluyla lisanslı kuruluşlara başvuru yapılır. "Yarısı Bizden" kampanyası 2026 sonuna kadar devam etmektedir.</li>
          <li><strong>B) Bağımsız Performans Analizi:</strong> Kat Mülkiyeti Kanunu md. 19/2 yoluyla, tek bir malikin başvurusuyla mahkeme yoluyla tespit yapılabilir.</li>
        </ul>

        <h3>3. Kat Malikleri Karar Alma Süreci (1-4 Ay)</h3>
        <p>Riskli yapı statüsünde maliklerin <strong>4/5 çoğunluğu</strong> ile karar alınır. 2026'da "Yarısı Bizden" desteği kişi başı 1.5-2 milyon TL civarına yaklaşmıştır.</p>

        <h3>4. Güçlendirme Projesi Hazırlama (2-6 Ay)</h3>
        <p>Yetkili statik proje firması tarafından TBDY-2018 Bölüm 15'e göre hazırlanır. 2026'da <a href="/hizmetler/karbon-fiber-guclendirme">karbon fiber sarma</a>, sismik izolatör ve dıştan perde ekleme gibi yöntemler daha fazla teşvik edilmektedir.</p>

        <h3>5. Proje Onay ve Ruhsat Alma Süreci (3-8 Ay)</h3>
        <p>Belediye onayından sonra <strong>Güçlendirme Yapı Ruhsatı</strong> düzenlenir. 2026'da dijital yapı izleme sistemi ile süreç online takip edilebilmektedir.</p>

        <h3>6. Uygulama ve İnşaat Aşaması (6-18 Ay)</h3>
        <p>Şantiye kurulur, bina kullanımına göre kısmi tahliye veya boşaltmadan ilerlenir. <a href="/hizmetler/celik-mantolama">Çelik mantolama</a> veya perde duvar ekleme gibi teknikler titizlikle uygulanır.</p>

        <h3>7. İş Bitirme, İskan ve Tescil (1-3 Ay)</h3>
        <p>İş tamamlanınca yapı kullanım izni alınır. Tapuda şerh kalkar ve bina değeri artar. Sigorta primlerinde indirim avantajları sağlanabilir.</p>

        <div class="bg-muted p-4 rounded-lg mt-6">
          <p><strong>2026 Önemli Tavsiye:</strong> Mutlaka lisanslı ve referanslı firmalarla çalışın. <a href="/iletisim">Ücretsiz keşif</a> için uzman ekibimizle görüşebilirsiniz.</p>
        </div>
      `
    },
    {
      slug: "bina-guclendirme-devlet-destegi",
      title: "Bina Güçlendirme Devlet Desteği 2026",
      h1: "2026 Yılı Bina Güçlendirme Teşvik Paketleri",
      metaTitle: "Bina Güçlendirme Devlet Desteği | 2026 Güncel Hibeler",
      metaDescription: "Devlet desteği, kira yardımı ve faizsiz kredi imkanları.",
      excerpt: "Devletin sunduğu hibe ve kredi imkanlarıyla binanızı ekonomik güçlendirin.",
      keyword: "bina güçlendirme devlet desteği",
      coverImage: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073&auto=format&fit=crop",
      isPublished: true,
      publishedAt: new Date(),
      tags: { connect: [{ id: tags["devlet-destegi"].id }, { id: tags["yasal-mevzuat"].id }] },
      content: `
        <h2>2026 Yılı Bina Güçlendirme Devlet Destekleri</h2>
        <p>Türkiye'de deprem riski altındaki binaların güçlendirilmesi için devlet, 2026 yılında kapsamlı teşvik paketleri sunmaktadır. <strong>Çevre, Şehircilik ve İklim Değişikliği Bakanlığı</strong>, <strong>TOKİ</strong> ve <strong>İller Bankası</strong> iş birliğiyle yürütülen bu destekler, maliyet yükünü önemli ölçüde azaltmaktadır.</p>

        <p>2023 Kahramanmaraş depremleri sonrası güçlendirilen yasal mevzuat ile birlikte, devlet desteği almak daha kolay hale gelmiştir. <a href="/blog/bina-guclendirme-maliyet">Maliyet hesaplaması</a> yaparken bu teşvikleri mutlaka göz önünde bulundurmalısınız. 2026 itibarıyla destekler, <strong>600.000 TL'ye kadar faiz destekli kredi</strong> ve bazı durumlarda <strong>%50'ye varan hibe</strong> imkanları sunmaktadır.</p>

        <h2>1. TOKİ Konut Kredisi Faiz Desteği Programı</h2>
        <p>TOKİ (Toplu Konut İdaresi), 6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun kapsamında riskli yapı tespit edilen binalardaki konut sahiplerine <strong>faizsiz veya düşük faizli kredi</strong> imkanı sunmaktadır.</p>

        <h3>Kredi Miktarları ve Koşullar (2026)</h3>
        <ul>
          <li><strong>Maksimum Kredi Tutarı:</strong> 600.000 TL (daire başına)</li>
          <li><strong>Faiz Oranı:</strong> %0 - %5 (gelir seviyesine göre değişken)</li>
          <li><strong>Vade:</strong> 10 yıl (120 ay)</li>
          <li><strong>Geri Ödeme:</strong> Eşit taksitlerle, ilk 6 ay ödemesiz (grace period)</li>
          <li><strong>Teminat:</strong> Konut üzerine ipotek konulması</li>
        </ul>

        <h3>Başvuru Koşulları</h3>
        <p>TOKİ kredisinden yararlanmak için aşağıdaki şartlar aranır:</p>
        <ol>
          <li>Binanın <strong>6306 sayılı kanun kapsamında riskli yapı</strong> olarak tespit edilmiş olması</li>
          <li>Başvuru sahibinin konut sahibi veya intifa hakkı sahibi olması</li>
          <li>Hanede kişi başına düşen aylık gelirin <strong>asgari ücretin 3 katını</strong> geçmemesi (düşük faiz için)</li>
          <li>Daha önce TOKİ'den konut kredisi almamış olmak</li>
          <li>Yapı denetim firması ve lisanslı firma ile sözleşme yapılması</li>
        </ol>

        <h2>2. Belediye ve İBB Hibe Destekleri</h2>
        <p>İstanbul Büyükşehir Belediyesi (İBB) başta olmak üzere, birçok büyükşehir belediyesi kendi bütçelerinden <strong>doğrudan hibe desteği</strong> vermektedir.</p>

        <h3>İstanbul Büyükşehir Belediyesi (İBB) Güçlendirme Hibesi</h3>
        <ul>
          <li><strong>Hibe Oranı:</strong> Toplam maliyetin %30'u (bazı pilot bölgelerde %50'ye kadar)</li>
          <li><strong>Maksimum Hibe:</strong> Daire başına 450.000 TL</li>
          <li><strong>Öncelikli Bölgeler:</strong> Avcılar, Bakırköy, Zeytinburnu, Fatih, Güngören, Bağcılar, Esenler</li>
          <li><strong>Uygulama Şartı:</strong> <a href="/hizmetler/karbon-fiber-guclendirme">Karbon fiber (CFRP)</a> veya dıştan perde duvar gibi çevre dostu yöntemler tercih edilmeli</li>
        </ul>

        <h3>İzmir Büyükşehir Belediyesi Güçlendirme Desteği</h3>
        <ul>
          <li><strong>Hibe Oranı:</strong> %25 (maksimum 350.000 TL/daire)</li>
          <li><strong>Öncelik Bölgeleri:</strong> Bayraklı, Buca, Karşıyaka, Konak</li>
        </ul>

        <h3>Ankara Büyükşehir Belediyesi Güçlendirme Desteği</h3>
        <ul>
          <li><strong>Hibe Oranı:</strong> %20 (maksimum 300.000 TL/daire)</li>
          <li><strong>Öncelik Bölgeleri:</strong> Mamak, Altındağ, Keçiören</li>
        </ul>

        <h2>3. Kira Yardımı ve Tahliye Desteği</h2>
        <p>Binanın tamamen tahliye edilmesi gereken durumlarda (özellikle <a href="/hizmetler/betonarme-mantolama">betonarme mantolama</a> uygulamalarında), devlet ve belediyeler <strong>kira yardımı</strong> sağlamaktadır.</p>

        <h3>2026 Kira Yardım Koşulları</h3>
        <ul>
          <li><strong>Aylık Kira Desteği:</strong> 12.000 TL - 25.000 TL (şehir ve hane büyüklüğüne göre)</li>
          <li><strong>Süre:</strong> Maksimum 12 ay</li>
          <li><strong>Ödeme Şekli:</strong> Her 3 ayda bir, doğrudan kira sözleşmesi sahibinin hesabına</li>
          <li><strong>Şart:</strong> Güçlendirme işlerinin aktif olarak devam etmesi ve denetim raporlarının düzenli sunulması</li>
        </ul>

        <h2>4. Vergi Muafiyeti ve İndirimleri</h2>
        <p>Bina güçlendirme işlemleri için çeşitli vergi avantajları mevcuttur:</p>
        <ul>
          <li><strong>KDV İstisnası:</strong> Güçlendirme işçiliği ve malzemeleri %8 yerine %1 KDV'ye tabi (2026 geçici düzenleme)</li>
          <li><strong>Emlak Vergisi Muafiyeti:</strong> Güçlendirme sonrası 3 yıl süreyle emlak vergisi alınmaz</li>
          <li><strong>Gelir Vergisi İndirimi:</strong> Yapılan harcamaların %15'i, gelir vergisi matrahından düşülebilir (5 yıla yayılı)</li>
          <li><strong>Harç Muafiyeti:</strong> Güçlendirme ruhsat harcı ve belediye katkı payı alınmaz</li>
        </ul>

        <h2>5. Sosyal Konut Kredileri (2026 Yeni Düzenleme)</h2>
        <p>2026 yılında yürürlüğe giren yeni düzenleme ile, <strong>düşük gelirli ailelere</strong> özel sosyal konut kredisi kapsamında güçlendirme desteği sağlanmaktadır.</p>

        <h3>Koşullar</h3>
        <ul>
          <li>Hane geliri <strong>asgari ücretin 2 katından az</strong> olmalı</li>
          <li><strong>Faiz Oranı:</strong> %0 (tamamen faizsiz)</li>
          <li><strong>Vade:</strong> 15 yıl</li>
          <li><strong>Maksimum Tutar:</strong> 400.000 TL</li>
        </ul>

        <h2>6. Enerji Verimliliği + Güçlendirme Hibrit Desteği</h2>
        <p>Çevre, Şehircilik ve İklim Değişikliği Bakanlığı'nın <strong>KADEV (Kamu Binalarında Enerji Verimliliği) Projesi</strong> benzeri bir program, 2026'da konutlar için de başlatılmıştır. Bu programda:</p>
        <ul>
          <li>Güçlendirme + Dış cephe yalıtımı + Doğalgaz dönüşümü bir arada yapılırsa <strong>%40 hibe</strong></li>
          <li>Maksimum hibe tutarı: 500.000 TL/daire</li>
          <li>Şart: Bina enerji sınıfının en az <strong>C seviyesine</strong> çıkarılması</li>
        </ul>

        <h2>Destek Başvuru Süreci</h2>
        <p>Devlet desteklerinden yararlanmak için izlenmesi gereken adımlar:</p>
        <ol>
          <li><strong>Riskli Yapı Tespiti:</strong> İlçe belediyesine veya yetkilendirilmiş kuruluşa başvuru</li>
          <li><strong>Performans Analizi:</strong> Lisanslı yapı denetim firmasından güçlendirme raporu alınması</li>
          <li><strong>Güçlendirme Projesi:</strong> Yetkili statik proje firmasından TBDY-2018 uyumlu proje hazırlatılması</li>
          <li><strong>Destek Başvurusu:</strong> TOKİ veya belediye online portal üzerinden başvuru (e-Devlet entegrasyonu)</li>
          <li><strong>Değerlendirme:</strong> 30-60 gün içinde sonuç (2026'da süreç hızlandırıldı)</li>
          <li><strong>Onay ve Ödeme:</strong> Onay sonrası kredi/hibe, fiziki gerçekleşmeye göre hakediş sisteminde ödenir</li>
        </ol>

        <h2>Hangi Destek Sizin İçin Uygun?</h2>
        <p>Seçim yaparken dikkate almanız gerekenler:</p>
        <ul>
          <li><strong>Gelir Seviyesi:</strong> Düşük gelirli haneler için sosyal konut kredisi en avantajlıdır.</li>
          <li><strong>Bölge:</strong> İBB, İzmir ve Ankara gibi büyükşehirlerde belediye hibeleri çok cazip.</li>
          <li><strong>Güçlendirme Yöntemi:</strong> Çevre dostu yöntemler (CFRP, enerji verimliliği) daha yüksek hibe alır.</li>
          <li><strong>Aciliyet:</strong> TOKİ kredisi süreç daha uzun olabilir; belediye hibesi daha hızlı sonuçlanabilir.</li>
        </ul>

        <h2>2026 Güncel İstatistikler</h2>
        <ul>
          <li>2026 yılı ilk 6 ayında <strong>120.000 konut</strong> devlet desteği ile güçlendirilmiştir</li>
          <li>Toplam destek tutarı: <strong>42 milyar TL</strong></li>
          <li>Ortalama daire başına destek: <strong>350.000 TL</strong></li>
          <li>En yüksek başvuru: İstanbul (%38), İzmir (%12), Bursa (%9)</li>
        </ul>

        <h2>Sonuç ve Öneriler</h2>
        <p>Bina güçlendirme, yüksek maliyetli bir iştir ancak 2026 yılında devlet destekleri ile bu yük önemli ölçüde hafiflemektedir. <a href="/blog/bina-guclendirme-nasil-yapilir">Güçlendirme sürecini</a> başlatmadan önce mutlaka tüm destek seçeneklerini araştırın ve uzman danışmanlık alın.</p>

        <p><a href="/iletisim">Ücretsiz ön değerlendirme ve destek başvuru danışmanlığı</a> için bizimle iletişime geçebilirsiniz. Ekibimiz, size en uygun destek programını bulmanıza ve başvuru sürecini hızlandırmanıza yardımcı olacaktır.</p>
      `
    },
    {
      slug: "bina-guclendirme-karbon-fiber",
      title: "Karbon Fiber ile Bina Güçlendirme Rehberi",
      h1: "Karbon Fiber (CFRP) İle Yapısal Güçlendirme",
      metaTitle: "Bina Güçlendirme Karbon Fiber | 2026 Avantajları",
      metaDescription: "Karbon fiber güçlendirme nedir? CFRP sarma teknikleri.",
      excerpt: "Geleneksel yöntemlere göre çok daha temiz ve hızlı olan Karbon Fiber güçlendirme detayları.",
      keyword: "bina güçlendirme karbon fiber",
      coverImage: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=2070&auto=format&fit=crop",
      isPublished: true,
      publishedAt: new Date(),
      tags: { connect: [{ id: tags["karbon-fiber"].id }, { id: tags["muhendislik"].id }] },
      content: `
        <h2>Karbon Fiber (CFRP) ile Bina Güçlendirme Nedir?</h2>
        <p><strong>Karbon Fiber Reinforced Polymer (CFRP)</strong> teknolojisi, yapı güçlendirme alanında devrim yaratan modern bir yöntemdir. İlk kez 1990'ların sonunda Japonya ve ABD'de kullanılmaya başlanan bu sistem, Türkiye'de 2000'li yılların başında uygulanmaya başlanmıştır. 2026 yılı itibarıyla ülkemizde en yaygın kullanılan güçlendirme yöntemlerinden biri haline gelmiştir.</p>

        <p>CFRP, karbon liflerinin epoksi reçine içinde bir araya getirilmesiyle oluşan kompozit bir malzemedir. Çelikten <strong>8-10 kat daha yüksek çekme dayanımı</strong> sunarken, ağırlığı çeliğin sadece 1/5'i kadardır. Bu benzersiz özellik sayesinde, yapıya minimum ek yük bindirirken maksimum performans artışı sağlanır. <a href="/hizmetler/karbon-fiber-guclendirme">Karbon fiber güçlendirme hizmetimiz</a> ile bu teknolojinin tüm avantajlarından yararlanabilirsiniz.</p>

        <h2>Karbon Fiber Neden Bu Kadar Dayanıklı?</h2>
        <p>Karbon fiber malzemelerin üstün mukavemeti, moleküler yapısından kaynaklanır. Karbon atomları, grafit kristal yapısına benzer şekilde güçlü kovalent bağlarla birbirine bağlanır. Her bir karbon lifi, yaklaşık <strong>5-10 mikrometre çapında</strong> binlerce karbon filamentinden oluşur. Bu lifler tek yönde dizildiğinde, o yönde inanılmaz çekme mukavemeti sağlar:</p>
        <ul>
          <li><strong>Çekme dayanımı:</strong> 3.000 - 6.500 MPa (S275 çelik: 430 MPa)</li>
          <li><strong>Elastisite modülü:</strong> 200 - 600 GPa (Çelik: 200 GPa)</li>
          <li><strong>Birim ağırlık:</strong> 1.6 g/cm³ (Çelik: 7.85 g/cm³)</li>
          <li><strong>Uzama oranı:</strong> %0.5 - %2.0</li>
        </ul>
        <p>Bu özellikler sayesinde, karbon fiber uygulamaları yapı elemanlarının taşıma kapasitesini %100-300 oranında artırabilir.</p>

        <h2>Karbon Fiber Uygulama Yöntemleri</h2>
        <p>CFRP uygulamaları temel olarak iki ana kategoriye ayrılır: <strong>Kumaş Laminasyon (Wet Layup)</strong> ve <strong>Önceden Üretilmiş Plaka (Prefabricated Plate)</strong> sistemleri. Her iki yöntem de epoksi esaslı yapıştırıcılarla beton yüzeyine kalıcı olarak bağlanır.</p>

        <h3>1. Kumaş Laminasyon Yöntemi (En Yaygın)</h3>
        <p>Bu yöntemde, karbon fiber dokuma kumaşlar şantiye ortamında epoksi reçine ile doyurularak beton yüzeyine uygulanır. Kumaşlar genellikle <strong>200 g/m², 300 g/m² veya 600 g/m²</strong> gramajlarda tedarik edilir. Doku yapısı sayesinde köşe ve yuvarlak yüzeylere mükemmel uyum sağlar, bu yüzden kolon sarma uygulamalarında birinci tercihtir.</p>

        <p><strong>Uygulama Adımları:</strong></p>
        <ol>
          <li><strong>Yüzey Hazırlığı:</strong> Beton yüzey, elmas diskli taşlama makineleri ile agrega görünene kadar işlenir. Yüzey pürüzlülüğü minimum CSP-3 (ICRI standardı) seviyesinde olmalıdır. Gevşek parçalar, sıva, boya ve kirlilik tamamen temizlenir.</li>
          <li><strong>Primer (Astar) Uygulaması:</strong> İki bileşenli epoksi primer karıştırılır ve rulo/fırça ile ince tabaka halinde uygulanır. Kuruma süresi 4-24 saat (ortam sıcaklığına bağlı).</li>
          <li><strong>Reçine Sürme:</strong> Epoksi reçine (A ve B bileşeni karıştırılarak) primer üzerine uygulanır. Tüketim süresi (pot life) genellikle 30-60 dakikadır.</li>
          <li><strong>Kumaş Yerleştirme:</strong> Önceden kesilmiş kumaş, reçine üzerine yerleştirilir ve özel plastik silindirlerle (ribbed roller) hava kabarcıkları çıkarılarak sıkıştırılır.</li>
          <li><strong>Ek Katman:</strong> Gerekirse aynı işlem tekrarlanır. Genellikle <strong>2-4 kat kumaş</strong> yeterli olur.</li>
          <li><strong>Kürlenme:</strong> Minimum 7 gün (+20°C'de) veya 28 gün tam dayanım için bekletilir. Bu süre boyunca mekanik darbe ve suya karşı korunmalıdır.</li>
        </ol>

        <h3>2. Önceden Üretilmiş CFRP Plaka Yöntemi</h3>
        <p>Fabrikada pultrüzyon yöntemiyle üretilen karbon fiber plakalar (genellikle <strong>1.2-1.4 mm kalınlık, 50-100 mm genişlik</strong>), özel epoksi yapıştırıcılarla kiriş altlarına veya döşeme yüzeylerine yapıştırılır. Bu yöntem:</p>
        <ul>
          <li>Daha hızlı uygulama sağlar (kumaş gibi ıslatma işlemi yok)</li>
          <li>Fabrika kalite kontrolü sayesinde malzeme özellikleri daha garanti</li>
          <li>Ancak sadece düz yüzeylerde kullanılabilir, köşelerde uygulanamaz</li>
        </ul>

        <h2>Karbon Fiber Güçlendirmenin Avantajları</h2>
        <h3>1. Kırmadan, Dökmeden Uygulama</h3>
        <p>Geleneksel betonarme mantolama yöntemlerinde mevcut beton kırılır, hafriyat yapılır, beton dökülür. CFRP uygulamasında ise <strong>sadece yüzey temizliği ve yapıştırma</strong> işlemi vardır. Bu sayede:</p>
        <ul>
          <li>İç mekanda mobilya taşınmasına gerek yok</li>
          <li>Bina sakinleri tahliye edilmeden çalışmalar tamamlanabilir</li>
          <li>Toz, gürültü ve hafriyat maliyeti minimum seviyede</li>
          <li>Çevre kirliliği ve atık üretimi çok düşük</li>
        </ul>

        <h3>2. Minimum Ağırlık Artışı</h3>
        <p>Bir betonarme kolon mantosu yaklaşık <strong>150-200 kg/m² ek ağırlık</strong> getirir. CFRP uygulaması ise sadece <strong>1-2 kg/m²</strong> ekler. Bu özellik:</p>
        <ul>
          <li>Yapının deprem yükünü artırmaz</li>
          <li>Zemin gerilmelerini değiştirmez</li>
          <li>Mevcut temellere ek yük bindirmez</li>
        </ul>

        <h3>3. Hızlı Uygulama Süresi</h3>
        <p>2026 yılı proje verilerine göre, ortalama bir 5 katlı binada:</p>
        <ul>
          <li><strong>Karbon Fiber:</strong> 2-3 ay</li>
          <li><strong>Betonarme Mantolama:</strong> 6-8 ay</li>
          <li><strong>Çelik Mantolama:</strong> 4-6 ay</li>
        </ul>
        <p>Süre avantajı, kira/tahliye maliyetlerinden tasarruf sağlar. <a href="/blog/bina-guclendirme-maliyet">Maliyet karşılaştırması</a> yazımızda detaylı analiz bulabilirsiniz.</p>

        <h3>4. Korozyon Riski Yok</h3>
        <p>Çelik mantolama uygulamalarında, özellikle nemli ve sahil bölgelerinde pas oluşumu ciddi bir sorundur. CFRP malzemeler <strong>korozyona tamamen dirençlidir</strong>. Bu özellik:</p>
        <ul>
          <li>Deniz kenarı yapılar için idealdir</li>
          <li>Uzun vadede bakım maliyeti gerektirmez</li>
          <li>50+ yıl tasarım ömrü vardır</li>
        </ul>

        <h3>5. Alan Kaybı Yok</h3>
        <p>Betonarme mantolama, kolon kesitini her yönden 10-15 cm büyütür. CFRP kalınlığı ise sadece <strong>2-5 mm</strong> civarındadır. Bu sayede:</p>
        <ul>
          <li>Otopark alanlarında araç sirkülasyonu kısıtlanmaz</li>
          <li>Daire içinde net kullanım alanı azalmaz</li>
          <li>Mevcut kapı, pencere ve tesisat etkilenmez</li>
        </ul>

        <h2>2026 Karbon Fiber Güçlendirme Maliyetleri</h2>
        <p>Türkiye'de 2026 yılı piyasa koşullarında karbon fiber güçlendirme maliyetleri (KDV dahil, malzeme + işçilik):</p>
        <ul>
          <li><strong>Tek yönlü karbon kumaş (300 g/m²):</strong> 2.800 - 3.500 TL/m²</li>
          <li><strong>Çift yönlü kumaş (biaxial, 400 g/m²):</strong> 3.200 - 4.200 TL/m²</li>
          <li><strong>Yüksek modüllü fiber (600 g/m²):</strong> 4.500 - 6.000 TL/m²</li>
          <li><strong>CFRP plaka uygulaması:</strong> 3.500 - 5.000 TL/m (lineer metre)</li>
        </ul>
        <p>Fiyatlar şunlara göre değişir:</p>
        <ul>
          <li>Uygulama alanının büyüklüğü (toplu ihalede indirimler olabilir)</li>
          <li>Yükseklik (4. kattan sonra her kat için %5-10 fark)</li>
          <li>Yüzey durumu (çok bozuk yüzeyler ek hazırlık gerektirir)</li>
          <li>Malzeme markası (Sika, BASF, MBrace, Mapei vb.)</li>
        </ul>

        <h2>Karbon Fiber mi, Çelik mi, Betonarme mi?</h2>
        <p>Hangi yöntemin seçileceğine karar verirken yapının mevcut durumu, kullanım amacı ve bütçe göz önünde bulundurulmalıdır:</p>
        <table class="w-full border">
          <tr><th>Özellik</th><th>CFRP</th><th>Çelik</th><th>Betonarme</th></tr>
          <tr><td>Uygulama Süresi</td><td>En Hızlı</td><td>Orta</td><td>En Uzun</td></tr>
          <tr><td>Tahliye Gerekli Mi?</td><td>Hayır</td><td>Kısmi</td><td>Evet</td></tr>
          <tr><td>Ağırlık Artışı</td><td>Minimum</td><td>Orta</td><td>Maksimum</td></tr>
          <tr><td>Korozyon Riski</td><td>Yok</td><td>Var</td><td>Düşük</td></tr>
          <tr><td>Birim Maliyet</td><td>Orta-Yüksek</td><td>Orta</td><td>Düşük-Orta</td></tr>
        </table>
        <p><a href="/hizmetler/celik-mantolama">Çelik mantolama</a> ve <a href="/hizmetler/betonarme-mantolama">betonarme mantolama</a> sayfalarımızda diğer yöntemler hakkında detaylı bilgi bulabilirsiniz.</p>

        <h2>İstanbul'da Karbon Fiber Uygulamaları</h2>
        <p>İstanbul Büyükşehir Belediyesi'nin 2024-2026 dönemi <strong>Deprem Risk Azaltma Projesi</strong> kapsamında:</p>
        <ul>
          <li>Avcılar, Bakırköy, Fatih, Zeytinburnu, Güngören ilçelerinde <strong>50.000'den fazla konut</strong> CFRP ile güçlendirilmiştir</li>
          <li>Okul binalarında %60 hibe desteği ile CFRP uygulamaları hızlandırılmıştır</li>
          <li>İBB Deprem Müdahale Dairesi, pilot projelerle CFRP performansını takip etmektedir</li>
        </ul>
        <p><a href="/blog/bina-guclendirme-devlet-destegi">Devlet desteği ve hibeler</a> hakkında detaylı bilgi için ilgili yazımızı okuyabilirsiniz.</p>

        <h2>Karbon Fiber Uygulamasında Dikkat Edilmesi Gerekenler</h2>
        <ol>
          <li><strong>Lisanslı Firma Seçimi:</strong> CFRP uygulaması, uzmanlık gerektirir. Mutlaka <strong>TS EN 1504 ve ISO 9001 belgeli</strong> firmalarla çalışın.</li>
          <li><strong>Malzeme Kalitesi:</strong> CE belgeli, üretici firma teknik desteği olan ürünler kullanılmalıdır. Sika, BASF, MBrace gibi dünya markaları tercih edilmelidir.</li>
          <li><strong>Ortam Koşulları:</strong> Uygulama sırasında yüzey sıcaklığı +5°C ile +35°C arasında, bağıl nem %85'in altında olmalıdır. Yağmurlu havalarda uygulama yapılmaz.</li>
          <li><strong>Denetim:</strong> TBDY-2018'e göre, yapısal güçlendirme işleri <strong>denetim mühendisi gözetiminde</strong> yapılmalıdır.</li>
          <li><strong>Test ve Raporlama:</strong> Uygulama bitiminde, yapışma testleri (pull-off test) yapılarak raporlanmalıdır. Minimum yapışma dayanımı 1.5 MPa olmalıdır.</li>
        </ol>

        <h2>Sonuç ve Öneriler</h2>
        <p>Karbon fiber (CFRP) ile bina güçlendirme, modern yapı mühendisliğinin en ileri teknolojilerinden biridir. <strong>Hız, minimum müdahale, uzun ömür ve yüksek performans</strong> avantajları sayesinde 2026'da en popüler güçlendirme yöntemi haline gelmiştir. Ancak başarılı bir uygulama için deneyimli ekip ve kaliteli malzeme şarttır.</p>

        <p>Binanızın CFRP ile güçlendirilmesi konusunda <a href="/iletisim">ücretsiz ön değerlendirme ve keşif</a> için bizimle iletişime geçebilirsiniz. Uzman mühendis ekibimiz, projelerinizde en uygun çözümü sunmak için hazırdır. <a href="/blog/bina-guclendirme-nasil-yapilir">Detaylı güçlendirme süreci</a> hakkında daha fazla bilgi için rehber makalemizi okuyabilirsiniz.</p>
      `
    },
    {
      slug: "3-katli-bina-guclendirme-maliyeti",
      title: "3 Katlı Bina Güçlendirme Maliyeti 2026 Analizi",
      h1: "3 Katlı Bir Binanın Güçlendirme Maliyeti",
      metaTitle: "3 Katlı Bina Güçlendirme Maliyeti 2026 | Örnekler",
      metaDescription: "Müstakil ve 3 katlı yapılar için güçlendirme maliyetleri.",
      excerpt: "3 katlı binalar için en uygun güçlendirme yöntemleri ve maliyetleri.",
      keyword: "3 katlı bina güçlendirme maliyeti",
      coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
      isPublished: true,
      publishedAt: new Date(),
      tags: { connect: [{ id: tags["maliyet"].id }, { id: tags["muhendislik"].id }] },
      content: `
        <p>3 katlı binalarda <a href="/hizmetler/celik-mantolama">çelik sistemler</a> veya karbon fiber çok etkilidir. <a href="/blog/bina-guclendirme-maliyet">Genel maliyet rehberimize</a> de bakabilirsiniz.</p>
      `
    },
    {
      slug: "disaridan-bina-guclendirme",
      title: "Dışarıdan Bina Güçlendirme Yöntemleri",
      h1: "Dışarıdan Bina Güçlendirme Avantajları",
      metaTitle: "Dışarıdan Bina Güçlendirme | 2026 Güncel Rehber",
      metaDescription: "Dışarıdan güçlendirme teknikleri ve maliyetleri.",
      excerpt: "Evinizi terk etmeden güvenli hale gelmek artık mümkün.",
      keyword: "dışarıdan bina güçlendirme",
      coverImage: "https://images.unsplash.com/photo-1590069230002-70cc69476052?q=80&w=2071&auto=format&fit=crop",
      isPublished: true,
      publishedAt: new Date(),
      tags: { connect: [{ id: tags["istanbul"].id }, { id: tags["muhendislik"].id }] },
      content: `
        <p><a href="/hizmetler/disaridan-guclendirme">Dışarıdan güçlendirme hizmetimiz</a> ile yaşamınız aksamadan güvenliğe kavuşun.</p>
      `
    }
  ];
  for (const p of posts) { await prisma.blogPost.create({ data: p }); }

  // 6. Sayfalar
  await prisma.page.create({
    data: {
      slug: "hakkimizda",
      title: "Hakkımızda",
      h1: "Bina Güçlendirme Uzmanları: Güçlü Yapı",
      metaTitle: "Hakkımızda | Güçlü Yapı Mühendislik",
      metaDescription: "20 yılı aşkın tecrübe ve uzman kadro.",
      content: `<p>2006'dan beri <a href="/hizmetler/karbon-fiber-guclendirme">karbon fiber</a> ve diğer tekniklerle hizmetinizdeyiz.</p>`,
      isPublished: true
    }
  });

  // 7. SSS
  const faqs = [
    { question: "Bina güçlendirme kaç ay sürer?", answer: "Ortalama 4-7 ay sürer. Karbon fiberde daha kısadır.", order: 1, isPublished: true },
    { question: "Maliyet ne kadardır?", answer: "m² başına 2.800 TL'den başlamaktadır.", order: 2, isPublished: true },
  ];
  for (const f of faqs) { await prisma.fAQ.create({ data: f }); }

  // 8. Projeler
  const projects = [
    {
      slug: "sariyer-apartman-karbon-fiber",
      title: "Sarıyer 5 Katlı Apartman - Karbon Fiber Güçlendirme",
      h1: "Sarıyer'de 5 Katlı Apartmanın CFRP ile Güçlendirilmesi",
      metaTitle: "Sarıyer Karbon Fiber Güçlendirme Projesi | Güçlü Yapı",
      metaDescription: "İstanbul Sarıyer'de 5 katlı apartmanın karbon fiber ile güçlendirme projesi detayları.",
      description: "1985 yapımı 5 katlı apartman, CFRP sarma yöntemiyle bina tahliye edilmeden 4 ay içinde güçlendirildi. Toplam 24 kolon ve 12 kiriş güçlendirme yapıldı.",
      content: `
        <h2>Proje Hakkında</h2>
        <p>Sarıyer ilçesinde bulunan 1985 yapımı 5 katlı betonarme apartman, riskli yapı tespiti sonrasında <a href="/hizmetler/karbon-fiber-guclendirme">karbon fiber (CFRP) güçlendirme</a> yöntemiyle depreme dayanıklı hale getirilmiştir.</p>
        <h2>Uygulanan Yöntemler</h2>
        <ul>
          <li>24 adet kolonun CFRP kumaş ile sarılması</li>
          <li>12 adet kirişin kesme dayanımının artırılması</li>
          <li>Kolon-kiriş birleşim bölgelerinin güçlendirilmesi</li>
        </ul>
        <h2>Sonuçlar</h2>
        <p>Bina, TBDY-2018 standartlarına göre "Can Güvenliği" performans seviyesine ulaşmıştır. Proje 4 ayda tamamlanmış ve bina sakinleri tahliye edilmeden uygulama gerçekleştirilmiştir.</p>
      `,
      location: "İstanbul, Sarıyer",
      year: "2025",
      method: "Karbon Fiber (CFRP)",
      coverImage: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2070&auto=format&fit=crop",
      order: 1,
      isPublished: true,
    },
    {
      slug: "kadikoy-okul-celik-mantolama",
      title: "Kadıköy İlkokul - Çelik Mantolama Güçlendirme",
      h1: "Kadıköy İlkokulunun Çelik Mantolama ile Güçlendirilmesi",
      metaTitle: "Kadıköy Okul Çelik Güçlendirme Projesi | Güçlü Yapı",
      metaDescription: "İstanbul Kadıköy'de okul binasının çelik mantolama ile güçlendirme projesi.",
      description: "1992 yapımı 3 katlı okul binası, çelik mantolama ve perde duvar ekleme yöntemiyle yaz tatili süresinde güçlendirildi.",
      content: `
        <h2>Proje Detayları</h2>
        <p>Kadıköy'de bulunan 1992 yapımı ilkokul binası, <a href="/hizmetler/celik-mantolama">çelik mantolama</a> yöntemiyle güçlendirilmiştir. Proje, öğrencilerin eğitim hayatını aksatmamak için yaz tatili boyunca tamamlanmıştır.</p>
        <h2>Kapsam</h2>
        <ul>
          <li>Tüm kolonlara çelik köşebent mantolama uygulanması</li>
          <li>4 adet yeni betonarme perde duvar eklenmesi</li>
          <li>Temel güçlendirme (mikro kazık uygulaması)</li>
        </ul>
        <h2>Sonuç</h2>
        <p>Bina deprem performansı "Hemen Kullanım" seviyesine yükseltilmiştir. <a href="/blog/bina-guclendirme-devlet-destegi">Devlet desteği</a> kapsamında finanse edilmiştir.</p>
      `,
      location: "İstanbul, Kadıköy",
      year: "2024",
      method: "Çelik Mantolama",
      coverImage: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop",
      order: 2,
      isPublished: true,
    },
    {
      slug: "ankara-is-merkezi-sismik-izolator",
      title: "Ankara İş Merkezi - Sismik İzolatör Uygulaması",
      h1: "Ankara'da 12 Katlı İş Merkezine Sismik İzolatör Uygulanması",
      metaTitle: "Ankara Sismik İzolatör Güçlendirme Projesi | Güçlü Yapı",
      metaDescription: "Ankara'da 12 katlı iş merkezine sismik izolatör ve enerji sönümleyici uygulaması.",
      description: "12 katlı iş merkezi binasına temel seviyesinde sismik izolatör ve üst katlara enerji sönümleyici yerleştirildi. Türkiye'nin en büyük güçlendirme projelerinden biri.",
      content: `
        <h2>Proje Özeti</h2>
        <p>Ankara Çankaya'da bulunan 12 katlı iş merkezi, 2000 yılı öncesi yönetmeliğe göre inşa edilmiş olup, güncel TBDY-2018 standartlarına uyum sağlamak amacıyla kapsamlı bir güçlendirme projesine tabi tutulmuştur.</p>
        <h2>Yenilikçi Yaklaşım</h2>
        <ul>
          <li>Temel seviyesine 48 adet sismik izolatör yerleştirilmesi</li>
          <li>Üst katlara 16 adet viskoz enerji sönümleyici montajı</li>
          <li>Kritik kolonlara <a href="/hizmetler/karbon-fiber-guclendirme">karbon fiber</a> sarma</li>
        </ul>
        <h2>Başarı</h2>
        <p>Proje, <a href="/blog/bina-guclendirme-maliyet">maliyet etkinliği</a> ve teknik başarı açısından sektörde referans proje olmuştur. Toplam süre: 14 ay.</p>
      `,
      location: "Ankara, Çankaya",
      year: "2026",
      method: "Sismik İzolatör",
      coverImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop",
      order: 3,
      isPublished: true,
    },
    {
      slug: "izmir-konut-disaridan-guclendirme",
      title: "İzmir 8 Katlı Konut - Dışarıdan Güçlendirme",
      h1: "İzmir'de 8 Katlı Konutun Dışarıdan Güçlendirilmesi",
      metaTitle: "İzmir Dışarıdan Güçlendirme Projesi | Güçlü Yapı",
      metaDescription: "İzmir'de 8 katlı konutun bina tahliye edilmeden dışarıdan güçlendirme projesi.",
      description: "İzmir depreminden sonra hasar gören 8 katlı konut, dışarıdan perde duvar ekleme yöntemiyle bina sakinleri evdeyken 6 ayda güçlendirildi.",
      content: `
        <h2>Proje Geçmişi</h2>
        <p>2020 İzmir depremi sonrasında hasar gören 8 katlı konut binası, <a href="/hizmetler/disaridan-guclendirme">dışarıdan güçlendirme</a> yöntemiyle depreme dayanıklı hale getirilmiştir. Bina sakinleri tahliye edilmeden uygulama tamamlanmıştır.</p>
        <h2>Yöntem</h2>
        <ul>
          <li>Bina dış akslarına 6 adet yeni betonarme perde duvar eklenmesi</li>
          <li>Temel güçlendirme (jet-grout uygulaması)</li>
          <li>Dış cephe mantolama ile ısı yalıtımı entegrasyonu</li>
        </ul>
        <p>Bu proje, <a href="/blog/disaridan-bina-guclendirme">dışarıdan güçlendirme</a> yönteminin etkinliğini kanıtlayan önemli bir referanstır.</p>
      `,
      location: "İzmir, Bayraklı",
      year: "2025",
      method: "Dışarıdan Perde Duvar",
      coverImage: "https://images.unsplash.com/photo-1590069230002-70cc69476052?q=80&w=2071&auto=format&fit=crop",
      order: 4,
      isPublished: true,
    },
  ];
  for (const proj of projects) { await prisma.project.create({ data: proj }); }

  console.log("Tüm içerikler (7 Blog, 4 Hizmet, 4 Proje) ve SEO motoru başarıyla yüklendi! 🚀");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
