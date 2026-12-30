import Title from "../atoms/Title";
import Text from "../atoms/Text";
import aboutUs from "@/assets/Images/AboutUsLogo.png";
import Image from "next/image";
export default function AboutSection() {
  return (
    <div className=" my-8 ds-container flex items-center gap-5 flex-col bg-[#6846e9] ds-rounded-md p-5 text-white">
      <Image
        width={60}
        height={60}
        src={aboutUs}
        alt="aboutsection"
        className=""
      />

      <Title variant="white" className="text-4xl font-bold">
        Our Story
      </Title>
      <Text size="sm" className="font-normal leading-loose text-center">
        Founded in 2010, Survey Infinity began with a simple idea: to make it
        easy for anyone to collect and learn from feedback. Today, we've grown
        into a global leader in survey software, helping millions of customers
        across 190+ countries turn curiosity into action.
      </Text>
      <Text size="sm" className="font-normal leading-loose text-center">
        Our platform is designed to give everyone—from individuals to large
        enterprises—the tools they need to ask questions, analyze responses, and
        make better decisions .
      </Text>
    </div>
  );
}
