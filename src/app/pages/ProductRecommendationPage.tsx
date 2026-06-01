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
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Star, ExternalLink, Search, Filter } from "lucide-react";

export default function ProductRecommendationPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");

  const products = [
    {
      id: 1,
      name: "The Ordinary Niacinamide 10% + Zinc 1%",
      brand: "The Ordinary",
      category: "Serum",
      price: 5.9,
      rating: 4.5,
      reviews: 12453,
      ingredients: ["Niacinamide", "Zinc"],
      skinTypes: ["Oily", "Combination"],
      affiliateLink: "#",
    },
    {
      id: 2,
      name: "CeraVe Hydrating Hyaluronic Acid Serum",
      brand: "CeraVe",
      category: "Serum",
      price: 14.99,
      rating: 4.7,
      reviews: 8932,
      ingredients: ["Hyaluronic Acid", "Ceramides"],
      skinTypes: ["Dry", "Normal", "Combination"],
      affiliateLink: "#",
    },
    {
      id: 3,
      name: "Paula's Choice 2% BHA Liquid Exfoliant",
      brand: "Paula's Choice",
      category: "Exfoliant",
      price: 32.0,
      rating: 4.8,
      reviews: 15234,
      ingredients: ["Salicylic Acid"],
      skinTypes: ["Oily", "Combination", "Acne-Prone"],
      affiliateLink: "#",
    },
    {
      id: 4,
      name: "La Roche-Posay Pure Vitamin C Face Serum",
      brand: "La Roche-Posay",
      category: "Serum",
      price: 39.99,
      rating: 4.6,
      reviews: 6543,
      ingredients: ["Vitamin C", "Hyaluronic Acid"],
      skinTypes: ["All Skin Types"],
      affiliateLink: "#",
    },
    {
      id: 5,
      name: "Neutrogena Retinol Boost Night Cream",
      brand: "Neutrogena",
      category: "Moisturizer",
      price: 24.99,
      rating: 4.4,
      reviews: 4321,
      ingredients: ["Retinol", "Hyaluronic Acid"],
      skinTypes: ["Normal", "Dry"],
      affiliateLink: "#",
    },
    {
      id: 6,
      name: "COSRX Centella Blemish Cream",
      brand: "COSRX",
      category: "Treatment",
      price: 18.0,
      rating: 4.7,
      reviews: 7654,
      ingredients: ["Centella Asiatica", "Zinc Oxide"],
      skinTypes: ["Sensitive", "Acne-Prone"],
      affiliateLink: "#",
    },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      categoryFilter === "all" || product.category === categoryFilter;
    const matchesPrice =
      priceFilter === "all" ||
      (priceFilter === "under20" && product.price < 20) ||
      (priceFilter === "20to40" && product.price >= 20 && product.price < 40) ||
      (priceFilter === "over40" && product.price >= 40);
    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="ml-64 flex-1 p-8">
          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold">Rekomendasi Produk</h1>
            <p className="text-muted-foreground">
              Produk pilihan dengan bahan rekomendasi Anda
            </p>
          </div>

          {/* Filters */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Cari produk..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-input-background pl-10"
                  />
                </div>
                <Select
                  value={categoryFilter}
                  onValueChange={setCategoryFilter}
                >
                  <SelectTrigger className="bg-input-background">
                    <SelectValue placeholder="Kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Kategori</SelectItem>
                    <SelectItem value="Serum">Serum</SelectItem>
                    <SelectItem value="Moisturizer">Pelembap</SelectItem>
                    <SelectItem value="Exfoliant">Eksfoliator</SelectItem>
                    <SelectItem value="Treatment">Perawatan</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={priceFilter} onValueChange={setPriceFilter}>
                  <SelectTrigger className="bg-input-background">
                    <SelectValue placeholder="Kisaran Harga" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Harga</SelectItem>
                    <SelectItem value="under20">Di bawah $20</SelectItem>
                    <SelectItem value="20to40">$20 - $40</SelectItem>
                    <SelectItem value="over40">Di atas $40</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Product Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <Card
                key={product.id}
                className="flex flex-col transition-all hover:border-primary hover:shadow-lg"
              >
                <CardHeader>
                  <div className="mb-2 flex items-start justify-between">
                    <Badge variant="secondary">{product.category}</Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">
                        {product.rating}
                      </span>
                    </div>
                  </div>
                  <CardTitle className="line-clamp-2">{product.name}</CardTitle>
                  <CardDescription>{product.brand}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <div className="mb-4 flex-1">
                    <p className="mb-2 text-sm font-medium">Bahan Utama:</p>
                    <div className="flex flex-wrap gap-1">
                      {product.ingredients.map((ing, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {ing}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="mb-2 text-sm font-medium">Cocok untuk:</p>
                    <div className="flex flex-wrap gap-1">
                      {product.skinTypes.map((type, idx) => (
                        <Badge key={idx} className="text-xs">
                          {type}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t pt-4">
                    <div>
                      <div className="text-2xl font-bold text-primary">
                        ${product.price}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {product.reviews.toLocaleString()} ulasan
                      </div>
                    </div>
                    <Button size="sm" className="gap-2">
                      <ExternalLink className="h-4 w-4" />
                      Lihat
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <Card className="p-12 text-center">
              <Filter className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <h3 className="mb-2 text-xl font-bold">Produk tidak ditemukan</h3>
              <p className="text-muted-foreground">
                Coba sesuaikan filter atau kata pencarian Anda
              </p>
            </Card>
          )}
        </main>
      </div>
    </div>
  );
}
