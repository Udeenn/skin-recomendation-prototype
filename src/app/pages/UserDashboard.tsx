import { useNavigate } from "react-router";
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
import { useApp } from "../context/AppContext";
import {
  Sparkles,
  ClipboardList,
  TrendingUp,
  Calendar,
  ArrowRight,
  Activity,
  Target,
  Award,
} from "lucide-react";
import { Progress } from "../components/ui/progress";

export default function UserDashboard() {
  const navigate = useNavigate();
  const { user, analyses } = useApp();

  const stats = [
    {
      title: "Analisis Selesai",
      value: analyses.length || 3,
      icon: ClipboardList,
      trend: "+2 bulan ini",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Produk Direkomendasikan",
      value: 24,
      icon: Sparkles,
      trend: "+8 baru",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
    {
      title: "Skor Kulit",
      value: "8.5/10",
      icon: TrendingUp,
      trend: "+0.5 peningkatan",
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Hari Aktif",
      value: 45,
      icon: Calendar,
      trend: "Kemajuan bagus!",
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ];

  const recentAnalyses = [
    {
      id: "1",
      date: "May 28, 2026",
      skinType: "Combination",
      concerns: ["Acne", "Dark Spots"],
      score: 8.5,
    },
    {
      id: "2",
      date: "May 15, 2026",
      skinType: "Combination",
      concerns: ["Acne", "Redness"],
      score: 8.0,
    },
    {
      id: "3",
      date: "May 1, 2026",
      skinType: "Combination",
      concerns: ["Acne"],
      score: 7.5,
    },
  ];

  const goals = [
    { name: "Selesaikan analisis kulit", progress: 100, completed: true },
    { name: "Coba 3 produk rekomendasi", progress: 66, completed: false },
    { name: "Lacak kemajuan 30 hari", progress: 75, completed: false },
    { name: "Bagikan umpan balik", progress: 0, completed: false },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="ml-64 flex-1 p-8">
          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold">
              Selamat datang kembali, {user?.name}! 👋
            </h1>
            <p className="text-muted-foreground">
              Berikut ringkasan perjalanan perawatan kulit Anda
            </p>
          </div>

          {/* Stats Grid */}
          <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">
                          {stat.title}
                        </p>
                        <p className="mt-2 text-3xl font-bold">{stat.value}</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {stat.trend}
                        </p>
                      </div>
                      <div className={`rounded-lg p-3 ${stat.bgColor}`}>
                        <Icon className={`h-6 w-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Quick Actions */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Tindakan Cepat</CardTitle>
                <CardDescription>
                  Mulai rutinitas perawatan kulit Anda
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  className="w-full justify-between"
                  size="lg"
                  onClick={() => navigate("/skin-analysis")}
                >
                  <span className="flex items-center gap-2">
                    <ClipboardList className="h-5 w-5" />
                    Mulai Analisis Kulit Baru
                  </span>
                  <ArrowRight className="h-5 w-5" />
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-between"
                  size="lg"
                  onClick={() => navigate("/compatibility-checker")}
                >
                  <span className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Periksa Kecocokan Bahan
                  </span>
                  <ArrowRight className="h-5 w-5" />
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-between"
                  size="lg"
                  onClick={() => navigate("/products/all")}
                >
                  <span className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5" />
                    Telusuri Produk yang Direkomendasikan
                  </span>
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </CardContent>
            </Card>

            {/* Goals Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Tujuan Anda
                </CardTitle>
                <CardDescription>
                  Pantau tonggak perawatan kulit Anda
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {goals.map((goal, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span
                        className={
                          goal.completed
                            ? "text-muted-foreground line-through"
                            : ""
                        }
                      >
                        {goal.name}
                      </span>
                      {goal.completed && (
                        <Award className="h-4 w-4 text-primary" />
                      )}
                    </div>
                    <Progress value={goal.progress} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Recent Analyses */}
          <Card className="mt-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Analisis Kulit Terbaru</CardTitle>
                  <CardDescription>
                    Penilaian kesehatan kulit terbaru Anda
                  </CardDescription>
                </div>
                <Button variant="outline" onClick={() => navigate("/history")}>
                  Lihat Semua
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentAnalyses.map((analysis) => (
                  <div
                    key={analysis.id}
                    className="flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-all hover:border-primary hover:shadow-md"
                    onClick={() => navigate(`/analysis-result/${analysis.id}`)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
                        <ClipboardList className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="font-medium">{analysis.date}</p>
                        <p className="text-sm text-muted-foreground">
                          {analysis.skinType} • {analysis.concerns.join(", ")}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        {analysis.score}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Skor Kulit
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
