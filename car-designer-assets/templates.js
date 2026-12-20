const TEMPLATES = [
  {
    "id": "suv",
    "name": "Land Rover Defender",
    "short": "Defender",
    "category": "suv",
    "file": "suv-front-v2.webp",
    "quad": [
      [
        495,
        913.84
      ],
      [
        759,
        913.84
      ],
      [
        759,
        972.14
      ],
      [
        495,
        972.14
      ]
    ],
    "thumb": "suv-front-v2-thumb.webp",
    "mount": {
      "cx": 627,
      "cy": 942.99,
      "width": 264,
      "rise": 0,
      "height": 58.3,
      "shade": 0.13,
      "noAdapter": true
    },
    "calibration": {
      "plateAspect": "1200:265",
      "method": "bumper-plane",
      "verified": true
    }
  },
  {
    "id": "luxury",
    "name": "Range Rover",
    "short": "Range Rover",
    "category": "suv",
    "file": "luxury-front-v2.webp",
    "quad": [
      [
        483,
        862.375
      ],
      [
        783,
        862.375
      ],
      [
        783,
        928.625
      ],
      [
        483,
        928.625
      ]
    ],
    "thumb": "luxury-front-v2-thumb.webp",
    "mount": {
      "cx": 633,
      "cy": 895.5,
      "width": 300,
      "rise": 0,
      "height": 66.25,
      "shade": 0.07,
      "noAdapter": true
    },
    "calibration": {
      "plateAspect": "1200:265",
      "method": "bumper-plane",
      "verified": true
    }
  },
  {
    "id": "gclass",
    "name": "Mercedes-Benz G63",
    "short": "G-Class",
    "category": "suv",
    "file": "gclass-front-v2.webp",
    "quad": [
      [
        486,
        899.875
      ],
      [
        786,
        899.875
      ],
      [
        786,
        966.125
      ],
      [
        486,
        966.125
      ]
    ],
    "thumb": "gclass-front-v2-thumb.webp",
    "mount": {
      "cx": 636,
      "cy": 933,
      "width": 300,
      "rise": 0,
      "height": 66.25,
      "shade": 0.18,
      "noAdapter": true
    },
    "calibration": {
      "plateAspect": "1200:265",
      "method": "bumper-plane",
      "verified": true
    }
  },
  {
    "id": "landcruiser",
    "name": "Toyota Land Cruiser 300",
    "short": "Land Cruiser",
    "category": "suv",
    "file": "landcruiser-front-v3.webp",
    "quad": [
      [
        444,
        952.5875
      ],
      [
        810,
        952.5875
      ],
      [
        810,
        1033.4125
      ],
      [
        444,
        1033.4125
      ]
    ],
    "thumb": "landcruiser-front-v2-thumb.webp",
    "mount": {
      "cx": 627,
      "cy": 993,
      "width": 366,
      "rise": 0,
      "height": 80.825,
      "shade": 0.12,
      "noAdapter": true
    },
    "calibration": {
      "plateAspect": "1200:265",
      "method": "bumper-plane",
      "verified": true
    }
  },
  {
    "id": "wrangler",
    "name": "Jeep Wrangler Rubicon",
    "short": "Wrangler",
    "category": "suv",
    "file": "wrangler-front-v2.webp",
    "quad": [
      [
        462,
        917.5625
      ],
      [
        792,
        917.5625
      ],
      [
        792,
        990.4375
      ],
      [
        462,
        990.4375
      ]
    ],
    "thumb": "wrangler-front-v2-thumb.webp",
    "mount": {
      "cx": 627,
      "cy": 954,
      "width": 330,
      "rise": 0,
      "height": 72.875,
      "shade": 0.17,
      "noAdapter": true
    },
    "calibration": {
      "plateAspect": "1200:265",
      "method": "bumper-plane",
      "verified": true
    }
  },
  {
    "id": "porsche",
    "name": "Porsche 911 GT3",
    "short": "Porsche 911",
    "category": "sport",
    "file": "porsche-front-v2.webp",
    "quad": [
      [
        462,
        913.9
      ],
      [
        798,
        913.9
      ],
      [
        798,
        988.1
      ],
      [
        462,
        988.1
      ]
    ],
    "thumb": "porsche-front-v2-thumb.webp",
    "mount": {
      "cx": 630,
      "cy": 951,
      "width": 336,
      "rise": 0,
      "height": 74.2,
      "shade": 0.08,
      "noAdapter": true
    },
    "calibration": {
      "plateAspect": "1200:265",
      "method": "bumper-plane",
      "verified": true
    }
  },
  {
    "id": "ferrari",
    "name": "Ferrari Roma",
    "short": "Ferrari Roma",
    "category": "sport",
    "file": "ferrari-front-v2.webp",
    "quad": [
      [
        457.5,
        960.06875
      ],
      [
        796.5,
        960.06875
      ],
      [
        796.5,
        1034.93125
      ],
      [
        457.5,
        1034.93125
      ]
    ],
    "thumb": "ferrari-front-v2-thumb.webp",
    "mount": {
      "cx": 627,
      "cy": 997.5,
      "width": 339,
      "rise": 0,
      "height": 74.8625,
      "shade": 0.12,
      "noAdapter": true
    },
    "calibration": {
      "plateAspect": "1200:265",
      "method": "bumper-plane",
      "verified": true
    }
  },
  {
    "id": "mclaren",
    "name": "McLaren 720S",
    "short": "McLaren 720S",
    "category": "sport",
    "file": "mclaren-front-v2.webp",
    "quad": [
      [
        462,
        874.9
      ],
      [
        798,
        874.9
      ],
      [
        798,
        949.1
      ],
      [
        462,
        949.1
      ]
    ],
    "thumb": "mclaren-front-v2-thumb.webp",
    "mount": {
      "cx": 630,
      "cy": 912,
      "width": 336,
      "rise": 0,
      "height": 74.2,
      "shade": 0.15,
      "noAdapter": true
    },
    "calibration": {
      "plateAspect": "1200:265",
      "method": "bumper-plane",
      "verified": true
    }
  },
  {
    "id": "lambo",
    "name": "Lamborghini Huracán",
    "short": "Lamborghini",
    "category": "sport",
    "file": "lambo-front-v2.webp",
    "quad": [
      [
        462,
        910.9
      ],
      [
        798,
        910.9
      ],
      [
        798,
        985.1
      ],
      [
        462,
        985.1
      ]
    ],
    "thumb": "lambo-front-v2-thumb.webp",
    "mount": {
      "cx": 630,
      "cy": 948,
      "width": 336,
      "rise": 0,
      "height": 74.2,
      "shade": 0.17,
      "noAdapter": true
    },
    "calibration": {
      "plateAspect": "1200:265",
      "method": "bumper-plane",
      "verified": true
    }
  },
  {
    "id": "gtr",
    "name": "Nissan GT-R",
    "short": "Nissan GT-R",
    "category": "sport",
    "file": "gtr-front-v2.webp",
    "quad": [
      [
        453,
        875.9125
      ],
      [
        807,
        875.9125
      ],
      [
        807,
        954.0875
      ],
      [
        453,
        954.0875
      ]
    ],
    "thumb": "gtr-front-v2-thumb.webp",
    "mount": {
      "cx": 630,
      "cy": 915,
      "width": 354,
      "rise": 0,
      "height": 78.175,
      "shade": 0.2,
      "noAdapter": true
    },
    "calibration": {
      "plateAspect": "1200:265",
      "method": "bumper-plane",
      "verified": true
    }
  },
  {
    "id": "rolls",
    "name": "Rolls-Royce Ghost",
    "short": "Rolls-Royce",
    "category": "luxury",
    "file": "rolls-front-v2.webp",
    "quad": [
      [
        460.5,
        901.56875
      ],
      [
        799.5,
        901.56875
      ],
      [
        799.5,
        976.43125
      ],
      [
        460.5,
        976.43125
      ]
    ],
    "thumb": "rolls-front-v2-thumb.webp",
    "mount": {
      "cx": 630,
      "cy": 939,
      "width": 339,
      "rise": 0,
      "height": 74.8625,
      "shade": 0.11,
      "noAdapter": true
    },
    "calibration": {
      "plateAspect": "1200:265",
      "method": "bumper-plane",
      "verified": true
    }
  },
  {
    "id": "bentley",
    "name": "Bentley Flying Spur",
    "short": "Bentley",
    "category": "luxury",
    "file": "bentley-front-v2.webp",
    "quad": [
      [
        465,
        930.225
      ],
      [
        789,
        930.225
      ],
      [
        789,
        1001.775
      ],
      [
        465,
        1001.775
      ]
    ],
    "thumb": "bentley-front-v2-thumb.webp",
    "mount": {
      "cx": 627,
      "cy": 966,
      "width": 324,
      "rise": 0,
      "height": 71.55,
      "shade": 0.16,
      "noAdapter": true
    },
    "calibration": {
      "plateAspect": "1200:265",
      "method": "bumper-plane",
      "verified": true
    }
  },
  {
    "id": "sclass",
    "name": "Mercedes-Benz S-Class",
    "short": "S-Class",
    "category": "luxury",
    "file": "sclass-front-v2.webp",
    "quad": [
      [
        451.5,
        939.90625
      ],
      [
        796.5,
        939.90625
      ],
      [
        796.5,
        1016.09375
      ],
      [
        451.5,
        1016.09375
      ]
    ],
    "thumb": "sclass-front-v2-thumb.webp",
    "mount": {
      "cx": 624,
      "cy": 978,
      "width": 345,
      "rise": 0,
      "height": 76.1875,
      "shade": 0.18,
      "noAdapter": true
    },
    "calibration": {
      "plateAspect": "1200:265",
      "method": "bumper-plane",
      "verified": true
    }
  },
  {
    "id": "bmw",
    "name": "BMW 7 Series",
    "short": "BMW 7 Series",
    "category": "luxury",
    "file": "bmw-front-v2.webp",
    "quad": [
      [
        462,
        982.9
      ],
      [
        798,
        982.9
      ],
      [
        798,
        1057.1
      ],
      [
        462,
        1057.1
      ]
    ],
    "thumb": "bmw-front-v2-thumb.webp",
    "mount": {
      "cx": 630,
      "cy": 1020,
      "width": 336,
      "rise": 0,
      "height": 74.2,
      "shade": 0.13,
      "noAdapter": true
    },
    "calibration": {
      "plateAspect": "1200:265",
      "method": "bumper-plane",
      "verified": true
    }
  },
  {
    "id": "audi",
    "name": "Audi A8",
    "short": "Audi A8",
    "category": "luxury",
    "file": "audi-front-v2.webp",
    "quad": [
      [
        463.5,
        898.56875
      ],
      [
        802.5,
        898.56875
      ],
      [
        802.5,
        973.43125
      ],
      [
        463.5,
        973.43125
      ]
    ],
    "thumb": "audi-front-v2-thumb.webp",
    "mount": {
      "cx": 633,
      "cy": 936,
      "width": 339,
      "rise": 0,
      "height": 74.8625,
      "shade": 0.12,
      "noAdapter": true
    },
    "calibration": {
      "plateAspect": "1200:265",
      "method": "bumper-plane",
      "verified": true
    }
  }
];