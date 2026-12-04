// Local images are referenced by file name (see assets.js); remote ones are full URLs.
export const BOOKING_URL = 'https://bookingengine.stayflexi.com/?hotel_id=35135'

export const rooms = [
  { id: 1, name: "King Bed", cover: "s1", guests: 2, area: 28, featured: true,
    summary: "A spacious room with one comfortable king bed, ideal for solo travellers and couples.",
    gallery: ["s1", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841166911.jpg?k=922a05c28d8573e3593374729cf2ce0a55c0bfaad3feef4abd0a275125df4470&o=", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841166913.jpg?k=5090f945387fc4a81218304416a6dfd8b20651c74f42000b13174ee9ef647a44&o=", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841167029.jpg?k=16ffa5f031451e189d3cc65575a292b23e7b4f89e6e751142c6b5f55ecce0dbf&o=", "bathroom"] },
  { id: 2, name: "Double Room (2 Beds)", cover: "5", guests: 2, area: 28, featured: false,
    summary: "A twin-style room with two beds, ideal for friends, colleagues or short stays.",
    gallery: ["https://cf.bstatic.com/xdata/images/hotel/max1024x768/841167377.jpg?k=6e76f042b8b2bc6a7039bcbef3d080d8b4545b4fed97849a4b90b436b5a3db64&o=", "5", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841167744.jpg?k=08eb06acf04fc443588b0f1d28f5536c9cff4fcc2ad0519d0b37decb57d37baf&o=", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841168151.jpg?k=01e93358bcccd0ea880aca3a9ef193b6d4b383e5cd246c268275900c7ddf9d6b&o="] },
  { id: 3, name: "King Room (Disability Access)", cover: "rooom", guests: 2, area: 28, featured: false,
    summary: "A king room with accessible facilities, including a lower bathroom sink and grab rails.",
    gallery: ["rooom", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841166359.jpg?k=51553a626694d8c80b8dc6cb68044d2170840e96847d1043516b133d8472bb83&o=", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841166090.jpg?k=4003251f3dc861555e260a33b04265a7d5f101e4a70f2ba16f201b4d3c391b33&o=", "tolet", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841166708.jpg?k=8ec271085a6a5350f94bbfa28a700f96a2069bcee1d5bf0fa7936bbf1207af0f&o="] },
  { id: 4, name: "Double Room (Disability Access, 2 Beds)", cover: "db1", guests: 2, area: 28, featured: false,
    summary: "An accessible room with two beds and easy-access facilities for a comfortable stay.",
    gallery: ["db1", "db2", "db3", "anotherside"] },
  { id: 5, name: "Double Room (Disability Access, 2 Beds)", cover: "doubleking", guests: 4, area: 28, featured: true,
    summary: "A larger accessible room with two beds, suited to families and small groups.",
    gallery: ["doubleking", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841167516.jpg?k=8d78ad6710025271ee2417f923c89b4804748b60db26a3a91caf02c8c26f4f20&o=", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841166708.jpg?k=8ec271085a6a5350f94bbfa28a700f96a2069bcee1d5bf0fa7936bbf1207af0f&o=", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841167386.jpg?k=012523779170de7a240f9884b6b14be1aaa784630dd5c65e1fd17557cc75afef&o=", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841167744.jpg?k=08eb06acf04fc443588b0f1d28f5536c9cff4fcc2ad0519d0b37decb57d37baf&o="] },
  { id: 6, name: "Double Room (2 Beds)", cover: "dba", guests: 4, area: 28, featured: true,
    summary: "A roomy double with two beds, perfect for families or groups travelling together.",
    gallery: ["dba", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841167781.jpg?k=9fe52a348aa2a1a44559f119297fcdca1f481cba702d185061c73acd5165e653&o=", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841167744.jpg?k=08eb06acf04fc443588b0f1d28f5536c9cff4fcc2ad0519d0b37decb57d37baf&o=", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841167339.jpg?k=ab469853dc26eba3c6ee846e7240d9708803f024c0b2237de539cb37c2848735&o=", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841166359.jpg?k=51553a626694d8c80b8dc6cb68044d2170840e96847d1043516b133d8472bb83&o="] },
  { id: 7, name: "Double Room (1 Bed)", cover: "6", guests: 2, area: 28, featured: true,
    summary: "A bright, comfortable room with one large bed and a handy work desk.",
    gallery: ["6", "4", "bathroom", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841166709.jpg?k=5561a1839f9f1315f6252e7474dd2e1e7da91c2cd204f53a81fb73a8b1f0561d&o="] },
  { id: 8, name: "Double Room (1 Bed)", cover: "db4", guests: 2, area: 28, featured: true,
    summary: "A quiet room with one bed, a work area and every essential for a restful stay.",
    gallery: ["db4", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841165719.jpg?k=cb3fed3b7a6b1345715589cc43a163c73854044fd23511eeb9f0e25abbf3f98d&o=", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841166090.jpg?k=4003251f3dc861555e260a33b04265a7d5f101e4a70f2ba16f201b4d3c391b33&o=", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841166359.jpg?k=51553a626694d8c80b8dc6cb68044d2170840e96847d1043516b133d8472bb83&o=", "https://cf.bstatic.com/xdata/images/hotel/max1024x768/841167339.jpg?k=ab469853dc26eba3c6ee846e7240d9708803f024c0b2237de539cb37c2848735&o="] },
]
