"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Eye, Trash, Mail } from "lucide-react";
import { toast } from "sonner";

interface Message {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selected, setSelected] = useState<Message | null>(null);

  async function fetchMessages() {
    const res = await fetch("/api/admin/messages");
    setMessages(await res.json());
  }

  useEffect(() => { fetchMessages(); }, []);

  async function markAsRead(msg: Message) {
    setSelected(msg);
    if (!msg.isRead) {
      await fetch(`/api/admin/messages/${msg.id}`, {
        method: "PUT",
        body: JSON.stringify({ isRead: true }),
      });
      fetchMessages();
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Bu mesajı silmek istediğinize emin misiniz?")) return;
    const res = await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Mesaj silindi");
      fetchMessages();
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">İletişim Mesajları</h1>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tarih</TableHead>
              <TableHead>Gönderen</TableHead>
              <TableHead>Konu</TableHead>
              <TableHead>Durum</TableHead>
              <TableHead className="text-right">İşlemler</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {messages.map((msg) => (
              <TableRow key={msg.id} className={msg.isRead ? "opacity-60" : "font-bold"}>
                <TableCell className="text-xs">{new Date(msg.createdAt).toLocaleDateString("tr-TR")}</TableCell>
                <TableCell>{msg.name}</TableCell>
                <TableCell>{msg.subject}</TableCell>
                <TableCell>{msg.isRead ? <Badge variant="secondary">Okundu</Badge> : <Badge>Yeni</Badge>}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button variant="outline" size="icon" onClick={() => markAsRead(msg)}><Eye className="w-4 h-4" /></Button>
                  <Button variant="destructive" size="icon" onClick={() => handleDelete(msg.id)}><Trash className="w-4 h-4" /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Mesaj Detayı</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-6 pt-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="space-y-1">
                  <p className="text-muted-foreground">Gönderen</p>
                  <p className="font-bold">{selected.name}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-muted-foreground">Tarih</p>
                  <p className="font-bold">{new Date(selected.createdAt).toLocaleString("tr-TR")}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-muted-foreground">E-posta</p>
                  <p className="font-bold">{selected.email}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-muted-foreground">Telefon</p>
                  <p className="font-bold">{selected.phone || "-"}</p>
                </div>
              </div>
              <div className="space-y-2 pt-4 border-t">
                <p className="text-muted-foreground text-sm uppercase tracking-widest font-bold">Konu: {selected.subject}</p>
                <p className="bg-muted p-4 rounded-lg whitespace-pre-wrap leading-relaxed">
                  {selected.message}
                </p>
              </div>
              <div className="flex justify-end pt-4">
                <Button asChild>
                  <a href={`mailto:${selected.email}`}><Mail className="w-4 h-4 mr-2" /> Cevapla</a>
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
