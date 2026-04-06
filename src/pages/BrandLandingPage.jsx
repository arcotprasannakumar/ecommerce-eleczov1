import { useMemo, useState } from "react";
import { ChevronRight, Square } from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  findBrandByName,
  findProductByTitle,
  slugify,
  trustedBrandsData,
} from "../data/storeData";

export default function BrandLandingPage() {
  const { brandSlug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);

  const brandNameFromState = location.state?.brandName;

  const brandKey = useMemo(() => {
    if (brandNameFromState && trustedBrandsData[brandNameFromState]) {
      return brandNameFromState;
    }

    const matchedBrand = Object.keys(trustedBrandsData).find(
      (key) => trustedBrandsData[key]?.slug === brandSlug
    );

    return matchedBrand || "Siemens";
  }, [brandNameFromState, brandSlug]);

  const brandData = trustedBrandsData[brandKey] || trustedBrandsData.Siemens;
  const categories = Array.isArray(brandData?.categories) ? brandData.categories : [];
  const cards = Array.isArray(brandData?.cards) ? brandData.cards : [];
  const activeCategory = categories[activeIndex] || categories[0] || null;

  const resolvedSubCategories = !activeCategory?.subCategories?.length
    ? []
    : activeCategory.subCategories
        .map((subCategory) => {
          const matchedProduct = findProductByTitle(
            subCategory.category,
            subCategory.productTitle
          );

          const matchedBrand = matchedProduct
            ? findBrandByName(matchedProduct, brandKey)
            : null;

          return {
            ...subCategory,
            product: matchedProduct,
            brand: matchedBrand,
          };
        })
        .filter((item) => item.product && item.brand);

  const handleSubCategoryRedirect = (item) => {
    const categorySlug = slugify(item.category);
    const productSlug = slugify(item.product?.title || item.title);

    navigate(`/category/${categorySlug}/product/${productSlug}`, {
      state: {
        selectedCategory: item.category,
        product: item.product,
        brand: item.brand,
        source: "brand-landing-page",
      },
    });
  };

  const handleRelatedProductRedirect = (card) => {
    const matchedProduct = findProductByTitle(card.category, card.productTitle);
    const matchedBrand = matchedProduct
      ? findBrandByName(matchedProduct, card.brandName)
      : null;

    if (!matchedProduct || !matchedBrand) return;

    navigate(
      `/category/${slugify(card.category)}/product/${slugify(matchedProduct.title)}`,
      {
        state: {
          selectedCategory: card.category,
          product: matchedProduct,
          brand: matchedBrand,
          source: "brand-related-products",
        },
      }
    );
  };

  return (
    <section className="min-h-screen bg-[#f3f4f6] px-4 py-5 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1800px]">
        <div className="overflow-hidden border border-[#d7dfe8] bg-white">
          <img
            src={brandData?.banner}
            alt={brandKey}
            className="h-[180px] w-full object-cover md:h-[250px] xl:h-[310px]"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[330px_minmax(0,1fr)]">
          <div className="rounded-[14px] bg-white p-4 shadow-sm">
            <div className="space-y-3">
              {categories.map((item, index) => {
                const isActive = activeIndex === index;

                return (
                  <button
                    key={`${item.title}-${index}`}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`flex w-full items-start gap-3 rounded-[12px] px-4 py-4 text-left transition ${
                      isActive
                        ? "bg-[#111111] text-white"
                        : "bg-[#ffffff] text-[#111827] hover:bg-[#f8f8f8]"
                    }`}
                  >
                    <div
                      className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] ${
                        isActive ? "bg-white/20" : "bg-[#f3f4f6]"
                      }`}
                    >
                      <Square size={16} strokeWidth={2} />
                    </div>

                    <span className="text-[15px] font-semibold leading-[1.3]">
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[14px] bg-white p-5 shadow-sm md:p-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <h1 className="flex items-center gap-3 text-[22px] font-bold text-[#111111] md:text-[24px]">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] bg-[#f3f4f6] text-[16px]">
                    <img
                      src={brandData?.banner}
                      alt={brandKey}
                      className="h-7 w-7 rounded object-cover"
                    />
                  </span>
                  <span>{activeCategory?.title || brandKey}</span>
                </h1>
              </div>

              <div className="shrink-0 text-left sm:text-right">
                <button
                  type="button"
                  className="inline-flex rounded-full bg-[#111111] px-5 py-2.5 text-[14px] font-semibold text-white"
                >
                  View All
                </button>

                <div className="mt-2 text-[15px] font-semibold text-[#4b5563]">
                  {activeCategory?.totalProducts || 0} products
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {resolvedSubCategories.map((item) => (
                <div
                  key={`${item.title}-${item.category}`}
                  className="rounded-[14px] border border-[#dfe5ec] bg-white p-5"
                >
                  <h3 className="text-[16px] font-semibold leading-[1.35] text-[#111827]">
                    {item.title}
                  </h3>

                  <button
                    type="button"
                    onClick={() => handleSubCategoryRedirect(item)}
                    className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-[#111111]"
                  >
                    View products
                    <ChevronRight size={18} strokeWidth={2.2} />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <h2 className="text-[20px] font-bold text-[#111827]">
                Related {brandKey} Products
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {cards.map((card) => (
                  <button
                    key={card.name}
                    type="button"
                    onClick={() => handleRelatedProductRedirect(card)}
                    className="rounded-[16px] border border-[#e5e7eb] bg-white p-4 text-left shadow-sm transition hover:-translate-y-[2px] hover:shadow-md"
                  >
                    <div className="flex h-[170px] items-center justify-center rounded-[12px] bg-[#f8f8f8] p-3">
                      <img
                        src={card.image}
                        alt={card.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>

                    <h3 className="mt-4 line-clamp-2 text-[16px] font-semibold text-[#111827]">
                      {card.name}
                    </h3>

                    <p className="mt-2 text-[13px] text-[#6b7280]">
                      Starting from
                    </p>

                    <p className="mt-1 text-[22px] font-bold text-[#374151]">
                      {card.price}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
