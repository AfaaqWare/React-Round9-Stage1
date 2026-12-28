import React from "react";
import Text from "../atoms/Text";
import Title from "../atoms/Title";
import Images from "../atoms/Images";
import { img1 } from "@/assets/Images/Images";
import { StaticImageData } from "next/image";
interface Props {
  img?: StaticImageData;
  text: string;
  title: string;
}
export default function Card({ img =  img1 , text, title }: Props) {
  return (
    <div className="  pb-3 rounded-md">
      <Images src={img} alt="image1" />
      <div className="px-5">
        <Title size="lg">{title}</Title>
        <Text>Michael Chen Chief Technology Officer</Text>
        <Text>{text}</Text>
      </div>
    </div>
  );
}
