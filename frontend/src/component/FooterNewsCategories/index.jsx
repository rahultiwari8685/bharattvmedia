
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const API_URL = "https://api.hindustantvlive.com";

const FooterNewsCategories = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchCategories = async () => {
      try {
        const res = await fetch(
          `${API_URL}/api/categories/getAllCategory`,
          {
            signal: controller.signal,
          }
        );

        if (!res.ok) {
          throw new Error("Unable to fetch categories");
        }

        const result = await res.json();

        if (result.success && Array.isArray(result.data)) {
          const filteredCategories = result.data
            .filter(
              (category) =>
                String(category.showInMenu) === "1" &&
                category.slug &&
                category.name
            )
            .sort(
              (a, b) =>
                (a.position ?? 999) - (b.position ?? 999)
            )
            .slice(0, 5);

          setCategories(filteredCategories);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(
            "Error fetching footer categories:",
            error
          );
        }
      }
    };

    fetchCategories();

    return () => controller.abort();
  }, []);

  return (
    <>
      <h4 className="professional-footer-title">
        News Categories
      </h4>

      <ul className="professional-footer-links">
        {categories.map((category) => (
          <li key={category._id}>
            <Link to={`/${category.slug}`}>
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
};

export default FooterNewsCategories;
