import { client } from "@/config/client";

export interface Review {
  id: number;
  name: string;
  date: string;
  rating: 5;
  text: string;
}

export const reviewsSummary = {
  totalReviews: 12,
  averageRating: 5.0,
  fiveStarPercentage: 100,
  googleReviewUrl: "#",
};

export const reviews: Review[] = [
  {
    id: 1,
    name: "Dayal Gunasekera",
    date: "2 years ago",
    rating: 5,
    text: "Ian and Juliette did a great job at our garden in Guildford. They cut, treated and removed an overgrown bamboo area, cut hedges, grass, edging, weeded and did a thorough tidy-up; and removed all the cuttings as well, leaving the whole garden looking really good. I have no hesitation in recommending them to anyone.",
  },
  {
    id: 2,
    name: "Carolyn Doig",
    date: "a year ago",
    rating: 5,
    text: "Ian and Juliette worked very hard to clear our small, overgrown garden. They pulled up weeds and brambles, trimmed shrubs, redefined the lawn and paths and were able to bring the garden back to its former layout, ready for new planting. They had lots of advice and tips to share with us.",
  },
  {
    id: 3,
    name: "Nina Muir",
    date: "2 years ago",
    rating: 5,
    text: "Ian and Juliette were incredibly helpful. We have a small garden which needed a lot of maintenance. They were very kind and provided a lot of guidance, advice and support. They were hugely responsive and have done an absolutely wonderful job in our garden.",
  },
  {
    id: 4,
    name: "Frankie",
    date: "4 years ago",
    rating: 5,
    text: "Ian is a pleasure. He is very polite, we are very happy with our garden and the service we received and will definitely be booking a regular garden tidy up. He is very reasonably priced and very fair. 100% recommended.",
  },
  {
    id: 5,
    name: "Celia Harrisson",
    date: "4 years ago",
    rating: 5,
    text: "Ian and Juliette restored my vegetable garden back into a garden. They utilised everything to good use and wasted nothing. They were knowledgeable and creative and kept the cost at a very reasonable price.",
  },
  {
    id: 6,
    name: "Anup Chana",
    date: "4 years ago",
    rating: 5,
    text: "Ian and Juliette are very knowledgeable, provide great advice and a good quality service. My garden is looking much better. Highly recommend.",
  },
  {
    id: 7,
    name: "Julie Owen",
    date: "3 years ago",
    rating: 5,
    text: "So happy with the work Ian and Juliette have done in my garden. It looks the best it ever has! Really professional and friendly service.",
  },
  {
    id: 8,
    name: "Dolly Siminyu",
    date: "4 years ago",
    rating: 5,
    text: "Ian and Juliette are very polite and have done a great job with my garden. It's all very neat and tidy. Would highly recommend them.",
  },
];
