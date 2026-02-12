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

interface Page {
  id: string;
  slug: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  content: string;
  isPublished: boolean;
}

const emptyPage = {
  slug: "",
  title: "",
  h1: "",
  metaTitle: "",
  metaDescription: "",
  content: "",
  isPublished: false,
};

export default function AdminPagesPage() {
  const [pages, setPages] = useState<Page[]>([]);
  const [editing, setEditing] = useState<Page | null>(null);
  const [formData, setFormData] = useState(emptyPage);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function fetchPages() {
    const res = await fetch("/api/admin/pages");
    setPages(await res.json());
  }

  useEffect(() => { fetchPages(); }, []);

  function openCreate() { setEditing(null); setFormData(emptyPage); setOpen(true); }
  function openEdit(page: Page) { setEditing(page); setFormData(page); setOpen(true); }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const method = editing ? "PUT" : "POST";
    const url = editing ? `/api/admin/pages/${editing.id}` : "/api/admin/pages";

    try {
      const res = await fetch(url, {
        method,
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        toast.success(editing ? "Sayfa güncellendi" : "Sayfa oluşturuldu");
        setOpen(false);
        fetchPages();
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Bu sayfayı silmek istediğinize emin misiniz?")) return;
    const res = await fetch(`/api/admin/pages/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Sayfa silindi");
      fetchPages();
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Statik Sayfalar</h1>
        <Button onClick={openCreate}><Plus className="w-4 h-4 mr-2" /> Yeni Sayfa</Button>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Başlık</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Durum</TableHead>
              <TableHead className="text-right">İşlemler</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pages.map((page) => (
              <TableRow key={page.id}>
                <TableCell className="font-medium">{page.title}</TableCell>
                <TableCell>{page.slug}</TableCell>
                <TableCell>{page.isPublished ? "Yayında" : "Taslak"}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button variant="outline" size="icon" onClick={() => openEdit(page)}><Pencil className="w-4 h-4" /></Button>
                  <Button variant="destructive" size="icon" onClick={() => handleDelete(page.id)}><Trash className="w-4 h-4" /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Sayfayı Düzenle" : "Yeni Sayfa Ekle"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Başlık (Title)</Label>
                <Input value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>URL (Slug)</Label>
                <Input value={formData.slug} onChange={e => setFormData({ ...formData, slug: e.target.value })} required />
              </div>
            </div>
            <div className="space-y-2">
              <Label>H1 Etiketi</Label>
              <Input value={formData.h1} onChange={e => setFormData({ ...formData, h1: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>Meta Title</Label>
              <Input value={formData.metaTitle} onChange={e => setFormData({ ...formData, metaTitle: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>Meta Description</Label>
              <Textarea value={formData.metaDescription} onChange={e => setFormData({ ...formData, metaDescription: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>İçerik (HTML)</Label>
              <Textarea className="min-h-[300px]" value={formData.content} onChange={e => setFormData({ ...formData, content: e.target.value })} required />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="published-page" checked={formData.isPublished} onCheckedChange={(checked) => setFormData({ ...formData, isPublished: !!checked })} />
              <Label htmlFor="published-page">Yayında</Label>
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
