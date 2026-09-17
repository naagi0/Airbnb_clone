import AboutSection from "./AboutSection";
import AmenitiesSection from "./AmenitiesSection";
import ReviewsSection from "./ReviewsSection";
import LocationHostSection from "./LocationHostSection";
import NearbySection from "./NearbySection";

export default function ListingBody() {
  return (
    <div className="space-y-8">
      <AboutSection />
      <AmenitiesSection />
      <ReviewsSection />
      <LocationHostSection />
      <NearbySection />
    </div>
  );
}
