import { SectionTitle } from "@/components/SectionTitle";
import { FoodCard, type Dish } from "@/components/FoodCard";

const DISHES: Dish[] = [
  {
    name: "Ember-Roasted Scallop",
    story: "Hokkaido scallop, brown butter, finger lime, ash oil.",
    price: "$34",
    calories: "210",
    time: "6 min",
    popularity: 92,
    image:
      "https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Smoked Duck Breast",
    story: "Applewood smoke, black cherry, charred endive, jus.",
    price: "$46",
    calories: "410",
    time: "22 min",
    popularity: 88,
    image:
      "https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Charcoal Sourdough",
    story: "72-hour ferment, cultured butter, sea salt from Maine.",
    price: "$12",
    calories: "180",
    time: "3 min",
    popularity: 97,
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Heirloom Tomato Tart",
    story: "Puff pastry, aged comté, basil oil, flaked salt.",
    price: "$22",
    calories: "260",
    time: "14 min",
    popularity: 79,
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Dry-Aged Ribeye",
    story: "45-day aged, bone marrow butter, roasted shallot.",
    price: "$68",
    calories: "620",
    time: "18 min",
    popularity: 95,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Burnt Honey Tart",
    story: "Wildflower honey, brown-butter crust, crème fraîche.",
    price: "$16",
    calories: "340",
    time: "9 min",
    popularity: 84,
    image:
      "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=1200&auto=format&fit=crop",
  },
];

export function SignatureDishes() {
  return (
    <section id="dishes" className="relative bg-bg py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionTitle
            eyebrow="Signature Dishes"
            title={
              <>
                Six courses, <span className="italic text-accent">one fire</span>
              </>
            }
          />
          <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
            A rotating selection from the current tasting menu. Full nine-course
            menu revealed at the table.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DISHES.map((dish, i) => (
            <FoodCard key={dish.name} dish={dish} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
