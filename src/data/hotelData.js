<<<<<<< HEAD
import deluxe from "../public/web/delux.jpg"
import executive from "../public/web/exicutive.jpg"
import windowBedroom from "../public/web/bedroom.jpg"
import blueBedroom from "../public/web/bedimg.jpg"
import hall from "../public/web/hall.jpg"
import washroom from "../public/web/washroom.jpg"
=======
import img from "../public/images/delux.JPG"
import img1 from "../public/images/exicutive.JPG"
import img2 from "../public/images/bedroom.JPG"
import img3 from "../public/images/bedimg.JPG"
import img4 from "../public/images/hall.JPG"
import img5 from "../public/images/washroom.JPG"
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
export const rooms = [
    {
        id: 'deluxe',
        name: 'Deluxe Room',
        short: 'A quiet city retreat, framed by skyline light.',

        description:
            'Experience elegant interiors, premium comfort and beautiful city views in a thoughtfully designed space.',

        meta: '48 m² · 2 guests · King bed',
        
<<<<<<< HEAD
        image: deluxe,
=======
        image: img,
>>>>>>> c93df29ea9e7a668be080690cde377753713c322

        rate: '₹2,000',

        pricing: {
            single: 2000,
            double: 2500,
            extraPerson: 500,
        },

        highlights: [
            'Elegant contemporary interiors',
            'Beautiful city skyline views',
            'Premium king-size bedding',
            'Modern bathroom amenities',
        ],

        features: [
            'King bed',
            'Rain shower',
            'City view',
            'Nespresso bar',
            'High-speed Wi-Fi',
            'Smart television',
            'Air conditioning',
            'Premium toiletries',
        ],

        amenities: [
            'Complimentary Wi-Fi',
            'Daily housekeeping',
            '24-hour room service',
            'Tea and coffee maker',
            'In-room safe',
            'Work desk',
        ],
<<<<<<< HEAD
        gallery: [deluxe, blueBedroom],
=======
  gallery: [
        img,
        img1,
        img2,
        img3,
        img4,
        
    ],
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
        size: '48 m²',
        occupancy: 'Up to 3 guests',
        bedType: 'King Size Bed',
        view: 'City Skyline View',

        additionalInfo:
            'Perfect for couples and solo travellers seeking a comfortable luxury stay.',
    },

    {
        id: 'executive',
        name: 'Executive Suite',
        short: 'A polished suite for elevated city living.',

        description:
            'Discover spacious luxury with separate living areas, refined interiors and personalized hospitality.',

        meta: '76 m² · 3 guests · King bed',
       
<<<<<<< HEAD
        image: executive,
=======
        image: img1,
>>>>>>> c93df29ea9e7a668be080690cde377753713c322

        rate: '₹2,500',

        pricing: {
            single: 2500,
            double: 3000,
            extraPerson: 500,
        },

        highlights: [
            'Separate living and sleeping areas',
            'Spacious luxury interiors',
            'Personalized guest experience',
            'Premium city views',
        ],

        features: [
            'King bed',
            'Separate living room',
            'Butler pantry',
            'Panoramic view',
            'Evening service',
            'Luxury bathroom',
            'High-speed Wi-Fi',
            'Smart television',
        ],

        amenities: [
            'Complimentary Wi-Fi',
            'Daily housekeeping',
            '24-hour room service',
            'Premium tea and coffee',
            'In-room safe',
            'Dedicated workspace',
            'Luxury toiletries',
            'Laundry service',
        ],
<<<<<<< HEAD
        gallery: [executive, windowBedroom, washroom, hall],
=======
 gallery: [
        img,
        img1,
        img2,
        img3,
        img4,
        img5
    ],
>>>>>>> c93df29ea9e7a668be080690cde377753713c322
        size: '76 m²',
        occupancy: 'Up to 4 guests',
        bedType: 'King Size Bed',
        view: 'Panoramic City View',

        additionalInfo:
            'Ideal for business travellers and guests seeking spacious luxury and privacy.',
    },
];


export const diningExperiences = [
    {
        title: 'Ember & Salt',
        type: 'Signature dining',
        detail:
            'Modern Indian flavours, live fire and a 34th-floor view.',
        scene: 'scene--dining',
    },
    {
        title: 'The Palm Room',
        type: 'All-day dining',
        detail:
            'A sunlit table for slow breakfasts and long lunches.',
        scene: 'scene--palm',
    },
    {
        title: 'Nocturne',
        type: 'Cocktail lounge',
        detail:
            'Rare pours, low light and the city after dark.',
        scene: 'scene--nocturne',
    },
];
