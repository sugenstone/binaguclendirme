"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { CheckCircle2, Send, Loader2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "İsim en az 2 karakter olmalıdır"),
  email: z.string().email("Geçerli bir e-posta adresi giriniz"),
  phone: z.string().min(10, "Geçerli bir telefon numarası giriniz"),
  subject: z.string().min(2, "Konu en az 2 karakter olmalıdır"),
  message: z.string().min(10, "Mesaj en az 10 karakter olmalıdır"),
});

export function ContactForm() {
  const [isPending, setIsPending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsPending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(values),
      });

      if (response.ok) {
        setIsSuccess(true);
        form.reset();
        toast.success("Mesajınız başarıyla iletildi!");
      } else {
        toast.error("Bir hata oluştu. Lütfen tekrar deneyin.");
      }
    } catch (error) {
      toast.error("Bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
      setIsPending(false);
    }
  }

  if (isSuccess) {
    return (
      <div className="bg-primary/5 border border-primary/20 rounded-3xl p-12 text-center space-y-6 flex flex-col items-center animate-in zoom-in duration-500">
        <div className="w-20 h-20 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-xl">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="text-3xl font-bold">Mesajınız Alındı!</h3>
        <p className="text-muted-foreground text-lg max-w-sm">
          En kısa sürede uzman ekibimiz tarafından sizinle iletişime geçilecektir. 
          Bize güvendiğiniz için teşekkür ederiz.
        </p>
        <Button 
          variant="outline" 
          onClick={() => setIsSuccess(false)}
          className="font-bold border-primary/20"
        >
          Yeni Mesaj Gönder
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-card border border-border p-8 md:p-12 rounded-3xl shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-bold text-sm">Ad Soyad</FormLabel>
                <FormControl>
                  <Input placeholder="Adınızı yazınız..." className="h-12 rounded-xl focus-visible:ring-primary" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-bold text-sm">E-posta</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="eposta@adresiniz.com" className="h-12 rounded-xl focus-visible:ring-primary" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-bold text-sm">Telefon</FormLabel>
                <FormControl>
                  <Input type="tel" placeholder="05XX XXX XX XX" className="h-12 rounded-xl focus-visible:ring-primary" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-bold text-sm">Konu</FormLabel>
                <FormControl>
                  <Input placeholder="Mesajınızın konusu..." className="h-12 rounded-xl focus-visible:ring-primary" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-bold text-sm">Mesajınız</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Sorularınızı veya taleplerinizi buraya yazabilirsiniz..." 
                  className="min-h-[160px] rounded-2xl resize-none focus-visible:ring-primary" 
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button 
          type="submit" 
          disabled={isPending}
          className="w-full h-14 text-base font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20"
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Gönderiliyor...
            </>
          ) : (
            <>
              <Send className="mr-2 h-5 w-5" />
              Mesajı Gönder
            </>
          )}
        </Button>
      </form>
    </Form>
  );
}
