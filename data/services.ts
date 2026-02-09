export interface Service {
  id: number;
  title: string;
  gridDescription: string; // Short description for grid card
  modal: {
    purpose: string;
    benefits: string[];
    performedFor: string[];
  };
  image?: string; // Optional image URL
}

export const services: Service[] = [
  {
    id: 1,
    title: "Ganesh Pooja",
    image: "/ServicesImages/GaneshPooja.webp",
    gridDescription:
      "Performed to remove obstacles and bless new beginnings. Ideal before important work, new ventures, or life milestones.",
    modal: {
      purpose:
        "Ganesh Pooja is the most important ritual before beginning any auspicious work. Lord Ganesha is worshipped as the remover of obstacles (Vighnaharta) and the giver of wisdom, clarity, and success. This puja ensures that unseen hurdles, delays, and confusion are removed before starting a new journey.",
      benefits: [
        "Removes obstacles and negative influences",
        "Ensures smooth progress in new ventures",
        "Brings clarity, wisdom, and confidence",
        "Creates a positive and auspicious beginning",
      ],
      performedFor: [
        "New business or job",
        "Important meetings",
        "Exams",
        "New projects",
        "Housewarming",
        "Personal milestones",
        "Office openings",
      ],
    },
  },
  {
    id: 2,
    title: "Laxmi Pooja",
    image: "/ServicesImages/LaxmiPooja.webp",
    gridDescription:
      "Laxmi Pooja is performed to seek the blessings of Goddess Laxmi, the deity of wealth, fortune, and prosperity. ",
    modal: {
      purpose:
        "Laxmi Pooja is a revered ritual to invite the blessings of Goddess Laxmi, the divine embodiment of wealth, prosperity, and abundance. This pooja is performed to promote financial well-being, growth in business, and harmony in homes. Through sacred mantras, offerings, and devotion, participants seek to remove financial obstacles, eliminate negative energies, and create a peaceful and flourishing environment. Laxmi Pooja is especially recommended during Diwali, new business ventures, inaugurations, or for anyone wishing for improved fortune and stability. Suitable for families, business owners, shops, offices, and anyone aspiring for material and spiritual prosperity.",
      benefits: [
        "Improves financial stability and growth",
        "Attracts prosperity and abundance",
        "Reduces financial stress and instability",
        "Creates peace and harmony in the household",
      ],
      performedFor: [
        "Homes",
        "Shops",
        "Offices",
        "Business owners",
        "Festival days",
        "Financial improvement intentions",
      ],
    },
  },
  {
    id: 3,
    title: "Satyanarayan Katha",
    image: "/ServicesImages/SatyanarayanKatha.webp",
    gridDescription:
      "A sacred katha to invite peace and blessings into the family. Often performed for gratitude and wish fulfillment.",
    modal: {
      purpose:
        "Satyanarayan Katha is a highly revered Hindu ritual dedicated to Lord Vishnu in his manifestation as Satyanarayan, the symbol of truth (Satya) and sustainer of the universe. This katha, or sacred story-telling and prayer ceremony, is performed with great devotion to seek prosperity, happiness, and the fulfillment of desires in one's life. The ritual typically involves a detailed puja—including the worship of Lord Vishnu's idol or image, recitation of the Satyanarayan Katha (scripture), offerings of fruits, sweets, and flowers, and concluding aarti and prasad distribution. It is often conducted to express deep gratitude for wishes fulfilled, mark auspicious beginnings (such as weddings, birthdays, or new ventures), or to seek divine intervention in overcoming troubles and obstacles. Participating in this katha is believed to promote truthfulness, moral conduct, family unity, peace, and spiritual progress among all those present. Traditionally, this puja is performed at home or in community gatherings, and is regarded as highly beneficial for ensuring the well-being, harmony, and blessings of Lord Vishnu upon the devotees and their families.",
      benefits: [
        "Promotes peace and harmony within the family",
        "Removes mental stress and anxiety",
        "Brings spiritual satisfaction and blessings",
        "Strengthens faith and positivity",
      ],
      performedFor: [
        "Homes",
        "Family gatherings",
        "Anniversaries",
        "Birthdays",
        "New beginnings",
        "Fulfillment of wishes",
      ],
    },
  },
  {
    id: 4,
    title: "New Car Pooja",
    image: "/ServicesImages/NewCarPooja.webp",
    gridDescription:
      "Bless your new vehicle for protection and safe journeys. A simple ritual performed with proper mantras.",
    modal: {
      purpose:
        "New Car Pooja is a traditional Hindu ritual performed to sanctify and bless a newly acquired vehicle, whether it is a car, bike, or any other mode of transport. This pooja invokes divine protection for the owner and all passengers, seeking the blessings of Lord Ganesha and other deities to ensure safe travels, the prevention of accidents, and the removal of obstacles and negative influences from the vehicle's path. The ceremony includes rituals such as applying kumkum and sandalwood paste, tying sacred threads, coconut breaking, and chanting specific mantras designed to dispel any inauspicious energies that may have attached to the vehicle during its manufacture, transport, or delivery. Performing the New Car Pooja is believed not only to start the journey with spiritual positivity and auspiciousness, but also to maintain the long-term well-being and performance of the vehicle, bring peace of mind to the owner, and establish a sense of gratitude and connection to higher powers from the very first ride.",
      benefits: [
        "Protection from accidents and obstacles",
        "Peace of mind during travel",
        "Long life and good performance of the vehicle",
      ],
      performedFor: [
        "New cars",
        "Bikes",
        "Commercial vehicles",
        "Personal or business vehicles",
      ],
    },
  },
  {
    id: 5,
    title: "Griha Pravesh Pooja",
    image: "/ServicesImages/GrihaPraveshPooja.webp",
    gridDescription:
      "Performed before entering a new home to purify the space and invite positivity, peace, and blessings.",
    modal: {
      purpose:
        "Griha Pravesh Pooja is a sacred ritual performed before moving into a new home to purify the space and invoke divine blessings. This puja is conducted to create a peaceful, prosperous, and protected environment for the residents. The ceremony typically includes a detailed puja with offerings of flowers, fruits, and sacred items, followed by the recitation of specific mantras and prayers dedicated to Lord Ganesha and other deities. Participants seek to remove any negative energies, ward off evil influences, and ensure the well-being and prosperity of the family in their new abode. The Griha Pravesh Pooja is believed to bring positive energy, ward off negativity, and create a foundation of good fortune and spiritual peace for the entire household. It is often performed during auspicious occasions, housewarming ceremonies, or when moving into a new house to ensure a smooth transition and a long-lasting period of happiness and success in the home.",
      benefits: [
        "Removes negative energies from the property",
        "Brings harmony, happiness, and prosperity",
        "Protects family members from disturbances",
      ],
      performedFor: [
        "New apartments",
        "Villas",
        "Independent houses",
        "Renovated homes",
      ],
    },
  },
  {
    id: 6,
    title: "Office Pooja",
    image: "/ServicesImages/OfficePooja.webp",
    gridDescription:
      "Create a positive work environment and invite success. Ideal for new offices, teams, and expansions.",
    modal: {
      purpose:
        "Office Pooja is a traditional Hindu ritual performed to sanctify and bless a newly established office or business premises. This puja is conducted to create a prosperous, harmonious, and protected workspace for the employees and clients. The ceremony typically includes a detailed puja with offerings of flowers, fruits, and sacred items, followed by the recitation of specific mantras and prayers dedicated to Lord Ganesha and other deities. Participants seek to remove any negative energies, ward off evil influences, and ensure the well-being and productivity of the business. The Office Pooja is believed to bring positive energy, ward off negativity, and create a foundation of good fortune and spiritual peace for the entire workplace. It is often performed during auspicious occasions, office inaugurations, or when starting a new business to ensure a smooth transition and a long-lasting period of success and prosperity in the workplace.",
      benefits: [
        "Improves work environment",
        "Reduces conflicts and obstacles",
        "Encourages growth and success",
      ],
      performedFor: [
        "New offices",
        "Office relocation",
        "Business expansion",
        "Corporate milestones",
      ],
    },
  },
  {
    id: 7,
    title: "Shop Pooja",
    image: "/ServicesImages/ShopPooja.webp",
    gridDescription:
      "Bless your shop for customer flow and business stability. Done with proper sankalp and mantras.",
    modal: {
      purpose:
        "Shop Pooja is a traditional Hindu ritual performed to sanctify and bless a newly opened retail store or business establishment. This puja is conducted to create a prosperous, customer-friendly, and protected environment for the shop owners and customers. The ceremony typically includes a detailed puja with offerings of flowers, fruits, and sacred items, followed by the recitation of specific mantras and prayers dedicated to Lord Ganesha and other deities. Participants seek to remove any negative energies, ward off evil influences, and ensure the well-being and growth of the business. The Shop Pooja is believed to bring positive energy, ward off negativity, and create a foundation of good fortune and spiritual peace for the entire shop. It is often performed during auspicious occasions, shop inaugurations, or when opening a new business to ensure a smooth transition and a long-lasting period of success and prosperity in the retail venture.",
      benefits: [
        "Increases customer footfall",
        "Improves sales and stability",
        "Removes business-related hurdles",
      ],
      performedFor: [
        "Retail shops",
        "Showrooms",
        "New outlets",
        "Seasonal blessings",
      ],
    },
  },
  {
    id: 8,
    title: "Navgrah Shanti Pooja",
    image: "/ServicesImages/NavgrahShantiPooja.webp",
    gridDescription:
      "A puja to calm planetary influences and restore balance. Recommended when facing repeated obstacles.",
    modal: {
      purpose:
        "Navgrah Shanti Pooja is a sacred ritual performed to pacify the nine planets (Navagrahas) whose influence affects all aspects of life according to Vedic astrology. This puja is conducted to neutralize any negative effects of the planets on the individual's life, including career, relationships, health, and overall well-being. The ceremony typically includes a detailed puja with offerings of flowers, fruits, and sacred items, followed by the recitation of specific mantras and prayers dedicated to Lord Ganesha and other deities. Participants seek to remove any negative energies, ward off evil influences, and ensure the well-being and stability of their life. The Navgrah Shanti Pooja is believed to bring peace, balance, and protection from the effects of the planets, promoting mental clarity, emotional stability, and overall prosperity in one's life. It is often performed during difficult planetary periods, career blocks, or when facing significant life challenges to seek divine intervention and guidance.",
      benefits: [
        "Reduces negative planetary effects",
        "Improves decision-making and stability",
        "Supports career, health, and relationships",
      ],
      performedFor: [
        "Horoscope remedies",
        "Career blocks",
        "Marriage delays",
        "Repeated obstacles",
      ],
    },
  },
  {
    id: 9,
    title: "Rudrabhishek",
    image: "/ServicesImages/Rudrabhishek.webp",
    gridDescription:
      "A powerful Shiva ritual performed with Vedic mantras. Known for peace, protection, and spiritual upliftment.",
    modal: {
      purpose:
        "Rudrabhishek is a profound and powerful ritual dedicated to Lord Shiva, the destroyer of evil and the embodiment of truth and wisdom. This puja is performed to seek the blessings of Lord Shiva for inner peace, mental clarity, and spiritual liberation. The ceremony typically includes a detailed puja with offerings of milk, water, honey, and bilva leaves, followed by the recitation of specific mantras and prayers dedicated to Lord Shiva. Participants seek to remove any negative energies, ward off evil influences, and ensure the well-being and spiritual growth of their lives. The Rudrabhishek is believed to bring inner peace, mental clarity, and spiritual liberation, promoting a sense of detachment from worldly desires and a deeper connection to the divine. It is often performed during difficult life phases, spiritual awakening, or to seek divine intervention in overcoming challenges and obstacles.",
      benefits: [
        "Inner peace and mental clarity",
        "Spiritual upliftment",
        "Reduction in stress and negativity",
      ],
      performedFor: [
        "Personal peace",
        "Family harmony",
        "Spiritual growth",
        "Auspicious occasions",
      ],
    },
  },
  {
    id: 10,
    title: "Sundarkand Path",
    image: "/ServicesImages/SundarkandPath.webp",
    gridDescription:
      "Recitation from Ramcharitmanas for courage and mental peace. Helpful during stressful phases.",
    modal: {
      purpose:
        "Sundarkand Path is a sacred recitation from the Ramcharitmanas, a revered Hindu scripture dedicated to Lord Ram, the embodiment of righteousness and truth. This path, or sacred recitation, is performed to seek the blessings of Lord Ram for courage, strength, and the ability to overcome challenges. The recitation typically involves the recitation of specific verses from the Ramcharitmanas, focusing on Lord Ram's virtues, devotion, and the path of righteousness. Participants seek to remove any negative energies, ward off evil influences, and ensure the well-being and spiritual growth of their lives. The Sundarkand Path is believed to bring courage, strength, and the ability to overcome challenges, promoting a sense of devotion and connection to Lord Ram. It is often performed during difficult life phases, spiritual awakening, or to seek divine intervention in overcoming challenges and obstacles.",
      benefits: [
        "Removes fear and anxiety",
        "Builds confidence and mental strength",
        "Helps overcome difficult situations",
      ],
      performedFor: [
        "Home recitation",
        "Stressful periods",
        "Fear-related issues",
        "Spiritual strength",
      ],
    },
  },
  {
    id: 11,
    title: "Mahamrityunjay Jaap",
    image: "/ServicesImages/MahamrityunjayJaap.webp",
    gridDescription:
      "A protective jaap for health, peace, and longevity. Often performed during challenging times.",
    modal: {
      purpose:
        "Mahamrityunjay Jaap is a powerful mantra chanting performed to seek the blessings of Lord Shiva for health, longevity, and protection from serious difficulties. This mantra is dedicated to Lord Shiva in his manifestation as Mahamrityunjay, the destroyer of all diseases and the protector of the universe. The mantra is chanted with great devotion to seek the blessings of Lord Shiva for health, longevity, and protection from serious difficulties. The mantra is chanted with great devotion to seek the blessings of Lord Shiva for health, longevity, and protection from serious difficulties. The mantra is chanted with great devotion to seek the blessings of Lord Shiva for health, longevity, and protection from serious difficulties. The mantra is chanted with great devotion to seek the blessings of Lord Shiva for health, longevity, and protection from serious difficulties.",
      benefits: [
        "Supports recovery and well-being",
        "Reduces fear and stress",
        "Provides spiritual protection",
      ],
      performedFor: [
        "Health issues",
        "Mental stress",
        "Family protection",
        "Difficult life phases",
      ],
    },
  },
  {
    id: 12,
    title: "Kaal Sarp Dosh Pooja",
    image: "/ServicesImages/KaalSarpDoshPooja.webp",
    gridDescription:
      "A ritual performed to reduce the impact of Kaal Sarp Dosh as per horoscope and tradition.",
    modal: {
      purpose:
        "Kaal Sarp Dosh Pooja is a traditional Hindu ritual performed to reduce the effects of planetary alignments that create repeated obstacles in life. This puja is conducted to neutralize any negative effects of the planets on the individual's life, including career, relationships, health, and overall well-being. The ceremony typically includes a detailed puja with offerings of flowers, fruits, and sacred items, followed by the recitation of specific mantras and prayers dedicated to Lord Ganesha and other deities. Participants seek to remove any negative energies, ward off evil influences, and ensure the well-being and stability of their life. The Kaal Sarp Dosh Pooja is believed to bring peace, balance, and protection from the effects of the planets, promoting mental clarity, emotional stability, and overall prosperity in one's life. It is often performed during difficult planetary periods, career blocks, or when facing significant life challenges to seek divine intervention and guidance.",
      benefits: [
        "Reduces delays and stagnation",
        "Improves mental peace",
        "Supports life stability",
      ],
      performedFor: [
        "Horoscope-confirmed dosh",
        "Career issues",
        "Marriage delays",
        "Repeated setbacks",
      ],
    },
  },
  {
    id: 13,
    title: "Shani, Rahu And Ketu Jaap",
    image: "/ServicesImages/Shani,RahuAndKetuJaap.webp",
    gridDescription:
      "Focused jaap to pacify intense planetary influences. Useful for sudden setbacks and persistent struggles.",
    modal: {
      purpose:
        "Shani, Rahu And Ketu Jaap is a powerful mantra chanting performed to seek the blessings of Lord Shiva for relief from persistent difficulties, improved emotional stability, and the removal of unexplained obstacles. This mantra is dedicated to Lord Shiva in his manifestation as Shani, Rahu, and Ketu, the destroyers of evil and the protectors of the universe. The mantra is chanted with great devotion to seek the blessings of Lord Shiva for relief from persistent difficulties, improved emotional stability, and the removal of unexplained obstacles. The mantra is chanted with great devotion to seek the blessings of Lord Shiva for relief from persistent difficulties, improved emotional stability, and the removal of unexplained obstacles. The mantra is chanted with great devotion to seek the blessings of Lord Shiva for relief from persistent difficulties, improved emotional stability, and the removal of unexplained obstacles. The mantra is chanted with great devotion to seek the blessings of Lord Shiva for relief from persistent difficulties, improved emotional stability, and the removal of unexplained obstacles.",
      benefits: [
        "Relief from persistent difficulties",
        "Improved emotional stability",
        "Reduced unexplained obstacles",
      ],
      performedFor: [
        "Sade Sati",
        "Planetary periods",
        "Career and relationship issues",
      ],
    },
  },
  {
    id: 14,
    title: "Mangal Dosh Pooja",
    image: "/ServicesImages/MangalDoshPooja.webp",
    gridDescription:
      "Performed to reduce marriage-related issues caused by Mangal dosh and improve harmony.",
    modal: {
      purpose:
        "Mangal Dosh Pooja is a traditional Hindu ritual performed to reduce the effects of Mangal dosh affecting marriage and relationships. This puja is conducted to neutralize any negative effects of the planets on the individual's life, including career, relationships, health, and overall well-being. The ceremony typically includes a detailed puja with offerings of flowers, fruits, and sacred items, followed by the recitation of specific mantras and prayers dedicated to Lord Ganesha and other deities. Participants seek to remove any negative energies, ward off evil influences, and ensure the well-being and stability of their life. The Mangal Dosh Pooja is believed to bring peace, balance, and protection from the effects of the planets, promoting mental clarity, emotional stability, and overall prosperity in one's life. It is often performed during difficult planetary periods, career blocks, or when facing significant life challenges to seek divine intervention and guidance.",
      benefits: [
        "Reduces marriage delays",
        "Improves marital harmony",
        "Removes conflict-related stress",
      ],
      performedFor: [
        "Pre-marriage remedies",
        "Engagement phase",
        "Marriage planning",
      ],
    },
  },
  {
    id: 15,
    title: "Pitradosh Shanti Pooja",
    image: "/ServicesImages/PitradoshShantiPooja.webp",
    gridDescription:
      "A puja to seek blessings of ancestors and reduce ancestral-related dosh effects.",
    modal: {
      purpose:
        "Pitradosh Shanti Pooja is a traditional Hindu ritual performed to seek forgiveness and blessings from ancestors to remove ancestral disturbances. This puja is conducted to neutralize any negative effects of the planets on the individual's life, including career, relationships, health, and overall well-being. The ceremony typically includes a detailed puja with offerings of flowers, fruits, and sacred items, followed by the recitation of specific mantras and prayers dedicated to Lord Ganesha and other deities. Participants seek to remove any negative energies, ward off evil influences, and ensure the well-being and stability of their life. The Pitradosh Shanti Pooja is believed to bring peace, balance, and protection from the effects of the planets, promoting mental clarity, emotional stability, and overall prosperity in one's life. It is often performed during difficult planetary periods, career blocks, or when facing significant life challenges to seek divine intervention and guidance.",
      benefits: [
        "Improves family harmony",
        "Reduces repeated failures",
        "Brings ancestral blessings",
      ],
      performedFor: [
        "Family issues",
        "Pitru Paksha",
        "Horoscope indications",
        "Long-term instability",
      ],
    },
  },
  {
    id: 16,
    title: "Vastu Pooja Hawan",
    image: "/ServicesImages/VastuPoojaHawan.webp",
    gridDescription:
      "A Vastu shanti hawan to balance energies in home or workplace and remove vastu doshas.",
    modal: {
      purpose:
        "Vastu Pooja Hawan is a traditional Hindu ritual performed to balance energy flow in the property and remove vastu-related imbalances. This puja is conducted to neutralize any negative effects of the planets on the individual's life, including career, relationships, health, and overall well-being. The ceremony typically includes a detailed puja with offerings of flowers, fruits, and sacred items, followed by the recitation of specific mantras and prayers dedicated to Lord Ganesha and other deities. Participants seek to remove any negative energies, ward off evil influences, and ensure the well-being and stability of their life. The Vastu Pooja Hawan is believed to bring peace, balance, and protection from the effects of the planets, promoting mental clarity, emotional stability, and overall prosperity in one's life. It is often performed during difficult planetary periods, career blocks, or when facing significant life challenges to seek divine intervention and guidance.",
      benefits: [
        "Positive energy environment",
        "Improved peace and productivity",
        "Growth and harmony",
      ],
      performedFor: ["Homes", "Offices", "Shops", "Renovated properties"],
    },
  },
  {
    id: 17,
    title: "Durgasaptasati Path",
    image: "/ServicesImages/DurgasaptasatiPath.webp",
    gridDescription:
      "A powerful Devi path for protection, strength, and removal of negativity from life and space.",
    modal: {
      purpose:
        "Durga Saptashati Path is a sacred recitation from the Durga Saptashati, a revered Hindu scripture dedicated to Goddess Durga, the goddess of power and protection. This path, or sacred recitation, is performed to seek the blessings of Goddess Durga for protection, strength, and the removal of negativity. The recitation typically involves the recitation of specific verses from the Durga Saptashati, focusing on Goddess Durga's virtues, devotion, and the path of protection. Participants seek to remove any negative energies, ward off evil influences, and ensure the well-being and spiritual growth of their lives. The Durga Saptashati Path is believed to bring protection, strength, and the removal of negativity, promoting a sense of devotion and connection to Goddess Durga. It is often performed during difficult life phases, spiritual awakening, or to seek divine intervention in overcoming challenges and obstacles.",
      benefits: [
        "Strong spiritual protection",
        "Courage during challenges",
        "Removal of negative energies",
      ],
      performedFor: [
        "Homes",
        "Navratri",
        "Difficult phases",
        "Protection needs",
      ],
    },
  },
  {
    id: 18,
    title: "Money Problem Pooja",
    image: "/ServicesImages/MoneyProblemPooja.webp",
    gridDescription:
      "Performed to overcome financial instability and attract prosperity through proper sankalp and rituals.",
    modal: {
      purpose:
        "Money Problem Pooja is a traditional Hindu ritual performed to address financial instability and income-related obstacles. This puja is conducted to neutralize any negative effects of the planets on the individual's life, including career, relationships, health, and overall well-being. The ceremony typically includes a detailed puja with offerings of flowers, fruits, and sacred items, followed by the recitation of specific mantras and prayers dedicated to Lord Ganesha and other deities. Participants seek to remove any negative energies, ward off evil influences, and ensure the well-being and stability of their life. The Money Problem Pooja is believed to bring peace, balance, and protection from the effects of the planets, promoting mental clarity, emotional stability, and overall prosperity in one's life. It is often performed during difficult planetary periods, career blocks, or when facing significant life challenges to seek divine intervention and guidance.",
      benefits: [
        "Improves money flow",
        "Reduces losses",
        "Builds financial confidence",
      ],
      performedFor: [
        "Businesses",
        "Salaried professionals",
        "Debt or loss situations",
      ],
    },
  },
  {
    id: 19,
    title: "Maa Bangla Mukhi Pooja",
    image: "/ServicesImages/MaaBanglaMukhiPooja.webp",
    gridDescription:
      "A special puja for protection, strength, and victory over obstacles and negative influences.",
    modal: {
      purpose:
        "Maa Bangla Mukhi Pooja is a traditional Hindu ritual performed to seek the blessings of Goddess Kali for protection, victory, and control over negative forces. This puja is conducted to neutralize any negative effects of the planets on the individual's life, including career, relationships, health, and overall well-being. The ceremony typically includes a detailed puja with offerings of flowers, fruits, and sacred items, followed by the recitation of specific mantras and prayers dedicated to Lord Ganesha and other deities. Participants seek to remove any negative energies, ward off evil influences, and ensure the well-being and stability of their life. The Maa Bangla Mukhi Pooja is believed to bring peace, balance, and protection from the effects of the planets, promoting mental clarity, emotional stability, and overall prosperity in one's life. It is often performed during difficult planetary periods, career blocks, or when facing significant life challenges to seek divine intervention and guidance.",
      benefits: [
        "Protection from harm",
        "Success in conflicts",
        "Strong spiritual defense",
      ],
      performedFor: [
        "Legal matters",
        "Competition",
        "Protection-based intentions",
      ],
    },
  },
  {
    id: 20,
    title: "Nazar Dosh Pooja",
    image: "/ServicesImages/NazarDoshPooja.webp",
    gridDescription:
      "A ritual to remove the effects of nazar (evil eye) and restore calm and positivity.",
    modal: {
      purpose:
        "Nazar Dosh Pooja is a traditional Hindu ritual performed to remove the effects of evil eye and sudden negativity. This puja is conducted to neutralize any negative effects of the planets on the individual's life, including career, relationships, health, and overall well-being. The ceremony typically includes a detailed puja with offerings of flowers, fruits, and sacred items, followed by the recitation of specific mantras and prayers dedicated to Lord Ganesha and other deities. Participants seek to remove any negative energies, ward off evil influences, and ensure the well-being and stability of their life. The Nazar Dosh Pooja is believed to bring peace, balance, and protection from the effects of the planets, promoting mental clarity, emotional stability, and overall prosperity in one's life. It is often performed during difficult planetary periods, career blocks, or when facing significant life challenges to seek divine intervention and guidance.",
      benefits: [
        "Restores peace",
        "Improves emotional balance",
        "Reduces unexplained disturbances",
      ],
      performedFor: ["Children", "Families", "New ventures", "Homes"],
    },
  },
  {
    id: 21,
    title: "Business Problem Pooja",
    image: "/ServicesImages/BusinessProblemPooja.webp",
    gridDescription:
      "Performed to remove obstacles in business and invite smooth operations, growth, and stability.",
    modal: {
      purpose:
        "Business Problem Pooja is a traditional Hindu ritual performed to remove obstacles in business operations and support growth and stability. This puja is conducted to neutralize any negative effects of the planets on the individual's life, including career, relationships, health, and overall well-being. The ceremony typically includes a detailed puja with offerings of flowers, fruits, and sacred items, followed by the recitation of specific mantras and prayers dedicated to Lord Ganesha and other deities. Participants seek to remove any negative energies, ward off evil influences, and ensure the well-being and stability of their life. The Business Problem Pooja is believed to bring peace, balance, and protection from the effects of the planets, promoting mental clarity, emotional stability, and overall prosperity in one's life. It is often performed during difficult planetary periods, career blocks, or when facing significant life challenges to seek divine intervention and guidance.",
      benefits: [
        "Better decision-making",
        "Reduced business hurdles",
        "Improved stability",
      ],
      performedFor: ["Businesses", "Startups", "Shops", "Corporate challenges"],
    },
  },
  {
    id: 22,
    title: "All Ceremony Wedding Pooja",
    image: "/ServicesImages/AllCeremonyWeddingPooja.webp",
    gridDescription:
      "Complete wedding ceremony rituals performed with proper Vedic vidhi—from start to finish with blessings.",
    modal: {
      purpose:
          "All Ceremony Wedding Pooja is a traditional Hindu ritual performed to conduct a complete wedding ceremony with proper mantras and traditions. This puja is conducted to neutralize any negative effects of the planets on the individual's life, including career, relationships, health, and overall well-being. The ceremony typically includes a detailed puja with offerings of flowers, fruits, and sacred items, followed by the recitation of specific mantras and prayers dedicated to Lord Ganesha and other deities. Participants seek to remove any negative energies, ward off evil influences, and ensure the well-being and stability of their life. The All Ceremony Wedding Pooja is believed to bring peace, balance, and protection from the effects of the planets, promoting mental clarity, emotional stability, and overall prosperity in one's life. It is often performed during difficult planetary periods, career blocks, or when facing significant life challenges to seek divine intervention and guidance.",
      benefits: [
        "Proper ritual completion",
        "Divine blessings for marriage",
        "Strong spiritual foundation",
      ],
      performedFor: [
        "Engagement",
        "Wedding day",
        "Pre- and post-wedding ceremonies",
      ],
    },
  },
];

// CTA button text options
export const ctaTexts = {
  primary: "Book This Puja",
  secondary: "Schedule with Pandit Ji",
  whatsapp: "WhatsApp for Availability"
};
