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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Pencil, Trash, Plus, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface FAQ {
  id: string;
  question: string;
  answer: string;
  order: number;
  isPublished: boolean;
}

const emptyFaq = {
  question: "",
  answer: "",
  order: 0,
  isPublished: false,
};

export default function AdminFaqPage() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [editing, setEditing] = useState<FAQ | null>(null);
  const [formData, setFormData] = useState(emptyFaq);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function fetchFaqs() {
    const res = await fetch("/api/admin/faq");
    setFaqs(await res.json());
  }

  useEffect(() => { fetchFaqs(); }, []);

  function openCreate() {
    setEditing(null);
    setFormData(emptyFaq);
    setOpen(true);
  }

  function openEdit(faq: FAQ) {
    setEditing(faq);
    setFormData(faq);
    setOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const method = editing ? "PUT" : "POST";
    const url = editing ? `/api/admin/faq/${editing.id}` : "/api/admin/faq";

    try {
      const res = await fetch(url, {
        method,
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        toast.success(editing ? "SSS güncellendi" : "SSS oluşturuldu");
        setOpen(false);
        fetchFaqs();
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Bu soruyu silmek istediğinize emin misiniz?")) return;
    const res = await fetch(`/api/admin/faq/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("SSS silindi");
      fetchFaqs();
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Sıkça Sorulan Sorular</h1>
        <Button onClick={openCreate}><Plus className="w-4 h-4 mr-2" /> Yeni Soru</Button>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Soru</TableHead>
              <TableHead>Sıra</TableHead>
              <TableHead>Durum</TableHead>
              <TableHead className="text-right">İşlemler</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {faqs.map((faq) => (
              <TableRow key={faq.id}>
                <TableCell className="font-medium">{faq.question}</TableCell>
                <TableCell>{faq.order}</TableCell>
                <TableCell>{faq.isPublished ? "Yayında" : "Taslak"}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button variant="outline" size="icon" onClick={() => openEdit(faq)}><Pencil className="w-4 h-4" /></Button>
                  <Button variant="destructive" size="icon" onClick={() => handleDelete(faq.id)}><Trash className="w-4 h-4" /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editing ? "Soruyu Düzenle" : "Yeni Soru Ekle"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Soru</Label>
              <Input value={formData.question} onChange={e => setFormData({ ...formData, question: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>Cevap</Label>
              <Textarea className="min-h-[150px]" value={formData.answer} onChange={e => setFormData({ ...formData, answer: e.target.value })} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Sıralama</Label>
                <Input type="number" value={formData.order} onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) })} required />
              </div>
              <div className="flex items-center space-x-2 pt-8">
                <Checkbox id="published-faq" checked={formData.isPublished} onCheckedChange={(checked) => setFormData({ ...formData, isPublished: !!checked })} />
                <Label htmlFor="published-faq">Yayında</Label>
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="animate-spin mr-2" />}
              {editing ? "Güncelle" : "Oluştur"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
