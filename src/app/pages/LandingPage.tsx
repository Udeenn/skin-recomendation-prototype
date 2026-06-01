import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Navbar } from "../components/Navbar";
import {
  Sparkles,
  Brain,
  Shield,
  TrendingUp,
  Users,
  Award,
  CheckCircle,
} from "lucide-react";

export default function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: "Analisis Berbasis AI",
      description:
        "Algoritma canggih menganalisis tipe kulit Anda dan memberikan rekomendasi yang dipersonalisasi",
    },
    {
      icon: Shield,
      title: "Keamanan Bahan",
      description: "Periksa kecocokan bahan dan hindari kombinasi berbahaya",
    },
    {
      icon: TrendingUp,
      title: "Lacak Kemajuan",
      description:
        "Pantau perjalanan perawatan kulit Anda dengan riwayat dan analitik terperinci",
    },
    {
      icon: Users,
      title: "Didukung Ahli",
      description:
        "Rekomendasi berdasarkan penelitian dermatologis dan keahlian",
    },
  ];

  const benefits = [
    "Rekomendasi perawatan kulit yang dipersonalisasi",
    "Pemeriksaan kecocokan bahan",
    "Lacak perjalanan kesehatan kulit Anda",
    "Saran produk berbasis AI",
    "Formulasi aman bagi alergi",
    "Wawasan ahli dermatologis",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-purple-50/30 to-background">
      <Navbar />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary">
              Asisten Perawatan Kulit Berbasis AI
            </span>
          </div>

          <h1 className="mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-5xl font-bold text-transparent md:text-6xl">
            Perjalanan Perawatan Kulit Pribadi Anda Dimulai Di Sini
          </h1>
          <p className="mb-8 text-xl text-muted-foreground">
            Dapatkan rekomendasi perawatan kulit berbasis AI yang disesuaikan
            dengan tipe kulit, kekhawatiran, dan alergi unik Anda. Temukan bahan
            sempurna untuk kulit paling sehat Anda.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              size="lg"
              onClick={() => navigate("/register")}
              className="gap-2"
            >
              <Sparkles className="h-5 w-5" />
              Mulai Analisis Anda
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate("/login")}
            >
              Masuk
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold">Mengapa Memilih GlowAI?</h2>
          <p className="text-muted-foreground">
            Teknologi mutakhir bertemu perawatan kulit yang dipersonalisasi
          </p>
          <div className="grid gap-6 md:grid-cols-3 mt-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="border-2 transition-all hover:border-primary hover:shadow-lg"
                >
                  <CardHeader>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="rounded-2xl bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 p-12">
          <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
            <div>
              <h2 className="mb-6 text-3xl font-bold">
                Semua yang Anda Butuhkan untuk Kulit Sehat
              </h2>
              <p className="mb-8 text-muted-foreground">
                Platform kami yang komprehensif menyediakan semua alat yang Anda
                butuhkan untuk membuat keputusan yang tepat tentang rutinitas
                perawatan kulit Anda.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="mt-1 h-5 w-5 text-primary" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-primary to-secondary opacity-20 blur-2xl"></div>
                <Card className="relative border-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-primary" />
                      Dipercaya Ribuan Pengguna
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <div className="mb-2 text-3xl font-bold text-primary">
                        10,000+
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Pengguna Aktif
                      </p>
                    </div>
                    <div>
                      <div className="mb-2 text-3xl font-bold text-secondary">
                        50,000+
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Analisis Kulit Selesai
                      </p>
                    </div>
                    <div>
                      <div className="mb-2 text-3xl font-bold text-accent">
                        98%
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Tingkat Kepuasan
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="border-2 border-primary bg-gradient-to-br from-primary/5 to-secondary/5">
          <CardContent className="p-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">
              Siap Mengubah Kulit Anda?
            </h2>
            <p className="mb-8 text-muted-foreground">
              Bergabung dengan ribuan pengguna yang telah menemukan rutinitas
              perawatan kulit mereka yang sempurna
            </p>
            <Button
              size="lg"
              onClick={() => navigate("/register")}
              className="gap-2"
            >
              <Sparkles className="h-5 w-5" />
              Mulai Gratis
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2026 GlowAI. Semua hak dilindungi.</p>
            <p className="mt-2">
              Memperkuat perjalanan perawatan kulit Anda dengan teknologi AI
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
