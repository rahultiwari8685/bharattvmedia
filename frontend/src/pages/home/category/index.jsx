// import React, { useState, useEffect } from "react";
// import { Link, useParams } from "react-router-dom";

// import BreadCrumb from "../../../component/BreadCrumb";
// import FontAwesome from "../../../component/uiStyle/FontAwesome";
// import WidgetTab from "../../../component/WidgetTab";
// import WidgetTrendingNews from "../../../component/WidgetTrendingNews";
// import NewsLetter from "../../../component/NewsLetter";
// import FollowUs from "../../../component/FollowUs";
// import FeatureNewsAll from "../../../component/FeatureNewsAll";
// import BannerSection from "../../../component/BannerSection";

// // Image
// import banner2 from "../../../assets/img/ad/ad-2.jpg";

// const API = "https://api.hindustantvlive.com";

// function Category() {
//   const { categoryId } = useParams();

//   const [news, setNews] = useState([]);
//   const [categoryName, setCategoryName] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchCategoryNews();
//   }, [categoryId]);

//   const fetchCategoryNews = async () => {
//     try {
//       setLoading(true);

//       const res = await fetch(
//         `${API}/api/news/category/${categoryId}?page=1&limit=10`,
//       );

//       const data = await res.json();

//       // if (data.status) {
//       //   setNews(data.data);

//       if (data.status) {
//         const videoPosts = data.data.filter((item) => item.videoType === 2);

//         setNews(videoPosts);

//         if (data.data.length > 0) {
//           const currentCategory = data.data[0].categories.find(
//             (cat) => cat._id === categoryId,
//           );

//           setCategoryName(
//             currentCategory?.name || data.data[0].categories[0].name,
//           );
//         }
//       }
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="container text-center py-5">
//         <h3>Loading...</h3>
//       </div>
//     );
//   }

//   return (
//     <>
//       <BreadCrumb title={categoryName} />

//       <div className="archives padding-top-30">
//         <div className="container">
//           <div className="row">
//             {/* Left Side */}

//             <div className="col-md-6 col-lg-8">
//               <div className="row">
//                 <div className="col-12">
//                   <div className="categories_title">
//                     <h5>
//                       Category :<Link to="#"> {categoryName}</Link>
//                     </h5>
//                   </div>
//                 </div>
//               </div>

//               <FeatureNewsAll features={news} />
//             </div>

//             {/* Right Side */}

//             <div className="col-md-6 col-lg-4">
//               <WidgetTab categoryId={categoryId} />

//               <WidgetTrendingNews />

//               {/* <NewsLetter />

//               <FollowUs title="Follow Us" />

//               <div className="banner2 mb30">
//                 <Link to="/">
//                   <img src={banner2} alt="banner" />
//                 </Link>
//               </div> */}
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="space-70" />

//       <BannerSection />
//     </>
//   );
// }

// export default Category;




import React, { useState, useEffect } from "react";
import {
  useParams,
  useLocation,
  Navigate,
} from "react-router-dom";

import BreadCrumb from "../../../component/BreadCrumb";
import WidgetTab from "../../../component/WidgetTab";
import WidgetTrendingNews from "../../../component/WidgetTrendingNews";
import FeatureNewsAll from "../../../component/FeatureNewsAll";
import BannerSection from "../../../component/BannerSection";

const API = "https://api.hindustantvlive.com";

