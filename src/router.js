import { createBrowserRouter } from "react-router-dom";
import Landing from "./components/Landing";
import Login from "./components/Login";
import MyProfile from "./components/MyProfile";
import MyRecipeDetailPage from "./components/MyRecipeDetailPage";
import MyRecipePage from "./components/MyRecipePage";
import ChangePassword from "./components/ChangePassword";
import SignUp from "./components/Signup";
import RecipeListingPage from "./components/RecipeListingPage";
import RecipeViewDetailPage from "./components/RecipeViewDetailPage";
import RecipeEditPage from "./components/RecipeEditPage";
import RecipeCreatePage from "./components/RecipeCreatePage";

const router = createBrowserRouter([
  { path: "/", element: <Landing /> },
  { path: "/login", element: <Login /> },
  { path: "/signup", element: <SignUp /> },
  { path: "/profile", element: <MyProfile /> },
  { path: "/changepassword", element: <ChangePassword /> },

  // My Recipes Section
  { path: "/myrecipe", element: <MyRecipePage /> },
  { path: "/myrecipedetail/:id", element: <MyRecipeDetailPage /> },
  { path: "/recipeedit/:id", element: <RecipeEditPage /> },  // ✅ Fixed: Added :id

  // Public Recipes Section
  { path: "/recipelisting", element: <RecipeListingPage /> },
  { path: "/recipedetailview/:id", element: <RecipeViewDetailPage /> },

  // Create Recipe
  { path: "/recipecreate", element: <RecipeCreatePage /> },
]);

export default router;
