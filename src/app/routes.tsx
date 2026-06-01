import { createBrowserRouter } from "react-router";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import UserDashboard from "./pages/UserDashboard";
import SkinAnalysisForm from "./pages/SkinAnalysisForm";
import AnalysisResultPage from "./pages/AnalysisResultPage";
import IngredientCompatibilityChecker from "./pages/IngredientCompatibilityChecker";
import IngredientDetailPage from "./pages/IngredientDetailPage";
import RecommendationHistory from "./pages/RecommendationHistory";
import ProductRecommendationPage from "./pages/ProductRecommendationPage";
import FeedbackPage from "./pages/FeedbackPage";
import UserProfilePage from "./pages/UserProfilePage";
import AdminDashboard from "./pages/AdminDashboard";
import IngredientManagement from "./pages/IngredientManagement";
import CompatibilityManagement from "./pages/CompatibilityManagement";
import FeedbackManagement from "./pages/FeedbackManagement";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/register",
    Component: RegisterPage,
  },
  {
    path: "/dashboard",
    Component: UserDashboard,
  },
  {
    path: "/skin-analysis",
    Component: SkinAnalysisForm,
  },
  {
    path: "/analysis-result/:id",
    Component: AnalysisResultPage,
  },
  {
    path: "/compatibility-checker",
    Component: IngredientCompatibilityChecker,
  },
  {
    path: "/ingredient/:id",
    Component: IngredientDetailPage,
  },
  {
    path: "/history",
    Component: RecommendationHistory,
  },
  {
    path: "/products/:category",
    Component: ProductRecommendationPage,
  },
  {
    path: "/feedback",
    Component: FeedbackPage,
  },
  {
    path: "/profile",
    Component: UserProfilePage,
  },
  {
    path: "/admin",
    Component: AdminDashboard,
  },
  {
    path: "/admin/ingredients",
    Component: IngredientManagement,
  },
  {
    path: "/admin/compatibility",
    Component: CompatibilityManagement,
  },
  {
    path: "/admin/feedback",
    Component: FeedbackManagement,
  },
]);
