import { useCallback, useEffect, useMemo, useState } from "react";
import { absoluteUrl } from "@/seo/routeMeta";
import {
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Landmark,
  Menu,
  Phone,
  X,
  MapPin,
  Grid3X3,
} from "lucide-react";

const PHONE_DISPLAY = "(518) 461-3771";
const PHONE_LINK = "tel:+15184613771";
const FINANCING_URL = "https://www.hfsfinancial.net/promo/6a73582f90c9b175582fe21c";

const logoUrl = "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/522677e5-bfcd-4eca-95ee-969ec16f94fb_compressed_logo-274.webp";

const socialLinks = {
  instagram: "https://www.instagram.com/rdpcc/",
  facebook: "https://www.facebook.com/profile.php?id=61592790172179",
};

const TITLE = "Project Gallery | RDP Construction Company";
const DESCRIPTION =
  "Browse RDP Construction Company's project gallery — kitchens, bathrooms, decks, patios, exterior and interior renovations across New York's Capital Region. Licensed and insured.";

function onImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

type Category = "all" | "kitchen" | "bathroom" | "deck-patio" | "exterior" | "interior" | "commercial";

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  title: string;
  category: Category;
  location: string;
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/4ef17d30-3a19-4c21-b666-a0d9f128fcd5_compressed_IMG_9840.webp",
    alt: "Custom composite deck with white vinyl railings and multi-tier stair system built by RDP Construction",
    title: "Custom Composite Deck Build",
    category: "deck-patio",
    location: "Saratoga County, NY",
  },
  {
    id: 2,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/544246c4-3df0-45ff-87ff-6eb5114bbf4d_compressed_IMG_9841.webp",
    alt: "Curved paver patio with charcoal border installed beside a residential home by RDP Construction",
    title: "Curved Paver Patio with Border Detail",
    category: "deck-patio",
    location: "Albany County, NY",
  },
  {
    id: 3,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/9ef84380-53c2-453f-971f-f64546530858_compressed_images.webp",
    alt: "Second-floor residential balcony deck with black railings and wood frame by RDP Construction",
    title: "Second-Story Balcony Deck",
    category: "deck-patio",
    location: "Rensselaer County, NY",
  },
  {
    id: 4,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/d48eb0ec-0b17-462d-94d6-229e9d23e359_compressed_1000029559.webp",
    alt: "Completed composite deck with white railings and outdoor furniture by RDP Construction",
    title: "Full Composite Deck & Outdoor Living Space",
    category: "deck-patio",
    location: "Saratoga Springs, NY",
  },
  {
    id: 5,
    src: "https://readdy.ai/api/search-image?query=Modern%20kitchen%20renovation%20with%20white%20shaker%20cabinets%2C%20quartz%20countertops%20with%20subtle%20gray%20veining%2C%20subway%20tile%20backsplash%20in%20herringbone%20pattern%2C%20brushed%20brass%20pendant%20lights%20over%20a%20large%20island%20with%20bar%20seating%2C%20wide%20plank%20light%20oak%20hardwood%20floors%2C%20recessed%20ceiling%20lighting%2C%20professional%20real%20estate%20photography%20style%2C%20warm%20neutral%20tones%2C%20bright%20and%20airy%20interior%2C%20clean%20composition&width=1200&height=900&seq=gallery-kitchen-01&orientation=landscape",
    alt: "Modern kitchen renovation with white shaker cabinets quartz countertops and brass pendant lights by RDP Construction",
    title: "Full Kitchen Remodel — White & Brass",
    category: "kitchen",
    location: "Clifton Park, NY",
  },
  {
    id: 6,
    src: "https://readdy.ai/api/search-image?query=Open%20concept%20luxury%20kitchen%20with%20dark%20navy%20lower%20cabinets%20and%20white%20upper%20cabinets%2C%20marble%20waterfall%20island%20with%20seating%2C%20polished%20chrome%20fixtures%2C%20stainless%20steel%20professional%20range%20with%20custom%20range%20hood%2C%20under%20cabinet%20lighting%2C%20engineered%20hardwood%20flooring%20in%20warm%20gray%2C%20natural%20window%20light%2C%20high%20end%20residential%20interior%20photography%2C%20clean%20composition&width=1200&height=900&seq=gallery-kitchen-02&orientation=landscape",
    alt: "Luxury open concept kitchen with navy and white cabinets marble island by RDP Construction",
    title: "Open-Concept Kitchen Transformation",
    category: "kitchen",
    location: "Niskayuna, NY",
  },
  {
    id: 7,
    src: "https://readdy.ai/api/search-image?query=Spa%20like%20master%20bathroom%20with%20freestanding%20white%20soaking%20tub%20by%20a%20large%20window%2C%20glass%20enclosed%20walk%20in%20shower%20with%20rain%20head%20and%20body%20jets%2C%20large%20format%20marble%20look%20porcelain%20tiles%20on%20walls%2C%20floating%20double%20vanity%20with%20vessel%20sinks%2C%20brushed%20gold%20fixtures%2C%20hexagon%20mosaic%20floor%20tile%2C%20soft%20natural%20lighting%2C%20luxury%20residential%20photography%2C%20clean%20composition&width=1200&height=900&seq=gallery-bath-01&orientation=landscape",
    alt: "Luxury bathroom renovation with freestanding soaking tub and glass shower by RDP Construction",
    title: "Spa-Style Master Bath Remodel",
    category: "bathroom",
    location: "Guilderland, NY",
  },
  {
    id: 8,
    src: "https://readdy.ai/api/search-image?query=Contemporary%20bathroom%20renovation%20with%20floating%20walnut%20vanity%2C%20vessel%20sink%2C%20matte%20black%20fixtures%2C%20large%20format%20gray%20porcelain%20tiles%20with%20dark%20grout%20lines%2C%20walk%20in%20shower%20with%20frameless%20glass%20door%2C%20LED%20backlit%20round%20mirror%2C%20geometric%20patterned%20floor%20tile%2C%20clean%20modern%20aesthetic%2C%20bright%20crisp%20interior%20photography%2C%20clean%20composition&width=1200&height=900&seq=gallery-bath-02&orientation=landscape",
    alt: "Contemporary bathroom with floating walnut vanity and frameless glass shower by RDP Construction",
    title: "Modern Bathroom with Floating Vanity",
    category: "bathroom",
    location: "Colonie, NY",
  },
  {
    id: 9,
    src: "https://readdy.ai/api/search-image?query=Elegant%20living%20room%20with%20custom%20coffered%20ceiling%20design%2C%20crown%20molding%20detail%2C%20built%20in%20white%20bookshelves%20flanking%20a%20modern%20fireplace%2C%20wide%20plank%20dark%20hardwood%20floors%2C%20large%20windows%20with%20custom%20trim%20work%2C%20neutral%20warm%20gray%20walls%2C%20recessed%20lighting%2C%20high%20end%20residential%20interior%20photography%2C%20bright%20natural%20light%2C%20clean%20composition&width=1200&height=900&seq=gallery-interior-01&orientation=landscape",
    alt: "Elegant living room with custom coffered ceiling and built-in bookshelves by RDP Construction",
    title: "Custom Living Room with Coffered Ceiling",
    category: "interior",
    location: "Latham, NY",
  },
  {
    id: 10,
    src: "https://readdy.ai/api/search-image?query=Finished%20basement%20renovation%20with%20LVT%20wood%20look%20flooring%2C%20recessed%20ceiling%20with%20LED%20pot%20lights%2C%20custom%20wet%20bar%20with%20marble%20countertop%20and%20glass%20tile%20backsplash%2C%20comfortable%20sectional%20seating%20area%2C%20modern%20media%20wall%20with%20mounted%20television%2C%20light%20gray%20walls%2C%20warm%20inviting%20atmosphere%2C%20professional%20interior%20photography%2C%20clean%20composition&width=1200&height=900&seq=gallery-interior-02&orientation=landscape",
    alt: "Finished basement renovation with wet bar and media wall by RDP Construction",
    title: "Basement Finish with Custom Wet Bar",
    category: "interior",
    location: "Bethlehem, NY",
  },
  {
    id: 11,
    src: "https://readdy.ai/api/search-image?query=Modern%20home%20exterior%20renovation%20with%20new%20fiber%20cement%20siding%20in%20warm%20gray%20tone%2C%20white%20trim%20around%20windows%20and%20corners%2C%20black%20frame%20windows%2C%20professional%20landscaping%20with%20ornamental%20grasses%20and%20shrubs%2C%20new%20concrete%20walkway%2C%20well%20maintained%20green%20lawn%2C%20natural%20daylight%2C%20curb%20appeal%20photography%2C%20clean%20composition&width=1200&height=900&seq=gallery-exterior-01&orientation=landscape",
    alt: "Home exterior renovation with new fiber cement siding and professional landscaping by RDP Construction",
    title: "Full Exterior Siding & Trim Replacement",
    category: "exterior",
    location: "Delmar, NY",
  },
  {
    id: 12,
    src: "https://readdy.ai/api/search-image?query=Modern%20horizontal%20cedar%20fence%20with%20black%20metal%20posts%2C%20professional%20installation%20with%20clean%20straight%20lines%2C%20natural%20warm%20wood%20grain%20texture%2C%20matching%20cedar%20gate%20with%20black%20hardware%2C%20green%20lawn%20and%20landscaping%20in%20background%2C%20bright%20natural%20daylight%2C%20residential%20exterior%20photography%20showing%20craftsmanship%2C%20clean%20composition&width=1200&height=900&seq=gallery-exterior-02&orientation=landscape",
    alt: "Modern horizontal cedar fence with metal posts and gate by RDP Construction",
    title: "Custom Cedar Fence & Gate Installation",
    category: "exterior",
    location: "Slingerlands, NY",
  },
  {
    id: 13,
    src: "https://readdy.ai/api/search-image?query=Home%20exterior%20with%20new%20energy%20efficient%20black%20frame%20windows%2C%20white%20vinyl%20siding%2C%20professional%20installation%20showing%20clean%20trim%20work%20around%20all%20windows%2C%20natural%20daylight%20streaming%20through%20glass%2C%20modern%20residential%20exterior%2C%20curb%20appeal%20photography%2C%20bright%20afternoon%20lighting%2C%20clean%20composition%2C%20showing%20craftsmanship%20detail&width=1200&height=900&seq=gallery-exterior-03&orientation=landscape",
    alt: "Home with new energy-efficient black frame windows and professional trim work by RDP Construction",
    title: "Full Window Replacement — Whole Home",
    category: "exterior",
    location: "East Greenbush, NY",
  },
  {
    id: 14,
    src: "https://readdy.ai/api/search-image?query=Elegant%20dining%20room%20with%20custom%20wainscoting%20wall%20panels%2C%20detailed%20crown%20molding%20and%20baseboards%2C%20chair%20rail%20detail%2C%20modern%20chandelier%20lighting%2C%20wide%20plank%20hardwood%20flooring%2C%20neutral%20warm%20paint%20colors%2C%20large%20window%20with%20custom%20trim%2C%20professional%20interior%20photography%2C%20bright%20natural%20light%2C%20clean%20composition%2C%20showing%20fine%20millwork&width=1200&height=900&seq=gallery-interior-03&orientation=landscape",
    alt: "Elegant dining room with custom wainscoting and detailed trim work by RDP Construction",
    title: "Custom Millwork & Wainscoting",
    category: "interior",
    location: "Loudonville, NY",
  },
  {
    id: 15,
    src: "https://readdy.ai/api/search-image?query=Multi%20level%20composite%20deck%20with%20built%20in%20corner%20seating%20and%20planter%20boxes%2C%20modern%20cable%20railing%20system%2C%20wide%20stairs%20with%20lighting%2C%20pergola%20structure%20over%20upper%20level%2C%20outdoor%20dining%20area%2C%20landscape%20lighting%2C%20professional%20exterior%20photography%2C%20evening%20golden%20hour%20light%2C%20clean%20composition%2C%20showing%20outdoor%20living%20craftsmanship&width=1200&height=900&seq=gallery-deck-04&orientation=landscape",
    alt: "Multi-level composite deck with built-in seating and pergola by RDP Construction",
    title: "Multi-Level Deck with Pergola & Lighting",
    category: "deck-patio",
    location: "Ballston Spa, NY",
  },
  {
    id: 16,
    src: "https://readdy.ai/api/search-image?query=Contemporary%20kitchen%20renovation%20with%20flat%20panel%20walnut%20cabinets%2C%20white%20quartz%20countertops%2C%20full%20height%20marble%20backsplash%2C%20integrated%20stainless%20steel%20appliances%2C%20island%20with%20waterfall%20edge%20and%20integrated%20sink%2C%20minimalist%20pendant%20lights%2C%20ceramic%20wood%20look%20tile%20floor%2C%20professional%20interior%20photography%2C%20bright%20natural%20light%2C%20clean%20composition&width=1200&height=900&seq=gallery-kitchen-03&orientation=landscape",
    alt: "Contemporary kitchen with walnut cabinets and marble backsplash by RDP Construction",
    title: "Contemporary Kitchen — Walnut & Marble",
    category: "kitchen",
    location: "Halfmoon, NY",
  },
  {
    id: 17,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/d19efe6a-c516-435a-8bbe-d9477cee1e21_compressed_image000006.webp",
    alt: "Completed retail grocery interior with polished concrete floors and custom produce display fixtures by RDP Construction",
    title: "Retail Grocery Interior Fit-Out",
    category: "commercial",
    location: "Albany County, NY",
  },
  {
    id: 18,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/6a6d73b9-ebd1-460d-8e03-3cfa8eadcec8_compressed_image000007-2.webp",
    alt: "Front porch rebuild with gray composite decking, white vinyl railings, and a new red entry door by RDP Construction",
    title: "Front Porch & Entry Rebuild",
    category: "deck-patio",
    location: "Saratoga County, NY",
  },
  {
    id: 19,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/dd405d67-cca9-4faf-b154-b6e1cce4f5a7_compressed_image000007-3.webp",
    alt: "New custom home under construction with tan siding, green house wrap, and a completed roof by RDP Construction",
    title: "New Custom Home Build",
    category: "exterior",
    location: "Saratoga County, NY",
  },
  {
    id: 20,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/ce891a89-8a57-4c55-bf17-0b1f496db2a5_compressed_image000007.webp",
    alt: "Kitchen remodel in progress with white shaker cabinets, black granite countertops, and new wood-look flooring",
    title: "Kitchen Remodel in Progress",
    category: "kitchen",
    location: "Albany County, NY",
  },
  {
    id: 21,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/68d9077d-c06b-4520-a60c-5a7d5e3ccccd_compressed_image000008-2.webp",
    alt: "New construction home exterior with green house wrap, framed gables, and installed windows",
    title: "Custom Home Framing & Build",
    category: "exterior",
    location: "Rensselaer County, NY",
  },
  {
    id: 22,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/238c16ef-496d-4a33-9230-1ff49cd41ac1_compressed_7b326e5b-852b-4e0d-a0c8-9db4d70979f8_compressed_image000008-opt.webp",
    alt: "Updated bathroom with dark wood vanity, white quartz countertop, and brushed nickel fixtures by RDP Construction",
    title: "Guest Bath Vanity Refresh",
    category: "bathroom",
    location: "Albany County, NY",
  },
  {
    id: 23,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/27051f3b-b50d-4437-9bfe-a758d3421c14_compressed_a0d1e73e-0fff-4448-8014-2124134cb466_compressed_image000009-2-opt.webp",
    alt: "Home addition with a full window-wall sunroom and gray siding installed by RDP Construction",
    title: "Sunroom & Window-Wall Addition",
    category: "exterior",
    location: "Saratoga County, NY",
  },
  {
    id: 24,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/ed81287d-e6be-4c57-9795-6e5bbed76202_compressed_image000009-3.webp",
    alt: "Double wrought-iron entry doors with decorative glass and scrollwork framed in stone by RDP Construction",
    title: "Wrought-Iron Entry Door Installation",
    category: "exterior",
    location: "Schenectady County, NY",
  },
  {
    id: 25,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/c92aed1a-20e4-405e-abbb-4d6144f2c03a_compressed_image000009.webp",
    alt: "Powder room remodel with new toilet, wood-trimmed window, and large-format tile flooring by RDP Construction",
    title: "Powder Room Remodel",
    category: "bathroom",
    location: "Albany County, NY",
  },
  {
    id: 26,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/a16cd9fb-a49b-457e-aa8a-c5b3ced24053_compressed_3c3d0c54-c976-4abc-a656-33487ae9b393_compressed_image000003-3-opt.webp",
    alt: "Tub and shower surround remodeled in large-format stone-look tile with a recessed niche and brushed nickel fixtures by RDP Construction",
    title: "Tub & Shower Tile Remodel",
    category: "bathroom",
    location: "Albany County, NY",
  },
  {
    id: 27,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/cf990722-05eb-4f41-8efa-7a15259088eb_compressed_image000002-2.webp",
    alt: "Pressure-treated wood deck frame with new vertical baluster railings installed in a wooded backyard by RDP Construction",
    title: "Pressure-Treated Deck Build",
    category: "deck-patio",
    location: "Rensselaer County, NY",
  },
  {
    id: 28,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/f36929a3-10e5-4c0f-bcd7-d3e0149f12dd_compressed_07d466b4-2971-4153-b1e6-2e8b3093e8a8_compressed_image000003-2-opt.webp",
    alt: "Finished interior staircase with warm wood treads, white risers, and a painted shaker railing by RDP Construction",
    title: "Finished Staircase & Rail Refresh",
    category: "interior",
    location: "Saratoga County, NY",
  },
  {
    id: 29,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/7f6973dd-0a84-4ca4-961d-0d8527a9ac57_compressed_image000002.webp",
    alt: "Decorative concrete driveway with a geometric diamond pattern in alternating gray tones installed by RDP Construction",
    title: "Decorative Concrete Driveway",
    category: "deck-patio",
    location: "Albany County, NY",
  },
  {
    id: 30,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/07e4da02-4b34-4c23-a8fa-cc51025742a5_compressed_4cb86c81-e15e-408a-a8c5-87758ac4137c_compressed_image000002-3-opt.webp",
    alt: "Rustic bathroom remodel with a wood vanity, marble countertop, barn-door mirror, and beadboard wainscoting by RDP Construction",
    title: "Rustic Vanity Bath Remodel",
    category: "bathroom",
    location: "Schenectady County, NY",
  },
  {
    id: 31,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/c80f55ec-2495-4479-b3af-bd9532b4f891_compressed_b48d34ca-7bd1-40d1-bdbc-57a832307287_compressed_image000001-4-opt.webp",
    alt: "Frameless glass shower enclosure with matte black hardware and large-format tile surround installed by RDP Construction",
    title: "Frameless Glass Shower Enclosure",
    category: "bathroom",
    location: "Saratoga County, NY",
  },
  {
    id: 32,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/7f7c1eeb-fca0-437a-9aea-f292d24304bf_compressed_image000000-2.webp",
    alt: "Fresh concrete patio and walkway pour being finished on a residential property by RDP Construction",
    title: "Concrete Patio & Walkway Pour",
    category: "deck-patio",
    location: "Rensselaer County, NY",
  },
  {
    id: 33,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/bc60ecaf-ef76-4da5-b4d7-d73aa6dba2e0_compressed_image000000-3.webp",
    alt: "Completed commercial restroom with accessible grab bars, stainless fixtures, and tile finishes by RDP Construction",
    title: "Commercial Restroom Build",
    category: "commercial",
    location: "Albany County, NY",
  },
  {
    id: 34,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/55bb5c5a-7ed0-4810-94a1-ccf15b4d36df_compressed_image000000.webp",
    alt: "Commercial office interior renovation with new blue accent walls, wood-look flooring, and updated lighting by RDP Construction",
    title: "Commercial Office Renovation",
    category: "commercial",
    location: "Albany County, NY",
  },
  {
    id: 35,
    src: "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/c85372df-16f8-414c-9937-16bb069cbc09_compressed_image000001-2.webp",
    alt: "Crew working on a commercial building roof from full scaffolding during an exterior renovation by RDP Construction",
    title: "Commercial Roof & Scaffolding Work",
    category: "commercial",
    location: "Schenectady County, NY",
  },
];

