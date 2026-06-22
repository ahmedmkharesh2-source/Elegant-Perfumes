export const products = [
  {
    id: 0,
    img: "/image/الانيق 1.webp",
    title: "Kav Oud",
    price: 40,
    oldPrice: 55,
    category: "oriental",
    stock: 15,
    discount: 27,
    rating: 5,
    reviews: 32,
    description: "عطر عود فاخر يجمع بين الأصالة العربية واللمسات العصرية. ثبات عالي ورائحة ساحرة."
  },
  {
    id: 1,
    img: "/image/الانيق3.webp",
    title: "هيمنة",
    price: 40,  
    oldPrice: 50,
    category: "oriental",
    stock: 12,
    discount: 20,
    rating: 4,
    reviews: 18,
    description: "عطر شرقي فاخر يمنحك هيبة وجاذبية لا تُقاوم. مثالي للمناسبات الخاصة."
  },
  {
    id: 2,
    img: "/image/الانيق 2.jfif",
    title: "ندرة",
    price: 40,
    category: "french",
    stock: 8,
    rating: 5,
    reviews: 45,
    description: "عطر نادر وفريد من نوعه. تركيبة سرية تدوم طويلاً وتترك أثراً لا يُنسى."
  },
  {
    id: 3,
    img: "/image/الانيق 4.jfif",
    title: "ندرة 2",
    price: 45,
    oldPrice: 60,
    category: "french",
    stock: 10,
    discount: 25,
    rating: 4,
    reviews: 22,
    description: "نسخة محسّنة من عطر ندرة بتركيز أعلى وثبات أطول."
  },
  {
    id: 4,
    img: "/image/الانيق نسائي 1.webp",
    title: "Prichuose",
    price: 55,
    oldPrice: 75,
    category: "musk",
    stock: 20,
    discount: 27,
    rating: 5,
    reviews: 67,
    description: "عطر مسك فاخر بنفحات من العنبر والفانيليا. رومانسي وجذاب."
  },
  {
    id: 5,
    img: "/image/الانيق نسائي 3.jfif",
    title: "دخون",
    price: 35,
    category: "oud",
    stock: 25,
    rating: 4,
    reviews: 41,
    description: "بخور عربي أصيل بجودة عالية. يمنح جواً من الأصالة والترف."
  },
  {
    id: 6,
    img: "/image/الانيق نسائي.webp",
    title: "Velvet",
    price: 60,
    oldPrice: 80,
    category: "french",
    stock: 5,
    discount: 25,
    rating: 5,
    reviews: 89,
    description: "عطر فرنسي فاخر بملمس مخملي. أنيق وراقٍ للمناسبات الرسمية."
  },
  {
    id: 7,
    img: "/image/الانيق3.webp",
    title: "Hines intense",
    price: 50,
    category: "oriental",
    stock: 10,
    rating: 5,
    reviews: 15,
    description: "نسخة خاصة محدودة من عطر Kav Oud بتركيز أعلى."
  },
  {
    id: 7,
    img: "/image/الانيق5.jfif",
    title: "feminine code",
    price: 50,
    category: "oriental",
    stock: 10,
    rating: 5,
    reviews: 15,
    description: "نسخة خاصة محدودة من عطر Kav Oud بتركيز أعلى."
  }
];

export const categories = [
  {
    id: "oriental",
    img: "/image/الانيق 1.webp",
    title: "عطور شرقية",
    count: 12
  },
  {
    id: "french",
    img: "/image/الانيق نسائي 3.jfif",
    title: "عطور فرنسية",
    count: 8
  },
  {
    id: "musk",
    img: "/image/الانيق 2.jfif",
    title: "مسك",
    count: 15
  },
  {
    id: "oud",
    img: "/image/الانيق 4.jfif",
    title: "عود وبخور",
    count: 10
  }
];

export const products2 = products.slice(0, 3);
export const products3 = products.slice(2, 5);