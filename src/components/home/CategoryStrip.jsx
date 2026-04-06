import { homeAudienceCategories } from "../../data/storeData";

export default function CategoryStrip({
  selectedCategory,
  onCategorySelect,
}) {
  return (
    <section className="w-full bg-[#f3f4f6] py-5">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-4">
        <div className="grid grid-cols-6 gap-4">
          {homeAudienceCategories.map((item, index) => {
            const isActive = selectedCategory === item.title;

            return (
              <button
                key={index}
                type="button"
                onClick={() => onCategorySelect(item.title)}
                className={`group flex h-[90px] items-center gap-4 rounded-[8px] px-6 text-left transition-all duration-200 ${
                  isActive
                    ? "border-2 border-[#111111] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.08)]"
                    : "border border-[#d9e2ea] bg-white hover:border-[#111111] hover:shadow-[0_2px_10px_rgba(0,0,0,0.08)]"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-[68px] w-[68px] rounded-[10px] object-cover"
                />

                <h3
                  className={`text-[17px] font-semibold ${
                    isActive
                      ? "text-[#111111]"
                      : "text-[#3c3c3c] group-hover:text-[#111111]"
                  }`}
                >
                  {item.title}
                </h3>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
