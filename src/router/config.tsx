import { Navigate, type RouteObject } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import { ROUTE_ALIASES } from "./aliases";
import Home from "@/pages/Home";
import Gallery from "@/pages/Gallery";
import Services from "@/pages/Services";
import KitchenRemodelingRotterdam from "@/pages/KitchenRemodelingRotterdam";
import BathroomRemodelingSchenectady from "@/pages/BathroomRemodelingSchenectady";
import ResidentialRenovationsCapitalRegion from "@/pages/ResidentialRenovationsCapitalRegion";
import HomeAdditionsCapitalRegion from "@/pages/HomeAdditionsCapitalRegion";
import CommercialRenovationsAlbany from "@/pages/CommercialRenovationsAlbany";
import DeckBuildingAlbany from "@/pages/DeckBuildingAlbany";
import KitchenRemodelingInfo from "@/pages/KitchenRemodelingInfo";
import Blog from "@/pages/Blog";
import BlogDeckCost from "@/pages/BlogDeckCost";
import BlogKitchenRemodel from "@/pages/BlogKitchenRemodel";
import BlogKitchenRemodelCapital from "@/pages/BlogKitchenRemodelCapital";
import BlogDeckBuilding from "@/pages/BlogDeckBuilding";
import BlogBathroomRemodel from "@/pages/BlogBathroomRemodel";
import BlogFallRenovations from "@/pages/BlogFallRenovations";
import BlogCommercialConstruction from "@/pages/BlogCommercialConstruction";
import BlogCustomDeck from "@/pages/BlogCustomDeck";
import BlogWindowsDoors from "@/pages/BlogWindowsDoors";
import BlogHomeAddition from "@/pages/BlogHomeAddition";
import BlogPatioCost from "@/pages/BlogPatioCost";
import BlogSidingSigns from "@/pages/BlogSidingSigns";
import BlogBasementFinishing from "@/pages/BlogBasementFinishing";
import BlogCompositeVsWood from "@/pages/BlogCompositeVsWood";
import BlogChooseContractor from "@/pages/BlogChooseContractor";
import BlogDeckVsPatio from "@/pages/BlogDeckVsPatio";
import BlogTubToShowerConversion from "@/pages/BlogTubToShowerConversion";
import BlogRemovingWallOpenKitchen from "@/pages/BlogRemovingWallOpenKitchen";
import BlogWinterRemodeling from "@/pages/BlogWinterRemodeling";
import BlogBumpOutVsAddition from "@/pages/BlogBumpOutVsAddition";
import BlogLivingThroughKitchenRemodel from "@/pages/BlogLivingThroughKitchenRemodel";

/**
 * Alternate and legacy addresses redirect to the matching real page, so an old
 * link resolves to live content instead of the not-found view.
 */
const aliasRoutes: RouteObject[] = Object.entries(ROUTE_ALIASES).map(([from, to]) => ({
  path: from,
  element: <Navigate to={to} replace />,
}));

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/gallery",
    element: <Gallery />,
  },
  {
    path: "/services",
    element: <Services />,
  },
  {
    path: "/kitchen-remodeling-rotterdam-ny",
    element: <KitchenRemodelingRotterdam />,
  },
  {
    path: "/kitchen-remodeling-info",
    element: <KitchenRemodelingInfo />,
  },
  {
    path: "/bathroom-remodeling-schenectady-ny",
    element: <BathroomRemodelingSchenectady />,
  },
  {
    path: "/residential-renovations-capital-region-ny",
    element: <ResidentialRenovationsCapitalRegion />,
  },
  {
    path: "/home-additions-capital-region-ny",
    element: <HomeAdditionsCapitalRegion />,
  },
  {
    path: "/commercial-renovations-albany-ny",
    element: <CommercialRenovationsAlbany />,
  },
  {
    path: "/deck-building-albany-ny",
    element: <DeckBuildingAlbany />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/blog/deck-cost-albany-ny",
    element: <BlogDeckCost />,
  },
  {
    path: "/blog/deck-building-cost-albany-ny",
    element: <BlogDeckBuilding />,
  },
  {
    path: "/blog/kitchen-remodel-cost-albany-ny",
    element: <BlogKitchenRemodel />,
  },
  {
    path: "/blog/kitchen-remodel-cost-capital-region-ny",
    element: <BlogKitchenRemodelCapital />,
  },
  {
    path: "/blog/bathroom-remodel-cost-albany-ny",
    element: <BlogBathroomRemodel />,
  },
  {
    path: "/blog/fall-home-renovations-capital-region-ny",
    element: <BlogFallRenovations />,
  },
  {
    path: "/blog/commercial-construction-cost-saving-tips",
    element: <BlogCommercialConstruction />,
  },
  {
    path: "/blog/custom-deck-cost-capital-region",
    element: <BlogCustomDeck />,
  },
  {
    path: "/blog/signs-you-need-new-windows-doors-capital-region",
    element: <BlogWindowsDoors />,
  },
  {
    path: "/blog/home-addition-cost-capital-region",
    element: <BlogHomeAddition />,
  },
  {
    path: "/blog/patio-installation-cost",
    element: <BlogPatioCost />,
  },
  {
    path: "/blog/signs-you-need-new-siding-capital-region",
    element: <BlogSidingSigns />,
  },
  {
    path: "/blog/basement-finishing-capital-region",
    element: <BlogBasementFinishing />,
  },
  {
    path: "/blog/composite-vs-wood-decking-capital-region",
    element: <BlogCompositeVsWood />,
  },
  {
    path: "/blog/how-to-choose-a-contractor-capital-region",
    element: <BlogChooseContractor />,
  },
  {
    path: "/blog/deck-vs-patio-capital-region",
    element: <BlogDeckVsPatio />,
  },
  {
    path: "/blog/tub-to-shower-conversion-albany-ny",
    element: <BlogTubToShowerConversion />,
  },
  {
    path: "/blog/removing-wall-open-kitchen-capital-region",
    element: <BlogRemovingWallOpenKitchen />,
  },
  {
    path: "/blog/winter-remodeling-capital-region",
    element: <BlogWinterRemodeling />,
  },
  {
    path: "/blog/bump-out-vs-addition-capital-region",
    element: <BlogBumpOutVsAddition />,
  },
  {
    path: "/blog/living-through-a-kitchen-remodel-capital-region",
    element: <BlogLivingThroughKitchenRemodel />,
  },
  ...aliasRoutes,
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;