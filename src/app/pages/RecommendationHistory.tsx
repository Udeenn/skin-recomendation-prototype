import { useNavigate } from "react-router";
import { Navbar } from "../components/Navbar";
import { Sidebar } from "../components/Sidebar";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Calendar, TrendingUp, Eye } from "lucide-react";

export default function RecommendationHistory() {
  const navigate = useNavigate();

  const history = [
    {
      id: "1",
      date: "May 28, 2026",
      skinType: "Combination",
      concerns: ["Acne", "Dark Spots"],
      score: 8.5,
      recommendationsCount: 5,
    },
    {
      id: "2",
      date: "May 15, 2026",
      skinType: "Combination",
      concerns: ["Acne", "Redness"],
      score: 8.0,
      recommendationsCount: 6,
    },
    {
      id: "3",
      date: "May 1, 2026",
      skinType: "Combination",
      concerns: ["Acne"],
      score: 7.5,
      recommendationsCount: 4,
    },
    {
      id: "4",
      date: "April 15, 2026",
      skinType: "Oily",
      concerns: ["Acne", "Large Pores"],
      score: 7.0,
      recommendationsCount: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="ml-64 flex-1 p-8">
          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold">Riwayat Analisis</h1>
            <p className="text-muted-foreground">
              Lihat analisis kulit Anda sebelumnya dan lacak kemajuan dari waktu
              ke waktu
            </p>
          </div>

          <div className="mb-6 grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="p-6">
                <div className="mb-2 text-sm text-muted-foreground">
                  Total Analisis
                </div>
                <div className="text-3xl font-bold">{history.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="mb-2 text-sm text-muted-foreground">
                  Skor Terbaru
                </div>
                <div className="flex items-baseline gap-2">
                  <div className="text-3xl font-bold text-primary">
                    {history[0].score}
                  </div>
                  <div className="text-sm text-muted-foreground">/10</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="mb-2 text-sm text-muted-foreground">
                  Peningkatan
                </div>
                <div className="flex items-center gap-2 text-3xl font-bold text-green-600">
                  <TrendingUp className="h-6 w-6" />
                  +1.5
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            {history.map((item) => (
              <Card
                key={item.id}
                className="transition-all hover:border-primary hover:shadow-lg"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-muted-foreground" />
                        <CardTitle>{item.date}</CardTitle>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Badge variant="secondary">{item.skinType}</Badge>
                        {item.concerns.map((concern, idx) => (
                          <Badge key={idx} variant="outline">
                            {concern}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-primary">
                        {item.score}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Skor Kulit
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">
                      {item.recommendationsCount} bahan direkomendasikan
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate(`/analysis-result/${item.id}`)}
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      Lihat Detail
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
