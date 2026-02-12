"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";

export default function SettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState<string | null>(null);

  async function fetchSettings() {
    const res = await fetch("/api/admin/settings");
    const data = await res.json();
    const map: Record<string, string> = {};
    for (const s of data) {
      map[s.key] = s.value;
    }
    setSettings(map);
  }

  useEffect(() => {
    fetchSettings();
  }, []);

  async function saveSetting(key: string) {
    setSaving(key);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        body: JSON.stringify({ key, value: settings[key] }),
      });
      if (res.ok) toast.success("Ayarlar kaydedildi");
    } finally {
      setSaving(null);
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Site Ayarları</h1>
      <div className="grid gap-6 max-w-2xl">
        {Object.entries(settings).map(([key, value]) => (
          <Card key={key}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium uppercase text-muted-foreground">{key}</CardTitle>
            </CardHeader>
            <CardContent className="flex gap-4">
              <div className="flex-1 space-y-2">
                <Input
                  value={value}
                  onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                />
              </div>
              <Button 
                onClick={() => saveSetting(key)} 
                disabled={saving === key}
              >
                {saving === key ? <Loader2 className="animate-spin" /> : <Save className="w-4 h-4" />}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
