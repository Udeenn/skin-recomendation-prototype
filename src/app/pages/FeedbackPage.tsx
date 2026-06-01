import { useState } from "react";
import { useNavigate } from "react-router";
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
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { toast } from "sonner";
import { Star, Send } from "lucide-react";

export default function FeedbackPage() {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [category, setCategory] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(
      "Terima kasih atas umpan balik Anda! Kami menghargai masukan Anda.",
    );
    setTimeout(() => {
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="ml-64 flex-1 p-8">
          <div className="mx-auto max-w-2xl">
            <div className="mb-8">
              <h1 className="mb-2 text-3xl font-bold">
                Bagikan Umpan Balik Anda
              </h1>
              <p className="text-muted-foreground">
                Bantu kami meningkatkan pengalaman perawatan kulit Anda
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Kami ingin mendengar dari Anda!</CardTitle>
                <CardDescription>
                  Umpan balik Anda membantu kami memberikan rekomendasi yang
                  lebih baik dan meningkatkan layanan kami
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Rating */}
                  <div className="space-y-3">
                    <Label>Pengalaman Secara Keseluruhan</Label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="transition-transform hover:scale-110"
                        >
                          <Star
                            className={`h-10 w-10 ${
                              star <= (hoverRating || rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    {rating > 0 && (
                      <p className="text-sm text-muted-foreground">
                        {rating === 1 &&
                          "Kami minta maaf mendengarnya. Tolong beri tahu kami bagaimana kami bisa menjadi lebih baik."}
                        {rating === 2 &&
                          "Kami menghargai umpan balik Anda. Bagaimana kami bisa menjadi lebih baik?"}
                        {rating === 3 &&
                          "Terima kasih! Apa yang bisa kami tingkatkan?"}
                        {rating === 4 &&
                          "Bagus! Apa yang sudah kami lakukan dengan baik?"}
                        {rating === 5 &&
                          "Luar biasa! Kami senang Anda memiliki pengalaman yang hebat!"}
                      </p>
                    )}
                  </div>

                  {/* Category */}
                  <div className="space-y-3">
                    <Label>Kategori Umpan Balik</Label>
                    <RadioGroup value={category} onValueChange={setCategory}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="analysis" id="analysis" />
                        <Label htmlFor="analysis" className="cursor-pointer">
                          Analisis Kulit
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem
                          value="recommendations"
                          id="recommendations"
                        />
                        <Label
                          htmlFor="recommendations"
                          className="cursor-pointer"
                        >
                          Rekomendasi Bahan
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="products" id="products" />
                        <Label htmlFor="products" className="cursor-pointer">
                          Saran Produk
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="ui" id="ui" />
                        <Label htmlFor="ui" className="cursor-pointer">
                          Antarmuka Pengguna
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="other" id="other" />
                        <Label htmlFor="other" className="cursor-pointer">
                          Lainnya
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Feedback Text */}
                  <div className="space-y-3">
                    <Label htmlFor="feedback">Umpan Balik Anda</Label>
                    <Textarea
                      id="feedback"
                      placeholder="Ceritakan pengalaman Anda, saran perbaikan, atau masalah yang Anda temui..."
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      className="min-h-[200px] bg-input-background"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex gap-4">
                    <Button
                      type="submit"
                      disabled={!rating || !category || !feedback}
                      className="flex-1 gap-2"
                    >
                      <Send className="h-4 w-4" />
                      Kirim Umpan Balik
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => navigate("/dashboard")}
                    >
                      Batal
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Info Card */}
            <Card className="mt-6 bg-gradient-to-br from-primary/5 to-secondary/5">
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground">
                  <strong>Catatan Privasi:</strong> Umpan balik Anda anonim dan
                  hanya akan digunakan untuk meningkatkan layanan kami. Kami
                  mungkin menghubungi Anda jika Anda memberikan informasi kontak
                  dan kami memerlukan klarifikasi.
                </p>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
