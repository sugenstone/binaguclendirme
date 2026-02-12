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
import { Pencil, Trash, Plus, Loader2, MapPin } from "lucide-react";
import { toast } from "sonner";
import MediaPicker from "@/components/admin/media-picker";

interface Project {
  id: string;
  slug: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  description: string;
  content: string;
  location: string;
  year: string;
  method: string;
  coverImage: string | null;
  images: string | null;
  order: number;
  isPublished: boolean;
}

const emptyProject: Omit<Project, 'id'> = {
  slug: "",
  title: "",
  h1: "",
  metaTitle: "",
  metaDescription: "",
  description: "",
  content: "",
  location: "",
  year: "2026",
  method: "",
  coverImage: null,
  images: null,
  order: 0,
  isPublished: false,
};

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [editing, setEditing] = useState<Project | null>(null);
  const [formData, setFormData] = useState<Omit<Project, 'id'>>(emptyProject);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function fetchProjects() {
    const res = await fetch("/api/admin/projects");
    setProjects(await res.json());
  }

  useEffect(() => {
    fetchProjects();
  }, []);

  function openCreate() {
    setEditing(null);
    setFormData(emptyProject);
    setOpen(true);
  }

  function openEdit(project: Project) {
    setEditing(project);
    const { id, ...projectData } = project;
    setFormData(projectData);
    setOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const method = editing ? "PUT" : "POST";
    const url = editing ? `/api/admin/projects/${editing.id}` : "/api/admin/projects";

    try {
      const res = await fetch(url, {
        method,
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        toast.success(editing ? "Proje güncellendi" : "Proje oluşturuldu");
        setOpen(false);
        fetchProjects();
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Bu projeyi silmek istediğinize emin misiniz?")) return;
    const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Proje silindi");
      fetchProjects();
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Proje Yönetimi</h1>
          <p className="text-muted-foreground">Tamamlanan güçlendirme projelerinizi yönetin.</p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="w-4 h-4 mr-2" /> Yeni Proje
        </Button>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Proje</TableHead>
              <TableHead>Konum</TableHead>
              <TableHead>Yıl</TableHead>
              <TableHead>Yöntem</TableHead>
              <TableHead>Durum</TableHead>
              <TableHead className="text-right">İşlemler</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((project) => (
              <TableRow key={project.id}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-3">
                    {project.coverImage && (
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        className="w-12 h-12 object-cover rounded-md"
                      />
                    )}
                    <span>{project.title}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {project.location}
                  </div>
                </TableCell>
                <TableCell>{project.year}</TableCell>
                <TableCell>{project.method}</TableCell>
                <TableCell>{project.isPublished ? "Yayında" : "Taslak"}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button variant="outline" size="icon" onClick={() => openEdit(project)}>
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button variant="destructive" size="icon" onClick={() => handleDelete(project.id)}>
                    <Trash className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {projects.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  Henüz proje eklenmemiş.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Projeyi Düzenle" : "Yeni Proje Ekle"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Proje Adı</Label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>URL (Slug)</Label>
                <Input
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>H1 Etiketi</Label>
              <Input
                value={formData.h1}
                onChange={(e) => setFormData({ ...formData, h1: e.target.value })}
                required
              />
            </div>
            <MediaPicker
              label="Kapak Görseli"
              value={formData.coverImage || ""}
              onChange={(url) => setFormData({ ...formData, coverImage: url })}
            />
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Konum</Label>
                <Input
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="İstanbul, Sarıyer"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Yıl</Label>
                <Input
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  placeholder="2026"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Güçlendirme Yöntemi</Label>
                <Input
                  value={formData.method}
                  onChange={(e) => setFormData({ ...formData, method: e.target.value })}
                  placeholder="Karbon Fiber"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Meta Title</Label>
                <Input
                  value={formData.metaTitle}
                  onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Sıralama</Label>
                <Input
                  type="number"
                  value={formData.order}
                  onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Meta Description</Label>
              <Textarea
                value={formData.metaDescription}
                onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Kısa Açıklama</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>İçerik (HTML)</Label>
              <Textarea
                className="min-h-[250px]"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                required
              />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="published-project"
                checked={formData.isPublished}
                onCheckedChange={(checked) => setFormData({ ...formData, isPublished: !!checked })}
              />
              <Label htmlFor="published-project">Yayında</Label>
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
