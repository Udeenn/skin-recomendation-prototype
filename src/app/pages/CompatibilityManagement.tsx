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
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
import { toast } from "sonner";
import {
  Plus,
  Trash2,
  CheckCircle,
  XCircle,
  AlertTriangle,
} from "lucide-react";

export default function CompatibilityManagement() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const compatibilityRules = [
    {
      id: 1,
      ingredient1: "Vitamin C",
      ingredient2: "Niacinamide",
      status: "caution",
      reason: "Mungkin mengurangi efektivitas saat digunakan bersama",
    },
    {
      id: 2,
      ingredient1: "Retinol",
      ingredient2: "AHA",
      status: "incompatible",
      reason: "Risiko iritasi tinggi",
    },
    {
      id: 3,
      ingredient1: "Niacinamide",
      ingredient2: "Hyaluronic Acid",
      status: "compatible",
      reason: "Bekerja baik bersama untuk hidrasi dan mencerahkan",
    },
    {
      id: 4,
      ingredient1: "Vitamin C",
      ingredient2: "Vitamin E",
      status: "compatible",
      reason: "Efek antioksidan sinergis",
    },
    {
      id: 5,
      ingredient1: "Retinol",
      ingredient2: "Benzoyl Peroxide",
      status: "incompatible",
      reason: "Dapat menyebabkan iritasi parah dan mengurangi efektivitas",
    },
  ];

  const handleAddRule = () => {
    toast.success("Aturan kecocokan berhasil ditambahkan!");
    setIsAddDialogOpen(false);
  };
  const handleDeleteRule = (id: number) => {
    toast.success("Aturan kecocokan berhasil dihapus!");
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "compatible":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "caution":
        return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case "incompatible":
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "compatible":
        return <Badge className="bg-green-600">Kompatibel</Badge>;
      case "caution":
        return (
          <Badge className="bg-orange-500">Gunakan dengan Hati-hati</Badge>
        );
      case "incompatible":
        return <Badge variant="destructive">Tidak Kompatibel</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar isAdmin />
        <main className="ml-64 flex-1 p-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="mb-2 text-3xl font-bold">Manajemen Kecocokan</h1>
              <p className="text-muted-foreground">
                Kelola aturan dan interaksi kecocokan bahan
              </p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Tambah Aturan
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Tambah Aturan Kecocokan</DialogTitle>
                  <DialogDescription>
                    Tentukan bagaimana dua bahan berinteraksi satu sama lain
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="ingredient1">Bahan Pertama</Label>
                    <Select>
                      <SelectTrigger className="bg-input-background">
                        <SelectValue placeholder="Select ingredient" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="niacinamide">Niacinamide</SelectItem>
                        <SelectItem value="vitamin-c">Vitamin C</SelectItem>
                        <SelectItem value="retinol">Retinol</SelectItem>
                        <SelectItem value="hyaluronic">
                          Hyaluronic Acid
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ingredient2">Bahan Kedua</Label>
                    <Select>
                      <SelectTrigger className="bg-input-background">
                        <SelectValue placeholder="Select ingredient" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="niacinamide">Niacinamide</SelectItem>
                        <SelectItem value="vitamin-c">Vitamin C</SelectItem>
                        <SelectItem value="retinol">Retinol</SelectItem>
                        <SelectItem value="hyaluronic">
                          Hyaluronic Acid
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="status">Status Kecocokan</Label>
                    <Select>
                      <SelectTrigger className="bg-input-background">
                        <SelectValue placeholder="Pilih status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="compatible">Kompatibel</SelectItem>
                        <SelectItem value="caution">
                          Gunakan dengan Hati-hati
                        </SelectItem>
                        <SelectItem value="incompatible">
                          Tidak Kompatibel
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reason">Alasan / Catatan</Label>
                    <Textarea
                      id="reason"
                      placeholder="Jelaskan kompatibilitas atau ketidakkompatibilitas..."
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
                  <Button onClick={handleAddRule}>Tambahkan Aturan</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="mb-6 grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                  <div>
                    <div className="text-2xl font-bold">
                      {
                        compatibilityRules.filter(
                          (r) => r.status === "compatible",
                        ).length
                      }
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Kompatibel
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-8 w-8 text-orange-500" />
                  <div>
                    <div className="text-2xl font-bold">
                      {
                        compatibilityRules.filter((r) => r.status === "caution")
                          .length
                      }
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Gunakan dengan Hati-hati
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <XCircle className="h-8 w-8 text-red-600" />
                  <div>
                    <div className="text-2xl font-bold">
                      {
                        compatibilityRules.filter(
                          (r) => r.status === "incompatible",
                        ).length
                      }
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Tidak Kompatibel
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Compatibility Rules</CardTitle>
              <CardDescription>
                All defined ingredient interaction rules
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pasangan Bahan</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Alasan</TableHead>
                    <TableHead className="text-right">Tindakan</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {compatibilityRules.map((rule) => (
                    <TableRow key={rule.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(rule.status)}
                          <span className="font-medium">
                            {rule.ingredient1} + {rule.ingredient2}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(rule.status)}</TableCell>
                      <TableCell className="max-w-md">{rule.reason}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteRule(rule.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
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
