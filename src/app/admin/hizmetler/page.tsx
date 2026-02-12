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
import MediaPicker from "@/components/admin/media-picker";

interface Service {
  id: string;
  slug: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  description: string;
  content: string;
  icon: string;
  coverImage: string | null;
  order: number;
  isPublished: boolean;
}

const emptyService: Omit<Service, 'id'> = {
  slug: "",
  title: "",
  h1: "",
  metaTitle: "",
  metaDescription: "",
  description: "",
  content: "",
  icon: "Building2",
  coverImage: null,
  order: 0,
  isPublished: false,
};

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [editing, setEditing] = useState<Service | null>(null);
  const [formData, setFormData] = useState<Omit<Service, 'id'>>(emptyService);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function fetchServices() {
    const res = await fetch("/api/admin/services");
    setServices(await res.json());
  }

  useEffect(() => { fetchServices(); }, []);

  function openCreate() {
    setEditing(null);
    setFormData(emptyService);
    setOpen(true);
  }

  function openEdit(service: Service) {
    setEditing(service);
    const { id, ...serviceData } = service;
    setFormData(serviceData);
    setOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const method = editing ? "PUT" : "POST";
    const url = editing ? `/api/admin/services/${editing.id}` : "/api/admin/services";

    try {
      const res = await fetch(url, {
        method,
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        toast.success(editing ? "Hizmet güncellendi" : "Hizmet oluşturuldu");
        setOpen(false);
        fetchServices();
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Bu hizmeti silmek istediğinize emin misiniz?")) return;
    const res = await fetch(`/api/admin/services/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Hizmet silindi");
      fetchServices();
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Hizmet Yönetimi</h1>
        <Button onClick={openCreate}><Plus className="w-4 h-4 mr-2" /> Yeni Hizmet</Button>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Başlık</TableHead>
              <TableHead>Sıra</TableHead>
              <TableHead>Durum</TableHead>
              <TableHead className="text-right">İşlemler</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {services.map((service) => (
              <TableRow key={service.id}>
                <TableCell className="font-medium">{service.title}</TableCell>
                <TableCell>{service.order}</TableCell>
                <TableCell>{service.isPublished ? "Yayında" : "Taslak"}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button variant="outline" size="icon" onClick={() => openEdit(service)}><Pencil className="w-4 h-4" /></Button>
                  <Button variant="destructive" size="icon" onClick={() => handleDelete(service.id)}><Trash className="w-4 h-4" /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Hizmeti Düzenle" : "Yeni Hizmet Ekle"}</DialogTitle>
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
            <MediaPicker 
              label="Kapak Görseli" 
              value={formData.coverImage || ""} 
              onChange={(url) => setFormData({ ...formData, coverImage: url })} 
            />
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Meta Title</Label>
                <Input value={formData.metaTitle} onChange={e => setFormData({ ...formData, metaTitle: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>İkon (Lucide)</Label>
                <Input value={formData.icon} onChange={e => setFormData({ ...formData, icon: e.target.value })} required />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Meta Description</Label>
              <Textarea value={formData.metaDescription} onChange={e => setFormData({ ...formData, metaDescription: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>Kısa Açıklama (Description)</Label>
              <Textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>İçerik (HTML)</Label>
              <Textarea className="min-h-[300px]" value={formData.content} onChange={e => setFormData({ ...formData, content: e.target.value })} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Sıralama</Label>
                <Input type="number" value={formData.order} onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) })} required />
              </div>
              <div className="flex items-center space-x-2 pt-8">
                <Checkbox id="published-service" checked={formData.isPublished} onCheckedChange={(checked) => setFormData({ ...formData, isPublished: !!checked })} />
                <Label htmlFor="published-service">Yayında</Label>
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
