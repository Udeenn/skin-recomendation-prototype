import { useState } from "react";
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
import { Label } from "../components/ui/label";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Checkbox } from "../components/ui/checkbox";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Progress } from "../components/ui/progress";
import { useApp } from "../context/AppContext";
import { ChevronRight, ChevronLeft } from "lucide-react";

export default function SkinAnalysisForm() {
  const [step, setStep] = useState(1);
  const [skinType, setSkinType] = useState("");
  const [concerns, setConcerns] = useState<string[]>([]);
  const [allergies, setAllergies] = useState("");
  const [age, setAge] = useState("");
  const [lifestyle, setLifestyle] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const navigate = useNavigate();
  const { addAnalysis } = useApp();

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const skinTypes = [
    {
      value: "oily",
      label: "Berminyak",
      description: "Mengkilap, pori-pori membesar, rentan jerawat",
    },
    {
      value: "dry",
      label: "Kering",
      description: "Ketat, mengelupas, tekstur kasar",
    },
    {
      value: "combination",
      label: "Kombinasi",
      description: "Zona T berminyak, pipi kering",
    },
    {
      value: "normal",
      label: "Normal",
      description: "Seimbang, tidak terlalu berminyak atau kering",
    },
    {
      value: "sensitive",
      label: "Sensitif",
      description: "Mudah iritasi, rentan kemerahan",
    },
  ];

  const skinConcerns = [
    "Jerawat",
    "Noda Hitam",
    "Garis Halus",
    "Kerutan",
    "Kemerahan",
    "Kulit Kusam",
    "Pori Besar",
    "Tekstur Tidak Rata",
    "Lingkaran Hitam",
    "Dehidrasi",
  ];

  const lifestyleFactors = [
    "Terpapar sinar matahari secara teratur",
    "Menggunakan riasan setiap hari",
    "Berolahraga sering",
    "Tingkat stres tinggi",
    "Merokok atau minum alkohol",
    "Jadwal tidur tidak teratur",
  ];

  const handleConcernToggle = (concern: string) => {
    setConcerns((prev) =>
      prev.includes(concern)
        ? prev.filter((c) => c !== concern)
        : [...prev, concern],
    );
  };

  const handleLifestyleToggle = (factor: string) => {
    setLifestyle((prev) =>
      prev.includes(factor)
        ? prev.filter((f) => f !== factor)
        : [...prev, factor],
    );
  };

  const handleSubmit = () => {
    const analysisId = Date.now().toString();
    const newAnalysis = {
      id: analysisId,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      skinType,
      concerns,
      allergies: allergies
        .split(",")
        .map((a) => a.trim())
        .filter(Boolean),
      recommendations: [
        "Niacinamide",
        "Hyaluronic Acid",
        "Vitamin C",
        "Retinol",
        "Salicylic Acid",
      ],
    };
    addAnalysis(newAnalysis);
    navigate(`/analysis-result/${analysisId}`);
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return skinType !== "";
      case 2:
        return concerns.length > 0;
      case 3:
        return true;
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="ml-64 flex-1 p-8">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8">
              <h1 className="mb-2 text-3xl font-bold">Skin Analysis</h1>
              <p className="text-muted-foreground">
                Help us understand your skin to provide personalized
                recommendations
              </p>
            </div>

            <Card className="mb-6">
              <CardContent className="pt-6">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium">
                    Step {step} of {totalSteps}
                  </span>
                  <span className="text-muted-foreground">
                    {Math.round(progress)}% Complete
                  </span>
                </div>
                <Progress value={progress} className="h-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>
                  {step === 1 && "Apa tipe kulit Anda?"}
                  {step === 2 && "Apa kekhawatiran kulit utama Anda?"}
                  {step === 3 && "Ceritakan tentang alergi dan usia Anda"}
                  {step === 4 && "Gaya hidup dan informasi tambahan"}
                </CardTitle>
                <CardDescription>
                  {step === 1 &&
                    "Pilih opsi yang paling sesuai dengan kulit Anda"}
                  {step === 2 && "Pilih semua yang berlaku"}
                  {step === 3 &&
                    "Ini membantu kami menghindari rekomendasi bahan yang Anda alergi"}
                  {step === 4 &&
                    "Opsional tetapi membantu kami memberikan rekomendasi lebih baik"}
                </CardDescription>
              </CardHeader>
              <CardContent className="min-h-[400px]">
                {/* Step 1: Skin Type */}
                {step === 1 && (
                  <RadioGroup
                    value={skinType}
                    onValueChange={setSkinType}
                    className="space-y-3"
                  >
                    {skinTypes.map((type) => (
                      <div
                        key={type.value}
                        className="flex items-start space-x-3"
                      >
                        <RadioGroupItem
                          value={type.value}
                          id={type.value}
                          className="mt-1"
                        />
                        <label
                          htmlFor={type.value}
                          className="flex-1 cursor-pointer"
                        >
                          <div className="font-medium">{type.label}</div>
                          <div className="text-sm text-muted-foreground">
                            {type.description}
                          </div>
                        </label>
                      </div>
                    ))}
                  </RadioGroup>
                )}

                {/* Step 2: Skin Concerns */}
                {step === 2 && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {skinConcerns.map((concern) => (
                      <div
                        key={concern}
                        className="flex items-center space-x-3"
                      >
                        <Checkbox
                          id={concern}
                          checked={concerns.includes(concern)}
                          onCheckedChange={() => handleConcernToggle(concern)}
                        />
                        <label
                          htmlFor={concern}
                          className="cursor-pointer text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {concern}
                        </label>
                      </div>
                    ))}
                  </div>
                )}

                {/* Step 3: Allergies and Age */}
                {step === 3 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="allergies">Alergi yang Dikenal</Label>
                      <Textarea
                        id="allergies"
                        placeholder="misalnya: pewangi, paraben, sulfat (pisahkan dengan koma)"
                        value={allergies}
                        onChange={(e) => setAllergies(e.target.value)}
                        className="min-h-[100px] bg-input-background"
                      />
                      <p className="text-sm text-muted-foreground">
                        Cantumkan bahan atau zat apa pun yang Anda alergi
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="age">Rentang Usia</Label>
                      <RadioGroup value={age} onValueChange={setAge}>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="18-25" id="18-25" />
                          <Label htmlFor="18-25" className="cursor-pointer">
                            18-25
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="26-35" id="26-35" />
                          <Label htmlFor="26-35" className="cursor-pointer">
                            26-35
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="36-45" id="36-45" />
                          <Label htmlFor="36-45" className="cursor-pointer">
                            36-45
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="46+" id="46+" />
                          <Label htmlFor="46+" className="cursor-pointer">
                            46+
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>
                )}

                {/* Step 4: Lifestyle */}
                {step === 4 && (
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <Label>Lifestyle Factors</Label>
                      {lifestyleFactors.map((factor) => (
                        <div
                          key={factor}
                          className="flex items-center space-x-3"
                        >
                          <Checkbox
                            id={factor}
                            checked={lifestyle.includes(factor)}
                            onCheckedChange={() =>
                              handleLifestyleToggle(factor)
                            }
                          />
                          <label
                            htmlFor={factor}
                            className="cursor-pointer text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            {factor}
                          </label>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Catatan Tambahan</Label>
                      <Textarea
                        id="notes"
                        placeholder="Informasi lain yang ingin Anda bagikan tentang kulit Anda..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="min-h-[100px] bg-input-background"
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Navigation Buttons */}
            <div className="mt-6 flex justify-between">
              <Button
                variant="outline"
                onClick={() => setStep(step - 1)}
                disabled={step === 1}
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                Sebelumnya
              </Button>

              {step < totalSteps ? (
                <Button
                  onClick={() => setStep(step + 1)}
                  disabled={!canProceed()}
                >
                  Selanjutnya
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button onClick={handleSubmit} disabled={!canProceed()}>
                  Dapatkan Analisis
                </Button>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
