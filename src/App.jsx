import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import { RoutLayout } from "./layouts/indexLayout";

import HomeLayout from "./layouts/HomeLayout";
import DetailShirt from "./pages/detailPage/DetailShirt";
import { ErrorPage, WomenPage, MenPage, BoyPage } from "./pages/PageLayout";
import CardProd from "./components/Product/CardProd";
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RoutLayout />} errorElement={<ErrorPage />}>
      <Route index element={<HomeLayout />} />
      <Route path=":id" element={<DetailShirt />} />

      <Route path="women" element={<WomenPage />} />
      <Route path="/women/:id" element={<DetailShirt />} />
      <Route path="men" element={<MenPage />} />
      <Route path="/men/:id" element={<DetailShirt />} />
      <Route path="boy" element={<BoyPage />} />
      <Route path="/boy/:id" element={<DetailShirt />} />
      <Route path="girl" element={<WomenPage />} />
      <Route path="/girl/:id" element={<DetailShirt />} />
    </Route>
  )
);
function App() {
  return <RouterProvider router={router} />;
}

export default App;
