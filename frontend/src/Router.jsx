// import React from "react";
// import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import Home from "./pages/home";
// import LayoutTheme1 from "./component/Layout/LayoutTheme1";
// import About from "./pages/home/about";
// import Subscriber from "./pages/home/subscriber";
// import Archive from "./pages/home/archive";
// import Contact from "./pages/home/contact";
// import Error from "./pages/home/404";
// import Post1 from "./pages/home/post1";

// import Category from "./pages/home/category";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     Component: LayoutTheme1,
//     children: [
//       {
//         index: true,
//         element: <Home />,
//       },
//       {
//         path: "/category/:categoryId",
//         element: <Category />,
//       },

//       {
//         path: "/about",
//         element: <About />,
//       },
//       {
//         path: "/archive",
//         element: <Archive />,
//       },
//       {
//         path: "/contact",
//         element: <Contact />,
//       },
//       {
//         path: "/404",
//         element: <Error />,
//       },

//       {
//         path: "/:categorySlug/:slug",
//         element: <Post1 />,
//       },

//     ],
//   },
// ]);

// function Router() {
//   return <RouterProvider router={router} />;
// }

// export default Router;




import React from "react";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import Home from "./pages/home";
import LayoutTheme1 from "./component/Layout/LayoutTheme1";
import About from "./pages/home/about";
import Archive from "./pages/home/archive";
import Contact from "./pages/home/contact";
import Error from "./pages/home/404";
import Post1 from "./pages/home/post1";
import Category from "./pages/home/category";

const router = createBrowserRouter([
  {
    path: "/",
    Component: LayoutTheme1,

    children: [
      {
        index: true,
        element: <Home />,
      },

      {
        path: "/:categorySlug",
        element: <Category key="category-page" />,
      },
      {
        path: "/category/:categorySlug",
        element: <Category key="legacy-category-page" />,
      },

      {
        path: "/about",
        element: <About />,
      },

      {
        path: "/archive",
        element: <Archive />,
      },

      {
        path: "/contact",
        element: <Contact />,
      },

      {
        path: "/404",
        element: <Error />,
      },

      {
        path: "/:categorySlug/:slug",
        element: <Post1 />,
      },

      {
        path: "*",
        element: <Error />,
      },
    ],
  },
]);

function Router() {
  return <RouterProvider router={router} />;
}

export default Router;