const categories: { id: Category; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "kitchen", label: "Kitchens" },
  { id: "bathroom", label: "Bathrooms" },
  { id: "deck-patio", label: "Decks & Patios" },
  { id: "exterior", label: "Exterior" },
  { id: "interior", label: "Interior" },
  { id: "commercial", label: "Commercial" },
];

export default function Gallery() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState<Category>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [imageLoadStates, setImageLoadStates] = useState<Record<number, boolean>>({});

  const filteredImages = useMemo(
    () =>
      activeFilter === "all"
        ? galleryImages
        : galleryImages.filter((img) => img.category === activeFilter),
    [activeFilter],
  );

  const selectedImage = selectedIndex !== null ? filteredImages[selectedIndex] : null;

  const openLightbox = useCallback(
    (imageId: number) => {
      const idx = filteredImages.findIndex((img) => img.id === imageId);
      if (idx !== -1) setSelectedIndex(idx);
    },
    [filteredImages],
  );

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const goNext = useCallback(() => {
    if (selectedIndex === null || filteredImages.length === 0) return;
    setSelectedIndex((selectedIndex + 1) % filteredImages.length);
  }, [selectedIndex, filteredImages.length]);

  const goPrev = useCallback(() => {
    if (selectedIndex === null || filteredImages.length === 0) return;
    setSelectedIndex((selectedIndex - 1 + filteredImages.length) % filteredImages.length);
  }, [selectedIndex, filteredImages.length]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selectedIndex, closeLightbox, goNext, goPrev]);

  const handleImageLoad = (id: number) => {
    setImageLoadStates((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="site-shell">
      <title>{TITLE}</title>
      <meta name="description" content={DESCRIPTION} />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ImageGallery",
          "name": "RDP Construction Company Project Gallery",
          "description": DESCRIPTION,
          "url": absoluteUrl("/gallery"),
          "publisher": {
            "@type": "Organization",
            "name": "RDP Construction Company",
            "logo": { "@type": "ImageObject", "url": logoUrl }
          },
          "image": [
            "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/4ef17d30-3a19-4c21-b666-a0d9f128fcd5_compressed_IMG_9840.webp",
            "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/544246c4-3df0-45ff-87ff-6eb5114bbf4d_compressed_IMG_9841.webp",
            "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/9ef84380-53c2-453f-971f-f64546530858_compressed_images.webp",
            "https://storage.helloreaddy.io/project_files/954334f5-6a28-4703-be74-46a212e91b61/d48eb0ec-0b17-462d-94d6-229e9d23e359_compressed_1000029559.webp"
          ]
        })}
      </script>
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <p><BadgeCheck className="h-4 w-4" /> Fully licensed &amp; insured</p>
          <p className="utility-bar__area">Capital Region <span /> Albany <span /> Saratoga</p>
          <a href={PHONE_LINK}><Phone className="h-4 w-4" /> {PHONE_DISPLAY}</a>
        </div>
      </div>

      <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
        <div className="container site-header__inner">
          <a href="/" className="brand" aria-label="RDP Construction Company home">
            <img src={logoUrl} alt="RDP Construction Company" onError={onImgError} decoding="async" />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="/">Home</a>
            <a href="/services">Services</a>
            <a href="/#work">Work</a>
            <a href="/gallery" className="desktop-nav__active">Gallery</a>
            <a href="/blog">Blog</a>
            <a href="/#process">Process</a>
            <a href="/#quote">Contact</a>
          </nav>
          <a href={PHONE_LINK} className="button button--dark header-cta whitespace-nowrap">
            <Phone className="h-5 w-5" /> {PHONE_DISPLAY}
          </a>
          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        <div className={`mobile-nav ${menuOpen ? "mobile-nav--open" : ""}`}>
          <nav className="container" aria-label="Mobile navigation">
            <a href="/" onClick={() => setMenuOpen(false)}>Home <ArrowRight className="h-5 w-5" /></a>
            <a href="/services" onClick={() => setMenuOpen(false)}>Services <ArrowRight className="h-5 w-5" /></a>
            <a href="/#work" onClick={() => setMenuOpen(false)}>Work <ArrowRight className="h-5 w-5" /></a>
            <a href="/gallery" onClick={() => setMenuOpen(false)} className="mobile-nav__active">Gallery <ArrowRight className="h-5 w-5" /></a>
            <a href="/blog" onClick={() => setMenuOpen(false)}>Blog <ArrowRight className="h-5 w-5" /></a>
            <a href="/#process" onClick={() => setMenuOpen(false)}>Process <ArrowRight className="h-5 w-5" /></a>
            <a href="/#quote" onClick={() => setMenuOpen(false)}>Contact <ArrowRight className="h-5 w-5" /></a>
            <a href={PHONE_LINK} onClick={() => setMenuOpen(false)}>Call {PHONE_DISPLAY} <Phone className="h-5 w-5" /></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="gallery-hero">
          <div className="gallery-hero__bg" aria-hidden="true" />
          <div className="container gallery-hero__inner">
            <div className="section-label" style={{ color: "var(--yellow)" }}>
              <span className="section-label__line" /> Our craftsmanship
            </div>
            <h1 className="gallery-hero__title">Project Gallery</h1>
            <p className="gallery-hero__sub">
              Browse our portfolio of kitchens, bathrooms, decks, patios, exterior renovations, and
              interior finishes across New York&apos;s Capital Region. Every project built with expert
              planning and premium craftsmanship.
            </p>
            <div className="gallery-hero__stats">
              <span><strong>35+</strong> projects shown</span>
              <span><strong>4</strong> counties served</span>
              <span><strong>27+</strong> years combined</span>
            </div>
          </div>
        </section>

        <section className="gallery-filters section">
          <div className="container">
            <div className="gallery-filters__bar">
              <div className="gallery-filters__tabs">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className={`gallery-filters__tab ${activeFilter === cat.id ? "gallery-filters__tab--active" : ""}`}
                    onClick={() => setActiveFilter(cat.id)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <span className="gallery-filters__count">
                <Grid3X3 className="h-4 w-4" />
                {filteredImages.length} project{filteredImages.length !== 1 ? "s" : ""}
              </span>
            </div>
          </div>
        </section>

        <section className="gallery-grid section" style={{ paddingTop: 0 }}>
          <div className="container">
            {filteredImages.length === 0 ? (
              <div className="gallery-empty">
                <p>No projects in this category yet. Check back soon or browse all projects.</p>
                <button
                  type="button"
                  className="button button--dark"
                  onClick={() => setActiveFilter("all")}
                >
                  View all projects
                </button>
              </div>
            ) : (
              <div className="gallery-grid__items">
                {filteredImages.map((image) => (
                  <article
                    key={image.id}
                    className="gallery-card"
                    onClick={() => openLightbox(image.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openLightbox(image.id);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`View ${image.title}`}
                  >
                    <div className="gallery-card__image">
                      {!imageLoadStates[image.id] && (
                        <div className="gallery-card__skeleton" aria-hidden="true" />
                      )}
                      <img
                        src={image.src}
                        alt={image.alt}
                        onError={onImgError}
                        onLoad={() => handleImageLoad(image.id)}
                        loading="lazy"
                        decoding="async"
                        style={{ opacity: imageLoadStates[image.id] ? 1 : 0 }}
                      />
                    </div>
                    <div className="gallery-card__overlay">
                      <div className="gallery-card__info">
                        <h3>{image.title}</h3>
                        <span><MapPin className="h-3 w-3" /> {image.location}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="gallery-cta section">
          <div className="container gallery-cta__inner">
            <h2>Ready to start your project?</h2>
            <p>Let&apos;s talk about your vision. Get a free estimate and expert guidance from our team.</p>
            <div className="gallery-cta__actions">
              <a href={PHONE_LINK} className="button button--yellow whitespace-nowrap">
                <Phone className="h-5 w-5" /> Call {PHONE_DISPLAY}
              </a>
              <a href="/#quote" className="button button--dark whitespace-nowrap">
                Get a free quote <ArrowRight className="h-5 w-5" />
              </a>
              <a href={FINANCING_URL} target="_blank" rel="noopener noreferrer" className="button button--yellow whitespace-nowrap">
                <Landmark className="h-5 w-5" /> Financing available
              </a>
            </div>
          </div>
        </section>
      </main>

      {selectedIndex !== null && selectedImage && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Image ${selectedIndex + 1} of ${filteredImages.length}: ${selectedImage.title}`}
          onClick={closeLightbox}
        >
          <div className="lightbox__toolbar">
            <span className="lightbox__counter">
              {selectedIndex + 1} / {filteredImages.length}
            </span>
            <div className="lightbox__nav">
              <button
                type="button"
                className="lightbox__nav-btn"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
              >
                <ChevronLeft />
              </button>
              <button
                type="button"
                className="lightbox__nav-btn"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
              >
                <ChevronRight />
              </button>
            </div>
            <button
              type="button"
              className="lightbox__close"
              aria-label="Close lightbox"
              onClick={closeLightbox}
            >
              <X />
            </button>
          </div>
          <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="lightbox__image"
            />
          </div>
          <div className="lightbox__caption" onClick={(e) => e.stopPropagation()}>
            <h3>{selectedImage.title}</h3>
            <span><MapPin className="h-3 w-3" /> {selectedImage.location}</span>
          </div>
        </div>
      )}

      <footer className="site-footer">
        <div className="container site-footer__top">
          <div className="site-footer__brand">
            <img src={logoUrl} alt="RDP Construction Company" onError={onImgError} decoding="async" />
            <p>Expert residential renovations, kitchen and bath remodels, custom decks, patios, and outdoor living across New York&apos;s Capital Region.</p>
          </div>
          <div>
            <h3>Services</h3>
            <a href="/#services">Kitchen &amp; bath</a>
            <a href="/#services">Doors &amp; windows</a>
            <a href="/#services">Decks &amp; patios</a>
            <a href="/deck-building-albany-ny">Deck building</a>
            <a href="/#services">Facility maintenance</a>
          </div>
          <div>
            <h3>Coverage</h3>
            <span>Albany County</span>
            <span>Rensselaer County</span>
            <span>Saratoga County</span>
            <span>Schenectady County</span>
          </div>
          <div className="site-footer__contact">
            <h3>Get started</h3>
            <a href={PHONE_LINK} className="footer-phone">{PHONE_DISPLAY}</a>
            <a href="/gallery">Project gallery <ArrowRight className="h-4 w-4" /></a>
            <a href="/blog">Blog <ArrowRight className="h-4 w-4" /></a>
            <a href="/#quote">Contact us <ArrowRight className="h-4 w-4" /></a>
            <a href="https://app.nocoos.com/signin?redirect=/project" target="_blank" rel="noopener noreferrer nofollow">Admin log in <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
        <div className="container site-footer__bottom">
          <p>&copy; {new Date().getFullYear()} RDP Construction Company</p>
          <p>Fully licensed &amp; insured &middot; Residential &amp; commercial</p>
          <div>
            <a href={socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><i className="ri-instagram-line" /></a>
            <a href={socialLinks.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
          </div>
        </div>
        <div className="container site-footer__credit">
          <a href="https://nocoos.com/" target="_blank" rel="noopener noreferrer nofollow">Built by <strong>NOCO OS</strong></a>
        </div>
      </footer>

      <div className="mobile-call">
        <a href={PHONE_LINK} className="mobile-call__btn"><Phone className="h-5 w-5" /> <span><small>Free quote</small>Call {PHONE_DISPLAY}</span></a>
        <a href="/#quote" className="mobile-call__btn mobile-call__btn--alt">Get a quote <ArrowRight className="h-4 w-4" /></a>
        <a href="/gallery" className="mobile-call__btn">Gallery <ArrowRight className="h-4 w-4" /></a>
      </div>
    </div>
  );
}