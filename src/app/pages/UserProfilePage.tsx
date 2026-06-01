import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Sidebar } from "../components/Sidebar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { useApp } from "../context/AppContext";
import { toast } from "sonner";
import { User, Mail, Lock, Bell, Shield, Trash2, Save } from "lucide-react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import { Switch } from "../components/ui/switch";

export default function UserProfilePage() {
  const { user, updateProfile } = useApp();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [allergies, setAllergies] = useState("Fragrances, Parabens");
  const [notifications, setNotifications] = useState({
    email: true,
    recommendations: true,
    updates: false,
  });

  const handleSaveProfile = () => {
    updateProfile({ name, email });
    toast.success("Profile updated successfully!");
  };

  const handleSavePreferences = () => {
    toast.success("Preferences saved!");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="ml-64 flex-1 p-8">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8">
              <h1 className="mb-2 text-3xl font-bold">Pengaturan Profil</h1>
              <p className="text-muted-foreground">
                Kelola pengaturan akun dan preferensi Anda
              </p>
            </div>

            <Tabs defaultValue="profile" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="profile">Profil</TabsTrigger>
                <TabsTrigger value="preferences">Preferensi</TabsTrigger>
                <TabsTrigger value="notifications">Notifikasi</TabsTrigger>
                <TabsTrigger value="security">Keamanan</TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Informasi Pribadi
                    </CardTitle>
                    <CardDescription>
                      Perbarui detail pribadi dan informasi kontak Anda
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nama Lengkap</Label>
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="bg-input-background"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Alamat Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-input-background"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Tipe Akun</Label>
                      <div>
                        <Badge variant="secondary" className="text-base">
                          {user?.role === "admin" ? "Administrator" : "User"}
                        </Badge>
                      </div>
                    </div>

                    <Button onClick={handleSaveProfile} className="gap-2">
                      <Save className="h-4 w-4" />
                      Simpan Perubahan
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Preferences Tab */}
              <TabsContent value="preferences" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Profil Kulit</CardTitle>
                    <CardDescription>
                      Tipe kulit dan kekhawatiran Anda saat ini
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Jenis Kulit</Label>
                      <div>
                        <Badge variant="secondary">Combination</Badge>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Kekhawatiran Utama</Label>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Acne</Badge>
                        <Badge variant="outline">Dark Spots</Badge>
                        <Badge variant="outline">Redness</Badge>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="allergies">Alergi yang Dikenal</Label>
                      <Textarea
                        id="allergies"
                        value={allergies}
                        onChange={(e) => setAllergies(e.target.value)}
                        className="bg-input-background"
                        placeholder="Daftar alergi Anda dipisahkan dengan koma"
                      />
                    </div>

                    <Button onClick={handleSavePreferences} className="gap-2">
                      <Save className="h-4 w-4" />
                      Perbarui Preferensi
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Notifications Tab */}
              <TabsContent value="notifications" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Pengaturan Notifikasi
                    </CardTitle>
                    <CardDescription>
                      Pilih pembaruan yang ingin Anda terima
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Notifikasi Email</Label>
                        <p className="text-sm text-muted-foreground">
                          Terima pembaruan email tentang akun Anda
                        </p>
                      </div>
                      <Switch
                        checked={notifications.email}
                        onCheckedChange={(checked) =>
                          setNotifications({ ...notifications, email: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Rekomendasi Baru</Label>
                        <p className="text-sm text-muted-foreground">
                          Dapatkan notifikasi saat bahan baru direkomendasikan
                        </p>
                      </div>
                      <Switch
                        checked={notifications.recommendations}
                        onCheckedChange={(checked) =>
                          setNotifications({
                            ...notifications,
                            recommendations: checked,
                          })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Pembaruan Produk</Label>
                        <p className="text-sm text-muted-foreground">
                          Terima pembaruan tentang produk dan fitur baru
                        </p>
                      </div>
                      <Switch
                        checked={notifications.updates}
                        onCheckedChange={(checked) =>
                          setNotifications({
                            ...notifications,
                            updates: checked,
                          })
                        }
                      />
                    </div>

                    <Button onClick={handleSavePreferences} className="gap-2">
                      <Save className="h-4 w-4" />
                      Simpan Preferensi
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Security Tab */}
              <TabsContent value="security" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Pengaturan Keamanan
                    </CardTitle>
                    <CardDescription>
                      Kelola kata sandi dan keamanan akun Anda
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="current-password">
                        Kata Sandi Saat Ini
                      </Label>
                      <Input
                        id="current-password"
                        type="password"
                        className="bg-input-background"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="new-password">Kata Sandi Baru</Label>
                      <Input
                        id="new-password"
                        type="password"
                        className="bg-input-background"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">
                        Konfirmasi Kata Sandi Baru
                      </Label>
                      <Input
                        id="confirm-password"
                        type="password"
                        className="bg-input-background"
                      />
                    </div>

                    <Button className="gap-2">
                      <Lock className="h-4 w-4" />
                      Ubah Kata Sandi
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-destructive">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-destructive">
                      <Trash2 className="h-5 w-5" />
                      Hapus Akun
                    </CardTitle>
                    <CardDescription>
                      Hapus akun Anda secara permanen dan semua data terkait
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4 text-sm text-muted-foreground">
                      Tindakan ini tidak dapat dibatalkan. Semua analisis kulit,
                      preferensi, dan riwayat Anda akan dihapus secara permanen.
                    </p>
                    <Button variant="destructive" className="gap-2">
                      <Trash2 className="h-4 w-4" />
                      Hapus Akun Saya
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}
