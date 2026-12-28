import Images from "../atoms/Images";
import Title from "../atoms/Title";
import Text from "../atoms/Text";
import { herosection1 } from "@/assets/Images/Images";
export default function Herosection() {
  return (
    <div className="flex ds-container  lg:gap-15 flex-col lg:flex-row ">
      <Images
        width={600}
        height={600}
        src={herosection1}
        alt="herosection"
        className=""
      />
      <div className="pt-15">
        <Title size="xl" className="pb-5" variant="secondary">
          Our Vision
        </Title>
        <Text size="lg" className="font-normal leading-loose">
          At Survey Infinity, we envision a world where asking the right
          questions leads to limitless growth, innovation, and connection.
        </Text>
      </div>
    </div>
  );
}
