import PublicLayout from "@/components/Layouts/PublicLayout";
import AboutSection from "@/components/Organisms/AboutSection";
import Herosection from "@/components/Organisms/Herosection";
import Card from "@/components/molecules/Card";
import { DataCards } from "@/utils/data";
export default function page() {
  return (
    <PublicLayout>
      <Herosection />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 ds-container">
        {DataCards.map((card) => (
          <Card
            key={card.id}
            img={card.img}
            title={card.title}
            text={card.text2}
          />
        ))}
      </div>
      <AboutSection />
    </PublicLayout>
  );
}
