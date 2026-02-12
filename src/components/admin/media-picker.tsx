"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ImageIcon, Upload, X, Trash2, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";

interface MediaFile {
  name: string;
  url: string;
}

interface MediaPickerProps {
  value?: string;
  onChange: (url: string) => void;
  label?: string;
}

export default function MediaPicker({ value, onChange, label = "Görsel Seç" }: MediaPickerProps) {
  const [open, setOpen] = useState(false);
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function fetchFiles() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/media");
      const data = await res.json();
      setFiles(data);
    } catch (error) {
      toast.error("Dosyalar yüklenemedi");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (open) fetchFiles();
  }, [open]);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/media", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Yüklendi");
        fetchFiles();
      } else {
        toast.error(data.error);
      }
    } catch (error) {
      toast.error("Yükleme başarısız");
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(fileName: string, e: React.MouseEvent) {
    e.stopPropagation();
    if (!confirm("Bu görseli silmek istediğinize emin misiniz?")) return;

    try {
      const res = await fetch(`/api/admin/media?file=${fileName}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("Silindi");
        fetchFiles();
        if (value === `/uploads/${fileName}`) onChange("");
      }
    } catch (error) {
      toast.error("Silinemedi");
    }
  }

  return (
    <div className="space-y-2">
      {label && <label className="text-sm font-medium">{label}</label>}
      <div className="flex items-center gap-4">
        {value ? (
          <div className="relative w-20 h-20 border rounded-md overflow-hidden group">
            <img src={value} alt="Seçili" className="w-full h-full object-cover" />
            <button
              onClick={() => onChange("")}
              className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        ) : (
          <div className="w-20 h-20 border border-dashed rounded-md flex items-center justify-center bg-muted/50">
            <ImageIcon className="w-8 h-8 text-muted-foreground" />
          </div>
        )}

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm">
              {value ? "Görseli Değiştir" : "Görsel Seç"}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[80vh] flex flex-col">
            <DialogHeader>
              <DialogTitle className="flex justify-between items-center pr-8">
                <span>Medya Kütüphanesi</span>
                <div className="flex items-center gap-2">
                  <Input
                    type="file"
                    className="hidden"
                    id="media-upload"
                    accept="image/*"
                    onChange={handleUpload}
                    disabled={uploading}
                  />
                  <Button asChild variant="default" size="sm" disabled={uploading}>
                    <label htmlFor="media-upload" className="cursor-pointer">
                      {uploading ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Upload className="w-4 h-4 mr-2" />
                      )}
                      Yükle
                    </label>
                  </Button>
                </div>
              </DialogTitle>
            </DialogHeader>

            <div className="flex-1 overflow-y-auto mt-4">
              {loading ? (
                <div className="flex items-center justify-center h-40">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
              ) : files.length === 0 ? (
                <div className="text-center py-20 text-muted-foreground">
                  Henüz görsel yüklenmemiş.
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                  {files.map((file) => (
                    <div
                      key={file.name}
                      onClick={() => {
                        onChange(file.url);
                        setOpen(false);
                      }}
                      className={`relative aspect-square border rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary transition-all group ${
                        value === file.url ? "ring-2 ring-primary" : ""
                      }`}
                    >
                      <img src={file.url} alt={file.name} className="w-full h-full object-cover" />
                      {value === file.url && (
                        <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                          <Check className="w-8 h-8 text-white bg-primary rounded-full p-1" />
                        </div>
                      )}
                      <button
                        onClick={(e) => handleDelete(file.name, e)}
                        className="absolute top-1 right-1 p-1.5 bg-destructive text-destructive-foreground rounded-md opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
