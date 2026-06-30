export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  department: "apparel" | "kids" | "tech" | "vip" | "reserve";
  category: string;
  features?: string[];
}

export const PRODUCTS: Product[] = [
  // ==========================================
  // APPAREL (30 Products: 20 Original + 10 Kids Clothes)
  // ==========================================
  {
    id: "app-1",
    name: "Editorial Cashmere Overcoat",
    price: 1850,
    description: "Hand-woven premium Mongolian cashmere overcoat with a relaxed silhouette and structured shoulder line.",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Outerwear",
    features: ["100% Cashmere", "Hand-stitched seams", "Satin cupro lining"]
  },
  {
    id: "app-2",
    name: "Silk Editorial Trench Coat",
    price: 2200,
    description: "Flowing double-breasted silk-gabardine trench coat featuring adjustable waist-cinch and storm flap detail.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Outerwear",
    features: ["Water-repellent silk gabardine", "Horn buttons", "Adjustable cuffs"]
  },
  {
    id: "app-3",
    name: "Structured Tailored Trouser",
    price: 650,
    description: "High-waisted wool trouser with pressed creases and clean tab closure for structural fashion statement.",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Pants",
    features: ["100% Virgin Wool", "Adjustable side tabs", "Split waistband"]
  },
  {
    id: "app-4",
    name: "Asymmetrical Silk Evening Dress",
    price: 1450,
    description: "Bias-cut heavy silk charmeuse dress featuring cowl neck drape and dramatic open back.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Dresses",
    features: ["100% Silk Charmeuse", "Bias-cut for fluid drape", "Concealed side zipper"]
  },
  {
    id: "app-5",
    name: "Structured Double-Breasted Blazer",
    price: 1100,
    description: "Tailored blazer with sharp peak lapels and structured padded shoulders.",
    image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Blazers",
    features: ["Italian Wool Blend", "Structured padded shoulders", "Real horn buttons"]
  },
  {
    id: "app-6",
    name: "Minimalist Merino Wool Knit",
    price: 420,
    description: "Fine gauge knit sweater in extrafine merino wool, featuring double-rib collar.",
    image: "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Knitwear",
    features: ["100% Extrafine Merino Wool", "Super-soft texture", "Ribbed edges"]
  },
  {
    id: "app-7",
    name: "Heavyweight Organic Cotton Hoodie",
    price: 350,
    description: "Loopback organic cotton French terry hoodie, cut in an oversized boxy shape.",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Casual",
    features: ["500gsm French Terry", "Oversized silhouette", "No-drawstring design"]
  },
  {
    id: "app-8",
    name: "Cropped Leather Moto Jacket",
    price: 1950,
    description: "Supple lambskin leather jacket with asymmetrical silver hardware zippers.",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Outerwear",
    features: ["Premium lambskin leather", "Satin lining", "Polished silver zippers"]
  },
  {
    id: "app-9",
    name: "Pleated Editorial Midi Skirt",
    price: 580,
    description: "Sharp knife-pleated midi skirt in lightweight technical crepe fabric.",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Skirts",
    features: ["Technical crepe", "Sharp knife pleats", "Concealed side zipper"]
  },
  {
    id: "app-10",
    name: "Oversized Poplin Button-Down",
    price: 290,
    description: "Crisp cotton poplin shirt with elongated cuffs and dropped shoulders.",
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Shirts",
    features: ["100% Organic Cotton Poplin", "Mother-of-pearl buttons", "Curved hem"]
  },
  {
    id: "app-11",
    name: "Technical Fabric Utility Pant",
    price: 490,
    description: "Water-repellent technical nylon pants featuring dynamic pocket layout and darting details.",
    image: "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Pants",
    features: ["Technical water-repellent nylon", "Articulated knees", "Adjustable hems"]
  },
  {
    id: "app-12",
    name: "Fine Knit Silk Turtleneck",
    price: 480,
    description: "Semisheer fine-knit turtleneck crafted from premium mulberry silk yarn.",
    image: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Knitwear",
    features: ["100% Mulberry Silk", "Extremely fine gauge", "Double neck collar"]
  },
  {
    id: "app-13",
    name: "Textured Tweed Editorial Jacket",
    price: 1350,
    description: "Boxy collarless jacket crafted from textured monochromatic bouclé tweed.",
    image: "https://images.unsplash.com/photo-1608234807905-446585f3b619?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Outerwear",
    features: ["Monochrome bouclé tweed", "Collarless boxy cut", "Fringed trims"]
  },
  {
    id: "app-14",
    name: "Tailored Wool Vest",
    price: 390,
    description: "Button-up wool vest featuring a satin back pane and adjustable buckle cinch.",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Vests",
    features: ["100% Virgin Wool", "Adjustable satin back cinch", "Concealed button placket"]
  },
  {
    id: "app-15",
    name: "Bias-Cut Satin Slip Dress",
    price: 890,
    description: "Floor-length fluid satin slip dress, bias-cut for an effortless body contours drape.",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Dresses",
    features: ["Fluid heavy satin", "Bias-cut drape", "Delicate adjustable straps"]
  },
  {
    id: "app-16",
    name: "Draped Linen Coat",
    price: 750,
    description: "Unstructured linen-canvas duster coat, featuring long drape panels and belt ties.",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Outerwear",
    features: ["100% Premium Belgian Linen", "Unstructured construction", "Self-tie sash belt"]
  },
  {
    id: "app-17",
    name: "Hand-Knit Alpaca Cardigan",
    price: 950,
    description: "Chunky cable-knit cardigan in undyed natural baby alpaca wool.",
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Knitwear",
    features: ["100% Baby Alpaca Wool", "Chunky hand-knit cables", "Horn button details"]
  },
  {
    id: "app-18",
    name: "Minimalist Gabardine Suit Blazer",
    price: 1250,
    description: "Single-breasted suit blazer in structured gabardine, featuring hidden snap closure.",
    image: "https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Blazers",
    features: ["Structured gabardine", "Hidden metallic snaps", "Viscose lining"]
  },
  {
    id: "app-19",
    name: "Premium Denim Straight-Leg Pant",
    price: 320,
    description: "Raw Japanese selvedge denim straight-leg jeans with clean stitching lines.",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Pants",
    features: ["13oz Japanese Selvedge Denim", "Button fly", "Silver metal rivets"]
  },
  {
    id: "app-20",
    name: "Editorial Velvet Evening Gown",
    price: 1800,
    description: "High-neck fluid silk velvet evening dress featuring a dramatic trailing hemline.",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Dresses",
    features: ["Mulberry silk velvet", "Elegant high-neckline", "Slight train detail"]
  },
  // --- Kids Clothes inside Apparel ---
  {
    id: "app-k1",
    name: "Enfant Belgian Linen Dungarees",
    price: 190,
    description: "Kids' relaxed-fit linen dungarees featuring button straps and detailed front pouch pockets.",
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Enfant",
    features: ["100% Organic Belgian Linen", "Adjustable strap buttons", "Unisex children's styling"]
  },
  {
    id: "app-k2",
    name: "Enfant Extrafine Merino Cardigan",
    price: 240,
    description: "A super-soft kids' knit cardigan button-up made of extrafine merino wool yarn.",
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Enfant",
    features: ["100% Extrafine Merino Wool", "Wooden front buttons", "Soft ribbed borders"]
  },
  {
    id: "app-k3",
    name: "Enfant Organic Cotton Romper",
    price: 120,
    description: "Minimalist cotton knit romper featuring dynamic cross back snap closures.",
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Enfant",
    features: ["GOTS certified organic cotton", "Bottom metallic snaps", "Elasticated leg cuffs"]
  },
  {
    id: "app-k4",
    name: "Enfant Cashmere Bonnet & Booties",
    price: 290,
    description: "Matching baby bonnet cap and tie booties set hand-knit from raw cashmere fibers.",
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Enfant",
    features: ["100% Pure Mongolian Cashmere", "Self-tie chin strap", "Ribbed ankle folds"]
  },
  {
    id: "app-k5",
    name: "Enfant Structured Wool Pea Coat",
    price: 490,
    description: "Kids' tailored double-breasted pea coat in dense navy melton wool.",
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Enfant",
    features: ["Melton wool blend", "Anchor-embossed buttons", "Satin cupro lining"]
  },
  {
    id: "app-k6",
    name: "Enfant Silk Bowtie & Suspender Set",
    price: 95,
    description: "Pre-tied silk-satin bowtie paired with adjustable elastic straps with leather clasp details.",
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Enfant",
    features: ["100% Silk satin bowtie", "Adjustable elastic braces", "Polished steel clips"]
  },
  {
    id: "app-k7",
    name: "Enfant Pleated Smock Dress",
    price: 220,
    description: "A-line smock dress for children featuring pleated bib bodice details and puff sleeve trims.",
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Enfant",
    features: ["Cotton linen crepe blend", "Elastic puff sleeves", "Concealed back buttons"]
  },
  {
    id: "app-k8",
    name: "Enfant Raw Denim Overalls",
    price: 180,
    description: "Sturdy raw Japanese denim overalls styled with signature orange contrast seams.",
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Enfant",
    features: ["11oz Selvedge Denim", "Brass slider buckles", "Multiple utility pockets"]
  },
  {
    id: "app-k9",
    name: "Enfant Velvet Holiday Dress",
    price: 320,
    description: "Classic deep velvet dress styled with structured white cotton lace Peter Pan collar.",
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Enfant",
    features: ["Plush cotton velvet upper", "Cotton lace collar", "Satin bow belt cinch"]
  },
  {
    id: "app-k10",
    name: "Enfant Hand-Stitched Leather Sandal",
    price: 140,
    description: "Classic cross-strap leather sandals for kids featuring soft flexible crepe rubber soles.",
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop",
    department: "apparel",
    category: "Enfant",
    features: ["Full-grain vachetta leather", "Crepe anti-slip outsoles", "Adjustable brass buckles"]
  },

  // ===============================================
  // KIDS' UNIVERSE (24 Products)
  // ===============================================
  {
    id: "kids-1",
    name: "Geometric Hardwood Blocks Set",
    price: 240,
    description: "Hand-finished walnut, maple, and cherry hardwood blocks featuring architectural geometric shapes.",
    image: "https://images.unsplash.com/photo-1515488042361-404e9250afef?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Toys",
    features: ["Sustainably sourced timber", "Non-toxic natural wax finish", "Includes linen storage pouch"]
  },
  {
    id: "kids-2",
    name: "Leather Bound Sketchbook & Pencil Kit",
    price: 180,
    description: "Premium vegetable-tanned leather sketchbook sleeve paired with graphite sketching pencils.",
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Stationery",
    features: ["Refillable design", "300gsm acid-free watercolor paper", "Brass clasp mechanism"]
  },
  {
    id: "kids-3",
    name: "Solid Oak Origami Crane Sculpture",
    price: 320,
    description: "Minimalist oak toy block crafted to replicate complex folded paper geometries.",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Toys",
    features: ["Solid European Oak", "Artisan carved", "Heritage collectable item"]
  },
  {
    id: "kids-4",
    name: "Premium Beechwood Rocking Horse",
    price: 450,
    description: "A heritage solid beechwood rocking horse with minimal geometric saddle styling.",
    image: "https://images.unsplash.com/photo-1559251606-c623743a6d76?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Toys",
    features: ["Solid Beechwood", "Natural leather handles", "Curved anti-tip runners"]
  },
  {
    id: "kids-5",
    name: "Hand-Knitted Organic Cotton Doll",
    price: 95,
    description: "Artisan-knitted linen stuffed doll with minimal facial features and knit outfits.",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Toys",
    features: ["GOTS certified organic cotton", "Hypoallergenic wool filling", "Machine washable"]
  },
  {
    id: "kids-6",
    name: "Brass Compass & Map Drawing Set",
    price: 150,
    description: "A heavy brass technical compass set in a wooden walnut storage display case.",
    image: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Stationery",
    features: ["Polished solid brass", "Precision gear track", "Velvet-lined case"]
  },
  {
    id: "kids-7",
    name: "Hardwood Abacus Calculator",
    price: 130,
    description: "An elegant black walnut abacus calculator with polished brass rails and rings.",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Toys",
    features: ["Black walnut frame", "Polished brass rods", "Anti-scratch felt base"]
  },
  {
    id: "kids-8",
    name: "Wooden Architectural Building Arch",
    price: 210,
    description: "Architectural nesting arch set crafted from natural maple and cherry wood blocks.",
    image: "https://images.unsplash.com/photo-1515488042361-404e9250afef?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Toys",
    features: ["Natural cherry & maple", "Self-standing arch model", "Hand-sanded finishing"]
  },
  {
    id: "kids-9",
    name: "Heavy Brass Sharpener & Graphite Set",
    price: 110,
    description: "A machined circular brass dual-diameter pencil sharpener with premium artist pencils.",
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Stationery",
    features: ["Machined brass block", "Swedish steel blades", "10-pencil artist set"]
  },
  {
    id: "kids-10",
    name: "Porcelain Watercolor Mixing Palette",
    price: 85,
    description: "Heavy white porcelain mixing palette with 12 circular paint wells and central deck.",
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Stationery",
    features: ["High-fire glazed porcelain", "Easy-wash surfaces", "Heavier weighted base"]
  },
  {
    id: "kids-11",
    name: "Premium Linen Toy Storage Trunk",
    price: 280,
    description: "Heavy woven Belgian linen canvas trunk reinforced with matching solid oak frame support.",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Toys",
    features: ["Heavy organic linen canvas", "Solid oak wood handles", "Soft-closing brass hinges"]
  },
  {
    id: "kids-12",
    name: "Maple Wood Pull-Toy Caravan",
    price: 165,
    description: "A minimal modular maple caravan toy featuring interlocking magnetic vehicles.",
    image: "https://images.unsplash.com/photo-1515488042361-404e9250afef?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Toys",
    features: ["Solid maple wood", "Concealed neodymium magnets", "Soft cotton pull cord"]
  },
  {
    id: "kids-13",
    name: "Walnut Wood Perpetual Calendar",
    price: 145,
    description: "Geometric wooden blocks setup for month, date, and weekday manual calendars.",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Toys",
    features: ["Solid black walnut blocks", "Engraved typography face", "Felt bottom base"]
  },
  {
    id: "kids-14",
    name: "Hardwood Kaleidoscopic Viewer",
    price: 98,
    description: "Cherry wood optical scope with modular rotating prism heads and bead selection.",
    image: "https://images.unsplash.com/photo-1515488042361-404e9250afef?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Toys",
    features: ["Solid cherry wood shell", "Premium optical glass prism", "Includes bag of loose gems"]
  },
  {
    id: "kids-15",
    name: "Cotton Canvas Play Teepee",
    price: 340,
    description: "Heavyweight undyed cotton canvas teepee shelter with interlocking birch poles.",
    image: "https://images.unsplash.com/photo-1515488042361-404e9250afef?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Toys",
    features: ["10oz undyed cotton canvas", "Solid birch wood poles", "Includes carry strap bag"]
  },
  {
    id: "kids-16",
    name: "Wooden Alphabet Nesting Blocks",
    price: 120,
    description: "Nesting cube boxes featuring artisan engraved letters and matching illustrations.",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Toys",
    features: ["5 nesting wooden boxes", "Artisan engraved letters", "Non-toxic paint finishes"]
  },
  {
    id: "kids-17",
    name: "Leather Pen Case & Ink Set",
    price: 195,
    description: "Vachetta leather zipped writing case containing a glass dip pen and premium black ink.",
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Stationery",
    features: ["Vachetta leather case", "Glass spiral dip pen", "50ml pigmented black ink"]
  },
  {
    id: "kids-18",
    name: "Solid Cherry Wood Spinning Tops",
    price: 75,
    description: "Set of three precision-balanced spinning tops turned from premium cherry wood blocks.",
    image: "https://images.unsplash.com/photo-1515488042361-404e9250afef?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Toys",
    features: ["Solid turned cherry wood", "Precision center balancing", "Natural shellac coating"]
  },
  {
    id: "kids-19",
    name: "Geometric Sand Timer Glass",
    price: 115,
    description: "Minimalist hand-blown borosilicate glass hour timer containing black iron sand granules.",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Stationery",
    features: ["Borosilicate glass tube", "Black magnetic iron sand", "Solid oak stand base"]
  },
  {
    id: "kids-20",
    name: "Premium Recycled Paper Notebooks",
    price: 65,
    description: "Pack of 3 gridded softcover notebooks crafted from heavyweight cotton rag paper.",
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Stationery",
    features: ["100% recycled cotton fiber", "Linen sewn book bindings", "Grid grid layout pages"]
  },
  {
    id: "kids-21",
    name: "Wooden Tangram Puzzle Set",
    price: 90,
    description: "Solid geometric triangle and square block puzzle inside matching wood tray layout.",
    image: "https://images.unsplash.com/photo-1515488042361-404e9250afef?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Toys",
    features: ["7 solid wood blocks", "Minimal oil wax seal", "Cherry wood slide-lid box"]
  },
  {
    id: "kids-22",
    name: "Timber Dollhouse Furniture Set",
    price: 140,
    description: "Architectural miniature wood chairs, table, and bed blocks with clean Scandinavian cuts.",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Toys",
    features: ["10-piece furniture set", "Solid birch wood cuts", "Minimalist aesthetic line"]
  },
  {
    id: "kids-23",
    name: "Hardwood Toy Tool Chest",
    price: 260,
    description: "A compact toy tool storage box with mock wood hammer, wrench, screwdriver, and bolts.",
    image: "https://images.unsplash.com/photo-1515488042361-404e9250afef?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Toys",
    features: ["Solid beech & walnut woods", "Modular bolt holes frame", "Sturdy carry handle box"]
  },
  {
    id: "kids-24",
    name: "Linen Apron & Brush Art Set",
    price: 125,
    description: "Premium washed linen craft apron paired with 5 natural hair painting brushes.",
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=600&auto=format&fit=crop",
    department: "kids",
    category: "Stationery",
    features: ["100% Belgian flax linen", "Dual front utility pockets", "Natural hog hair brushes"]
  },

  // ============================================
  // PREMIUM TECH (14 Products)
  // ============================================
  {
    id: "tech-1",
    name: "Machined Space Grey Laptop Dock",
    price: 290,
    description: "Billet-aluminum vertical stand designed to maximize airflow for macOS/iOS desktop setups.",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=600&auto=format&fit=crop",
    department: "tech",
    category: "Accessories",
    features: ["CNC-milled aerospace aluminum", "Silicone interior protection", "Heatsink dissipation design"]
  },
  {
    id: "tech-2",
    name: "Carbon Fiber MagSafe Charging Hub",
    price: 180,
    description: "High-speed multi-device wireless charger crafted from matte-weave aerospace carbon fiber.",
    image: "https://images.unsplash.com/photo-1622445262465-2481c4574875?q=80&w=600&auto=format&fit=crop",
    department: "tech",
    category: "Chargers",
    features: ["15W MagSafe certified", "Charges iPhone, Apple Watch & AirPods", "Non-slip weighted base"]
  },
  {
    id: "tech-3",
    name: "Anodized Aluminum Desk Organizer",
    price: 210,
    description: "Heavy bead-blasted aluminum organizer trays with dynamic magnetic modular alignments.",
    image: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?q=80&w=600&auto=format&fit=crop",
    department: "tech",
    category: "Workspace",
    features: ["Modular magnetic snapping", "Micro-suction pads on feet", "Matches iOS color palettes"]
  },
  {
    id: "tech-4",
    name: "Machined Aluminum Keyboard Housing",
    price: 450,
    description: "Bead-blasted CNC machined 65% keyboard case featuring brass weight plate insert.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=600&auto=format&fit=crop",
    department: "tech",
    category: "Accessories",
    features: ["CNC machined 6063 aluminum", "Mirror polished brass weight", "Gasket mount design"]
  },
  {
    id: "tech-5",
    name: "Carbon Fiber iPhone Shell",
    price: 90,
    description: "Real aramid fiber protective phone case with a matte scratch-resistant tactile grip.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600&auto=format&fit=crop",
    department: "tech",
    category: "Accessories",
    features: ["100% Real Aramid Fiber", "0.6mm ultra-thin frame", "MagSafe charging compatible"]
  },
  {
    id: "tech-6",
    name: "Aluminum MagSafe Desk Stand",
    price: 120,
    description: "Heavy metal weighted MagSafe charging desk stand with ball-head rotatable mount.",
    image: "https://images.unsplash.com/photo-1622445262465-2481c4574875?q=80&w=600&auto=format&fit=crop",
    department: "tech",
    category: "Workspace",
    features: ["Bead-blasted solid aluminum", "Adjustable 360 rotation tilt", "Weighted rubberized foot"]
  },
  {
    id: "tech-7",
    name: "Matte Black Mechanical Keycaps",
    price: 140,
    description: "PBT doubleshot mechanical keycaps set, featuring clean minimalist key symbols.",
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=600&auto=format&fit=crop",
    department: "tech",
    category: "Accessories",
    features: ["Thick PBT doubleshot plastic", "Clean modern legends", "Fits standard MX stems"]
  },
  {
    id: "tech-8",
    name: "CNC-Milled Aluminum USB-C Hub",
    price: 165,
    description: "Sleek hub featuring HDMI, USB-A, SD slot, and 100W Power Delivery charger feed.",
    image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?q=80&w=600&auto=format&fit=crop",
    department: "tech",
    category: "Accessories",
    features: ["Aerospace grade aluminum casing", "Gold-plated connector pins", "10Gbps transfer speed"]
  },
  {
    id: "tech-9",
    name: "Titanium Apple Watch Link Band",
    price: 240,
    description: "Grade 2 titanium band with custom magnetic butterfly clasp mechanism.",
    image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?q=80&w=600&auto=format&fit=crop",
    department: "tech",
    category: "Accessories",
    features: ["Grade 2 Titanium link panels", "Magnetic butterfly clasp", "Includes size adjustments tool"]
  },
  {
    id: "tech-10",
    name: "Carbon Fiber Desk Blotter Pad",
    price: 190,
    description: "Large desk protection mat layered with structured matte-weave carbon fibers.",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=600&auto=format&fit=crop",
    department: "tech",
    category: "Workspace",
    features: ["Matte carbon fiber face surface", "Natural rubber backing mat", "Stitched border lines"]
  },
  {
    id: "tech-11",
    name: "Billet Aluminum Headphone Stand",
    price: 175,
    description: "Heavy solid-milled aluminum stand featuring leather padded arched cradle rest.",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=600&auto=format&fit=crop",
    department: "tech",
    category: "Accessories",
    features: ["CNC-milled solid aluminum stand", "Premium leather padded rest", "Weighted non-slip base pad"]
  },
  {
    id: "tech-12",
    name: "Minimalist LED Ambient Light Bar",
    price: 155,
    description: "Monitor screen mounting bar with machined control dial dial and temperature modes.",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=600&auto=format&fit=crop",
    department: "tech",
    category: "Workspace",
    features: ["Asymmetrical light projection", "CNC-milled remote control dial", "Adjustable warm-to-cold index"]
  },
  {
    id: "tech-13",
    name: "CNC Aluminum Desk Cable Clip",
    price: 75,
    description: "Heavy modular cable guides machined from single block aircraft aluminum.",
    image: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?q=80&w=600&auto=format&fit=crop",
    department: "tech",
    category: "Workspace",
    features: ["Solid CNC aluminum block", "Heavy weighted desk stay", "Magnetic snaps lid plate"]
  },
  {
    id: "tech-14",
    name: "Anodized Aluminum Travel Wallet",
    price: 110,
    description: "Minimal RFID-blocking cash and card holder clip turned from solid aluminum panels.",
    image: "https://images.unsplash.com/photo-1622445262465-2481c4574875?q=80&w=600&auto=format&fit=crop",
    department: "tech",
    category: "Accessories",
    features: ["RFID protection plates", "Holds up to 12 cards", "Integrated spring money clip"]
  },

  // ==================================================
  // VIP FOOTWEAR (32 Products)
  // ==================================================
  {
    id: "vip-1",
    name: "Editorial Patent Leather Heel",
    price: 920,
    description: "Patent calfskin pump featuring a structured architectural square heel and fine ankle strap buckle.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Heels",
    features: ["Patent calfskin leather", "90mm architectural heel", "Made in Italy"]
  },
  {
    id: "vip-2",
    name: "Gold-Leaf Strappy Stiletto",
    price: 1350,
    description: "Metallic leather evening stiletto heels adorned with hand-applied 24k gold leaf foil accents.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Heels",
    features: ["24k Gold leaf gilding", "105mm stiletto heel", "Handcrafted in Florence"]
  },
  {
    id: "vip-3",
    name: "Suede Editorial Knee Boot",
    price: 1650,
    description: "Supple kid suede knee-high boot with a relaxed shaft and block wooden cylinder heel.",
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Boots",
    features: ["Kid suede leather", "Carved walnut block heel", "Pull-on style shaft"]
  },
  {
    id: "vip-4",
    name: "Bespoke Calfskin Oxford",
    price: 1100,
    description: "Wholecut oxford shoes crafted from a single piece of premium French calfskin, hand-dyed finish.",
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Mens Shoes",
    features: ["French full-grain calfskin", "Goodyear welted sole", "Hand-burnished finish"]
  },
  {
    id: "vip-5",
    name: "Structured Square-Toe Mule",
    price: 780,
    description: "Minimalist slip-on mule featuring a structured chisel-toe and low architectural kitten block.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Heels",
    features: ["Soft nappa leather", "Chiseled square-toe shape", "45mm kitten block heel"]
  },
  {
    id: "vip-6",
    name: "Croco Leather Chelsea Boot",
    price: 1250,
    description: "Crocodile-embossed calfskin Chelsea boots with elasticated side gussets and pull tabs.",
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Boots",
    features: ["Croco-embossed calfskin", "Double stitching lines", "Vibram rubber outsoles"]
  },
  {
    id: "vip-7",
    name: "Minimalist Matte Black Sneaker",
    price: 490,
    description: "Low-top luxury sneakers in matte-finish full-grain leather, featuring a stitch-reinforced sole.",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Sneakers",
    features: ["Matte full-grain leather", "Margom Italian rubber soles", "Leather lining & footbed"]
  },
  {
    id: "vip-8",
    name: "Velvet Ankle-Strap Sandal",
    price: 850,
    description: "Plush silk velvet sandal featuring a block platform sole and delicate rhinestone-buckled strap.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Heels",
    features: ["Silk velvet upper", "30mm platform, 110mm heel", "Rhinestone hardware buckle"]
  },
  {
    id: "vip-9",
    name: "Monochromatic Knit Trainer",
    price: 520,
    description: "High-top trainer sock sneaker utilizing structured recycled yarn weave and elastic collar.",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Sneakers",
    features: ["3D Knit recycled yarn", "Memory foam composite sole", "Unisex ergonomic fit"]
  },
  {
    id: "vip-10",
    name: "Hand-Carved Wooden Wedge",
    price: 950,
    description: "Leather strap sandal featuring a sculptural wedge heel carved from single-piece mahogany.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Heels",
    features: ["Mahogany wood wedge base", "Vegetable-tanned leather straps", "Solid brass studs"]
  },
  {
    id: "vip-11",
    name: "Pointed-Toe Satin Slingback",
    price: 880,
    description: "Pointed-toe slingback pump in lustrous silk-satin, decorated with a clean geometric bow detail.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Heels",
    features: ["Lustrous silk satin", "Elasticated slingback strap", "Pointed toe profile"]
  },
  {
    id: "vip-12",
    name: "Aluminum Heel Sandal",
    price: 1450,
    description: "Strappy leather sandal supported by an anodized aerospace-grade aluminum column heel.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Heels",
    features: ["Anodized aluminum heel", "Nappa leather straps", "Square toe layout base"]
  },
  {
    id: "vip-13",
    name: "Shearling-Lined Winter Boot",
    price: 1100,
    description: "Rugged oiled leather ankle boot lined with thick natural sheep shearling insulation.",
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Boots",
    features: ["Waterproof oiled leather", "100% Sheep shearling lining", "Lugged rubber soles"]
  },
  {
    id: "vip-14",
    name: "Hand-Patinated Leather Loafers",
    price: 980,
    description: "Classic slip-on loafers in full-grain calfskin, finished with deep dual-tone patinas.",
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Mens Shoes",
    features: ["Full-grain calfskin", "Blake stitch construction", "Hand-painted leather outsole"]
  },
  {
    id: "vip-15",
    name: "Sculptural Platform Boot",
    price: 1400,
    description: "Heel boot featuring a heavy solid platform base and high tight calf-contouring shaft.",
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Boots",
    features: ["Calfskin leather upper", "50mm platform, 120mm block", "Side zip fastening closure"]
  },
  {
    id: "vip-16",
    name: "Metallic Silver Leather D'Orsay",
    price: 890,
    description: "Two-piece D'Orsay flat in mirror-shine metallic calfskin, with structured pointed toe.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Heels",
    features: ["Mirror metallic leather", "Cut-out D'Orsay profile", "Leather sole base"]
  },
  {
    id: "vip-17",
    name: "Studded Leather Moto Boot",
    price: 1280,
    description: "Heavy leather combat boot lined with miniature circular studs along stitching panels.",
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Boots",
    features: ["Full-grain pebbled leather", "Micro brass studs trims", "Lace-up front with zip side"]
  },
  {
    id: "vip-18",
    name: "Minimalist Calfskin Slide",
    price: 390,
    description: "Unisex slip-on slides featuring a wide cross-strap leather band and molded footbed.",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Mens Shoes",
    features: ["Vegetable-tanned leather", "Molded cork-latex footbed", "EVA lightweight outsoles"]
  },
  {
    id: "vip-19",
    name: "Woven Leather Summer Loafer",
    price: 820,
    description: "Intricately hand-woven leather loafers designed for hot weather breathability and flex.",
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Mens Shoes",
    features: ["Interlocking leather braids", "Super-soft unstructured heel", "Leather lining cushions"]
  },
  {
    id: "vip-20",
    name: "Crystal-Embellished Evening Pump",
    price: 1600,
    description: "Lustrous mesh stiletto pumps covered in hand-set glass crystal clusters.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Heels",
    features: ["Satin mesh overlays", "Hundreds of glass crystals", "100mm slim stiletto heel"]
  },
  {
    id: "vip-21",
    name: "Calfskin Double Monk Strap",
    price: 990,
    description: "Classic dress shoes with double brass buckles and straight toe-cap stitching.",
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Mens Shoes",
    features: ["Premium Italian calfskin", "Polished brass buckles", "Goodyear welt structure"]
  },
  {
    id: "vip-22",
    name: "Sculptural Lucite Heel",
    price: 1200,
    description: "Transparent vinyl straps resting on a clear cylindrical geometric plexiglass block.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Heels",
    features: ["Clear plexiglass block", "Hypoallergenic vinyl straps", "Padded leather insole"]
  },
  {
    id: "vip-23",
    name: "Matte Leather High-Top Sneaker",
    price: 580,
    description: "Padded collar high-top sneaker built from structured grain calfskin with minimal markings.",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Sneakers",
    features: ["Grain calfskin panels", "Padded ankle support collar", "Vulcanized rubber soles"]
  },
  {
    id: "vip-24",
    name: "Premium Suede Driving Moccasin",
    price: 650,
    description: "Classic driving moccasins in ultra-soft suede leather, featuring iconic pebbled rubber soles.",
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Mens Shoes",
    features: ["Extrafine calf suede", "Pebbled rubber driving soles", "Hand-stitched moc toe"]
  },
  {
    id: "vip-25",
    name: "Embroidered Silk Slippers",
    price: 490,
    description: "Lounge slippers in pure mulberry silk, hand-embroidered with classic floral details.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Mens Shoes",
    features: ["100% Mulberry silk upper", "Quilted satin lining", "Soft leather slip-on sole"]
  },
  {
    id: "vip-26",
    name: "Distressed Canvas Utility Boot",
    price: 850,
    description: "High-top utility boots mixing distressed wax-canvas panels and heavy leather overlays.",
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Boots",
    features: ["Waxed organic cotton canvas", "Calfskin reinforcement", "Lugged outdoor outsoles"]
  },
  {
    id: "vip-27",
    name: "Metallic Knit Slip-On Trainer",
    price: 460,
    description: "Ultra-lightweight sock sneaker woven with metallic silver elastic threads.",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Sneakers",
    features: ["Metallic elastic yarn", "Slip-on collar cuff", "Light EVA cushion soles"]
  },
  {
    id: "vip-28",
    name: "Western-Inspired Leather Boot",
    price: 1150,
    description: "Ankle boot with angled Cuban heels, elastic side gussets, and western stitch lines.",
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Boots",
    features: ["Calfskin leather", "Angled wood Cuban heel", "Western-style stitch lines"]
  },
  {
    id: "vip-29",
    name: "Minimalist Patent Brogues",
    price: 820,
    description: "Classic wingtip brogue detailing on a high-shine black patent leather dress shoe.",
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Mens Shoes",
    features: ["High-shine patent leather", "Wingtip brogue punch trims", "Stitched leather welt"]
  },
  {
    id: "vip-30",
    name: "Silk Satin Bridal Heel",
    price: 1100,
    description: "Elegant pointed-toe pumps in pure ivory silk satin, featuring a delicate pearl clasp strap.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Heels",
    features: ["Ivory silk satin upper", "Natural pearl buckle trims", "95mm slim stiletto heel"]
  },
  {
    id: "vip-31",
    name: "Premium Suede Desert Boot",
    price: 590,
    description: "Three-eyelet desert chukka boots in supple sand suede with traditional crepe rubber soles.",
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Boots",
    features: ["Supple sand calf suede", "Natural raw crepe rubber soles", "Linen laces straps"]
  },
  {
    id: "vip-32",
    name: "Python-Embossed Leather Pump",
    price: 990,
    description: "Python-embossed structured calf leather pump with thin stiletto heel and pointed toe.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop",
    department: "vip",
    category: "Heels",
    features: ["Python-embossed leather", "85mm slim stiletto heel", "Handcrafted in Florence"]
  },

  // ==================================================
  // HAUTE COUTURE RESERVE (8 Products: Only clothes)
  // ==================================================
  {
    id: "reserve-1",
    name: "Diamond-Embroidered Velvet Gown",
    price: 28500,
    description: "High-neck fluid silk velvet evening dress hand-embroidered with ethical solitaire diamond lines.",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=600&auto=format&fit=crop",
    department: "reserve",
    category: "Femme Couture",
    features: ["Mulberry silk velvet", "Ethically sourced diamonds", "100-hour master tailoring"]
  },
  {
    id: "reserve-2",
    name: "24k Gold Thread Silk Cape",
    price: 22000,
    description: "Floor-length pure silk cape embroidered with real 24k gold threads in a cascading leaf pattern.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop",
    department: "reserve",
    category: "Femme Couture",
    features: ["100% Organic Mulberry Silk", "Real 24k gold embroidered lines", "Hand-finished satin borders"]
  },
  {
    id: "reserve-3",
    name: "Bespoke Vicuña Wool Overcoat",
    price: 24500,
    description: "A double-breasted overcoat tailored from pure Peruvian Vicuña wool, the rarest fiber in the world.",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop",
    department: "reserve",
    category: "Homme Couture",
    features: ["100% Pure Peruvian Vicuña", "Horn double-breasted buttons", "Unstructured master shoulder cut"]
  },
  {
    id: "reserve-4",
    name: "Platinum Thread Suit Blazer",
    price: 19000,
    description: "Structured suit jacket tailored in Italian gabardine and woven with real platinum threads.",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=600&auto=format&fit=crop",
    department: "reserve",
    category: "Homme Couture",
    features: ["Woven platinum lining fibers", "Peak lapel double button", "Silk cupro blend shell"]
  },
  {
    id: "reserve-5",
    name: "Asymmetrical Organza Bridal Gown",
    price: 26000,
    description: "A bias-draped double-silk organza bridal gown featuring architectural asymmetrical pleats.",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=600&auto=format&fit=crop",
    department: "reserve",
    category: "Femme Couture",
    features: ["100% Double silk organza", "Asymmetrical architectural folds", "Concealed gold zipper"]
  },
  {
    id: "reserve-6",
    name: "Pleated Lamé Metallic Dress",
    price: 18000,
    description: "Floor-length evening dress constructed from pleated liquid-metal silver lamé fabric panels.",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=600&auto=format&fit=crop",
    department: "reserve",
    category: "Femme Couture",
    features: ["Liquid-metal silver lamé", "Knife pleated bodice panels", "Bias draping contours"]
  },
  {
    id: "reserve-k1",
    name: "Enfant Gold-Embroidered Velvet Coat",
    price: 8500,
    description: "Luxury kids' coat tailored in heavy black silk velvet, featuring hand-embroidered 24k gold leaf pocket trims.",
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop",
    department: "reserve",
    category: "Enfant Couture",
    features: ["Plush silk velvet", "24k gold leaf hand-embroidery", "Quilted satin lining cap"]
  },
  {
    id: "reserve-k2",
    name: "Enfant Diamond-Buckle Silk Dress",
    price: 9200,
    description: "Fine pleated organza dress for girls featuring a structural satin sash belt and solitaire diamond clasp.",
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop",
    department: "reserve",
    category: "Enfant Couture",
    features: ["Mulberry silk organza", "Bespoke diamond buckle strap", "Concealed rear closure"]
  }
];
