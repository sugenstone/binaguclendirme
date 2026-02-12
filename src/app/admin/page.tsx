import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Newspaper, Wrench, HelpCircle, MessageSquare } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [blogCount, serviceCount, faqCount, messageCount, unreadCount] =
    await Promise.all([
      prisma.blogPost.count(),
      prisma.service.count(),
      prisma.fAQ.count(),
      prisma.contactMessage.count(),
      prisma.contactMessage.count({ where: { isRead: false } }),
    ]);

  const stats = [
    { title: "Blog Yazıları", value: blogCount, icon: Newspaper, color: "text-blue-500" },
    { title: "Hizmetler", value: serviceCount, icon: Wrench, color: "text-green-500" },
    { title: "SSS", value: faqCount, icon: HelpCircle, color: "text-yellow-500" },
    { title: "Mesajlar", value: messageCount, subtitle: `${unreadCount} okunmamış`, icon: MessageSquare, color: "text-red-500" },
  ];

  const recentMessages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Site yönetim paneline hoş geldiniz.</p>
      </div>

      {/* İstatistikler */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              {stat.subtitle && (
                <p className="text-xs text-muted-foreground">{stat.subtitle}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Son Mesajlar */}
      <Card>
        <CardHeader>
          <CardTitle>Son Mesajlar</CardTitle>
        </CardHeader>
        <CardContent>
          {recentMessages.length === 0 ? (
            <p className="text-muted-foreground text-sm">Henüz mesaj yok.</p>
          ) : (
            <div className="space-y-3">
              {recentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="flex items-start justify-between border-b pb-3 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium text-sm">
                      {msg.name}
                      {!msg.isRead && (
                        <span className="ml-2 inline-block w-2 h-2 rounded-full bg-primary" />
                      )}
                    </p>
                    <p className="text-sm text-muted-foreground line-clamp-1">
                      {msg.message}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">
                    {new Intl.DateTimeFormat("tr-TR", {
                      day: "numeric",
                      month: "short",
                    }).format(msg.createdAt)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
