"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, Trash2, Loader2, Search, ImageIcon } from "lucide-react";
import { toast } from "sonner";

interface MediaFile {
  name: string;
  url: string;
}

export default function AdminMediaPage() {
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  async function fetchFiles() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/media");
      const data = await res.json();
      setFiles(data);
    } catch (error) {
      toast.error("Görseller yüklenemedi");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchFiles();
  }, []);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const selectedFiles = e.target.files;
    if (!selectedFiles || selectedFiles.length === 0) return;

    setUploading(true);
    const results = [];

    for (let i = 0; i < selectedFiles.length; i++) {
      const formData = new FormData();
      formData.append("file", selectedFiles[i]);

      try {
        const res = await fetch("/api/admin/media", {
          method: "POST",
          body: formData,
        });
        if (res.ok) results.push(true);
      } catch (error) {
        results.push(false);
      }
    }

    if (results.some(r => r)) {
      toast.success(`${results.filter(r => r).length} görsel başarıyla yüklendi`);
      fetchFiles();
    } else {
      toast.error("Yükleme başarısız");
    }
    setUploading(false);
  }

  async function handleDelete(fileName: string) {
    if (!confirm("Bu görseli silmek istediğinize emin misiniz?")) return;

    try {
      const res = await fetch(`/api/admin/media?file=${fileName}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("Görsel silindi");
        fetchFiles();
      }
    } catch (error) {
      toast.error("Silme işlemi başarısız");
    }
  }

  const filteredFiles = files.filter(f => 
    f.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Medya Kütüphanesi</h1>
          <p className="text-muted-foreground">Tüm yüklü görselleri buradan yönetebilirsiniz.</p>
        </div>
        <div className="flex items-center gap-2">
          <Input
            type="file"
            multiple
            className="hidden"
            id="admin-media-upload"
            accept="image/*"
            onChange={handleUpload}
            disabled={uploading}
          />
          <Button asChild disabled={uploading}>
            <label htmlFor="admin-media-upload" className="cursor-pointer">
              {uploading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Upload className="w-4 h-4 mr-2" />
              )}
              Yeni Görsel Yükle
            </label>
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2 max-w-sm">
        <Search className="w-4 h-4 text-muted-foreground" />
        <Input 
          placeholder="Görsel ara..." 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
        />
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <Loader2 className="w-12 h-12 animate-spin text-primary" />
          <p className="text-muted-foreground">Görseller yükleniyor...</p>
        </div>
      ) : filteredFiles.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed rounded-xl bg-muted/30">
          <ImageIcon className="w-16 h-16 text-muted-foreground mb-4" />
          <p className="text-lg font-medium">Hiç görsel bulunamadı</p>
          <p className="text-muted-foreground">Yeni bir görsel yükleyerek başlayın.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {filteredFiles.map((file) => (
            <Card key={file.name} className="overflow-hidden group relative border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-0 aspect-square relative">
                <img 
                  src={file.url} 
                  alt={file.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2 gap-2">
                  <p className="text-[10px] text-white truncate px-1">{file.name}</p>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="destructive" 
                      className="w-full h-8"
                      onClick={() => handleDelete(file.name)}
                    >
                      <Trash2 className="w-3.5 h-3.5 mr-1" /> Sil
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
