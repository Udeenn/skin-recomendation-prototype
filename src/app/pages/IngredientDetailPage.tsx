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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import { Progress } from "../components/ui/progress";
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Beaker,
  BookOpen,
  ShoppingBag,
} from "lucide-react";

export default function IngredientDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data
  const ingredient = {
    name: "Niacinamide",
    chemicalName: "Vitamin B3",
    description:
      "A water-soluble vitamin that works with the natural substances in your skin to help minimize enlarged pores, tighten lax pores, improve uneven skin tone, soften fine lines and wrinkles, diminish dullness, and strengthen a weakened surface.",
    benefits: [
      "Reduces appearance of pores",
      "Brightens skin tone",
      "Reduces inflammation",
      "Regulates oil production",
      "Minimizes fine lines",
      "Strengthens skin barrier",
    ],
    suitableFor: ["Oily", "Combination", "Dry", "Sensitive"],
    concentration: "2-10%",
    usage:
      "Can be used morning and evening. Apply after cleansing and toning, before heavier serums and moisturizers.",
    compatibility: {
      good: ["Hyaluronic Acid", "Peptides", "Ceramides", "Centella Asiatica"],
      caution: ["Vitamin C"],
      avoid: [],
    },
    sideEffects: [
      "Generally well-tolerated",
      "Mild irritation possible at high concentrations",
      "May cause flushing in some individuals",
    ],
    scienceRating: 9.2,
    safetyRating: 9.5,
    effectivenessRating: 8.8,
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="ml-64 flex-1 p-8">
          <div className="mx-auto max-w-4xl">
            <Button
              variant="ghost"
              onClick={() => navigate(-1)}
              className="mb-6"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Kembali
            </Button>
            {/* Header */}
            <div className="mb-8">
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <h1 className="mb-2 text-4xl font-bold">{ingredient.name}</h1>
                  <p className="text-xl text-muted-foreground">
                    {ingredient.chemicalName}
                  </p>
                </div>
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary">
                  <Beaker className="h-8 w-8 text-white" />
                </div>
              </div>
              <p className="text-muted-foreground">{ingredient.description}</p>
            </div>

            {/* Ratings */}
            <div className="mb-6 grid gap-4 md:grid-cols-3">
              <Card>
                <CardContent className="p-6">
                  <p className="mb-2 text-sm text-muted-foreground">
                    Science-Backed
                  </p>
                  <div className="mb-2 text-3xl font-bold text-primary">
                    {ingredient.scienceRating}
                  </div>
                  <Progress
                    value={ingredient.scienceRating * 10}
                    className="h-2"
                  />
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <p className="mb-2 text-sm text-muted-foreground">
                    Safety Rating
                  </p>
                  <div className="mb-2 text-3xl font-bold text-green-600">
                    {ingredient.safetyRating}
                  </div>
                  <Progress
                    value={ingredient.safetyRating * 10}
                    className="h-2"
                  />
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <p className="mb-2 text-sm text-muted-foreground">
                    Effectiveness
                  </p>
                  <div className="mb-2 text-3xl font-bold text-secondary">
                    {ingredient.effectivenessRating}
                  </div>
                  <Progress
                    value={ingredient.effectivenessRating * 10}
                    className="h-2"
                  />
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <Tabs defaultValue="benefits" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="benefits">Manfaat</TabsTrigger>
                <TabsTrigger value="usage">Cara Pakai</TabsTrigger>
                <TabsTrigger value="compatibility">Kecocokan</TabsTrigger>
                <TabsTrigger value="safety">Keamanan</TabsTrigger>
              </TabsList>

              <TabsContent value="benefits" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      Manfaat Utama
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {ingredient.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Tipe Kulit yang Cocok</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {ingredient.suitableFor.map((type, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="text-base"
                        >
                          {type}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="usage" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5 text-primary" />
                      Cara Pakai
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="mb-2 font-medium">Instruksi Aplikasi</p>
                      <p className="text-muted-foreground">
                        {ingredient.usage}
                      </p>
                    </div>

                    <div>
                      <p className="mb-2 font-medium">
                        Konsentrasi yang Direkomendasikan
                      </p>
                      <Badge variant="outline" className="text-base">
                        {ingredient.concentration}
                      </Badge>
                    </div>

                    <div className="rounded-lg bg-accent/20 p-4">
                      <p className="mb-2 font-medium">Tips</p>
                      <p className="text-sm text-muted-foreground">
                        Start with a lower concentration and gradually increase
                        to allow your skin to adjust. Always perform a patch
                        test before full application.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="compatibility" className="space-y-4">
                <Card className="border-green-200 bg-green-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-green-700">
                      <CheckCircle className="h-5 w-5" />
                      Cocok Digunakan Dengan
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {ingredient.compatibility.good.map((item, index) => (
                        <Badge key={index} className="bg-green-600 text-base">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {ingredient.compatibility.caution.length > 0 && (
                  <Card className="border-orange-200 bg-orange-50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-orange-700">
                        <AlertTriangle className="h-5 w-5" />
                        Use with Caution
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {ingredient.compatibility.caution.map((item, index) => (
                          <Badge
                            key={index}
                            className="bg-orange-500 text-base"
                          >
                            {item}
                          </Badge>
                        ))}
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground">
                        Bahan-bahan ini mungkin mengurangi efektivitas jika
                        digunakan bersama. Pertimbangkan menggunakan dalam
                        rutinitas terpisah.
                      </p>
                    </CardContent>
                  </Card>
                )}

                {ingredient.compatibility.avoid.length > 0 && (
                  <Card className="border-red-200 bg-red-50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-red-700">
                        <XCircle className="h-5 w-5" />
                        Avoid Combining With
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {ingredient.compatibility.avoid.map((item, index) => (
                          <Badge
                            key={index}
                            variant="destructive"
                            className="text-base"
                          >
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="safety" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Efek Samping & Pencegahan</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {ingredient.sideEffects.map((effect, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-500" />
                          <span className="text-sm">{effect}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20 bg-primary/5">
                  <CardContent className="p-6">
                    <p className="text-sm">
                      <strong>Penting:</strong> Meskipun {ingredient.name}{" "}
                      umumnya aman, reaksi individu dapat berbeda. Konsultasikan
                      dengan dermatolog jika Anda mengalami iritasi yang
                      berlanjut atau reaksi buruk.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* CTA */}
            <Card className="mt-6 bg-gradient-to-br from-primary/5 to-secondary/5">
              <CardContent className="p-6 text-center">
                <h3 className="mb-2 text-xl font-bold">
                  Ready to try {ingredient.name}?
                </h3>
                <p className="mb-4 text-muted-foreground">
                  Explore products containing this ingredient
                </p>
                <Button
                  onClick={() => navigate("/products/all")}
                  className="gap-2"
                >
                  <ShoppingBag className="h-4 w-4" />
                  View Products
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
