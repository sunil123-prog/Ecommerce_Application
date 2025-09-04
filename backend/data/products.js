const products = [
  {
    name: 'Airpods Wireless Bluetooth Headphones',
    image: '/images/airpods.jpg',
    description:
      'Bluetooth technology lets you connect it with compatible devices wirelessly. High-quality AAC audio offers immersive listening experience. Built-in microphone allows you to take calls while working.',
    brand: 'Apple',
    category: 'Electronics',
    price: 89.99,
    countInStock: 10,
    rating: 4.5,
    numReviews: 12,
  },
  {
    name: 'iPhone 11 Pro 256GB Memory',
    image: '/images/phone.jpg',
    description:
      'Introducing the iPhone 11 Pro. A transformative triple-camera system that adds tons of capability without complexity. An unprecedented leap in battery life.',
    brand: 'Apple',
    category: 'Electronics',
    price: 599.99,
    countInStock: 7,
    rating: 4.0,
    numReviews: 8,
  },
  {
    name: 'Canon EOS 80D DSLR Camera',
    image: '/images/camera.jpg',
    description:
      'Characterized by versatile imaging specs, the Canon EOS 80D further clarifies itself using a pair of robust focusing systems and an intuitive design. Great for photography and video shooting.',
    brand: 'Canon',
    category: 'Electronics',
    price: 929.99,
    countInStock: 5,
    rating: 4.8,
    numReviews: 15,
  },
  {
    name: 'Sony PlayStation 4 Pro White Version',
    image: '/images/playstation.jpg',
    description:
      'The ultimate home entertainment center starts with PlayStation. Whether you are into gaming, HD movies, television, music, or all of the above, PS4 Pro delivers powerful performance.',
    brand: 'Sony',
    category: 'Electronics',
    price: 399.99,
    countInStock: 11,
    rating: 4.7,
    numReviews: 25,
  },
  {
    name: 'Logitech G-Series Gaming Mouse',
    image: '/images/mouse.jpg',
    description:
      'Get a better handle on your games with this Logitech LIGHTSYNC gaming mouse. The six programmable buttons allow customization for a smooth gaming experience, while the ergonomic design provides comfort.',
    brand: 'Logitech',
    category: 'Electronics',
    price: 49.99,
    countInStock: 20,
    rating: 4.6,
    numReviews: 18,
  },
  {
    name: 'Amazon Echo Dot 3rd Generation',
    image: '/images/alexa.jpg',
    description:
      'Meet Echo Dot - Our most popular smart speaker with fabric design. It is our most compact smart speaker that fits perfectly into small spaces.',
    brand: 'Amazon',
    category: 'Electronics',
    price: 29.99,
    countInStock: 0,
    rating: 4.0,
    numReviews: 12,
  },
  // ----- New Products -----
  {
    name: 'Samsung Galaxy S21 Ultra 5G',
    image: '/images/s21.jpg',
    description:
      'Samsung Galaxy S21 Ultra features a pro-grade camera system, 120Hz AMOLED display, and powerful performance with 5G connectivity.',
    brand: 'Samsung',
    category: 'Electronics',
    price: 1099.99,
    countInStock: 9,
    rating: 4.7,
    numReviews: 30,
  },
  {
    name: 'Dell XPS 13 Laptop',
    image: '/images/dellxps.jpeg',
    description:
      'Dell XPS 13 comes with InfinityEdge display, Intel 12th Gen processors, and a premium aluminum design for productivity and creativity.',
    brand: 'Dell',
    category: 'Computers',
    price: 1299.99,
    countInStock: 6,
    rating: 4.6,
    numReviews: 22,
  },
  {
    name: 'HP Pavilion 15 Laptop',
    image: '/images/hppavilion.jpg',
    description:
      'The HP Pavilion 15 delivers everyday performance with Intel Core i5 processor, Full HD display, and long-lasting battery life.',
    brand: 'HP',
    category: 'Computers',
    price: 749.99,
    countInStock: 12,
    rating: 4.3,
    numReviews: 14,
  },
  {
    name: 'Bose QuietComfort 45 Headphones',
    image: '/images/bose.jpg',
    description:
      'Bose QC45 offers world-class noise cancellation, high-fidelity audio, and 24 hours of battery life for ultimate listening comfort.',
    brand: 'Bose',
    category: 'Electronics',
    price: 329.99,
    countInStock: 15,
    rating: 4.8,
    numReviews: 40,
  },
  {
    name: 'Microsoft Surface Pro 8',
    image: '/images/microsoft.jpeg',
    description:
      'Surface Pro 8 combines the power of a laptop with the flexibility of a tablet, featuring a 13-inch touchscreen and pen support.',
    brand: 'Microsoft',
    category: 'Computers',
    price: 1399.99,
    countInStock: 4,
    rating: 4.5,
    numReviews: 16,
  },
  {
    name: 'Fitbit Charge 5 Fitness Tracker',
    image: '/images/tracker.jpg',
    description:
      'Fitbit Charge 5 provides heart rate monitoring, GPS, sleep tracking, and advanced health insights in a sleek wearable design.',
    brand: 'Fitbit',
    category: 'Wearables',
    price: 149.99,
    countInStock: 18,
    rating: 4.4,
    numReviews: 27,
  },
  {
    name: 'Nikon D5600 DSLR Camera',
    image: '/images/nikon.jpg',
    description:
      'Nikon D5600 is a compact DSLR with 24.2MP sensor, Vari-angle touchscreen, and built-in connectivity for creative photography.',
    brand: 'Nikon',
    category: 'Electronics',
    price: 799.99,
    countInStock: 8,
    rating: 4.6,
    numReviews: 19,
  },
  {
    name: 'Asus ROG Strix Gaming Laptop',
    image: '/images/asus.jpg',
    description:
      'Asus ROG Strix delivers next-level gaming with NVIDIA RTX graphics, high-refresh-rate display, and advanced cooling system.',
    brand: 'Asus',
    category: 'Computers',
    price: 1599.99,
    countInStock: 5,
    rating: 4.7,
    numReviews: 21,
  },

    {
    name: 'Google Nest Hub 2nd Gen',
    image: '/images/google.jpg',
    description:
      'Google Nest Hub with Google Assistant lets you control smart devices, view photos, watch YouTube, and manage your day with voice commands.',
    brand: 'Google',
    category: 'Smart Home',
    price: 99.99,
    countInStock: 13,
    rating: 4.5,
    numReviews: 17,
  },
  {
    name: 'OnePlus 9 Pro 5G Smartphone',
    image: '/images/oneplus9r.png',
    description:
      'OnePlus 9 Pro offers a Hasselblad camera system, Snapdragon 888 processor, Fluid AMOLED display, and 65W fast charging.',
    brand: 'OnePlus',
    category: 'Electronics',
    price: 899.99,
    countInStock: 10,
    rating: 4.6,
    numReviews: 23,
  }

];

export default products;
