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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { Star, Eye, Trash2, MessageCircle } from "lucide-react";

export default function FeedbackManagement() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedFeedback, setSelectedFeedback] = useState<any>(null);

  const feedbackList = [
    {
      id: 1,
      user: "sarah.j@example.com",
      rating: 5,
      category: "Analysis",
      message: "The skin analysis was very accurate and helpful!",
      date: "May 28, 2026",
      status: "new",
    },
    {
      id: 2,
      user: "john.d@example.com",
      rating: 4,
      category: "Recommendations",
      message: "Great recommendations, but would love more product options.",
      date: "May 27, 2026",
      status: "reviewed",
    },
    {
      id: 3,
      user: "emma.w@example.com",
      rating: 3,
      category: "UI",
      message: "The interface could be more intuitive for mobile users.",
      date: "May 26, 2026",
      status: "new",
    },
    {
      id: 4,
      user: "mike.r@example.com",
      rating: 5,
      category: "Products",
      message: "Love the product recommendations with affiliate links!",
      date: "May 25, 2026",
      status: "reviewed",
    },
    {
      id: 5,
      user: "lisa.k@example.com",
      rating: 2,
      category: "Analysis",
      message: "Analysis took too long to complete.",
      date: "May 24, 2026",
      status: "new",
    },
  ];

  const filteredFeedback =
    statusFilter === "all"
      ? feedbackList
      : feedbackList.filter((f) => f.status === statusFilter);

  const getRatingStars = (rating: number) => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
          }`}
        />
      ));
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "new":
        return <Badge className="bg-blue-600">New</Badge>;
      case "reviewed":
        return <Badge className="bg-green-600">Ditinjau</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar isAdmin />
        <main className="ml-64 flex-1 p-8">
          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold">Manajemen Umpan Balik</h1>
            <p className="text-muted-foreground">
              Tinjau dan kelola umpan balik pengguna
            </p>
          </div>

          <div className="mb-6 grid gap-4 md:grid-cols-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-8 w-8 text-primary" />
                  <div>
                    <div className="text-2xl font-bold">
                      {feedbackList.length}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Total Umpan Balik
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Star className="h-8 w-8 fill-yellow-400 text-yellow-400" />
                  <div>
                    <div className="text-2xl font-bold">
                      {(
                        feedbackList.reduce((acc, f) => acc + f.rating, 0) /
                        feedbackList.length
                      ).toFixed(1)}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Nilai Rata-rata
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {feedbackList.filter((f) => f.status === "new").length}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Umpan Balik Baru
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div>
                  <div className="text-2xl font-bold text-green-600">
                    {feedbackList.filter((f) => f.status === "reviewed").length}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Telah Ditinjau
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Semua Umpan Balik</CardTitle>
                  <CardDescription>
                    {filteredFeedback.length} item umpan balik
                  </CardDescription>
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px] bg-input-background">
                    <SelectValue placeholder="Filter berdasarkan status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Status</SelectItem>
                    <SelectItem value="new">Baru</SelectItem>
                    <SelectItem value="reviewed">Ditinjau</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pengguna</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Kategori</TableHead>
                    <TableHead>Pesan</TableHead>
                    <TableHead>Tanggal</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Tindakan</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredFeedback.map((feedback) => (
                    <TableRow key={feedback.id}>
                      <TableCell className="font-medium">
                        {feedback.user}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-0.5">
                          {getRatingStars(feedback.rating)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{feedback.category}</Badge>
                      </TableCell>
                      <TableCell className="max-w-md truncate">
                        {feedback.message}
                      </TableCell>
                      <TableCell>{feedback.date}</TableCell>
                      <TableCell>{getStatusBadge(feedback.status)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setSelectedFeedback(feedback)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Detail Umpan Balik</DialogTitle>
                                <DialogDescription>
                                  Dari {selectedFeedback?.user} pada{" "}
                                  {selectedFeedback?.date}
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <p className="mb-2 text-sm font-medium">
                                    Penilaian
                                  </p>
                                  <div className="flex gap-0.5">
                                    {selectedFeedback &&
                                      getRatingStars(selectedFeedback.rating)}
                                  </div>
                                </div>
                                <div>
                                  <p className="mb-2 text-sm font-medium">
                                    Kategori
                                  </p>
                                  <Badge variant="outline">
                                    {selectedFeedback?.category}
                                  </Badge>
                                </div>
                                <div>
                                  <p className="mb-2 text-sm font-medium">
                                    Pesan
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    {selectedFeedback?.message}
                                  </p>
                                </div>
                                <div className="flex gap-2">
                                  <Button className="flex-1">
                                    Tandai Sebagai Ditinjau
                                  </Button>
                                  <Button variant="outline">Balas</Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button variant="ghost" size="sm">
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
