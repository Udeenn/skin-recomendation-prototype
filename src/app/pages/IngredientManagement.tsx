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
import { Badge } from "../components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { Textarea } from "../components/ui/textarea";
import { toast } from "sonner";
import { Plus, Edit, Trash2, Search } from "lucide-react";

export default function IngredientManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const ingredients = [
    {
      id: 1,
      name: "Niacinamide",
      category: "Vitamin",
      benefits: "Brightening, Anti-aging",
      status: "Active",
    },
    {
      id: 2,
      name: "Hyaluronic Acid",
      category: "Humectant",
      benefits: "Hydration, Plumping",
      status: "Active",
    },
    {
      id: 3,
      name: "Retinol",
      category: "Retinoid",
      benefits: "Anti-aging, Acne",
      status: "Active",
    },
    {
      id: 4,
      name: "Vitamin C",
      category: "Antioxidant",
      benefits: "Brightening, Protection",
      status: "Active",
    },
    {
      id: 5,
      name: "Salicylic Acid",
      category: "BHA",
      benefits: "Exfoliation, Acne",
      status: "Active",
    },
  ];

  const filteredIngredients = ingredients.filter((ing) =>
    ing.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleAddIngredient = () => {
    toast.success("Ingredient added successfully!");
    setIsAddDialogOpen(false);
  };

  const handleDeleteIngredient = (name: string) => {
    toast.success(`${name} deleted successfully!`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar isAdmin />
        <main className="ml-64 flex-1 p-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="mb-2 text-3xl font-bold">Manajemen Bahan</h1>
              <p className="text-muted-foreground">
                Kelola bahan perawatan kulit dan sifatnya
              </p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Tambah Bahan
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Tambah Bahan Baru</DialogTitle>
                  <DialogDescription>
                    Masukkan detail bahan perawatan kulit baru
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nama Bahan</Label>
                    <Input
                      id="name"
                      placeholder="misalnya, Niacinamide"
                      className="bg-input-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Kategori</Label>
                    <Input
                      id="category"
                      placeholder="misalnya, Vitamin"
                      className="bg-input-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="benefits">Manfaat Utama</Label>
                    <Textarea
                      id="benefits"
                      placeholder="misalnya, Mencerahkan, Anti-penuaan"
                      className="bg-input-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Deskripsi</Label>
                    <Textarea
                      id="description"
                      placeholder="Deskripsi rinci tentang bahan..."
                      className="bg-input-background"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setIsAddDialogOpen(false)}
                  >
                    Batal
                  </Button>
                  <Button onClick={handleAddIngredient}>Tambah Bahan</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Semua Bahan</CardTitle>
                  <CardDescription>
                    {filteredIngredients.length} bahan dalam database
                  </CardDescription>
                </div>
                <div className="relative w-72">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Cari bahan..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-input-background pl-10"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama</TableHead>
                    <TableHead>Kategori</TableHead>
                    <TableHead>Manfaat</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Tindakan</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredIngredients.map((ingredient) => (
                    <TableRow key={ingredient.id}>
                      <TableCell className="font-medium">
                        {ingredient.name}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{ingredient.category}</Badge>
                      </TableCell>
                      <TableCell className="max-w-xs truncate">
                        {ingredient.benefits}
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-green-600">
                          {ingredient.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              handleDeleteIngredient(ingredient.name)
                            }
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