function Category() {
  const { categorySlug } = useParams();
  const location = useLocation();

  const [result, setResult] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchCategoryNews = async () => {
      let selectedCategory = null;

      try {
        setResult(null);

        /* Step 1: Fetch Categories */

        const categoryRes = await fetch(
          `${API}/api/categories/getAllCategory`,
          {
            signal: controller.signal,
          }
        );

        if (!categoryRes.ok) {
          throw new Error("Unable to fetch categories");
        }

        const categoryData = await categoryRes.json();

        if (
          !categoryData.success ||
          !Array.isArray(categoryData.data)
        ) {
          throw new Error("Invalid category response");
        }

        /* Step 2: Find Category Using Slug or ID */

        selectedCategory = categoryData.data.find(
          (item) =>
            item.slug === categorySlug ||
            item._id === categorySlug
        );

        if (controller.signal.aborted) return;

        if (!selectedCategory) {
          setResult({
            routeSlug: categorySlug,
            status: "not-found",
          });

          return;
        }

        /* Step 3: Redirect Old ID-Based URL */

        if (
          location.pathname.toLowerCase().startsWith("/category/") ||
          (
            selectedCategory.slug &&
            selectedCategory.slug !== categorySlug
          )
        ) {
          setResult({
            routeSlug: categorySlug,
            status: "redirect",
            category: selectedCategory,
          });

          return;
        }

        /* Step 4: Fetch News Using Category ID */

        const newsRes = await fetch(
          `${API}/api/news/category/${selectedCategory._id}?page=1&limit=10`,
          {
            signal: controller.signal,
          }
        );

        if (!newsRes.ok) {
          throw new Error("Unable to fetch news");
        }

        const newsData = await newsRes.json();

        if (
          !newsData.status ||
          !Array.isArray(newsData.data)
        ) {
          throw new Error(
            newsData.message || "Unable to load news"
          );
        }

        /* Step 5: Filter Text News */

        const filteredNews = newsData.data.filter(
          (item) => Number(item.videoType) === 2
        );

        if (!controller.signal.aborted) {
          setResult({
            routeSlug: categorySlug,
            status: "success",
            category: selectedCategory,
            news: filteredNews,
          });
        }
      } catch (err) {
        if (
          err.name !== "AbortError" &&
          !controller.signal.aborted
        ) {
          console.error("Category error:", err);

          setResult({
            routeSlug: categorySlug,
            status: "error",
            category: selectedCategory,
            error: "Unable to load news. Please try again.",
          });
        }
      }
    };

    fetchCategoryNews();

    return () => controller.abort();
}, [categorySlug, location.pathname, refreshKey]);

  /* Loading */

  if (!result || result.routeSlug !== categorySlug) {
    return (
      <div className="container text-center py-5">
        <div
          className="spinner-border text-primary"
          role="status"
        >
          <span className="sr-only">Loading...</span>
        </div>

        <p className="mt-3">Loading news...</p>
      </div>
    );
  }

  /* Category Not Found */

  if (result.status === "not-found") {
    return <Navigate to="/404" replace />;
  }

  /* Redirect Old Category URL */

  if (result.status === "redirect") {
    return (
      <Navigate
        to={{
          pathname: `/${encodeURIComponent(
            result.category.slug || result.category._id
          )}`,
          search: location.search,
          hash: location.hash,
        }}
        replace
      />
    );
  }

  /* Error Handling */

  if (result.status === "error") {
    return (
      <div className="container text-center py-5">
        <h5 className="text-danger">
          {result.error}
        </h5>

        <button
          type="button"
          className="btn btn-primary mt-3"
          onClick={() =>
            setRefreshKey((prev) => prev + 1)
          }
        >
          Try Again
        </button>
      </div>
    );
  }

  const categoryId = result.category._id;
  const categoryName = result.category.name;
  const news = result.news;

  return (
    <>
      <BreadCrumb title={categoryName} />

      <div className="archives padding-top-30">
        <div className="container">
          <div className="row">

            {/* Main News Section */}

            <div className="col-md-6 col-lg-8">

              <div className="row">
                <div className="col-12">
                  <div className="categories_title">
                    <h5>
                      Category: {categoryName}
                    </h5>
                  </div>
                </div>
              </div>

              {news.length > 0 ? (
                <FeatureNewsAll features={news} />
              ) : (
                <div className="text-center py-5">
                  <h5>No news found</h5>

                  <p className="text-muted">
                    No news is currently available in
                    this category.
                  </p>
                </div>
              )}

            </div>

            {/* Sidebar */}

            <div className="col-md-6 col-lg-4">
              <WidgetTab
                key={categoryId}
                categoryId={categoryId}
              />

              <WidgetTrendingNews />
            </div>

          </div>
        </div>
      </div>

      <div className="space-70" />

      <BannerSection />
    </>
  );
}

export default Category;
