import { useParams, useNavigate } from "react-router";
import { Navbar } from "../components/Navbar";
import { Sidebar } from "../components/Sidebar";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import {
  Sparkles,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Download,
  Share2,
  ChevronRight,
} from "lucide-react";

export default function AnalysisResultPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data - in production this would be fetched based on the ID
  const analysis = {
    id,
    date: "May 28, 2026",
    skinType: "Combination",
    concerns: ["Jerawat", "Noda Hitam", "Kemerahan"],
    allergies: ["Pewangi", "Paraben"],
    skinScore: 8.5,
    recommendations: [
      {
        name: "Niacinamide",
        purpose: "Mengurangi peradangan dan noda hitam",
        benefits: ["Mencerahkan", "Mengecilkan pori", "Anti-inflamasi"],
        usage: "Gunakan pagi dan malam sebelum pelembap",
        compatibility: 95,
      },
      {
        name: "Hyaluronic Acid",
        purpose: "Hidrasi intensif",
        benefits: [
          "Hidrasi mendalam",
          "Meregangkan kulit",
          "Meningkatkan tekstur kulit",
        ],
        usage: "Oleskan pada kulit lembap sebelum serum lain",
        compatibility: 98,
      },
      {
        name: "Salicylic Acid",
        purpose: "Mengatasi jerawat dan mengangkat sel kulit mati",
        benefits: [
          "Membersihkan pori",
          "Mengurangi jerawat",
          "Menghaluskan tekstur",
        ],
        usage: "Gunakan 2-3 kali seminggu di malam hari",
        compatibility: 92,
      },
      {
        name: "Vitamin C",
        purpose: "Mencerahkan dan melindungi dari oksidasi",
        benefits: [
          "Menghilangkan noda gelap",
          "Melindungi dari kerusakan",
          "Mencerahkan kulit",
        ],
        usage: "Oleskan di pagi hari sebelum tabir surya",
        compatibility: 90,
      },
      {
        name: "Centella Asiatica",
        purpose: "Menenangkan dan meredakan kulit",
        benefits: ["Mengurangi kemerahan", "Menyembuhkan", "Anti-inflamasi"],
        usage: "Dapat digunakan pagi dan malam",
        compatibility: 96,
      },
    ],
    warnings: [
      "Hindari menggunakan Vitamin C dan Niacinamide dalam rutinitas yang sama",
      "Mulailah Salicylic Acid secara perlahan untuk menghindari iritasi",
      "Selalu gunakan tabir surya saat memakai bahan aktif",
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="ml-64 flex-1 p-8">
          <div className="mx-auto max-w-5xl">
            {/* Header */}
            <div className="mb-8">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h1 className="mb-2 text-3xl font-bold">
                    Hasil Analisis Kulit Anda
                  </h1>
                  <p className="text-muted-foreground">
                    Analisis dari {analysis.date}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Share2 className="mr-2 h-4 w-4" />
                    Bagikan
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Unduh PDF
                  </Button>
                </div>
              </div>
            </div>

            {/* Skin Score Card */}
            <Card className="mb-6 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
              <CardContent className="p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="mb-2 text-sm text-muted-foreground">
                      Skor Kesehatan Kulit Anda
                    </p>
                    <div className="mb-4 flex items-baseline gap-2">
                      <span className="text-5xl font-bold text-primary">
                        {analysis.skinScore}
                      </span>
                      <span className="text-2xl text-muted-foreground">
                        /10
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-green-600">
                      <TrendingUp className="h-4 w-4" />
                      <span>Kesehatan kulit sangat baik!</span>
                    </div>
                  </div>
                  <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary">
                    <Sparkles className="h-16 w-16 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-3">
              {/* Skin Profile */}
              <Card>
                <CardHeader>
                  <CardTitle>Profil Kulit</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="mb-2 text-sm text-muted-foreground">
                      Tipe Kulit
                    </p>
                    <Badge variant="secondary" className="text-base">
                      {analysis.skinType}
                    </Badge>
                  </div>

                  <div>
                    <p className="mb-2 text-sm text-muted-foreground">
                      Kekhawatiran Utama
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {analysis.concerns.map((concern, index) => (
                        <Badge key={index} variant="outline">
                          {concern}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 text-sm text-muted-foreground">Alergi</p>
                    <div className="flex flex-wrap gap-2">
                      {analysis.allergies.map((allergy, index) => (
                        <Badge
                          key={index}
                          variant="destructive"
                          className="bg-red-100 text-red-700"
                        >
                          {allergy}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Warnings */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-orange-500" />
                    Catatan Penting
                  </CardTitle>
                  <CardDescription>
                    Harap baca sebelum menggunakan bahan yang direkomendasikan
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {analysis.warnings.map((warning, index) => (
                      <li key={index} className="flex gap-3">
                        <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-500" />
                        <span className="text-sm">{warning}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Recommendations */}
            <div className="mt-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold">Bahan Rekomendasi</h2>
                <Button
                  variant="outline"
                  onClick={() => navigate("/products/all")}
                >
                  Lihat Produk
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-4">
                {analysis.recommendations.map((rec, index) => (
                  <Card
                    key={index}
                    className="transition-all hover:border-primary hover:shadow-lg"
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="flex items-center gap-2">
                            {rec.name}
                            <Badge variant="secondary" className="text-xs">
                              {rec.compatibility}% Cocok
                            </Badge>
                          </CardTitle>
                          <CardDescription className="mt-1">
                            {rec.purpose}
                          </CardDescription>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            navigate(
                              `/ingredient/${rec.name.toLowerCase().replace(/\s+/g, "-")}`,
                            )
                          }
                        >
                          Pelajari Lebih Lanjut
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="mb-4">
                        <p className="mb-2 text-sm font-medium">
                          Skor Kecocokan
                        </p>
                        <Progress value={rec.compatibility} className="h-2" />
                      </div>

                      <div className="mb-4">
                        <p className="mb-2 text-sm font-medium">
                          Manfaat Utama
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {rec.benefits.map((benefit, idx) => (
                            <Badge
                              key={idx}
                              variant="outline"
                              className="flex items-center gap-1"
                            >
                              <CheckCircle className="h-3 w-3" />
                              {benefit}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-lg bg-accent/20 p-3">
                        <p className="text-sm">
                          <span className="font-medium">Cara pakai:</span>{" "}
                          {rec.usage}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex justify-center gap-4">
              <Button
                onClick={() => navigate("/skin-analysis")}
                variant="outline"
              >
                Lakukan Analisis Baru
              </Button>
              <Button onClick={() => navigate("/compatibility-checker")}>
                Periksa Kecocokan Bahan
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
