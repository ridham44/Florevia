import type { StaticImageData } from "next/image";

import aisleFloral from "@/assets/images/aisle-floral.jpg";
import barnReception from "@/assets/images/barn-reception.jpg";
import bouquetBridePink from "@/assets/images/bouquet-bride-pink.jpg";
import bouquetCouple from "@/assets/images/bouquet-couple.jpg";
import bouquetGarden from "@/assets/images/bouquet-garden.jpg";
import bouquetMoody from "@/assets/images/bouquet-moody.jpg";
import bouquetOrange from "@/assets/images/bouquet-orange.jpg";
import bouquetPeach from "@/assets/images/bouquet-peach.jpg";
import bouquetWrapped from "@/assets/images/bouquet-wrapped.jpg";
import brideRed from "@/assets/images/bride-red.jpg";
import ceremonyHands from "@/assets/images/ceremony-hands.jpg";
import coupleConfetti from "@/assets/images/couple-confetti.jpg";
import couplePoolside from "@/assets/images/couple-poolside.jpg";
import dahliaBlush from "@/assets/images/dahlia-blush.jpg";
import floralNoir from "@/assets/images/floral-noir.jpg";
import flowerAtelier from "@/assets/images/flower-atelier.jpg";
import gazeboFloral from "@/assets/images/gazebo-floral.jpg";
import heartBouquet from "@/assets/images/heart-bouquet.jpg";
import jasmineMarket from "@/assets/images/jasmine-market.jpg";
import jasmineString from "@/assets/images/jasmine-string.jpg";
import lilyStem from "@/assets/images/lily-stem.jpg";
import mandapGold from "@/assets/images/mandap-gold.jpg";
import marigoldHanging from "@/assets/images/marigold-hanging.jpg";
import marigoldStrands from "@/assets/images/marigold-strands.jpg";
import marigoldTexture from "@/assets/images/marigold-texture.jpg";
import mehendiHands from "@/assets/images/mehendi-hands.jpg";
import orchidBlush from "@/assets/images/orchid-blush.jpg";
import orchidWhite from "@/assets/images/orchid-white.jpg";
import partyBalloons from "@/assets/images/party-balloons.jpg";
import peonyPink from "@/assets/images/peony-pink.jpg";
import receptionHall from "@/assets/images/reception-hall.jpg";
import receptionTable from "@/assets/images/reception-table.jpg";
import ringsRoses from "@/assets/images/rings-roses.jpg";
import roseDark from "@/assets/images/rose-dark.jpg";
import roseMacro from "@/assets/images/rose-macro.jpg";
import rosesRedBed from "@/assets/images/roses-red-bed.jpg";
import tableFlorals from "@/assets/images/table-florals.jpg";
import tulipsVase from "@/assets/images/tulips-vase.jpg";

export type Photo = { src: StaticImageData; alt: string };

/** Every photograph used on the site, with descriptive alt text. */
export const photos = {
  aisleFloral: { src: aisleFloral, alt: "Ceremony aisle lined with tall stands of blush and ivory rose arrangements leading to a draped floral arch" },
  barnReception: { src: barnReception, alt: "Reception hall with sheer ceiling drapes, a hanging chandelier and warm fairy lights" },
  bouquetBridePink: { src: bouquetBridePink, alt: "Bride holding a soft pink rose and spray-rose bouquet beside the groom" },
  bouquetCouple: { src: bouquetCouple, alt: "Couple holding a peach rose and eucalyptus bridal bouquet" },
  bouquetGarden: { src: bouquetGarden, alt: "Lush garden bouquet of ivory roses, peach roses, thistle and greenery" },
  bouquetMoody: { src: bouquetMoody, alt: "Bride in backlit golden light holding a cascading ivory and dusty-rose bouquet" },
  bouquetOrange: { src: bouquetOrange, alt: "Hand-tied bouquet of coral roses, snapdragons and thistles" },
  bouquetPeach: { src: bouquetPeach, alt: "Bride holding a round bouquet of peach roses and baby's breath" },
  bouquetWrapped: { src: bouquetWrapped, alt: "Paper-wrapped hand-tied bouquet of blush peonies and ivory roses" },
  brideRed: { src: brideRed, alt: "Indian bride in a pink and gold silk saree with temple jewellery" },
  ceremonyHands: { src: ceremonyHands, alt: "Couple's hands joined during an Indian wedding ceremony, adorned with mehendi and gold bangles" },
  coupleConfetti: { src: coupleConfetti, alt: "Newlyweds kissing under a shower of petals with guests cheering" },
  couplePoolside: { src: couplePoolside, alt: "Indian couple in bridal lehenga and sherwani posing by a poolside venue" },
  dahliaBlush: { src: dahliaBlush, alt: "Close-up of a blush pink and ivory dahlia bloom" },
  floralNoir: { src: floralNoir, alt: "Dramatic arrangement of red ranunculus, protea and roses on a dark background" },
  flowerAtelier: { src: flowerAtelier, alt: "Florist atelier filled with buckets and crates of roses, hydrangeas and potted blooms" },
  gazeboFloral: { src: gazeboFloral, alt: "Garden pavilion dressed with coral floral garlands and ceremony seating" },
  heartBouquet: { src: heartBouquet, alt: "Hands holding a heart-shaped bunch of pink and yellow flowers on a pink background" },
  jasmineMarket: { src: jasmineMarket, alt: "Jasmine strings, marigold balls and rose garlands displayed at a flower stall" },
  jasmineString: { src: jasmineString, alt: "Long garland of white jasmine flowers with saffron accents" },
  lilyStem: { src: lilyStem, alt: "Single pink stargazer lily stem in a glass vase" },
  mandapGold: { src: mandapGold, alt: "Grand Indian wedding mandap with white floral canopy, gold drapes and a crystal chandelier" },
  marigoldHanging: { src: marigoldHanging, alt: "Long hanging strands of orange and yellow marigold garlands" },
  marigoldStrands: { src: marigoldStrands, alt: "Close-up of dense orange marigold garlands" },
  marigoldTexture: { src: marigoldTexture, alt: "Heaped orange marigold garlands forming a rich textured surface" },
  mehendiHands: { src: mehendiHands, alt: "Bride's hands with intricate mehendi, bangles and kaleerein held by the groom" },
  orchidBlush: { src: orchidBlush, alt: "Spray of white phalaenopsis orchids with blush pink centres" },
  orchidWhite: { src: orchidWhite, alt: "Cascading stem of pure white phalaenopsis orchids" },
  partyBalloons: { src: partyBalloons, alt: "Pastel and metallic balloons floating at a celebration" },
  peonyPink: { src: peonyPink, alt: "A single pink peony on a white surface" },
  receptionHall: { src: receptionHall, alt: "Elegant reception hall with round tables, gold chairs and floral centrepieces" },
  receptionTable: { src: receptionTable, alt: "Reception tables set with white linen, black runners and low floral centrepieces" },
  ringsRoses: { src: ringsRoses, alt: "Wedding rings resting on blush roses and baby's breath" },
  roseDark: { src: roseDark, alt: "Deep red rose with dark green leaves against a moody background" },
  roseMacro: { src: roseMacro, alt: "Macro of a crimson rose with water droplets on its petals" },
  rosesRedBed: { src: rosesRedBed, alt: "Dense cluster of red roses" },
  tableFlorals: { src: tableFlorals, alt: "Long banquet table with bud vases of garden flowers and table linen" },
  tulipsVase: { src: tulipsVase, alt: "Bunch of pink and white tulips in a glass vase" },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
