import { useState } from "react";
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
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  Search,
  Plus,
  X,
} from "lucide-react";

export default function IngredientCompatibilityChecker() {
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showResults, setShowResults] = useState(false);

  const availableIngredients = [
    "Niacinamide",
    "Vitamin C",
    "Retinol",
    "Hyaluronic Acid",
    "Salicylic Acid",
    "AHA (Glycolic Acid)",
    "BHA",
    "Benzoyl Peroxide",
    "Vitamin E",
    "Peptides",
    "Ceramides",
    "Centella Asiatica",
  ];

  const filteredIngredients = availableIngredients.filter(
    (ing) =>
      ing.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !selectedIngredients.includes(ing),
  );

  const addIngredient = (ingredient: string) => {
    setSelectedIngredients([...selectedIngredients, ingredient]);
    setSearchTerm("");
  };

  const removeIngredient = (ingredient: string) => {
    setSelectedIngredients(selectedIngredients.filter((i) => i !== ingredient));
  };

  const checkCompatibility = () => {
    setShowResults(true);
  };

  // Mock compatibility data
  const getCompatibilityResults = () => {
    if (!showResults) return null;

    const conflicts: { ingredients: string[]; reason?: string }[] = [];
    const warnings: { ingredients: string[]; reason?: string }[] = [];
    const safe: { ingredients: string[] }[] = [];

    // Check for known conflicts
    if (
      selectedIngredients.includes("Vitamin C") &&
      selectedIngredients.includes("Niacinamide")
    ) {
      conflicts.push({
        ingredients: ["Vitamin C", "Niacinamide"],
        reason:
          "Can reduce effectiveness when used together. Use in separate routines.",
      });
    }

    if (
      selectedIngredients.includes("Retinol") &&
      selectedIngredients.includes("Vitamin C")
    ) {
      warnings.push({
        ingredients: ["Retinol", "Vitamin C"],
        reason:
          "Can be used together but may cause irritation. Consider using at different times.",
      });
    }

    if (
      selectedIngredients.includes("Retinol") &&
      selectedIngredients.includes("AHA (Glycolic Acid)")
    ) {
      conflicts.push({
        ingredients: ["Retinol", "AHA (Glycolic Acid)"],
        reason: "High risk of irritation. Avoid using in the same routine.",
      });
    }

    // Remaining combinations are safe
    selectedIngredients.forEach((ing1, i) => {
      selectedIngredients.slice(i + 1).forEach((ing2) => {
        const inConflict = conflicts.some(
          (c) => c.ingredients.includes(ing1) && c.ingredients.includes(ing2),
        );
        const inWarning = warnings.some(
          (w) => w.ingredients.includes(ing1) && w.ingredients.includes(ing2),
        );

        if (!inConflict && !inWarning) {
          safe.push({ ingredients: [ing1, ing2] });
        }
      });
    });

    return { conflicts, warnings, safe };
  };

  const results = getCompatibilityResults();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="ml-64 flex-1 p-8">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8">
              <h1 className="mb-2 text-3xl font-bold">
                Pemeriksa Kecocokan Bahan
              </h1>
              <p className="text-muted-foreground">
                Periksa apakah bahan perawatan kulit Anda dapat digunakan
                bersama dengan aman
              </p>
            </div>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Pilih Bahan</CardTitle>
                <CardDescription>
                  Tambahkan bahan yang ingin Anda periksa kecocokannya
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="search">Cari Bahan</Label>
                  <div className="relative mt-2">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="search"
                      placeholder="Cari bahan..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="bg-input-background pl-10"
                    />
                  </div>

                  {searchTerm && filteredIngredients.length > 0 && (
                    <div className="mt-2 max-h-48 overflow-y-auto rounded-lg border bg-white">
                      {filteredIngredients.map((ingredient) => (
                        <div
                          key={ingredient}
                          className="flex cursor-pointer items-center justify-between border-b p-3 last:border-b-0 hover:bg-accent"
                          onClick={() => addIngredient(ingredient)}
                        >
                          <span>{ingredient}</span>
                          <Plus className="h-4 w-4 text-primary" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <Label>
                    Selected Ingredients ({selectedIngredients.length})
                  </Label>
                  <div className="mt-2 flex min-h-[100px] flex-wrap gap-2 rounded-lg border bg-accent/10 p-4">
                    {selectedIngredients.length === 0 ? (
                      <p className="text-sm text-muted-foreground">
                        Belum ada bahan yang dipilih
                      </p>
                    ) : (
                      selectedIngredients.map((ingredient) => (
                        <Badge
                          key={ingredient}
                          variant="secondary"
                          className="flex items-center gap-2 px-3 py-2 text-sm"
                        >
                          {ingredient}
                          <X
                            className="h-3 w-3 cursor-pointer"
                            onClick={() => removeIngredient(ingredient)}
                          />
                        </Badge>
                      ))
                    )}
                  </div>
                </div>

                <Button
                  onClick={checkCompatibility}
                  disabled={selectedIngredients.length < 2}
                  className="w-full"
                >
                  Periksa Kecocokan
                </Button>
              </CardContent>
            </Card>

            {results && (
              <div className="space-y-4">
                {/* Conflicts */}
                {results.conflicts.length > 0 && (
                  <Card className="border-red-200 bg-red-50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-red-700">
                        <XCircle className="h-5 w-5" />
                        Kombinasi Tidak Kompatibel ({results.conflicts.length})
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {results.conflicts.map((conflict, index) => (
                        <div key={index} className="rounded-lg bg-white p-4">
                          <div className="mb-2 flex flex-wrap gap-2">
                            {conflict.ingredients.map((ing) => (
                              <Badge key={ing} variant="destructive">
                                {ing}
                              </Badge>
                            ))}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {conflict.reason}
                          </p>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}

                {/* Warnings */}
                {results.warnings.length > 0 && (
                  <Card className="border-orange-200 bg-orange-50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-orange-700">
                        <AlertTriangle className="h-5 w-5" />
                        Gunakan dengan Hati-hati ({results.warnings.length})
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {results.warnings.map((warning, index) => (
                        <div key={index} className="rounded-lg bg-white p-4">
                          <div className="mb-2 flex flex-wrap gap-2">
                            {warning.ingredients.map((ing) => (
                              <Badge key={ing} className="bg-orange-500">
                                {ing}
                              </Badge>
                            ))}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {warning.reason}
                          </p>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}

                {/* Safe Combinations */}
                {results.safe.length > 0 && (
                  <Card className="border-green-200 bg-green-50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-green-700">
                        <CheckCircle className="h-5 w-5" />
                        Kombinasi Aman ({results.safe.length})
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {results.safe.slice(0, 10).map((safe, index) => (
                          <Badge key={index} className="bg-green-600">
                            {safe.ingredients.join(" + ")}
                          </Badge>
                        ))}
                        {results.safe.length > 10 && (
                          <Badge variant="outline">
                            +{results.safe.length - 10} lainnya
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
