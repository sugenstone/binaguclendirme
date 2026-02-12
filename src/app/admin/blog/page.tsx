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
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Pencil, Trash, Plus, Loader2 } from "lucide-react";
import { toast } from "sonner";
import MediaPicker from "@/components/admin/media-picker";

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  content: string;
  keyword: string;
  coverImage: string | null;
  isPublished: boolean;
}

const emptyPost: Omit<BlogPost, 'id'> = {
  slug: "",
  title: "",
  h1: "",
  metaTitle: "",
  metaDescription: "",
  excerpt: "",
  content: "",
  keyword: "",
  coverImage: null,
  isPublished: false,
};

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [formData, setFormData] = useState<Omit<BlogPost, 'id'>>(emptyPost);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function fetchPosts() {
    const res = await fetch("/api/admin/blog");
    const data = await res.json();
    setPosts(data);
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  function openCreate() {
    setEditing(null);
    setFormData(emptyPost);
    setOpen(true);
  }

  function openEdit(post: BlogPost) {
    setEditing(post);
    const { id, ...postData } = post;
    setFormData(postData);
    setOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const method = editing ? "PUT" : "POST";
    const url = editing ? `/api/admin/blog/${editing.id}` : "/api/admin/blog";

    try {
      const res = await fetch(url, {
        method,
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        toast.success(editing ? "Yazı güncellendi" : "Yazı oluşturuldu");
        setOpen(false);
        fetchPosts();
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Bu yazıyı silmek istediğinize emin misiniz?")) return;
    const res = await fetch(`/api/admin/blog/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Yazı silindi");
      fetchPosts();
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Blog Yönetimi</h1>
        <Button onClick={openCreate}><Plus className="w-4 h-4 mr-2" /> Yeni Yazı</Button>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Başlık</TableHead>
              <TableHead>Anahtar Kelime</TableHead>
              <TableHead>Durum</TableHead>
              <TableHead className="text-right">İşlemler</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {posts.map((post) => (
              <TableRow key={post.id}>
                <TableCell className="font-medium">{post.title}</TableCell>
                <TableCell>{post.keyword}</TableCell>
                <TableCell>{post.isPublished ? "Yayında" : "Taslak"}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button variant="outline" size="icon" onClick={() => openEdit(post)}><Pencil className="w-4 h-4" /></Button>
                  <Button variant="destructive" size="icon" onClick={() => handleDelete(post.id)}><Trash className="w-4 h-4" /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Yazıyı Düzenle" : "Yeni Yazı Ekle"}</DialogTitle>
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
                <Label>Hedef Anahtar Kelime</Label>
                <Input value={formData.keyword} onChange={e => setFormData({ ...formData, keyword: e.target.value })} required />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Meta Description</Label>
              <Textarea value={formData.metaDescription} onChange={e => setFormData({ ...formData, metaDescription: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>Kısa Özet (Excerpt)</Label>
              <Textarea value={formData.excerpt} onChange={e => setFormData({ ...formData, excerpt: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>İçerik (HTML)</Label>
              <Textarea className="min-h-[300px]" value={formData.content} onChange={e => setFormData({ ...formData, content: e.target.value })} required />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="published" checked={formData.isPublished} onCheckedChange={(checked) => setFormData({ ...formData, isPublished: !!checked })} />
              <Label htmlFor="published">Yayında</Label>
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
